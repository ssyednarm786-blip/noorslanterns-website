(()=>{var Z0=0,bh=1,$0=2;var Cu=0,Ru=1,J0=2,Ii=3,ns=0,nn=1,ai=2,es=0,Ks=1,Ia=2,wh=3,Sh=4,_c=5,bs=100,K0=101,j0=102,Q0=103,tf=104,ef=200,Mc=201,nf=202,sf=203,al=204,Nr=205,rf=206,af=207,of=208,lf=209,cf=210,hf=211,uf=212,ff=213,df=214,ol=0,ll=1,cl=2,er=3,hl=4,ul=5,fl=6,dl=7,bc=0,pf=1,mf=2,oi=0,gf=1,xf=2,vf=3,yf=4,wc=5,_f=6,Mf=7;var Iu=300,nr=301,ir=302,pl=303,ml=304,Ka=306,sr=1e3,Es=1001,gl=1002,zn=1003,bf=1004;var na=1005;var fn=1006,Co=1007;var xi=1008;var Di=1009,Pu=1010,Lu=1011,Fr=1012,Sc=1013,ki=1014,vi=1015,Ps=1016,Ec=1017,Tc=1018,rr=1020,Du=35902,ku=1021,Uu=1022,En=1023,Nu=1024,Fu=1025,js=1026,ar=1027,Ac=1028,Cc=1029,Ou=1030,Rc=1031;var Ic=1033,Ea=33776,Ta=33777,Aa=33778,Ca=33779,xl=35840,vl=35841,yl=35842,_l=35843,Ml=36196,bl=37492,wl=37496,Sl=37808,El=37809,Tl=37810,Al=37811,Cl=37812,Rl=37813,Il=37814,Pl=37815,Ll=37816,Dl=37817,kl=37818,Ul=37819,Nl=37820,Fl=37821,Ra=36492,Ol=36494,zl=36495,zu=36283,Bl=36284,Hl=36285,Vl=36286;var Pa=2300,Gl=2301,Ro=2302,Eh=2400,Th=2401,Ah=2402;var wf=3200,Sf=3201;var Pc=0,Ef=1,ts="",Jn="srgb",pr="srgb-linear",ja="linear",Ue="srgb";var Us=7680;var Ch=519,Tf=512,Af=513,Cf=514,Bu=515,Rf=516,If=517,Pf=518,Lf=519,Rh=35044,Lc=35048;var Ih="300 es",Pi=2e3,La=2001,is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Io=Math.PI/180,Wl=180/Math.PI;function Hr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function Pn(n,t,e){return Math.max(t,Math.min(e,n))}function Df(n,t){return(n%t+t)%t}function Po(n,t,e){return(1-e)*n+e*t}function Er(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function In(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ve=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pe=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],f=i[5],x=i[8],v=s[0],m=s[3],d=s[6],M=s[1],y=s[4],_=s[7],C=s[2],T=s[5],P=s[8];return r[0]=a*v+o*M+l*C,r[3]=a*m+o*y+l*T,r[6]=a*d+o*_+l*P,r[1]=c*v+h*M+u*C,r[4]=c*m+h*y+u*T,r[7]=c*d+h*_+u*P,r[2]=p*v+f*M+x*C,r[5]=p*m+f*y+x*T,r[8]=p*d+f*_+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,x=e*u+i*p+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lo=new pe;function Hu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kf(){let n=Da("canvas");return n.style.display="block",n}var Ph={};function Dr(n){n in Ph||(Ph[n]=!0,console.warn(n))}function Uf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Nf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ff(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ee={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(n.r=Li(n.r),n.g=Li(n.g),n.b=Li(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(n.r=Qs(n.r),n.g=Qs(n.g),n.b=Qs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ts?ja:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Lh=[.64,.33,.3,.6,.15,.06],Dh=[.2126,.7152,.0722],kh=[.3127,.329],Uh=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[pr]:{primaries:Lh,whitePoint:kh,transfer:ja,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:Dh,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:Lh,whitePoint:kh,transfer:Ue,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:Dh,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}});var Ns,Xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ns===void 0&&(Ns=Da("canvas")),Ns.width=t.width,Ns.height=t.height;let i=Ns.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Of=0,ka=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Hr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Do(s[a].image)):r.push(Do(s[a]))}else r=Do(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Do(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zf=0,Hn=class n extends is{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Es,s=Es,r=fn,a=xi,o=En,l=Di,c=n.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Hr(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Iu;Hn.DEFAULT_ANISOTROPY=1;var Te=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],x=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(f+1)/2,C=(d+1)/2,T=(h+p)/4,P=(u+v)/4,F=(x+m)/4;return y>_&&y>C?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=P/i):_>C?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=F/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=P/r,s=F/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-v)/M,this.z=(p-h)/M,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends is{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Hn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ka(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends ql{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},or=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var We=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[a+0],f=r[a+1],x=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=x,t[e+3]=v;return}if(u!==v||l!==p||c!==f||h!==x){let m=1-o,d=l*p+c*f+h*x+u*v,M=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let C=Math.sqrt(y),T=Math.atan2(C,d*M);m=Math.sin(m*T)/C,o=Math.sin(o*T)/C}let _=o*M;if(l=l*m+p*_,c=c*m+f*_,h=h*m+x*_,u=u*m+v*_,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],p=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*p,t[e+1]=l*x+h*p+c*u-o*f,t[e+2]=c*x+h*f+o*p-l*u,t[e+3]=h*x-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),p=l(i/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u-p*f*x;break;case"YXZ":this._x=p*h*u+c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u+p*f*x;break;case"ZXY":this._x=p*h*u-c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u-p*f*x;break;case"ZYX":this._x=p*h*u-c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u+p*f*x;break;case"YZX":this._x=p*h*u+c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u-p*f*x;break;case"XZY":this._x=p*h*u-c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u+p*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ko=new Z,Fh=new We,Ui=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ia.copy(i.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),sa.subVectors(this.max,Tr),Fs.subVectors(t.a,Tr),Os.subVectors(t.b,Tr),zs.subVectors(t.c,Tr),Zi.subVectors(Os,Fs),$i.subVectors(zs,Os),ms.subVectors(Fs,zs);let e=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-ms.z,ms.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,ms.z,0,-ms.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-ms.y,ms.x,0];return!Uo(e,Fs,Os,zs,sa)||(e=[1,0,0,0,1,0,0,0,1],!Uo(e,Fs,Os,zs,sa))?!1:(ra.crossVectors(Zi,$i),e=[ra.x,ra.y,ra.z],Uo(e,Fs,Os,zs,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ei=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ni=new Z,ia=new Ui,Fs=new Z,Os=new Z,zs=new Z,Zi=new Z,$i=new Z,ms=new Z,Tr=new Z,sa=new Z,ra=new Z,gs=new Z;function Uo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gs.fromArray(n,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=i.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bf=new Ui,Ar=new Z,No=new Z,Ts=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(No.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(No)),this.expandByPoint(Ar.copy(t.center).sub(No))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new Z,Fo=new Z,aa=new Z,Ji=new Z,Oo=new Z,oa=new Z,zo=new Z,Ua=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fo.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),Ji.copy(this.origin).sub(Fo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(aa),o=Ji.dot(this.direction),l=-Ji.dot(aa),c=Ji.lengthSq(),h=Math.abs(1-a*a),u,p,f,x;if(h>0)if(u=a*l-o,p=a*o-l,x=r*h,u>=0)if(p>=-x)if(p<=x){let v=1/h;u*=v,p*=v,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-x?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=x?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fo).addScaledVector(aa,p),f}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,i,s,r){Oo.subVectors(e,t),oa.subVectors(i,t),zo.crossVectors(Oo,oa);let a=this.direction.dot(zo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ji.subVectors(this.origin,t);let l=o*this.direction.dot(oa.crossVectors(Ji,oa));if(l<0)return null;let c=o*this.direction.dot(Oo.cross(Ji));if(c<0||l+c>a)return null;let h=-o*Ji.dot(zo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,p,f,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,p,f,x,v,m)}set(t,e,i,s,r,a,o,l,c,h,u,p,f,x,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,x=c*h,v=c*u;e[0]=p+v*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,x=c*h,v=c*u;e[0]=p-v*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-p*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=p-v*u}else if(t.order==="XZY"){let p=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hf,t,Vf)}lookAt(t,e,i){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ki.crossVectors(i,Fn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ki.crossVectors(i,Fn)),Ki.normalize(),la.crossVectors(Fn,Ki),s[0]=Ki.x,s[4]=la.x,s[8]=Fn.x,s[1]=Ki.y,s[5]=la.y,s[9]=Fn.y,s[2]=Ki.z,s[6]=la.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],f=i[13],x=i[2],v=i[6],m=i[10],d=i[14],M=i[3],y=i[7],_=i[11],C=i[15],T=s[0],P=s[4],F=s[8],b=s[12],g=s[1],w=s[5],I=s[9],N=s[13],V=s[2],J=s[6],tt=s[10],it=s[14],q=s[3],mt=s[7],St=s[11],Dt=s[15];return r[0]=a*T+o*g+l*V+c*q,r[4]=a*P+o*w+l*J+c*mt,r[8]=a*F+o*I+l*tt+c*St,r[12]=a*b+o*N+l*it+c*Dt,r[1]=h*T+u*g+p*V+f*q,r[5]=h*P+u*w+p*J+f*mt,r[9]=h*F+u*I+p*tt+f*St,r[13]=h*b+u*N+p*it+f*Dt,r[2]=x*T+v*g+m*V+d*q,r[6]=x*P+v*w+m*J+d*mt,r[10]=x*F+v*I+m*tt+d*St,r[14]=x*b+v*N+m*it+d*Dt,r[3]=M*T+y*g+_*V+C*q,r[7]=M*P+y*w+_*J+C*mt,r[11]=M*F+y*I+_*tt+C*St,r[15]=M*b+y*N+_*it+C*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],x=t[3],v=t[7],m=t[11],d=t[15];return x*(+r*l*u-s*c*u-r*o*p+i*c*p+s*o*f-i*l*f)+v*(+e*l*f-e*c*p+r*a*p-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+d*(-s*o*h-e*l*u+e*o*p+s*a*u-i*a*p+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],x=t[12],v=t[13],m=t[14],d=t[15],M=u*m*c-v*p*c+v*l*f-o*m*f-u*l*d+o*p*d,y=x*p*c-h*m*c-x*l*f+a*m*f+h*l*d-a*p*d,_=h*v*c-x*u*c+x*o*f-a*v*f-h*o*d+a*u*d,C=x*u*l-h*v*l-x*o*p+a*v*p+h*o*m-a*u*m,T=e*M+i*y+s*_+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=M*P,t[1]=(v*p*r-u*m*r-v*s*f+i*m*f+u*s*d-i*p*d)*P,t[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*d+i*l*d)*P,t[3]=(u*l*r-o*p*r-u*s*c+i*p*c+o*s*f-i*l*f)*P,t[4]=y*P,t[5]=(h*m*r-x*p*r+x*s*f-e*m*f-h*s*d+e*p*d)*P,t[6]=(x*l*r-a*m*r-x*s*c+e*m*c+a*s*d-e*l*d)*P,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*f+e*l*f)*P,t[8]=_*P,t[9]=(x*u*r-h*v*r-x*i*f+e*v*f+h*i*d-e*u*d)*P,t[10]=(a*v*r-x*o*r+x*i*c-e*v*c-a*i*d+e*o*d)*P,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*P,t[12]=C*P,t[13]=(h*v*s-x*u*s+x*i*p-e*v*p-h*i*m+e*u*m)*P,t[14]=(x*o*s-a*v*s-x*i*l+e*v*l+a*i*m-e*o*m)*P,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*p+e*o*p)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,x=r*u,v=a*h,m=a*u,d=o*u,M=l*c,y=l*h,_=l*u,C=i.x,T=i.y,P=i.z;return s[0]=(1-(v+d))*C,s[1]=(f+_)*C,s[2]=(x-y)*C,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(p+d))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(x+y)*P,s[9]=(m-M)*P,s[10]=(1-(p+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),o=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);let c=1/r,h=1/a,u=1/o;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Pi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),f,x;if(o===Pi)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===La)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Pi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),p=(e+t)*c,f=(i+s)*h,x,v;if(o===Pi)x=(a+r)*u,v=-2*u;else if(o===La)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Bs=new Z,ii=new me,Hf=new Z(0,0,0),Vf=new Z(1,1,1),Ki=new Z,la=new Z,Fn=new Z,Oh=new me,zh=new We,dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gf=0,Bh=new Z,Hs=new We,Ai=new me,ca=new Z,Cr=new Z,Wf=new Z,Xf=new We,Hh=new Z(1,0,0),Vh=new Z(0,1,0),Gh=new Z(0,0,1),Wh={type:"added"},qf={type:"removed"},Vs={type:"childadded",child:null},Bo={type:"childremoved",child:null},An=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Z,e=new dn,i=new We,s=new Z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new pe}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(Hh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return Bh.copy(t).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ca.copy(t):ca.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Cr,ca,this.up):Ai.lookAt(ca,Cr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wh),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qf),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wh),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};An.DEFAULT_UP=new Z(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new Z,Ci=new Z,Ho=new Z,Ri=new Z,Gs=new Z,Ws=new Z,Xh=new Z,Vo=new Z,Go=new Z,Wo=new Z,Xo=new Te,qo=new Te,Yo=new Te,ws=class n{constructor(t=new Z,e=new Z,i=new Z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){si.subVectors(s,e),Ci.subVectors(i,e),Ho.subVectors(t,e);let a=si.dot(si),o=si.dot(Ci),l=si.dot(Ho),c=Ci.dot(Ci),h=Ci.dot(Ho),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,x=(a*h-o*l)*p;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Xo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),Xo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,i),Yo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xo,r.x),a.addScaledVector(qo,r.y),a.addScaledVector(Yo,r.z),a}static isFrontFacing(t,e,i,s){return si.subVectors(i,e),Ci.subVectors(t,e),si.cross(Ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),si.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,i),Ws.subVectors(r,i),Vo.subVectors(t,i);let l=Gs.dot(Vo),c=Ws.dot(Vo);if(l<=0&&c<=0)return e.copy(i);Go.subVectors(t,s);let h=Gs.dot(Go),u=Ws.dot(Go);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Gs,a);Wo.subVectors(t,r);let f=Gs.dot(Wo),x=Ws.dot(Wo);if(x>=0&&f<=x)return e.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Ws,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Xh.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Xh,o);let d=1/(m+v+p);return a=v*d,o=p*d,e.copy(i).addScaledVector(Gs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Zo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=Df(t,1),e=Pn(e,0,1),i=Pn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Zo(a,r,t+1/3),this.g=Zo(a,r,t),this.b=Zo(a,r,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Jn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jn){let i=Vu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jn){return Ee.fromWorkingColorSpace(vn.copy(this),t),Math.round(Pn(vn.r*255,0,255))*65536+Math.round(Pn(vn.g*255,0,255))*256+Math.round(Pn(vn.b*255,0,255))}getHexString(t=Jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(vn.copy(this),e);let i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Jn){Ee.fromWorkingColorSpace(vn.copy(this),t);let e=vn.r,i=vn.g,s=vn.b;return t!==Jn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(ha);let i=Po(ji.h,ha.h,e),s=Po(ji.s,ha.s,e),r=Po(ji.l,ha.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ut;Ut.NAMES=Vu;var Yf=0,ss=class extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Hr(),this.name="",this.blending=Ks,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=Nr,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(i.blending=this.blending),this.side!==ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==al&&(i.blendSrc=this.blendSrc),this.blendDst!==Nr&&(i.blendDst=this.blendDst),this.blendEquation!==bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rs=class extends ss{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new Z,ua=new ve,Bn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Er(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=In(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Er(e,this.array)),e}setX(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Er(e,this.array)),e}setY(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Er(e,this.array)),e}setZ(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Er(e,this.array)),e}setW(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array),s=In(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array),s=In(s,this.array),r=In(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rh&&(t.usage=this.usage),t}};var Na=class extends Bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fa=class extends Bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ze=class extends Bn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zf=0,$n=new me,$o=new An,Xs=new Z,On=new Ui,Rr=new Ui,on=new Z,Vn=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?Fa:Na)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,i){return $n.makeTranslation(t,e,i),this.applyMatrix4($n),this}scale(t,e,i){return $n.makeScale(t,e,i),this.applyMatrix4($n),this}lookAt(t){return $o.lookAt(t),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ze(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(On.min,Rr.min),On.expandByPoint(on),on.addVectors(On.max,Rr.max),On.expandByPoint(on)):(On.expandByPoint(Rr.min),On.expandByPoint(Rr.max))}On.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),on.add(Xs)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<i.count;F++)o[F]=new Z,l[F]=new Z;let c=new Z,h=new Z,u=new Z,p=new ve,f=new ve,x=new ve,v=new Z,m=new Z;function d(F,b,g){c.fromBufferAttribute(i,F),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,g),p.fromBufferAttribute(r,F),f.fromBufferAttribute(r,b),x.fromBufferAttribute(r,g),h.sub(c),u.sub(c),f.sub(p),x.sub(p);let w=1/(f.x*x.y-x.x*f.y);isFinite(w)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(w),o[F].add(v),o[b].add(v),o[g].add(v),l[F].add(m),l[b].add(m),l[g].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let F=0,b=M.length;F<b;++F){let g=M[F],w=g.start,I=g.count;for(let N=w,V=w+I;N<V;N+=3)d(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new Z,_=new Z,C=new Z,T=new Z;function P(F){C.fromBufferAttribute(s,F),T.copy(C);let b=o[F];y.copy(b),y.sub(C.multiplyScalar(C.dot(b))).normalize(),_.crossVectors(T,b);let w=_.dot(l[F])<0?-1:1;a.setXYZW(F,y.x,y.y,y.z,w)}for(let F=0,b=M.length;F<b;++F){let g=M[F],w=g.start,I=g.count;for(let N=w,V=w+I;N<V;N+=3)P(t.getX(N+0)),P(t.getX(N+1)),P(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,c=new Z,h=new Z,u=new Z;if(t)for(let p=0,f=t.count;p<f;p+=3){let x=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let d=0;d<h;d++)p[x++]=c[f++]}return new Bn(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qh=new me,xs=new Ua,fa=new Ts,Yh=new Z,da=new Z,pa=new Z,ma=new Z,Jo=new Z,ga=new Z,Zh=new Z,xa=new Z,_e=class extends An{constructor(t=new Vn,e=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Jo.fromBufferAttribute(u,t),a?ga.addScaledVector(Jo,h):ga.addScaledVector(Jo.sub(e),h))}e.add(ga)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(fa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(fa,Yh)===null||xs.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&(qh.copy(r).invert(),xs.copy(t.ray).applyMatrix4(qh),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=p.length;x<v;x++){let m=p[x],d=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,C=y;_<C;_+=3){let T=o.getX(_),P=o.getX(_+1),F=o.getX(_+2);s=va(this,d,t,i,c,h,u,T,P,F),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=x,d=v;m<d;m+=3){let M=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=va(this,a,t,i,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=p.length;x<v;x++){let m=p[x],d=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,C=y;_<C;_+=3){let T=_,P=_+1,F=_+2;s=va(this,d,t,i,c,h,u,T,P,F),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=x,d=v;m<d;m+=3){let M=m,y=m+1,_=m+2;s=va(this,a,t,i,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $f(n,t,e,i,s,r,a,o){let l;if(t.side===nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ns,o),l===null)return null;xa.copy(o),xa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xa);return c<e.near||c>e.far?null:{distance:c,point:xa.clone(),object:n}}function va(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,da),n.getVertexPosition(l,pa),n.getVertexPosition(c,ma);let h=$f(n,t,e,i,da,pa,ma,Zh);if(h){let u=new Z;ws.getBarycoord(Zh,da,pa,ma,u),s&&(h.uv=ws.getInterpolatedAttribute(s,o,l,c,u,new ve)),r&&(h.uv1=ws.getInterpolatedAttribute(r,o,l,c,u,new ve)),a&&(h.normal=ws.getInterpolatedAttribute(a,o,l,c,u,new Z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new Z,materialIndex:0};ws.getNormal(da,pa,ma,p.normal),h.face=p,h.barycoord=u}return h}var As=class n extends Vn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2));function x(v,m,d,M,y,_,C,T,P,F,b){let g=_/P,w=C/F,I=_/2,N=C/2,V=T/2,J=P+1,tt=F+1,it=0,q=0,mt=new Z;for(let St=0;St<tt;St++){let Dt=St*w-N;for(let te=0;te<J;te++){let re=te*g-I;mt[v]=re*M,mt[m]=Dt*y,mt[d]=V,c.push(mt.x,mt.y,mt.z),mt[v]=0,mt[m]=0,mt[d]=T>0?1:-1,h.push(mt.x,mt.y,mt.z),u.push(te/P),u.push(1-St/F),it+=1}}for(let St=0;St<F;St++)for(let Dt=0;Dt<P;Dt++){let te=p+Dt+J*St,re=p+Dt+J*(St+1),ct=p+(Dt+1)+J*(St+1),_t=p+(Dt+1)+J*St;l.push(te,re,_t),l.push(re,ct,_t),q+=6}o.addGroup(f,q,b),f+=q,p+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Sn(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function Jf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var Kf={clone:lr,merge:Sn},jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends ss{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},cr=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new Z,$h=new ve,Jh=new ve,ln=class extends cr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wl*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Jh),e.subVectors(Jh,$h)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Io*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Ys=1,Zl=class extends An{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(qs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new ln(qs,Ys,t,e);r.layers=this.layers,this.add(r);let a=new ln(qs,Ys,t,e);a.layers=this.layers,this.add(a);let o=new ln(qs,Ys,t,e);o.layers=this.layers,this.add(o);let l=new ln(qs,Ys,t,e);l.layers=this.layers,this.add(l);let c=new ln(qs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Oa=class extends Hn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:nr,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$l=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new As(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:es});r.uniforms.tEquirect.value=e;let a=new _e(s,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=fn),new Zl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ko=new Z,td=new Z,ed=new pe,ri=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ko.subVectors(i,e).cross(td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ko),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ed.getNormalMatrix(t),s=this.coplanarPoint(Ko).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Ts,ya=new Z,zr=class{constructor(t=new ri,e=new ri,i=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],f=s[8],x=s[9],v=s[10],m=s[11],d=s[12],M=s[13],y=s[14],_=s[15];if(i[0].setComponents(l-r,p-c,m-f,_-d).normalize(),i[1].setComponents(l+r,p+c,m+f,_+d).normalize(),i[2].setComponents(l+a,p+h,m+x,_+M).normalize(),i[3].setComponents(l-a,p-h,m-x,_-M).normalize(),i[4].setComponents(l-o,p-u,m-v,_-y).normalize(),e===Pi)i[5].setComponents(l+o,p+u,m+v,_+y).normalize();else if(e===La)i[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function nd(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let p=0;for(let f=1;f<u.length;f++){let x=u[p],v=u[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++p,u[p]=v)}u.length=p+1;for(let f=0,x=u.length;f<x;f++){let v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ni=class n extends Vn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,f=[],x=[],v=[],m=[];for(let d=0;d<h;d++){let M=d*p-a;for(let y=0;y<c;y++){let _=y*u-r;x.push(_,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let y=M+c*d,_=M+c*(d+1),C=M+1+c*(d+1),T=M+1+c*d;f.push(y,_,T),f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new ze(x,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,xd=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zd=`uniform bool receiveShadow;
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
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`struct PhysicalMaterial {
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
}`,hm=`#define DISTANCE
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
}`,um=`#define DISTANCE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,xm=`uniform vec3 diffuse;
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
}`,vm=`#define LAMBERT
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
}`,ym=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,bm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Sm=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Rm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,km=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:ad,alphatest_fragment:od,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:fd,begin_vertex:dd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:xd,clipping_planes_fragment:vd,clipping_planes_pars_fragment:yd,clipping_planes_pars_vertex:_d,clipping_planes_vertex:Md,color_fragment:bd,color_pars_fragment:wd,color_pars_vertex:Sd,color_vertex:Ed,common:Td,cube_uv_reflection_fragment:Ad,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Rd,displacementmap_vertex:Id,emissivemap_fragment:Pd,emissivemap_pars_fragment:Ld,colorspace_fragment:Dd,colorspace_pars_fragment:kd,envmap_fragment:Ud,envmap_common_pars_fragment:Nd,envmap_pars_fragment:Fd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:$d,envmap_vertex:zd,fog_vertex:Bd,fog_pars_vertex:Hd,fog_fragment:Vd,fog_pars_fragment:Gd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Xd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:Yd,lights_pars_begin:Zd,lights_toon_fragment:Jd,lights_toon_pars_fragment:Kd,lights_phong_fragment:jd,lights_phong_pars_fragment:Qd,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:fp,metalnessmap_fragment:dp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:xp,morphtarget_pars_vertex:vp,morphtarget_vertex:yp,normal_fragment_begin:_p,normal_fragment_maps:Mp,normal_pars_fragment:bp,normal_pars_vertex:wp,normal_vertex:Sp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Rp,opaque_fragment:Ip,packing:Pp,premultiplied_alpha_fragment:Lp,project_vertex:Dp,dithering_fragment:kp,dithering_pars_fragment:Up,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Op,shadowmap_pars_vertex:zp,shadowmap_vertex:Bp,shadowmask_pars_fragment:Hp,skinbase_vertex:Vp,skinning_pars_vertex:Gp,skinning_vertex:Wp,skinnormal_vertex:Xp,specularmap_fragment:qp,specularmap_pars_fragment:Yp,tonemapping_fragment:Zp,tonemapping_pars_fragment:$p,transmission_fragment:Jp,transmission_pars_fragment:Kp,uv_pars_fragment:jp,uv_pars_vertex:Qp,uv_vertex:tm,worldpos_vertex:em,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:am,cube_frag:om,depth_vert:lm,depth_frag:cm,distanceRGBA_vert:hm,distanceRGBA_frag:um,equirect_vert:fm,equirect_frag:dm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:xm,meshlambert_vert:vm,meshlambert_frag:ym,meshmatcap_vert:_m,meshmatcap_frag:Mm,meshnormal_vert:bm,meshnormal_frag:wm,meshphong_vert:Sm,meshphong_frag:Em,meshphysical_vert:Tm,meshphysical_frag:Am,meshtoon_vert:Cm,meshtoon_frag:Rm,points_vert:Im,points_frag:Pm,shadow_vert:Lm,shadow_frag:Dm,sprite_vert:km,sprite_frag:Um},kt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},gi={basic:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Sn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Sn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Sn([kt.points,kt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Sn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Sn([kt.common,kt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Sn([kt.sprite,kt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:Sn([kt.common,kt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:Sn([kt.lights,kt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};gi.physical={uniforms:Sn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var _a={r:0,b:0,g:0},ys=new dn,Nm=new me;function Fm(n,t,e,i,s,r,a){let o=new Ut(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function x(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1,_=x(M);_===null?d(o,l):_&&_.isColor&&(d(_,1),y=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,y){let _=x(y);_&&(_.isCubeTexture||_.mapping===Ka)?(h===void 0&&(h=new _e(new As(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:lr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(y.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(ys)),h.material.toneMapped=Ee.getTransfer(_.colorSpace)!==Ue,(u!==_||p!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new _e(new Ni(2,2),new je({name:"BackgroundMaterial",uniforms:lr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(_.colorSpace)!==Ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,y){M.getRGB(_a,Gu(n)),i.buffers.color.setClear(_a.r,_a.g,_a.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(o,l)},render:v,addToRenderList:m}}function Om(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(g,w,I,N,V){let J=!1,tt=u(N,I,w);r!==tt&&(r=tt,c(r.object)),J=f(g,N,I,V),J&&x(g,N,I,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(g,w,I,N),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(g){return n.bindVertexArray(g)}function h(g){return n.deleteVertexArray(g)}function u(g,w,I){let N=I.wireframe===!0,V=i[g.id];V===void 0&&(V={},i[g.id]=V);let J=V[w.id];J===void 0&&(J={},V[w.id]=J);let tt=J[N];return tt===void 0&&(tt=p(l()),J[N]=tt),tt}function p(g){let w=[],I=[],N=[];for(let V=0;V<e;V++)w[V]=0,I[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:N,object:g,attributes:{},index:null}}function f(g,w,I,N){let V=r.attributes,J=w.attributes,tt=0,it=I.getAttributes();for(let q in it)if(it[q].location>=0){let St=V[q],Dt=J[q];if(Dt===void 0&&(q==="instanceMatrix"&&g.instanceMatrix&&(Dt=g.instanceMatrix),q==="instanceColor"&&g.instanceColor&&(Dt=g.instanceColor)),St===void 0||St.attribute!==Dt||Dt&&St.data!==Dt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==N}function x(g,w,I,N){let V={},J=w.attributes,tt=0,it=I.getAttributes();for(let q in it)if(it[q].location>=0){let St=J[q];St===void 0&&(q==="instanceMatrix"&&g.instanceMatrix&&(St=g.instanceMatrix),q==="instanceColor"&&g.instanceColor&&(St=g.instanceColor));let Dt={};Dt.attribute=St,St&&St.data&&(Dt.data=St.data),V[q]=Dt,tt++}r.attributes=V,r.attributesNum=tt,r.index=N}function v(){let g=r.newAttributes;for(let w=0,I=g.length;w<I;w++)g[w]=0}function m(g){d(g,0)}function d(g,w){let I=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;I[g]=1,N[g]===0&&(n.enableVertexAttribArray(g),N[g]=1),V[g]!==w&&(n.vertexAttribDivisor(g,w),V[g]=w)}function M(){let g=r.newAttributes,w=r.enabledAttributes;for(let I=0,N=w.length;I<N;I++)w[I]!==g[I]&&(n.disableVertexAttribArray(I),w[I]=0)}function y(g,w,I,N,V,J,tt){tt===!0?n.vertexAttribIPointer(g,w,I,V,J):n.vertexAttribPointer(g,w,I,N,V,J)}function _(g,w,I,N){v();let V=N.attributes,J=I.getAttributes(),tt=w.defaultAttributeValues;for(let it in J){let q=J[it];if(q.location>=0){let mt=V[it];if(mt===void 0&&(it==="instanceMatrix"&&g.instanceMatrix&&(mt=g.instanceMatrix),it==="instanceColor"&&g.instanceColor&&(mt=g.instanceColor)),mt!==void 0){let St=mt.normalized,Dt=mt.itemSize,te=t.get(mt);if(te===void 0)continue;let re=te.buffer,ct=te.type,_t=te.bytesPerElement,Ot=ct===n.INT||ct===n.UNSIGNED_INT||mt.gpuType===Sc;if(mt.isInterleavedBufferAttribute){let At=mt.data,jt=At.stride,Ht=mt.offset;if(At.isInstancedInterleavedBuffer){for(let fe=0;fe<q.locationSize;fe++)d(q.location+fe,At.meshPerAttribute);g.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let fe=0;fe<q.locationSize;fe++)m(q.location+fe);n.bindBuffer(n.ARRAY_BUFFER,re);for(let fe=0;fe<q.locationSize;fe++)y(q.location+fe,Dt/q.locationSize,ct,St,jt*_t,(Ht+Dt/q.locationSize*fe)*_t,Ot)}else{if(mt.isInstancedBufferAttribute){for(let At=0;At<q.locationSize;At++)d(q.location+At,mt.meshPerAttribute);g.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let At=0;At<q.locationSize;At++)m(q.location+At);n.bindBuffer(n.ARRAY_BUFFER,re);for(let At=0;At<q.locationSize;At++)y(q.location+At,Dt/q.locationSize,ct,St,Dt*_t,Dt/q.locationSize*At*_t,Ot)}}else if(tt!==void 0){let St=tt[it];if(St!==void 0)switch(St.length){case 2:n.vertexAttrib2fv(q.location,St);break;case 3:n.vertexAttrib3fv(q.location,St);break;case 4:n.vertexAttrib4fv(q.location,St);break;default:n.vertexAttrib1fv(q.location,St)}}}}M()}function C(){F();for(let g in i){let w=i[g];for(let I in w){let N=w[I];for(let V in N)h(N[V].object),delete N[V];delete w[I]}delete i[g]}}function T(g){if(i[g.id]===void 0)return;let w=i[g.id];for(let I in w){let N=w[I];for(let V in N)h(N[V].object),delete N[V];delete w[I]}delete i[g.id]}function P(g){for(let w in i){let I=i[w];if(I[g.id]===void 0)continue;let N=I[g.id];for(let V in N)h(N[V].object),delete N[V];delete I[g.id]}}function F(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function zm(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,i,1)}function l(c,h,u,p){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],h[x],p[x]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*p[v];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==En&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let F=P===Ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Di&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==vi&&!F)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:C,maxSamples:T}}function Hm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ri,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||i!==0||s;return s=p,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,y=M*4,_=d.clippingState||null;l.value=_,_=h(x,p,y,f);for(let C=0;C!==y;++C)_[C]=e[C];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let d=f+v*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=f;y!==v;++y,_+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Vm(n){let t=new WeakMap;function e(a,o){return o===pl?a.mapping=nr:o===ml&&(a.mapping=ir),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===pl||o===ml)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new $l(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var za=class extends cr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Js=4,Kh=[.125,.215,.35,.446,.526,.582],Ss=20,jo=new za,jh=new Ut,Qo=null,tl=0,el=0,nl=!1,Ms=(1+Math.sqrt(5))/2,Zs=1/Ms,Qh=[new Z(-Ms,Zs,0),new Z(Ms,Zs,0),new Z(-Zs,0,Ms),new Z(Zs,0,Ms),new Z(0,Ms,-Zs),new Z(0,Ms,Zs),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],hr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Qo=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,tl,el),this._renderer.xr.enabled=nl,t.scissorTest=!1,Ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Ps,format:En,colorSpace:pr,depthBuffer:!1},s=tu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gm(r)),this._blurMaterial=Wm(r,t,e)}return s}_compileMaterial(t){let e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,jo)}_sceneToCubeUV(t,e,i,s){let o=new ln(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(jh),h.toneMapping=oi,h.autoClear=!1;let f=new rs({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),x=new _e(new As,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(jh),v=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):M===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let y=this._cubeSize;Ma(s,M*y,d>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===nr||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new _e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ma(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,jo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qh[(s-r-1)%Qh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _e(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ss-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):Ss;m>Ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ss}`);let d=[],M=0;for(let P=0;P<Ss;++P){let F=P/v,b=Math.exp(-F*F/2);d.push(b),P===0?M+=b:P<m&&(M+=2*b)}for(let P=0;P<d.length;P++)d[P]=d[P]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:y}=this;p.dTheta.value=x,p.mipInt.value=y-i;let _=this._sizeLods[s],C=3*_*(s>y-Js?s-y+Js:0),T=4*(this._cubeSize-_);Ma(e,C,T,3*_,2*_),l.setRenderTarget(e),l.render(u,jo)}};function Gm(n){let t=[],e=[],i=[],s=n,r=n-Js+1+Kh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Js?l=Kh[a-n+Js-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,v=3,m=2,d=1,M=new Float32Array(v*x*f),y=new Float32Array(m*x*f),_=new Float32Array(d*x*f);for(let T=0;T<f;T++){let P=T%3*2/3-1,F=T>2?0:-1,b=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];M.set(b,v*x*T),y.set(p,m*x*T);let g=[T,T,T,T,T,T];_.set(g,d*x*T)}let C=new Vn;C.setAttribute("position",new Bn(M,v)),C.setAttribute("uv",new Bn(y,m)),C.setAttribute("faceIndex",new Bn(_,d)),t.push(C),s>Js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function tu(n,t,e){let i=new Tn(n,t,e);return i.texture.mapping=Ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ma(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Wm(n,t,e){let i=new Float32Array(Ss),s=new Z(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function eu(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function nu(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function Xm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===pl||l===ml,h=l===nr||l===ir;if(c||h){let u=t.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new hr(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new hr(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function qm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ym(n,t,e,i){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);for(let x in p.morphAttributes){let v=p.morphAttributes[x];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let x in p)t.update(p[x],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let v=f[x];for(let m=0,d=v.length;m<d;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){let p=[],f=u.index,x=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let y=0,_=M.length;y<_;y+=3){let C=M[y+0],T=M[y+1],P=M[y+2];p.push(C,T,T,P,P,C)}}else if(x!==void 0){let M=x.array;v=x.version;for(let y=0,_=M.length/3-1;y<_;y+=3){let C=y+0,T=y+1,P=y+2;p.push(C,T,T,P,P,C)}}else return;let m=new(Hu(p)?Fa:Na)(p,1);m.version=v;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Zm(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*a),e.update(f,i,1)}function c(p,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,p*a,x),e.update(f,i,x))}function h(p,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,x);let m=0;for(let d=0;d<x;d++)m+=f[d];e.update(m,i,1)}function u(p,f,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,f[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,p,0,v,0,x);let d=0;for(let M=0;M<x;M++)d+=f[M]*v[M];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $m(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Jm(n,t,e){let i=new WeakMap,s=new Te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==u){let b=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;f===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*C*4*u),P=new or(T,_,C,u);P.type=vi,P.needsUpdate=!0;let F=y*4;for(let g=0;g<u;g++){let w=m[g],I=d[g],N=M[g],V=_*C*4*g;for(let J=0;J<w.count;J++){let tt=J*F;f===!0&&(s.fromBufferAttribute(w,J),T[V+tt+0]=s.x,T[V+tt+1]=s.y,T[V+tt+2]=s.z,T[V+tt+3]=0),x===!0&&(s.fromBufferAttribute(I,J),T[V+tt+4]=s.x,T[V+tt+5]=s.y,T[V+tt+6]=s.z,T[V+tt+7]=0),v===!0&&(s.fromBufferAttribute(N,J),T[V+tt+8]=s.x,T[V+tt+9]=s.y,T[V+tt+10]=s.z,T[V+tt+11]=N.itemSize===4?s.w:1)}}p={count:u,texture:P,size:new ve(_,C)},i.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Km(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ur=class extends Hn{constructor(t,e,i,s,r,a,o,l,c,h=js){if(h!==js&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===js&&(i=ki),i===void 0&&h===ar&&(i=rr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:zn,this.minFilter=l!==void 0?l:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xu=new Hn,iu=new ur(1,1),qu=new or,Yu=new Yl,Zu=new Oa,su=[],ru=[],au=new Float32Array(16),ou=new Float32Array(9),lu=new Float32Array(4);function mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qa(n,t){let e=ru[t];e===void 0&&(e=new Int32Array(t),ru[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function ng(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;lu.set(i),n.uniformMatrix2fv(this.addr,!1,lu),rn(e,i)}}function ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;ou.set(i),n.uniformMatrix3fv(this.addr,!1,ou),rn(e,i)}}function sg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;au.set(i),n.uniformMatrix4fv(this.addr,!1,au),rn(e,i)}}function rg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function cg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function dg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(iu.compareFunction=Bu,r=iu):r=Xu,e.setTexture2D(t||r,s)}function pg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yu,s)}function mg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Zu,s)}function gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||qu,s)}function xg(n){switch(n){case 5126:return jm;case 35664:return Qm;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function vg(n,t){n.uniform1fv(this.addr,t)}function yg(n,t){let e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function _g(n,t){let e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function Mg(n,t){let e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function bg(n,t){let e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function wg(n,t){let e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Sg(n,t){let e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Eg(n,t){n.uniform1iv(this.addr,t)}function Tg(n,t){n.uniform2iv(this.addr,t)}function Ag(n,t){n.uniform3iv(this.addr,t)}function Cg(n,t){n.uniform4iv(this.addr,t)}function Rg(n,t){n.uniform1uiv(this.addr,t)}function Ig(n,t){n.uniform2uiv(this.addr,t)}function Pg(n,t){n.uniform3uiv(this.addr,t)}function Lg(n,t){n.uniform4uiv(this.addr,t)}function Dg(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Xu,r[a])}function kg(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yu,r[a])}function Ug(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Zu,r[a])}function Ng(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qu,r[a])}function Fg(n){switch(n){case 5126:return vg;case 35664:return yg;case 35665:return _g;case 35666:return Mg;case 35674:return bg;case 35675:return wg;case 35676:return Sg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Ig;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}var Jl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xg(e.type)}},Kl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}},jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},il=/(\w+)(\])?(\[|\.)?/g;function cu(n,t){n.seq.push(t),n.map[t.id]=t}function Og(n,t,e){let i=n.name,s=i.length;for(il.lastIndex=0;;){let r=il.exec(i),a=il.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cu(e,c===void 0?new Jl(o,n,t):new Kl(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new jl(o),cu(e,u)),e=u}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Og(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function hu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var zg=37297,Bg=0;function Hg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var uu=new pe;function Vg(n){Ee._getMatrix(uu,Ee.workingColorSpace,n);let t=`mat3( ${uu.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case ja:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hg(n.getShaderSource(t),a)}else return s}function Gg(n,t){let e=Vg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wg(n,t){let e;switch(t){case gf:e="Linear";break;case xf:e="Reinhard";break;case vf:e="Cineon";break;case yf:e="ACESFilmic";break;case _f:e="AgX";break;case Mf:e="Neutral";break;case wc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ba=new Z;function Xg(){Ee.getLuminanceCoefficients(ba);let n=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function Yg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function kr(n){return n!==""}function du(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(n){return n.replace($g,Kg)}var Jg=new Map;function Kg(n,t){let e=ue[t];if(e===void 0){let i=Jg.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}var jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(n){return n.replace(jg,Qg)}function Qg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function t1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===J0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function e1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case nr:case ir:t="ENVMAP_TYPE_CUBE";break;case Ka:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ir&&(t="ENVMAP_MODE_REFRACTION"),t}function i1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bc:t="ENVMAP_BLENDING_MULTIPLY";break;case pf:t="ENVMAP_BLENDING_MIX";break;case mf:t="ENVMAP_BLENDING_ADD";break}return t}function s1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function r1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=t1(e),c=e1(e),h=n1(e),u=i1(e),p=s1(e),f=qg(e),x=Yg(r),v=s.createProgram(),m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(kr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(kr).join(`
`),d.length>0&&(d+=`
`)):(m=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),d=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?ue.tonemapping_pars_fragment:"",e.toneMapping!==oi?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Gg("linearToOutputTexel",e.outputColorSpace),Xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),a=Ql(a),a=du(a,e),a=pu(a,e),o=Ql(o),o=du(o,e),o=pu(o,e),a=mu(a),o=mu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=M+m+a,_=M+d+o,C=hu(s,s.VERTEX_SHADER,y),T=hu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,C),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(w){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(C).trim(),V=s.getShaderInfoLog(T).trim(),J=!0,tt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,C,T);else{let it=fu(s,C,"vertex"),q=fu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+it+`
`+q)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||V==="")&&(tt=!1);tt&&(w.diagnostics={runnable:J,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:d}})}s.deleteShader(C),s.deleteShader(T),F=new tr(s,v),b=Zg(s,v)}let F;this.getUniforms=function(){return F===void 0&&P(this),F};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(v,zg)),g},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}var a1=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ec(t),e.set(t,i)),i}},ec=class{constructor(t){this.id=a1++,this.code=t,this.usedTimes=0}};function o1(n,t,e,i,s,r,a){let o=new Or,l=new tc,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,g,w,I,N){let V=I.fog,J=N.geometry,tt=b.isMeshStandardMaterial?I.environment:null,it=(b.isMeshStandardMaterial?e:t).get(b.envMap||tt),q=it&&it.mapping===Ka?it.image.height:null,mt=x[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let St=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Dt=St!==void 0?St.length:0,te=0;J.morphAttributes.position!==void 0&&(te=1),J.morphAttributes.normal!==void 0&&(te=2),J.morphAttributes.color!==void 0&&(te=3);let re,ct,_t,Ot;if(mt){let rt=gi[mt];re=rt.vertexShader,ct=rt.fragmentShader}else re=b.vertexShader,ct=b.fragmentShader,l.update(b),_t=l.getVertexShaderID(b),Ot=l.getFragmentShaderID(b);let At=n.getRenderTarget(),jt=n.state.buffers.depth.getReversed(),Ht=N.isInstancedMesh===!0,fe=N.isBatchedMesh===!0,de=!!b.map,oe=!!b.matcap,Pe=!!it,X=!!b.aoMap,ge=!!b.lightMap,Vt=!!b.bumpMap,ae=!!b.normalMap,Gt=!!b.displacementMap,ye=!!b.emissiveMap,Yt=!!b.metalnessMap,D=!!b.roughnessMap,E=b.anisotropy>0,et=b.clearcoat>0,ut=b.dispersion>0,U=b.iridescence>0,z=b.sheen>0,st=b.transmission>0,ht=E&&!!b.anisotropyMap,pt=et&&!!b.clearcoatMap,bt=et&&!!b.clearcoatNormalMap,lt=et&&!!b.clearcoatRoughnessMap,Ct=U&&!!b.iridescenceMap,Nt=U&&!!b.iridescenceThicknessMap,Xt=z&&!!b.sheenColorMap,Rt=z&&!!b.sheenRoughnessMap,he=!!b.specularMap,le=!!b.specularColorMap,Se=!!b.specularIntensityMap,W=st&&!!b.transmissionMap,R=st&&!!b.thicknessMap,A=!!b.gradientMap,k=!!b.alphaMap,$=b.alphaTest>0,at=!!b.alphaHash,Q=!!b.extensions,gt=oi;b.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(gt=n.toneMapping);let Wt={shaderID:mt,shaderType:b.type,shaderName:b.name,vertexShader:re,fragmentShader:ct,defines:b.defines,customVertexShaderID:_t,customFragmentShaderID:Ot,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:fe,batchingColor:fe&&N._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&N.instanceColor!==null,instancingMorph:Ht&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:pr,alphaToCoverage:!!b.alphaToCoverage,map:de,matcap:oe,envMap:Pe,envMapMode:Pe&&it.mapping,envMapCubeUVHeight:q,aoMap:X,lightMap:ge,bumpMap:Vt,normalMap:ae,displacementMap:p&&Gt,emissiveMap:ye,normalMapObjectSpace:ae&&b.normalMapType===Ef,normalMapTangentSpace:ae&&b.normalMapType===Pc,metalnessMap:Yt,roughnessMap:D,anisotropy:E,anisotropyMap:ht,clearcoat:et,clearcoatMap:pt,clearcoatNormalMap:bt,clearcoatRoughnessMap:lt,dispersion:ut,iridescence:U,iridescenceMap:Ct,iridescenceThicknessMap:Nt,sheen:z,sheenColorMap:Xt,sheenRoughnessMap:Rt,specularMap:he,specularColorMap:le,specularIntensityMap:Se,transmission:st,transmissionMap:W,thicknessMap:R,gradientMap:A,opaque:b.transparent===!1&&b.blending===Ks&&b.alphaToCoverage===!1,alphaMap:k,alphaTest:$,alphaHash:at,combine:b.combine,mapUv:de&&v(b.map.channel),aoMapUv:X&&v(b.aoMap.channel),lightMapUv:ge&&v(b.lightMap.channel),bumpMapUv:Vt&&v(b.bumpMap.channel),normalMapUv:ae&&v(b.normalMap.channel),displacementMapUv:Gt&&v(b.displacementMap.channel),emissiveMapUv:ye&&v(b.emissiveMap.channel),metalnessMapUv:Yt&&v(b.metalnessMap.channel),roughnessMapUv:D&&v(b.roughnessMap.channel),anisotropyMapUv:ht&&v(b.anisotropyMap.channel),clearcoatMapUv:pt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:bt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(b.sheenRoughnessMap.channel),specularMapUv:he&&v(b.specularMap.channel),specularColorMapUv:le&&v(b.specularColorMap.channel),specularIntensityMapUv:Se&&v(b.specularIntensityMap.channel),transmissionMapUv:W&&v(b.transmissionMap.channel),thicknessMapUv:R&&v(b.thicknessMap.channel),alphaMapUv:k&&v(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ae||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!J.attributes.uv&&(de||k),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:jt,skinning:N.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:te,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:de&&b.map.isVideoTexture===!0&&Ee.getTransfer(b.map.colorSpace)===Ue,decodeVideoTextureEmissive:ye&&b.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(b.emissiveMap.colorSpace)===Ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ai,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Q&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&b.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function d(b){let g=[];if(b.shaderID?g.push(b.shaderID):(g.push(b.customVertexShaderID),g.push(b.customFragmentShaderID)),b.defines!==void 0)for(let w in b.defines)g.push(w),g.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(M(g,b),y(g,b),g.push(n.outputColorSpace)),g.push(b.customProgramCacheKey),g.join()}function M(b,g){b.push(g.precision),b.push(g.outputColorSpace),b.push(g.envMapMode),b.push(g.envMapCubeUVHeight),b.push(g.mapUv),b.push(g.alphaMapUv),b.push(g.lightMapUv),b.push(g.aoMapUv),b.push(g.bumpMapUv),b.push(g.normalMapUv),b.push(g.displacementMapUv),b.push(g.emissiveMapUv),b.push(g.metalnessMapUv),b.push(g.roughnessMapUv),b.push(g.anisotropyMapUv),b.push(g.clearcoatMapUv),b.push(g.clearcoatNormalMapUv),b.push(g.clearcoatRoughnessMapUv),b.push(g.iridescenceMapUv),b.push(g.iridescenceThicknessMapUv),b.push(g.sheenColorMapUv),b.push(g.sheenRoughnessMapUv),b.push(g.specularMapUv),b.push(g.specularColorMapUv),b.push(g.specularIntensityMapUv),b.push(g.transmissionMapUv),b.push(g.thicknessMapUv),b.push(g.combine),b.push(g.fogExp2),b.push(g.sizeAttenuation),b.push(g.morphTargetsCount),b.push(g.morphAttributeCount),b.push(g.numDirLights),b.push(g.numPointLights),b.push(g.numSpotLights),b.push(g.numSpotLightMaps),b.push(g.numHemiLights),b.push(g.numRectAreaLights),b.push(g.numDirLightShadows),b.push(g.numPointLightShadows),b.push(g.numSpotLightShadows),b.push(g.numSpotLightShadowsWithMaps),b.push(g.numLightProbes),b.push(g.shadowMapType),b.push(g.toneMapping),b.push(g.numClippingPlanes),b.push(g.numClipIntersection),b.push(g.depthPacking)}function y(b,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let g=x[b.type],w;if(g){let I=gi[g];w=Kf.clone(I.uniforms)}else w=b.uniforms;return w}function C(b,g){let w;for(let I=0,N=h.length;I<N;I++){let V=h[I];if(V.cacheKey===g){w=V,++w.usedTimes;break}}return w===void 0&&(w=new r1(n,g,b,r),h.push(w)),w}function T(b){if(--b.usedTimes===0){let g=h.indexOf(b);h[g]=h[h.length-1],h.pop(),b.destroy()}}function P(b){l.remove(b)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:C,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:F}}function l1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function c1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,p,f,x,v,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function o(u,p,f,x,v,m){let d=a(u,p,f,x,v,m);f.transmission>0?i.push(d):f.transparent===!0?s.push(d):e.push(d)}function l(u,p,f,x,v,m){let d=a(u,p,f,x,v,m);f.transmission>0?i.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||c1),i.length>1&&i.sort(p||xu),s.length>1&&s.sort(p||xu)}function h(){for(let u=t,p=n.length;u<p;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function h1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new vu,n.set(i,[a])):s>=r.length?(a=new vu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function u1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new Ut};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[t.id]=e,e}}}function f1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var d1=0;function p1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function m1(n){let t=new u1,e=f1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);let s=new Z,r=new me,a=new me;function o(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,x=0,v=0,m=0,d=0,M=0,y=0,_=0,C=0,T=0,P=0;c.sort(p1);for(let b=0,g=c.length;b<g;b++){let w=c[b],I=w.color,N=w.intensity,V=w.distance,J=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=I.r*N,u+=I.g*N,p+=I.b*N;else if(w.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(w.sh.coefficients[tt],N);P++}else if(w.isDirectionalLight){let tt=t.get(w);if(tt.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let it=w.shadow,q=e.get(w);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=J,i.directionalShadowMatrix[f]=w.shadow.matrix,M++}i.directional[f]=tt,f++}else if(w.isSpotLight){let tt=t.get(w);tt.position.setFromMatrixPosition(w.matrixWorld),tt.color.copy(I).multiplyScalar(N),tt.distance=V,tt.coneCos=Math.cos(w.angle),tt.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),tt.decay=w.decay,i.spot[v]=tt;let it=w.shadow;if(w.map&&(i.spotLightMap[C]=w.map,C++,it.updateMatrices(w),w.castShadow&&T++),i.spotLightMatrix[v]=it.matrix,w.castShadow){let q=e.get(w);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=J,_++}v++}else if(w.isRectAreaLight){let tt=t.get(w);tt.color.copy(I).multiplyScalar(N),tt.halfWidth.set(w.width*.5,0,0),tt.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=tt,m++}else if(w.isPointLight){let tt=t.get(w);if(tt.color.copy(w.color).multiplyScalar(w.intensity),tt.distance=w.distance,tt.decay=w.decay,w.castShadow){let it=w.shadow,q=e.get(w);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,q.shadowCameraNear=it.camera.near,q.shadowCameraFar=it.camera.far,i.pointShadow[x]=q,i.pointShadowMap[x]=J,i.pointShadowMatrix[x]=w.shadow.matrix,y++}i.point[x]=tt,x++}else if(w.isHemisphereLight){let tt=t.get(w);tt.skyColor.copy(w.color).multiplyScalar(N),tt.groundColor.copy(w.groundColor).multiplyScalar(N),i.hemi[d]=tt,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let F=i.hash;(F.directionalLength!==f||F.pointLength!==x||F.spotLength!==v||F.rectAreaLength!==m||F.hemiLength!==d||F.numDirectionalShadows!==M||F.numPointShadows!==y||F.numSpotShadows!==_||F.numSpotMaps!==C||F.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+C-T,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,F.directionalLength=f,F.pointLength=x,F.spotLength=v,F.rectAreaLength=m,F.hemiLength=d,F.numDirectionalShadows=M,F.numPointShadows=y,F.numSpotShadows=_,F.numSpotMaps=C,F.numLightProbes=P,i.version=d1++)}function l(c,h){let u=0,p=0,f=0,x=0,v=0,m=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let y=c[d];if(y.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function yu(n){let t=new m1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function g1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new yu(n),t.set(s,[o])):r>=a.length?(o=new yu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var nc=class extends ss{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends ss{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`;function y1(n,t,e){let i=new zr,s=new ve,r=new ve,a=new Te,o=new nc({depthPacking:Sf}),l=new ic,c={},h=e.maxTextureSize,u={[ns]:nn,[nn]:ns,[ai]:ai},p=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:x1,fragmentShader:v1}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let x=new Vn;x.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _e(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let d=this.type;this.render=function(T,P,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=n.getRenderTarget(),g=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),I=n.state;I.setBlending(es),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=d!==Ii&&this.type===Ii,V=d===Ii&&this.type!==Ii;for(let J=0,tt=T.length;J<tt;J++){let it=T[J],q=it.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let mt=q.getFrameExtents();if(s.multiply(mt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,q.mapSize.y=r.y)),q.map===null||N===!0||V===!0){let Dt=this.type!==Ii?{minFilter:zn,magFilter:zn}:{};q.map!==null&&q.map.dispose(),q.map=new Tn(s.x,s.y,Dt),q.map.texture.name=it.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let St=q.getViewportCount();for(let Dt=0;Dt<St;Dt++){let te=q.getViewport(Dt);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),I.viewport(a),q.updateMatrices(it,Dt),i=q.getFrustum(),_(P,F,q.camera,it,this.type)}q.isPointLightShadow!==!0&&this.type===Ii&&M(q,F),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,g,w)};function M(T,P){let F=t.update(v);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Tn(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(P,null,F,p,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(P,null,F,f,v,null)}function y(T,P,F,b){let g=null,w=F.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)g=w;else if(g=F.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let I=g.uuid,N=P.uuid,V=c[I];V===void 0&&(V={},c[I]=V);let J=V[N];J===void 0&&(J=g.clone(),V[N]=J,P.addEventListener("dispose",C)),g=J}if(g.visible=P.visible,g.wireframe=P.wireframe,b===Ii?g.side=P.shadowSide!==null?P.shadowSide:P.side:g.side=P.shadowSide!==null?P.shadowSide:u[P.side],g.alphaMap=P.alphaMap,g.alphaTest=P.alphaTest,g.map=P.map,g.clipShadows=P.clipShadows,g.clippingPlanes=P.clippingPlanes,g.clipIntersection=P.clipIntersection,g.displacementMap=P.displacementMap,g.displacementScale=P.displacementScale,g.displacementBias=P.displacementBias,g.wireframeLinewidth=P.wireframeLinewidth,g.linewidth=P.linewidth,F.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let I=n.properties.get(g);I.light=F}return g}function _(T,P,F,b,g){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&g===Ii)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld);let N=t.update(T),V=T.material;if(Array.isArray(V)){let J=N.groups;for(let tt=0,it=J.length;tt<it;tt++){let q=J[tt],mt=V[q.materialIndex];if(mt&&mt.visible){let St=y(T,mt,b,g);T.onBeforeShadow(n,T,P,F,N,St,q),n.renderBufferDirect(F,null,N,St,T,q),T.onAfterShadow(n,T,P,F,N,St,q)}}}else if(V.visible){let J=y(T,V,b,g);T.onBeforeShadow(n,T,P,F,N,J,null),n.renderBufferDirect(F,null,N,J,T,null),T.onAfterShadow(n,T,P,F,N,J,null)}}let I=T.children;for(let N=0,V=I.length;N<V;N++)_(I[N],P,F,b,g)}function C(T){T.target.removeEventListener("dispose",C);for(let F in c){let b=c[F],g=T.target.uuid;g in b&&(b[g].dispose(),delete b[g])}}}var _1={[ol]:ll,[cl]:fl,[hl]:dl,[er]:ul,[ll]:ol,[fl]:cl,[dl]:hl,[ul]:er};function M1(n,t){function e(){let W=!1,R=new Te,A=null,k=new Te(0,0,0,0);return{setMask:function($){A!==$&&!W&&(n.colorMask($,$,$,$),A=$)},setLocked:function($){W=$},setClear:function($,at,Q,gt,Wt){Wt===!0&&($*=gt,at*=gt,Q*=gt),R.set($,at,Q,gt),k.equals(R)===!1&&(n.clearColor($,at,Q,gt),k.copy(R))},reset:function(){W=!1,A=null,k.set(-1,0,0,0)}}}function i(){let W=!1,R=!1,A=null,k=null,$=null;return{setReversed:function(at){if(R!==at){let Q=t.get("EXT_clip_control");R?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT);let gt=$;$=null,this.setClear(gt)}R=at},getReversed:function(){return R},setTest:function(at){at?At(n.DEPTH_TEST):jt(n.DEPTH_TEST)},setMask:function(at){A!==at&&!W&&(n.depthMask(at),A=at)},setFunc:function(at){if(R&&(at=_1[at]),k!==at){switch(at){case ol:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case ul:n.depthFunc(n.GEQUAL);break;case fl:n.depthFunc(n.GREATER);break;case dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}k=at}},setLocked:function(at){W=at},setClear:function(at){$!==at&&(R&&(at=1-at),n.clearDepth(at),$=at)},reset:function(){W=!1,A=null,k=null,$=null,R=!1}}}function s(){let W=!1,R=null,A=null,k=null,$=null,at=null,Q=null,gt=null,Wt=null;return{setTest:function(rt){W||(rt?At(n.STENCIL_TEST):jt(n.STENCIL_TEST))},setMask:function(rt){R!==rt&&!W&&(n.stencilMask(rt),R=rt)},setFunc:function(rt,zt,ie){(A!==rt||k!==zt||$!==ie)&&(n.stencilFunc(rt,zt,ie),A=rt,k=zt,$=ie)},setOp:function(rt,zt,ie){(at!==rt||Q!==zt||gt!==ie)&&(n.stencilOp(rt,zt,ie),at=rt,Q=zt,gt=ie)},setLocked:function(rt){W=rt},setClear:function(rt){Wt!==rt&&(n.clearStencil(rt),Wt=rt)},reset:function(){W=!1,R=null,A=null,k=null,$=null,at=null,Q=null,gt=null,Wt=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,f=[],x=null,v=!1,m=null,d=null,M=null,y=null,_=null,C=null,T=null,P=new Ut(0,0,0),F=0,b=!1,g=null,w=null,I=null,N=null,V=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,it=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(q)[1]),tt=it>=1):q.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),tt=it>=2);let mt=null,St={},Dt=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),re=new Te().fromArray(Dt),ct=new Te().fromArray(te);function _t(W,R,A,k){let $=new Uint8Array(4),at=n.createTexture();n.bindTexture(W,at),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<A;Q++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(R,0,n.RGBA,1,1,k,0,n.RGBA,n.UNSIGNED_BYTE,$):n.texImage2D(R+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$);return at}let Ot={};Ot[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Ot[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ot[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(n.DEPTH_TEST),a.setFunc(er),Vt(!1),ae(bh),At(n.CULL_FACE),X(es);function At(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function jt(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function Ht(W,R){return u[W]!==R?(n.bindFramebuffer(W,R),u[W]=R,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=R),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=R),!0):!1}function fe(W,R){let A=f,k=!1;if(W){A=p.get(R),A===void 0&&(A=[],p.set(R,A));let $=W.textures;if(A.length!==$.length||A[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Q=$.length;at<Q;at++)A[at]=n.COLOR_ATTACHMENT0+at;A.length=$.length,k=!0}}else A[0]!==n.BACK&&(A[0]=n.BACK,k=!0);k&&n.drawBuffers(A)}function de(W){return x!==W?(n.useProgram(W),x=W,!0):!1}let oe={[bs]:n.FUNC_ADD,[K0]:n.FUNC_SUBTRACT,[j0]:n.FUNC_REVERSE_SUBTRACT};oe[Q0]=n.MIN,oe[tf]=n.MAX;let Pe={[ef]:n.ZERO,[Mc]:n.ONE,[nf]:n.SRC_COLOR,[al]:n.SRC_ALPHA,[cf]:n.SRC_ALPHA_SATURATE,[of]:n.DST_COLOR,[rf]:n.DST_ALPHA,[sf]:n.ONE_MINUS_SRC_COLOR,[Nr]:n.ONE_MINUS_SRC_ALPHA,[lf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[hf]:n.CONSTANT_COLOR,[uf]:n.ONE_MINUS_CONSTANT_COLOR,[ff]:n.CONSTANT_ALPHA,[df]:n.ONE_MINUS_CONSTANT_ALPHA};function X(W,R,A,k,$,at,Q,gt,Wt,rt){if(W===es){v===!0&&(jt(n.BLEND),v=!1);return}if(v===!1&&(At(n.BLEND),v=!0),W!==_c){if(W!==m||rt!==b){if((d!==bs||_!==bs)&&(n.blendEquation(n.FUNC_ADD),d=bs,_=bs),rt)switch(W){case Ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ia:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ia:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,y=null,C=null,T=null,P.set(0,0,0),F=0,m=W,b=rt}return}$=$||R,at=at||A,Q=Q||k,(R!==d||$!==_)&&(n.blendEquationSeparate(oe[R],oe[$]),d=R,_=$),(A!==M||k!==y||at!==C||Q!==T)&&(n.blendFuncSeparate(Pe[A],Pe[k],Pe[at],Pe[Q]),M=A,y=k,C=at,T=Q),(gt.equals(P)===!1||Wt!==F)&&(n.blendColor(gt.r,gt.g,gt.b,Wt),P.copy(gt),F=Wt),m=W,b=!1}function ge(W,R){W.side===ai?jt(n.CULL_FACE):At(n.CULL_FACE);let A=W.side===nn;R&&(A=!A),Vt(A),W.blending===Ks&&W.transparent===!1?X(es):X(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let k=W.stencilWrite;o.setTest(k),k&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ye(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?At(n.SAMPLE_ALPHA_TO_COVERAGE):jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(W){g!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),g=W)}function ae(W){W!==Z0?(At(n.CULL_FACE),W!==w&&(W===bh?n.cullFace(n.BACK):W===$0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):jt(n.CULL_FACE),w=W}function Gt(W){W!==I&&(tt&&n.lineWidth(W),I=W)}function ye(W,R,A){W?(At(n.POLYGON_OFFSET_FILL),(N!==R||V!==A)&&(n.polygonOffset(R,A),N=R,V=A)):jt(n.POLYGON_OFFSET_FILL)}function Yt(W){W?At(n.SCISSOR_TEST):jt(n.SCISSOR_TEST)}function D(W){W===void 0&&(W=n.TEXTURE0+J-1),mt!==W&&(n.activeTexture(W),mt=W)}function E(W,R,A){A===void 0&&(mt===null?A=n.TEXTURE0+J-1:A=mt);let k=St[A];k===void 0&&(k={type:void 0,texture:void 0},St[A]=k),(k.type!==W||k.texture!==R)&&(mt!==A&&(n.activeTexture(A),mt=A),n.bindTexture(W,R||Ot[W]),k.type=W,k.texture=R)}function et(){let W=St[mt];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ut(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function U(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function z(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Nt(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xt(W){re.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),re.copy(W))}function Rt(W){ct.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),ct.copy(W))}function he(W,R){let A=c.get(R);A===void 0&&(A=new WeakMap,c.set(R,A));let k=A.get(W);k===void 0&&(k=n.getUniformBlockIndex(R,W.name),A.set(W,k))}function le(W,R){let k=c.get(R).get(W);l.get(R)!==k&&(n.uniformBlockBinding(R,k,W.__bindingPointIndex),l.set(R,k))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},mt=null,St={},u={},p=new WeakMap,f=[],x=null,v=!1,m=null,d=null,M=null,y=null,_=null,C=null,T=null,P=new Ut(0,0,0),F=0,b=!1,g=null,w=null,I=null,N=null,V=null,re.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:jt,bindFramebuffer:Ht,drawBuffers:fe,useProgram:de,setBlending:X,setMaterial:ge,setFlipSided:Vt,setCullFace:ae,setLineWidth:Gt,setPolygonOffset:ye,setScissorTest:Yt,activeTexture:D,bindTexture:E,unbindTexture:et,compressedTexImage2D:ut,compressedTexImage3D:U,texImage2D:Ct,texImage3D:Nt,updateUBOMapping:he,uniformBlockBinding:le,texStorage2D:bt,texStorage3D:lt,texSubImage2D:z,texSubImage3D:st,compressedTexSubImage2D:ht,compressedTexSubImage3D:pt,scissor:Xt,viewport:Rt,reset:Se}}function _u(n,t,e,i){let s=b1(i);switch(e){case ku:return n*t;case Nu:return n*t;case Fu:return n*t*2;case Ac:return n*t/s.components*s.byteLength;case Cc:return n*t/s.components*s.byteLength;case Ou:return n*t*2/s.components*s.byteLength;case Rc:return n*t*2/s.components*s.byteLength;case Uu:return n*t*3/s.components*s.byteLength;case En:return n*t*4/s.components*s.byteLength;case Ic:return n*t*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vl:case _l:return Math.max(n,16)*Math.max(t,8)/4;case xl:case yl:return Math.max(n,8)*Math.max(t,8)/2;case Ml:case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Ol:case zl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zu:case Bl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Hl:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b1(n){switch(n){case Di:case Pu:return{byteLength:1,components:1};case Fr:case Lu:case Ps:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case ki:case Sc:case vi:return{byteLength:4,components:1};case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function w1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,E){return f?new OffscreenCanvas(D,E):Da("canvas")}function v(D,E,et){let ut=1,U=Yt(D);if((U.width>et||U.height>et)&&(ut=et/Math.max(U.width,U.height)),ut<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let z=Math.floor(ut*U.width),st=Math.floor(ut*U.height);u===void 0&&(u=x(z,st));let ht=E?x(z,st):u;return ht.width=z,ht.height=st,ht.getContext("2d").drawImage(D,0,0,z,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+z+"x"+st+")."),ht}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){n.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,E,et,ut,U=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let z=E;if(E===n.RED&&(et===n.FLOAT&&(z=n.R32F),et===n.HALF_FLOAT&&(z=n.R16F),et===n.UNSIGNED_BYTE&&(z=n.R8)),E===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(z=n.R8UI),et===n.UNSIGNED_SHORT&&(z=n.R16UI),et===n.UNSIGNED_INT&&(z=n.R32UI),et===n.BYTE&&(z=n.R8I),et===n.SHORT&&(z=n.R16I),et===n.INT&&(z=n.R32I)),E===n.RG&&(et===n.FLOAT&&(z=n.RG32F),et===n.HALF_FLOAT&&(z=n.RG16F),et===n.UNSIGNED_BYTE&&(z=n.RG8)),E===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(z=n.RG8UI),et===n.UNSIGNED_SHORT&&(z=n.RG16UI),et===n.UNSIGNED_INT&&(z=n.RG32UI),et===n.BYTE&&(z=n.RG8I),et===n.SHORT&&(z=n.RG16I),et===n.INT&&(z=n.RG32I)),E===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(z=n.RGB8UI),et===n.UNSIGNED_SHORT&&(z=n.RGB16UI),et===n.UNSIGNED_INT&&(z=n.RGB32UI),et===n.BYTE&&(z=n.RGB8I),et===n.SHORT&&(z=n.RGB16I),et===n.INT&&(z=n.RGB32I)),E===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),et===n.UNSIGNED_INT&&(z=n.RGBA32UI),et===n.BYTE&&(z=n.RGBA8I),et===n.SHORT&&(z=n.RGBA16I),et===n.INT&&(z=n.RGBA32I)),E===n.RGB&&et===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),E===n.RGBA){let st=U?ja:Ee.getTransfer(ut);et===n.FLOAT&&(z=n.RGBA32F),et===n.HALF_FLOAT&&(z=n.RGBA16F),et===n.UNSIGNED_BYTE&&(z=st===Ue?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function _(D,E){let et;return D?E===null||E===ki||E===rr?et=n.DEPTH24_STENCIL8:E===vi?et=n.DEPTH32F_STENCIL8:E===Fr&&(et=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ki||E===rr?et=n.DEPTH_COMPONENT24:E===vi?et=n.DEPTH_COMPONENT32F:E===Fr&&(et=n.DEPTH_COMPONENT16),et}function C(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==zn&&D.minFilter!==fn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function T(D){let E=D.target;E.removeEventListener("dispose",T),F(E),E.isVideoTexture&&h.delete(E)}function P(D){let E=D.target;E.removeEventListener("dispose",P),g(E)}function F(D){let E=i.get(D);if(E.__webglInit===void 0)return;let et=D.source,ut=p.get(et);if(ut){let U=ut[E.__cacheKey];U.usedTimes--,U.usedTimes===0&&b(D),Object.keys(ut).length===0&&p.delete(et)}i.remove(D)}function b(D){let E=i.get(D);n.deleteTexture(E.__webglTexture);let et=D.source,ut=p.get(et);delete ut[E.__cacheKey],a.memory.textures--}function g(D){let E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(E.__webglFramebuffer[ut]))for(let U=0;U<E.__webglFramebuffer[ut].length;U++)n.deleteFramebuffer(E.__webglFramebuffer[ut][U]);else n.deleteFramebuffer(E.__webglFramebuffer[ut]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ut])}else{if(Array.isArray(E.__webglFramebuffer))for(let ut=0;ut<E.__webglFramebuffer.length;ut++)n.deleteFramebuffer(E.__webglFramebuffer[ut]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ut=0;ut<E.__webglColorRenderbuffer.length;ut++)E.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ut]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=D.textures;for(let ut=0,U=et.length;ut<U;ut++){let z=i.get(et[ut]);z.__webglTexture&&(n.deleteTexture(z.__webglTexture),a.memory.textures--),i.remove(et[ut])}i.remove(D)}let w=0;function I(){w=0}function N(){let D=w;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),w+=1,D}function V(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function J(D,E){let et=i.get(D);if(D.isVideoTexture&&Gt(D),D.isRenderTargetTexture===!1&&D.version>0&&et.__version!==D.version){let ut=D.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(et,D,E);return}}e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+E)}function tt(D,E){let et=i.get(D);if(D.version>0&&et.__version!==D.version){ct(et,D,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+E)}function it(D,E){let et=i.get(D);if(D.version>0&&et.__version!==D.version){ct(et,D,E);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+E)}function q(D,E){let et=i.get(D);if(D.version>0&&et.__version!==D.version){_t(et,D,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+E)}let mt={[sr]:n.REPEAT,[Es]:n.CLAMP_TO_EDGE,[gl]:n.MIRRORED_REPEAT},St={[zn]:n.NEAREST,[bf]:n.NEAREST_MIPMAP_NEAREST,[na]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Co]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},Dt={[Tf]:n.NEVER,[Lf]:n.ALWAYS,[Af]:n.LESS,[Bu]:n.LEQUAL,[Cf]:n.EQUAL,[Pf]:n.GEQUAL,[Rf]:n.GREATER,[If]:n.NOTEQUAL};function te(D,E){if(E.type===vi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===fn||E.magFilter===Co||E.magFilter===na||E.magFilter===xi||E.minFilter===fn||E.minFilter===Co||E.minFilter===na||E.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,mt[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,mt[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,mt[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,St[E.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,St[E.minFilter]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zn||E.minFilter!==na&&E.minFilter!==xi||E.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function re(D,E){let et=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",T));let ut=E.source,U=p.get(ut);U===void 0&&(U={},p.set(ut,U));let z=V(E);if(z!==D.__cacheKey){U[z]===void 0&&(U[z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,et=!0),U[z].usedTimes++;let st=U[D.__cacheKey];st!==void 0&&(U[D.__cacheKey].usedTimes--,st.usedTimes===0&&b(E)),D.__cacheKey=z,D.__webglTexture=U[z].texture}return et}function ct(D,E,et){let ut=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ut=n.TEXTURE_3D);let U=re(D,E),z=E.source;e.bindTexture(ut,D.__webglTexture,n.TEXTURE0+et);let st=i.get(z);if(z.version!==st.__version||U===!0){e.activeTexture(n.TEXTURE0+et);let ht=Ee.getPrimaries(Ee.workingColorSpace),pt=E.colorSpace===ts?null:Ee.getPrimaries(E.colorSpace),bt=E.colorSpace===ts||ht===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let lt=v(E.image,!1,s.maxTextureSize);lt=ye(E,lt);let Ct=r.convert(E.format,E.colorSpace),Nt=r.convert(E.type),Xt=y(E.internalFormat,Ct,Nt,E.colorSpace,E.isVideoTexture);te(ut,E);let Rt,he=E.mipmaps,le=E.isVideoTexture!==!0,Se=st.__version===void 0||U===!0,W=z.dataReady,R=C(E,lt);if(E.isDepthTexture)Xt=_(E.format===ar,E.type),Se&&(le?e.texStorage2D(n.TEXTURE_2D,1,Xt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Xt,lt.width,lt.height,0,Ct,Nt,null));else if(E.isDataTexture)if(he.length>0){le&&Se&&e.texStorage2D(n.TEXTURE_2D,R,Xt,he[0].width,he[0].height);for(let A=0,k=he.length;A<k;A++)Rt=he[A],le?W&&e.texSubImage2D(n.TEXTURE_2D,A,0,0,Rt.width,Rt.height,Ct,Nt,Rt.data):e.texImage2D(n.TEXTURE_2D,A,Xt,Rt.width,Rt.height,0,Ct,Nt,Rt.data);E.generateMipmaps=!1}else le?(Se&&e.texStorage2D(n.TEXTURE_2D,R,Xt,lt.width,lt.height),W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,Ct,Nt,lt.data)):e.texImage2D(n.TEXTURE_2D,0,Xt,lt.width,lt.height,0,Ct,Nt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,R,Xt,he[0].width,he[0].height,lt.depth);for(let A=0,k=he.length;A<k;A++)if(Rt=he[A],E.format!==En)if(Ct!==null)if(le){if(W)if(E.layerUpdates.size>0){let $=_u(Rt.width,Rt.height,E.format,E.type);for(let at of E.layerUpdates){let Q=Rt.data.subarray(at*$/Rt.data.BYTES_PER_ELEMENT,(at+1)*$/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,A,0,0,at,Rt.width,Rt.height,1,Ct,Q)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,A,0,0,0,Rt.width,Rt.height,lt.depth,Ct,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,A,Xt,Rt.width,Rt.height,lt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,A,0,0,0,Rt.width,Rt.height,lt.depth,Ct,Nt,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,A,Xt,Rt.width,Rt.height,lt.depth,0,Ct,Nt,Rt.data)}else{le&&Se&&e.texStorage2D(n.TEXTURE_2D,R,Xt,he[0].width,he[0].height);for(let A=0,k=he.length;A<k;A++)Rt=he[A],E.format!==En?Ct!==null?le?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,A,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,A,Xt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?W&&e.texSubImage2D(n.TEXTURE_2D,A,0,0,Rt.width,Rt.height,Ct,Nt,Rt.data):e.texImage2D(n.TEXTURE_2D,A,Xt,Rt.width,Rt.height,0,Ct,Nt,Rt.data)}else if(E.isDataArrayTexture)if(le){if(Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,R,Xt,lt.width,lt.height,lt.depth),W)if(E.layerUpdates.size>0){let A=_u(lt.width,lt.height,E.format,E.type);for(let k of E.layerUpdates){let $=lt.data.subarray(k*A/lt.data.BYTES_PER_ELEMENT,(k+1)*A/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,k,lt.width,lt.height,1,Ct,Nt,$)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Nt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Xt,lt.width,lt.height,lt.depth,0,Ct,Nt,lt.data);else if(E.isData3DTexture)le?(Se&&e.texStorage3D(n.TEXTURE_3D,R,Xt,lt.width,lt.height,lt.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Nt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Xt,lt.width,lt.height,lt.depth,0,Ct,Nt,lt.data);else if(E.isFramebufferTexture){if(Se)if(le)e.texStorage2D(n.TEXTURE_2D,R,Xt,lt.width,lt.height);else{let A=lt.width,k=lt.height;for(let $=0;$<R;$++)e.texImage2D(n.TEXTURE_2D,$,Xt,A,k,0,Ct,Nt,null),A>>=1,k>>=1}}else if(he.length>0){if(le&&Se){let A=Yt(he[0]);e.texStorage2D(n.TEXTURE_2D,R,Xt,A.width,A.height)}for(let A=0,k=he.length;A<k;A++)Rt=he[A],le?W&&e.texSubImage2D(n.TEXTURE_2D,A,0,0,Ct,Nt,Rt):e.texImage2D(n.TEXTURE_2D,A,Xt,Ct,Nt,Rt);E.generateMipmaps=!1}else if(le){if(Se){let A=Yt(lt);e.texStorage2D(n.TEXTURE_2D,R,Xt,A.width,A.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Nt,lt)}else e.texImage2D(n.TEXTURE_2D,0,Xt,Ct,Nt,lt);m(E)&&d(ut),st.__version=z.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function _t(D,E,et){if(E.image.length!==6)return;let ut=re(D,E),U=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+et);let z=i.get(U);if(U.version!==z.__version||ut===!0){e.activeTexture(n.TEXTURE0+et);let st=Ee.getPrimaries(Ee.workingColorSpace),ht=E.colorSpace===ts?null:Ee.getPrimaries(E.colorSpace),pt=E.colorSpace===ts||st===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let bt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,Ct=[];for(let k=0;k<6;k++)!bt&&!lt?Ct[k]=v(E.image[k],!0,s.maxCubemapSize):Ct[k]=lt?E.image[k].image:E.image[k],Ct[k]=ye(E,Ct[k]);let Nt=Ct[0],Xt=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),he=y(E.internalFormat,Xt,Rt,E.colorSpace),le=E.isVideoTexture!==!0,Se=z.__version===void 0||ut===!0,W=U.dataReady,R=C(E,Nt);te(n.TEXTURE_CUBE_MAP,E);let A;if(bt){le&&Se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,R,he,Nt.width,Nt.height);for(let k=0;k<6;k++){A=Ct[k].mipmaps;for(let $=0;$<A.length;$++){let at=A[$];E.format!==En?Xt!==null?le?W&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,$,0,0,at.width,at.height,Xt,at.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,$,he,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,$,0,0,at.width,at.height,Xt,Rt,at.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,$,he,at.width,at.height,0,Xt,Rt,at.data)}}}else{if(A=E.mipmaps,le&&Se){A.length>0&&R++;let k=Yt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,R,he,k.width,k.height)}for(let k=0;k<6;k++)if(lt){le?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Ct[k].width,Ct[k].height,Xt,Rt,Ct[k].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,he,Ct[k].width,Ct[k].height,0,Xt,Rt,Ct[k].data);for(let $=0;$<A.length;$++){let Q=A[$].image[k].image;le?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,$+1,0,0,Q.width,Q.height,Xt,Rt,Q.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,$+1,he,Q.width,Q.height,0,Xt,Rt,Q.data)}}else{le?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Xt,Rt,Ct[k]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,he,Xt,Rt,Ct[k]);for(let $=0;$<A.length;$++){let at=A[$];le?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,$+1,0,0,Xt,Rt,at.image[k]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,$+1,he,Xt,Rt,at.image[k])}}}m(E)&&d(n.TEXTURE_CUBE_MAP),z.__version=U.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ot(D,E,et,ut,U,z){let st=r.convert(et.format,et.colorSpace),ht=r.convert(et.type),pt=y(et.internalFormat,st,ht,et.colorSpace),bt=i.get(E),lt=i.get(et);if(lt.__renderTarget=E,!bt.__hasExternalTextures){let Ct=Math.max(1,E.width>>z),Nt=Math.max(1,E.height>>z);U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?e.texImage3D(U,z,pt,Ct,Nt,E.depth,0,st,ht,null):e.texImage2D(U,z,pt,Ct,Nt,0,st,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),ae(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,U,lt.__webglTexture,0,Vt(E)):(U===n.TEXTURE_2D||U>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,U,lt.__webglTexture,z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(D,E,et){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){let ut=E.depthTexture,U=ut&&ut.isDepthTexture?ut.type:null,z=_(E.stencilBuffer,U),st=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Vt(E);ae(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,z,E.width,E.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,z,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,z,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,D)}else{let ut=E.textures;for(let U=0;U<ut.length;U++){let z=ut[U],st=r.convert(z.format,z.colorSpace),ht=r.convert(z.type),pt=y(z.internalFormat,st,ht,z.colorSpace),bt=Vt(E);et&&ae(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,pt,E.width,E.height):ae(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,pt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,pt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ut=i.get(E.depthTexture);ut.__renderTarget=E,(!ut.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),J(E.depthTexture,0);let U=ut.__webglTexture,z=Vt(E);if(E.depthTexture.format===js)ae(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0);else if(E.depthTexture.format===ar)ae(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function Ht(D){let E=i.get(D),et=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let ut=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ut){let U=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ut.removeEventListener("dispose",U)};ut.addEventListener("dispose",U),E.__depthDisposeCallback=U}E.__boundDepthTexture=ut}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");jt(E.__webglFramebuffer,D)}else if(et){E.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ut]),E.__webglDepthbuffer[ut]===void 0)E.__webglDepthbuffer[ut]=n.createRenderbuffer(),At(E.__webglDepthbuffer[ut],D,!1);else{let U=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=E.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),At(E.__webglDepthbuffer,D,!1);else{let ut=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,U)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(D,E,et){let ut=i.get(D);E!==void 0&&Ot(ut.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&Ht(D)}function de(D){let E=D.texture,et=i.get(D),ut=i.get(E);D.addEventListener("dispose",P);let U=D.textures,z=D.isWebGLCubeRenderTarget===!0,st=U.length>1;if(st||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=E.version,a.memory.textures++),z){et.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[ht]=[];for(let pt=0;pt<E.mipmaps.length;pt++)et.__webglFramebuffer[ht][pt]=n.createFramebuffer()}else et.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let ht=0;ht<E.mipmaps.length;ht++)et.__webglFramebuffer[ht]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(st)for(let ht=0,pt=U.length;ht<pt;ht++){let bt=i.get(U[ht]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&ae(D)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ht=0;ht<U.length;ht++){let pt=U[ht];et.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[ht]);let bt=r.convert(pt.format,pt.colorSpace),lt=r.convert(pt.type),Ct=y(pt.internalFormat,bt,lt,pt.colorSpace,D.isXRRenderTarget===!0),Nt=Vt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Ct,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,et.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),At(et.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),te(n.TEXTURE_CUBE_MAP,E);for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0)for(let pt=0;pt<E.mipmaps.length;pt++)Ot(et.__webglFramebuffer[ht][pt],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,pt);else Ot(et.__webglFramebuffer[ht],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(E)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let ht=0,pt=U.length;ht<pt;ht++){let bt=U[ht],lt=i.get(bt);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),te(n.TEXTURE_2D,bt),Ot(et.__webglFramebuffer,D,bt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),m(bt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ht=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,ut.__webglTexture),te(ht,E),E.mipmaps&&E.mipmaps.length>0)for(let pt=0;pt<E.mipmaps.length;pt++)Ot(et.__webglFramebuffer[pt],D,E,n.COLOR_ATTACHMENT0,ht,pt);else Ot(et.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,ht,0);m(E)&&d(ht),e.unbindTexture()}D.depthBuffer&&Ht(D)}function oe(D){let E=D.textures;for(let et=0,ut=E.length;et<ut;et++){let U=E[et];if(m(U)){let z=M(D),st=i.get(U).__webglTexture;e.bindTexture(z,st),d(z),e.unbindTexture()}}}let Pe=[],X=[];function ge(D){if(D.samples>0){if(ae(D)===!1){let E=D.textures,et=D.width,ut=D.height,U=n.COLOR_BUFFER_BIT,z=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=i.get(D),ht=E.length>1;if(ht)for(let pt=0;pt<E.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(U|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(U|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);let bt=i.get(E[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,et,ut,0,0,et,ut,U,n.NEAREST),l===!0&&(Pe.length=0,X.length=0,Pe.push(n.COLOR_ATTACHMENT0+pt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Pe.push(z),X.push(z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,X)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let pt=0;pt<E.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);let bt=i.get(E[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Vt(D){return Math.min(s.maxSamples,D.samples)}function ae(D){let E=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Gt(D){let E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function ye(D,E){let et=D.colorSpace,ut=D.format,U=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||et!==pr&&et!==ts&&(Ee.getTransfer(et)===Ue?(ut!==En||U!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),E}function Yt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=J,this.setTexture2DArray=tt,this.setTexture3D=it,this.setTextureCube=q,this.rebindTextures=fe,this.setupRenderTarget=de,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=ae}function S1(n,t){function e(i,s=ts){let r,a=Ee.getTransfer(s);if(i===Di)return n.UNSIGNED_BYTE;if(i===Ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pu)return n.BYTE;if(i===Lu)return n.SHORT;if(i===Fr)return n.UNSIGNED_SHORT;if(i===Sc)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Ps)return n.HALF_FLOAT;if(i===ku)return n.ALPHA;if(i===Uu)return n.RGB;if(i===En)return n.RGBA;if(i===Nu)return n.LUMINANCE;if(i===Fu)return n.LUMINANCE_ALPHA;if(i===js)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===Ac)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===Ou)return n.RG;if(i===Rc)return n.RG_INTEGER;if(i===Ic)return n.RGBA_INTEGER;if(i===Ea||i===Ta||i===Aa||i===Ca)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xl||i===vl||i===yl||i===_l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===bl||i===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ml||i===bl)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sl||i===El||i===Tl||i===Al||i===Cl||i===Rl||i===Il||i===Pl||i===Ll||i===Dl||i===kl||i===Ul||i===Nl||i===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ll)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ul)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ra||i===Ol||i===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ra)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zu||i===Bl||i===Hl||i===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var sc=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},yn=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},E1={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&p>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new yn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Hn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new je({vertexShader:T1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ac=class extends is{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,x=null,v=new rc,m=e.getContextAttributes(),d=null,M=null,y=[],_=[],C=new ve,T=null,P=new ln;P.viewport=new Te;let F=new ln;F.viewport=new Te;let b=[P,F],g=new sc,w=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let _t=y[ct];return _t===void 0&&(_t=new Ur,y[ct]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(ct){let _t=y[ct];return _t===void 0&&(_t=new Ur,y[ct]=_t),_t.getGripSpace()},this.getHand=function(ct){let _t=y[ct];return _t===void 0&&(_t=new Ur,y[ct]=_t),_t.getHandSpace()};function N(ct){let _t=_.indexOf(ct.inputSource);if(_t===-1)return;let Ot=y[_t];Ot!==void 0&&(Ot.update(ct.inputSource,ct.frame,c||a),Ot.dispatchEvent({type:ct.type,data:ct.inputSource}))}function V(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let ct=0;ct<y.length;ct++){let _t=_[ct];_t!==null&&(_[ct]=null,y[ct].disconnect(_t))}w=null,I=null,v.reset(),t.setRenderTarget(d),f=null,p=null,u=null,s=null,M=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Tn(f.framebufferWidth,f.framebufferHeight,{format:En,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let _t=null,Ot=null,At=null;m.depth&&(At=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=m.stencil?ar:js,Ot=m.stencil?rr:ki);let jt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(jt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Tn(p.textureWidth,p.textureHeight,{format:En,type:Di,depthTexture:new ur(p.textureWidth,p.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(ct){for(let _t=0;_t<ct.removed.length;_t++){let Ot=ct.removed[_t],At=_.indexOf(Ot);At>=0&&(_[At]=null,y[At].disconnect(Ot))}for(let _t=0;_t<ct.added.length;_t++){let Ot=ct.added[_t],At=_.indexOf(Ot);if(At===-1){for(let Ht=0;Ht<y.length;Ht++)if(Ht>=_.length){_.push(Ot),At=Ht;break}else if(_[Ht]===null){_[Ht]=Ot,At=Ht;break}if(At===-1)break}let jt=y[At];jt&&jt.connect(Ot)}}let tt=new Z,it=new Z;function q(ct,_t,Ot){tt.setFromMatrixPosition(_t.matrixWorld),it.setFromMatrixPosition(Ot.matrixWorld);let At=tt.distanceTo(it),jt=_t.projectionMatrix.elements,Ht=Ot.projectionMatrix.elements,fe=jt[14]/(jt[10]-1),de=jt[14]/(jt[10]+1),oe=(jt[9]+1)/jt[5],Pe=(jt[9]-1)/jt[5],X=(jt[8]-1)/jt[0],ge=(Ht[8]+1)/Ht[0],Vt=fe*X,ae=fe*ge,Gt=At/(-X+ge),ye=Gt*-X;if(_t.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(ye),ct.translateZ(Gt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),jt[10]===-1)ct.projectionMatrix.copy(_t.projectionMatrix),ct.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{let Yt=fe+Gt,D=de+Gt,E=Vt-ye,et=ae+(At-ye),ut=oe*de/D*Yt,U=Pe*de/D*Yt;ct.projectionMatrix.makePerspective(E,et,ut,U,Yt,D),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function mt(ct,_t){_t===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(_t.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let _t=ct.near,Ot=ct.far;v.texture!==null&&(v.depthNear>0&&(_t=v.depthNear),v.depthFar>0&&(Ot=v.depthFar)),g.near=F.near=P.near=_t,g.far=F.far=P.far=Ot,(w!==g.near||I!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),w=g.near,I=g.far),P.layers.mask=ct.layers.mask|2,F.layers.mask=ct.layers.mask|4,g.layers.mask=P.layers.mask|F.layers.mask;let At=ct.parent,jt=g.cameras;mt(g,At);for(let Ht=0;Ht<jt.length;Ht++)mt(jt[Ht],At);jt.length===2?q(g,P,F):g.projectionMatrix.copy(P.projectionMatrix),St(ct,g,At)};function St(ct,_t,Ot){Ot===null?ct.matrix.copy(_t.matrixWorld):(ct.matrix.copy(Ot.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(_t.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(_t.projectionMatrix),ct.projectionMatrixInverse.copy(_t.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Wl*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(ct){l=ct,p!==null&&(p.fixedFoveation=ct),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ct)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(g)};let Dt=null;function te(ct,_t){if(h=_t.getViewerPose(c||a),x=_t,h!==null){let Ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let At=!1;Ot.length!==g.cameras.length&&(g.cameras.length=0,At=!0);for(let Ht=0;Ht<Ot.length;Ht++){let fe=Ot[Ht],de=null;if(f!==null)de=f.getViewport(fe);else{let Pe=u.getViewSubImage(p,fe);de=Pe.viewport,Ht===0&&(t.setRenderTargetTextures(M,Pe.colorTexture,p.ignoreDepthValues?void 0:Pe.depthStencilTexture),t.setRenderTarget(M))}let oe=b[Ht];oe===void 0&&(oe=new ln,oe.layers.enable(Ht),oe.viewport=new Te,b[Ht]=oe),oe.matrix.fromArray(fe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(fe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(de.x,de.y,de.width,de.height),Ht===0&&(g.matrix.copy(oe.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),At===!0&&g.cameras.push(oe)}let jt=s.enabledFeatures;if(jt&&jt.includes("depth-sensing")){let Ht=u.getDepthInformation(Ot[0]);Ht&&Ht.isValid&&Ht.texture&&v.init(t,Ht,s.renderState)}}for(let Ot=0;Ot<y.length;Ot++){let At=_[Ot],jt=y[Ot];At!==null&&jt!==void 0&&jt.update(At,_t,c||a)}Dt&&Dt(ct,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),x=null}let re=new Wu;re.setAnimationLoop(te),this.setAnimationLoop=function(ct){Dt=ct},this.dispose=function(){}}},_s=new dn,C1=new me;function R1(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Gu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===nn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===nn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d),y=M.envMap,_=M.envMapRotation;y&&(m.envMap.value=y,_s.copy(_),_s.x*=-1,_s.y*=-1,_s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),m.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(_s)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function I1(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let _=y.program;i.uniformBlockBinding(M,_)}function c(M,y){let _=s[M.id];_===void 0&&(x(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let C=y.program;i.updateUBOMapping(M,C);let T=t.render.frame;r[M.id]!==T&&(p(M),r[M.id]=T)}function h(M){let y=u();M.__bindingPointIndex=y;let _=n.createBuffer(),C=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let y=s[M.id],_=M.uniforms,C=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,P=_.length;T<P;T++){let F=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,g=F.length;b<g;b++){let w=F[b];if(f(w,T,b,C)===!0){let I=w.__offset,N=Array.isArray(w.value)?w.value:[w.value],V=0;for(let J=0;J<N.length;J++){let tt=N[J],it=v(tt);typeof tt=="number"||typeof tt=="boolean"?(w.__data[0]=tt,n.bufferSubData(n.UNIFORM_BUFFER,I+V,w.__data)):tt.isMatrix3?(w.__data[0]=tt.elements[0],w.__data[1]=tt.elements[1],w.__data[2]=tt.elements[2],w.__data[3]=0,w.__data[4]=tt.elements[3],w.__data[5]=tt.elements[4],w.__data[6]=tt.elements[5],w.__data[7]=0,w.__data[8]=tt.elements[6],w.__data[9]=tt.elements[7],w.__data[10]=tt.elements[8],w.__data[11]=0):(tt.toArray(w.__data,V),V+=it.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,y,_,C){let T=M.value,P=y+"_"+_;if(C[P]===void 0)return typeof T=="number"||typeof T=="boolean"?C[P]=T:C[P]=T.clone(),!0;{let F=C[P];if(typeof T=="number"||typeof T=="boolean"){if(F!==T)return C[P]=T,!0}else if(F.equals(T)===!1)return F.copy(T),!0}return!1}function x(M){let y=M.uniforms,_=0,C=16;for(let P=0,F=y.length;P<F;P++){let b=Array.isArray(y[P])?y[P]:[y[P]];for(let g=0,w=b.length;g<w;g++){let I=b[g],N=Array.isArray(I.value)?I.value:[I.value];for(let V=0,J=N.length;V<J;V++){let tt=N[V],it=v(tt),q=_%C,mt=q%it.boundary,St=q+mt;_+=mt,St!==0&&C-St<it.storage&&(_+=C-St),I.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=it.storage}}}let T=_%C;return T>0&&(_+=C-T),M.__size=_,M.__cache={},this}function v(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ba=class{constructor(t={}){let{canvas:e=kf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jn,this.toneMapping=oi,this.toneMappingExposure=1;let _=this,C=!1,T=0,P=0,F=null,b=-1,g=null,w=new Te,I=new Te,N=null,V=new Ut(0),J=0,tt=e.width,it=e.height,q=1,mt=null,St=null,Dt=new Te(0,0,tt,it),te=new Te(0,0,tt,it),re=!1,ct=new zr,_t=!1,Ot=!1,At=new me,jt=new me,Ht=new Z,fe=new Te,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Pe(){return F===null?q:1}let X=i;function ge(S,H){return e.getContext(S,H)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",k,!1),e.addEventListener("webglcontextrestored",$,!1),e.addEventListener("webglcontextcreationerror",at,!1),X===null){let H="webgl2";if(X=ge(H,S),X===null)throw ge(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Vt,ae,Gt,ye,Yt,D,E,et,ut,U,z,st,ht,pt,bt,lt,Ct,Nt,Xt,Rt,he,le,Se,W;function R(){Vt=new qm(X),Vt.init(),le=new S1(X,Vt),ae=new Bm(X,Vt,t,le),Gt=new M1(X,Vt),ae.reverseDepthBuffer&&p&&Gt.buffers.depth.setReversed(!0),ye=new $m(X),Yt=new l1,D=new w1(X,Vt,Gt,Yt,ae,le,ye),E=new Vm(_),et=new Xm(_),ut=new nd(X),Se=new Om(X,ut),U=new Ym(X,ut,ye,Se),z=new Km(X,U,ut,ye),Xt=new Jm(X,ae,D),lt=new Hm(Yt),st=new o1(_,E,et,Vt,ae,Se,lt),ht=new R1(_,Yt),pt=new h1,bt=new g1(Vt),Nt=new Fm(_,E,et,Gt,z,f,l),Ct=new y1(_,z,ae),W=new I1(X,ye,ae,Gt),Rt=new zm(X,Vt,ye),he=new Zm(X,Vt,ye),ye.programs=st.programs,_.capabilities=ae,_.extensions=Vt,_.properties=Yt,_.renderLists=pt,_.shadowMap=Ct,_.state=Gt,_.info=ye}R();let A=new ac(_,X);this.xr=A,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let S=Vt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Vt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(tt,it,!1))},this.getSize=function(S){return S.set(tt,it)},this.setSize=function(S,H,Y=!0){if(A.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=S,it=H,e.width=Math.floor(S*q),e.height=Math.floor(H*q),Y===!0&&(e.style.width=S+"px",e.style.height=H+"px"),this.setViewport(0,0,S,H)},this.getDrawingBufferSize=function(S){return S.set(tt*q,it*q).floor()},this.setDrawingBufferSize=function(S,H,Y){tt=S,it=H,q=Y,e.width=Math.floor(S*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,S,H)},this.getCurrentViewport=function(S){return S.copy(w)},this.getViewport=function(S){return S.copy(Dt)},this.setViewport=function(S,H,Y,K){S.isVector4?Dt.set(S.x,S.y,S.z,S.w):Dt.set(S,H,Y,K),Gt.viewport(w.copy(Dt).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(te)},this.setScissor=function(S,H,Y,K){S.isVector4?te.set(S.x,S.y,S.z,S.w):te.set(S,H,Y,K),Gt.scissor(I.copy(te).multiplyScalar(q).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(S){Gt.setScissorTest(re=S)},this.setOpaqueSort=function(S){mt=S},this.setTransparentSort=function(S){St=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(S=!0,H=!0,Y=!0){let K=0;if(S){let L=!1;if(F!==null){let B=F.texture.format;L=B===Ic||B===Rc||B===Cc}if(L){let B=F.texture.type,j=B===Di||B===ki||B===Fr||B===rr||B===Ec||B===Tc,ft=Nt.getClearColor(),Pt=Nt.getClearAlpha(),Lt=ft.r,Qt=ft.g,qt=ft.b;j?(x[0]=Lt,x[1]=Qt,x[2]=qt,x[3]=Pt,X.clearBufferuiv(X.COLOR,0,x)):(v[0]=Lt,v[1]=Qt,v[2]=qt,v[3]=Pt,X.clearBufferiv(X.COLOR,0,v))}else K|=X.COLOR_BUFFER_BIT}H&&(K|=X.DEPTH_BUFFER_BIT),Y&&(K|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",k,!1),e.removeEventListener("webglcontextrestored",$,!1),e.removeEventListener("webglcontextcreationerror",at,!1),pt.dispose(),bt.dispose(),Yt.dispose(),E.dispose(),et.dispose(),z.dispose(),Se.dispose(),W.dispose(),st.dispose(),A.dispose(),A.removeEventListener("sessionstart",Ye),A.removeEventListener("sessionend",Nn),un.stop()};function k(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function $(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let S=ye.autoReset,H=Ct.enabled,Y=Ct.autoUpdate,K=Ct.needsUpdate,L=Ct.type;R(),ye.autoReset=S,Ct.enabled=H,Ct.autoUpdate=Y,Ct.needsUpdate=K,Ct.type=L}function at(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Q(S){let H=S.target;H.removeEventListener("dispose",Q),gt(H)}function gt(S){Wt(S),Yt.remove(S)}function Wt(S){let H=Yt.get(S).programs;H!==void 0&&(H.forEach(function(Y){st.releaseProgram(Y)}),S.isShaderMaterial&&st.releaseShaderCache(S))}this.renderBufferDirect=function(S,H,Y,K,L,B){H===null&&(H=de);let j=L.isMesh&&L.matrixWorld.determinant()<0,ft=dt(S,H,Y,K,L);Gt.setMaterial(K,j);let Pt=Y.index,Lt=1;if(K.wireframe===!0){if(Pt=U.getWireframeAttribute(Y),Pt===void 0)return;Lt=2}let Qt=Y.drawRange,qt=Y.attributes.position,we=Qt.start*Lt,nt=(Qt.start+Qt.count)*Lt;B!==null&&(we=Math.max(we,B.start*Lt),nt=Math.min(nt,(B.start+B.count)*Lt)),Pt!==null?(we=Math.max(we,0),nt=Math.min(nt,Pt.count)):qt!=null&&(we=Math.max(we,0),nt=Math.min(nt,qt.count));let xt=nt-we;if(xt<0||xt===1/0)return;Se.setup(L,K,ft,Y,Pt);let Ft,ne=Rt;if(Pt!==null&&(Ft=ut.get(Pt),ne=he,ne.setIndex(Ft)),L.isMesh)K.wireframe===!0?(Gt.setLineWidth(K.wireframeLinewidth*Pe()),ne.setMode(X.LINES)):ne.setMode(X.TRIANGLES);else if(L.isLine){let Tt=K.linewidth;Tt===void 0&&(Tt=1),Gt.setLineWidth(Tt*Pe()),L.isLineSegments?ne.setMode(X.LINES):L.isLineLoop?ne.setMode(X.LINE_LOOP):ne.setMode(X.LINE_STRIP)}else L.isPoints?ne.setMode(X.POINTS):L.isSprite&&ne.setMode(X.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)ne.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))ne.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Tt=L._multiDrawStarts,ke=L._multiDrawCounts,xe=L._multiDrawCount,mn=Pt?ut.get(Pt).bytesPerElement:1,Si=Yt.get(K).currentProgram.getUniforms();for(let gn=0;gn<xe;gn++)Si.setValue(X,"_gl_DrawID",gn),ne.render(Tt[gn]/mn,ke[gn])}else if(L.isInstancedMesh)ne.renderInstances(we,xt,L.count);else if(Y.isInstancedBufferGeometry){let Tt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ke=Math.min(Y.instanceCount,Tt);ne.renderInstances(we,xt,ke)}else ne.render(we,xt)};function rt(S,H,Y){S.transparent===!0&&S.side===ai&&S.forceSinglePass===!1?(S.side=nn,S.needsUpdate=!0,wn(S,H,Y),S.side=ns,S.needsUpdate=!0,wn(S,H,Y),S.side=ai):wn(S,H,Y)}this.compile=function(S,H,Y=null){Y===null&&(Y=S),d=bt.get(Y),d.init(H),y.push(d),Y.traverseVisible(function(L){L.isLight&&L.layers.test(H.layers)&&(d.pushLight(L),L.castShadow&&d.pushShadow(L))}),S!==Y&&S.traverseVisible(function(L){L.isLight&&L.layers.test(H.layers)&&(d.pushLight(L),L.castShadow&&d.pushShadow(L))}),d.setupLights();let K=new Set;return S.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let B=L.material;if(B)if(Array.isArray(B))for(let j=0;j<B.length;j++){let ft=B[j];rt(ft,Y,L),K.add(ft)}else rt(B,Y,L),K.add(B)}),y.pop(),d=null,K},this.compileAsync=function(S,H,Y=null){let K=this.compile(S,H,Y);return new Promise(L=>{function B(){if(K.forEach(function(j){Yt.get(j).currentProgram.isReady()&&K.delete(j)}),K.size===0){L(S);return}setTimeout(B,10)}Vt.get("KHR_parallel_shader_compile")!==null?B():setTimeout(B,10)})};let zt=null;function ie(S){zt&&zt(S)}function Ye(){un.stop()}function Nn(){un.start()}let un=new Wu;un.setAnimationLoop(ie),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(S){zt=S,A.setAnimationLoop(S),S===null?un.stop():un.start()},A.addEventListener("sessionstart",Ye),A.addEventListener("sessionend",Nn),this.render=function(S,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),A.enabled===!0&&A.isPresenting===!0&&(A.cameraAutoUpdate===!0&&A.updateCamera(H),H=A.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,H,F),d=bt.get(S,y.length),d.init(H),y.push(d),jt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ct.setFromProjectionMatrix(jt),Ot=this.localClippingEnabled,_t=lt.init(this.clippingPlanes,Ot),m=pt.get(S,M.length),m.init(),M.push(m),A.enabled===!0&&A.isPresenting===!0){let B=_.xr.getDepthSensingMesh();B!==null&&ei(B,H,-1/0,_.sortObjects)}ei(S,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(mt,St),oe=A.enabled===!1||A.isPresenting===!1||A.hasDepthSensing()===!1,oe&&Nt.addToRenderList(m,S),this.info.render.frame++,_t===!0&&lt.beginShadows();let Y=d.state.shadowsArray;Ct.render(Y,S,H),_t===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,L=m.transmissive;if(d.setupLights(),H.isArrayCamera){let B=H.cameras;if(L.length>0)for(let j=0,ft=B.length;j<ft;j++){let Pt=B[j];pn(K,L,S,Pt)}oe&&Nt.render(S);for(let j=0,ft=B.length;j<ft;j++){let Pt=B[j];Ie(m,S,Pt,Pt.viewport)}}else L.length>0&&pn(K,L,S,H),oe&&Nt.render(S),Ie(m,S,H);F!==null&&(D.updateMultisampleRenderTarget(F),D.updateRenderTargetMipmap(F)),S.isScene===!0&&S.onAfterRender(_,S,H),Se.resetDefaultState(),b=-1,g=null,y.pop(),y.length>0?(d=y[y.length-1],_t===!0&&lt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ei(S,H,Y,K){if(S.visible===!1)return;if(S.layers.test(H.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(H);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ct.intersectsSprite(S)){K&&fe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(jt);let j=z.update(S),ft=S.material;ft.visible&&m.push(S,j,ft,Y,fe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ct.intersectsObject(S))){let j=z.update(S),ft=S.material;if(K&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),fe.copy(S.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),fe.copy(j.boundingSphere.center)),fe.applyMatrix4(S.matrixWorld).applyMatrix4(jt)),Array.isArray(ft)){let Pt=j.groups;for(let Lt=0,Qt=Pt.length;Lt<Qt;Lt++){let qt=Pt[Lt],we=ft[qt.materialIndex];we&&we.visible&&m.push(S,j,we,Y,fe.z,qt)}}else ft.visible&&m.push(S,j,ft,Y,fe.z,null)}}let B=S.children;for(let j=0,ft=B.length;j<ft;j++)ei(B[j],H,Y,K)}function Ie(S,H,Y,K){let L=S.opaque,B=S.transmissive,j=S.transparent;d.setupLightsView(Y),_t===!0&&lt.setGlobalState(_.clippingPlanes,Y),K&&Gt.viewport(w.copy(K)),L.length>0&&Ze(L,H,Y),B.length>0&&Ze(B,H,Y),j.length>0&&Ze(j,H,Y),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function pn(S,H,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new Tn(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Ps:Di,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));let B=d.state.transmissionRenderTarget[K.id],j=K.viewport||w;B.setSize(j.z,j.w);let ft=_.getRenderTarget();_.setRenderTarget(B),_.getClearColor(V),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),oe&&Nt.render(Y);let Pt=_.toneMapping;_.toneMapping=oi;let Lt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),_t===!0&&lt.setGlobalState(_.clippingPlanes,K),Ze(S,Y,K),D.updateMultisampleRenderTarget(B),D.updateRenderTargetMipmap(B),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let qt=0,we=H.length;qt<we;qt++){let nt=H[qt],xt=nt.object,Ft=nt.geometry,ne=nt.material,Tt=nt.group;if(ne.side===ai&&xt.layers.test(K.layers)){let ke=ne.side;ne.side=nn,ne.needsUpdate=!0,Rn(xt,Y,K,Ft,ne,Tt),ne.side=ke,ne.needsUpdate=!0,Qt=!0}}Qt===!0&&(D.updateMultisampleRenderTarget(B),D.updateRenderTargetMipmap(B))}_.setRenderTarget(ft),_.setClearColor(V,J),Lt!==void 0&&(K.viewport=Lt),_.toneMapping=Pt}function Ze(S,H,Y){let K=H.isScene===!0?H.overrideMaterial:null;for(let L=0,B=S.length;L<B;L++){let j=S[L],ft=j.object,Pt=j.geometry,Lt=K===null?j.material:K,Qt=j.group;ft.layers.test(Y.layers)&&Rn(ft,H,Y,Pt,Lt,Qt)}}function Rn(S,H,Y,K,L,B){S.onBeforeRender(_,H,Y,K,L,B),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),L.onBeforeRender(_,H,Y,K,S,B),L.transparent===!0&&L.side===ai&&L.forceSinglePass===!1?(L.side=nn,L.needsUpdate=!0,_.renderBufferDirect(Y,H,K,L,S,B),L.side=ns,L.needsUpdate=!0,_.renderBufferDirect(Y,H,K,L,S,B),L.side=ai):_.renderBufferDirect(Y,H,K,L,S,B),S.onAfterRender(_,H,Y,K,L,B)}function wn(S,H,Y){H.isScene!==!0&&(H=de);let K=Yt.get(S),L=d.state.lights,B=d.state.shadowsArray,j=L.state.version,ft=st.getParameters(S,L.state,B,H,Y),Pt=st.getProgramCacheKey(ft),Lt=K.programs;K.environment=S.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(S.isMeshStandardMaterial?et:E).get(S.envMap||K.environment),K.envMapRotation=K.environment!==null&&S.envMap===null?H.environmentRotation:S.envMapRotation,Lt===void 0&&(S.addEventListener("dispose",Q),Lt=new Map,K.programs=Lt);let Qt=Lt.get(Pt);if(Qt!==void 0){if(K.currentProgram===Qt&&K.lightsStateVersion===j)return ot(S,ft),Qt}else ft.uniforms=st.getUniforms(S),S.onBeforeCompile(ft,_),Qt=st.acquireProgram(ft,Pt),Lt.set(Pt,Qt),K.uniforms=ft.uniforms;let qt=K.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(qt.clippingPlanes=lt.uniform),ot(S,ft),K.needsLights=ce(S),K.lightsStateVersion=j,K.needsLights&&(qt.ambientLightColor.value=L.state.ambient,qt.lightProbe.value=L.state.probe,qt.directionalLights.value=L.state.directional,qt.directionalLightShadows.value=L.state.directionalShadow,qt.spotLights.value=L.state.spot,qt.spotLightShadows.value=L.state.spotShadow,qt.rectAreaLights.value=L.state.rectArea,qt.ltc_1.value=L.state.rectAreaLTC1,qt.ltc_2.value=L.state.rectAreaLTC2,qt.pointLights.value=L.state.point,qt.pointLightShadows.value=L.state.pointShadow,qt.hemisphereLights.value=L.state.hemi,qt.directionalShadowMap.value=L.state.directionalShadowMap,qt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,qt.spotShadowMap.value=L.state.spotShadowMap,qt.spotLightMatrix.value=L.state.spotLightMatrix,qt.spotLightMap.value=L.state.spotLightMap,qt.pointShadowMap.value=L.state.pointShadowMap,qt.pointShadowMatrix.value=L.state.pointShadowMatrix),K.currentProgram=Qt,K.uniformsList=null,Qt}function G(S){if(S.uniformsList===null){let H=S.currentProgram.getUniforms();S.uniformsList=tr.seqWithValue(H.seq,S.uniforms)}return S.uniformsList}function ot(S,H){let Y=Yt.get(S);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function dt(S,H,Y,K,L){H.isScene!==!0&&(H=de),D.resetTextureUnits();let B=H.fog,j=K.isMeshStandardMaterial?H.environment:null,ft=F===null?_.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:pr,Pt=(K.isMeshStandardMaterial?et:E).get(K.envMap||j),Lt=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qt=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),qt=!!Y.morphAttributes.position,we=!!Y.morphAttributes.normal,nt=!!Y.morphAttributes.color,xt=oi;K.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(xt=_.toneMapping);let Ft=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ne=Ft!==void 0?Ft.length:0,Tt=Yt.get(K),ke=d.state.lights;if(_t===!0&&(Ot===!0||S!==g)){let Zn=S===g&&K.id===b;lt.setState(K,S,Zn)}let xe=!1;K.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ke.state.version||Tt.outputColorSpace!==ft||L.isBatchedMesh&&Tt.batching===!1||!L.isBatchedMesh&&Tt.batching===!0||L.isBatchedMesh&&Tt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Tt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Tt.instancing===!1||!L.isInstancedMesh&&Tt.instancing===!0||L.isSkinnedMesh&&Tt.skinning===!1||!L.isSkinnedMesh&&Tt.skinning===!0||L.isInstancedMesh&&Tt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Tt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Tt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Tt.instancingMorph===!1&&L.morphTexture!==null||Tt.envMap!==Pt||K.fog===!0&&Tt.fog!==B||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==lt.numPlanes||Tt.numIntersection!==lt.numIntersection)||Tt.vertexAlphas!==Lt||Tt.vertexTangents!==Qt||Tt.morphTargets!==qt||Tt.morphNormals!==we||Tt.morphColors!==nt||Tt.toneMapping!==xt||Tt.morphTargetsCount!==ne)&&(xe=!0):(xe=!0,Tt.__version=K.version);let mn=Tt.currentProgram;xe===!0&&(mn=wn(K,H,L));let Si=!1,gn=!1,Xi=!1,Le=mn.getUniforms(),mi=Tt.uniforms;if(Gt.useProgram(mn.program)&&(Si=!0,gn=!0,Xi=!0),K.id!==b&&(b=K.id,gn=!0),Si||g!==S){Gt.buffers.depth.getReversed()?(At.copy(S.projectionMatrix),Nf(At),Ff(At),Le.setValue(X,"projectionMatrix",At)):Le.setValue(X,"projectionMatrix",S.projectionMatrix),Le.setValue(X,"viewMatrix",S.matrixWorldInverse);let qi=Le.map.cameraPosition;qi!==void 0&&qi.setValue(X,Ht.setFromMatrixPosition(S.matrixWorld)),ae.logarithmicDepthBuffer&&Le.setValue(X,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Le.setValue(X,"isOrthographic",S.isOrthographicCamera===!0),g!==S&&(g=S,gn=!0,Xi=!0)}if(L.isSkinnedMesh){Le.setOptional(X,L,"bindMatrix"),Le.setOptional(X,L,"bindMatrixInverse");let Zn=L.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),Le.setValue(X,"boneTexture",Zn.boneTexture,D))}L.isBatchedMesh&&(Le.setOptional(X,L,"batchingTexture"),Le.setValue(X,"batchingTexture",L._matricesTexture,D),Le.setOptional(X,L,"batchingIdTexture"),Le.setValue(X,"batchingIdTexture",L._indirectTexture,D),Le.setOptional(X,L,"batchingColorTexture"),L._colorsTexture!==null&&Le.setValue(X,"batchingColorTexture",L._colorsTexture,D));let Sr=Y.morphAttributes;if((Sr.position!==void 0||Sr.normal!==void 0||Sr.color!==void 0)&&Xt.update(L,Y,mn),(gn||Tt.receiveShadow!==L.receiveShadow)&&(Tt.receiveShadow=L.receiveShadow,Le.setValue(X,"receiveShadow",L.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(mi.envMap.value=Pt,mi.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(mi.envMapIntensity.value=H.environmentIntensity),gn&&(Le.setValue(X,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&It(mi,Xi),B&&K.fog===!0&&ht.refreshFogUniforms(mi,B),ht.refreshMaterialUniforms(mi,K,q,it,d.state.transmissionRenderTarget[S.id]),tr.upload(X,G(Tt),mi,D)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(tr.upload(X,G(Tt),mi,D),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Le.setValue(X,"center",L.center),Le.setValue(X,"modelViewMatrix",L.modelViewMatrix),Le.setValue(X,"normalMatrix",L.normalMatrix),Le.setValue(X,"modelMatrix",L.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Zn=K.uniformsGroups;for(let qi=0,Yi=Zn.length;qi<Yi;qi++){let Mh=Zn[qi];W.update(Mh,mn),W.bind(Mh,mn)}}return mn}function It(S,H){S.ambientLightColor.needsUpdate=H,S.lightProbe.needsUpdate=H,S.directionalLights.needsUpdate=H,S.directionalLightShadows.needsUpdate=H,S.pointLights.needsUpdate=H,S.pointLightShadows.needsUpdate=H,S.spotLights.needsUpdate=H,S.spotLightShadows.needsUpdate=H,S.rectAreaLights.needsUpdate=H,S.hemisphereLights.needsUpdate=H}function ce(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(S,H,Y){Yt.get(S.texture).__webglTexture=H,Yt.get(S.depthTexture).__webglTexture=Y;let K=Yt.get(S);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Y===void 0,K.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,H){let Y=Yt.get(S);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(S,H=0,Y=0){F=S,T=H,P=Y;let K=!0,L=null,B=!1,j=!1;if(S){let Pt=Yt.get(S);if(Pt.__useDefaultFramebuffer!==void 0)Gt.bindFramebuffer(X.FRAMEBUFFER,null),K=!1;else if(Pt.__webglFramebuffer===void 0)D.setupRenderTarget(S);else if(Pt.__hasExternalTextures)D.rebindTextures(S,Yt.get(S.texture).__webglTexture,Yt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let qt=S.depthTexture;if(Pt.__boundDepthTexture!==qt){if(qt!==null&&Yt.has(qt)&&(S.width!==qt.image.width||S.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(S)}}let Lt=S.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(j=!0);let Qt=Yt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Qt[H])?L=Qt[H][Y]:L=Qt[H],B=!0):S.samples>0&&D.useMultisampledRTT(S)===!1?L=Yt.get(S).__webglMultisampledFramebuffer:Array.isArray(Qt)?L=Qt[Y]:L=Qt,w.copy(S.viewport),I.copy(S.scissor),N=S.scissorTest}else w.copy(Dt).multiplyScalar(q).floor(),I.copy(te).multiplyScalar(q).floor(),N=re;if(Gt.bindFramebuffer(X.FRAMEBUFFER,L)&&K&&Gt.drawBuffers(S,L),Gt.viewport(w),Gt.scissor(I),Gt.setScissorTest(N),B){let Pt=Yt.get(S.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pt.__webglTexture,Y)}else if(j){let Pt=Yt.get(S.texture),Lt=H||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Pt.__webglTexture,Y||0,Lt)}b=-1},this.readRenderTargetPixels=function(S,H,Y,K,L,B,j){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&j!==void 0&&(ft=ft[j]),ft){Gt.bindFramebuffer(X.FRAMEBUFFER,ft);try{let Pt=S.texture,Lt=Pt.format,Qt=Pt.type;if(!ae.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=S.width-K&&Y>=0&&Y<=S.height-L&&X.readPixels(H,Y,K,L,le.convert(Lt),le.convert(Qt),B)}finally{let Pt=F!==null?Yt.get(F).__webglFramebuffer:null;Gt.bindFramebuffer(X.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(S,H,Y,K,L,B,j){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&j!==void 0&&(ft=ft[j]),ft){let Pt=S.texture,Lt=Pt.format,Qt=Pt.type;if(!ae.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=S.width-K&&Y>=0&&Y<=S.height-L){Gt.bindFramebuffer(X.FRAMEBUFFER,ft);let qt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,qt),X.bufferData(X.PIXEL_PACK_BUFFER,B.byteLength,X.STREAM_READ),X.readPixels(H,Y,K,L,le.convert(Lt),le.convert(Qt),0);let we=F!==null?Yt.get(F).__webglFramebuffer:null;Gt.bindFramebuffer(X.FRAMEBUFFER,we);let nt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Uf(X,nt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,qt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,B),X.deleteBuffer(qt),X.deleteSync(nt),B}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,H=null,Y=0){S.isTexture!==!0&&(Dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1]);let K=Math.pow(2,-Y),L=Math.floor(S.image.width*K),B=Math.floor(S.image.height*K),j=H!==null?H.x:0,ft=H!==null?H.y:0;D.setTexture2D(S,0),X.copyTexSubImage2D(X.TEXTURE_2D,Y,0,0,j,ft,L,B),Gt.unbindTexture()},this.copyTextureToTexture=function(S,H,Y=null,K=null,L=0){S.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,S=arguments[1],H=arguments[2],L=arguments[3]||0,Y=null);let B,j,ft,Pt,Lt,Qt,qt,we,nt,xt=S.isCompressedTexture?S.mipmaps[L]:S.image;Y!==null?(B=Y.max.x-Y.min.x,j=Y.max.y-Y.min.y,ft=Y.isBox3?Y.max.z-Y.min.z:1,Pt=Y.min.x,Lt=Y.min.y,Qt=Y.isBox3?Y.min.z:0):(B=xt.width,j=xt.height,ft=xt.depth||1,Pt=0,Lt=0,Qt=0),K!==null?(qt=K.x,we=K.y,nt=K.z):(qt=0,we=0,nt=0);let Ft=le.convert(H.format),ne=le.convert(H.type),Tt;H.isData3DTexture?(D.setTexture3D(H,0),Tt=X.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(D.setTexture2DArray(H,0),Tt=X.TEXTURE_2D_ARRAY):(D.setTexture2D(H,0),Tt=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,H.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,H.unpackAlignment);let ke=X.getParameter(X.UNPACK_ROW_LENGTH),xe=X.getParameter(X.UNPACK_IMAGE_HEIGHT),mn=X.getParameter(X.UNPACK_SKIP_PIXELS),Si=X.getParameter(X.UNPACK_SKIP_ROWS),gn=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,xt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,xt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Pt),X.pixelStorei(X.UNPACK_SKIP_ROWS,Lt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Qt);let Xi=S.isDataArrayTexture||S.isData3DTexture,Le=H.isDataArrayTexture||H.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let mi=Yt.get(S),Sr=Yt.get(H),Zn=Yt.get(mi.__renderTarget),qi=Yt.get(Sr.__renderTarget);Gt.bindFramebuffer(X.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Gt.bindFramebuffer(X.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let Yi=0;Yi<ft;Yi++)Xi&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Yt.get(S).__webglTexture,L,Qt+Yi),S.isDepthTexture?(Le&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Yt.get(H).__webglTexture,L,nt+Yi),X.blitFramebuffer(Pt,Lt,B,j,qt,we,B,j,X.DEPTH_BUFFER_BIT,X.NEAREST)):Le?X.copyTexSubImage3D(Tt,L,qt,we,nt+Yi,Pt,Lt,B,j):X.copyTexSubImage2D(Tt,L,qt,we,nt+Yi,Pt,Lt,B,j);Gt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Le?S.isDataTexture||S.isData3DTexture?X.texSubImage3D(Tt,L,qt,we,nt,B,j,ft,Ft,ne,xt.data):H.isCompressedArrayTexture?X.compressedTexSubImage3D(Tt,L,qt,we,nt,B,j,ft,Ft,xt.data):X.texSubImage3D(Tt,L,qt,we,nt,B,j,ft,Ft,ne,xt):S.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,L,qt,we,B,j,Ft,ne,xt.data):S.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,L,qt,we,xt.width,xt.height,Ft,xt.data):X.texSubImage2D(X.TEXTURE_2D,L,qt,we,B,j,Ft,ne,xt);X.pixelStorei(X.UNPACK_ROW_LENGTH,ke),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,xe),X.pixelStorei(X.UNPACK_SKIP_PIXELS,mn),X.pixelStorei(X.UNPACK_SKIP_ROWS,Si),X.pixelStorei(X.UNPACK_SKIP_IMAGES,gn),L===0&&H.generateMipmaps&&X.generateMipmap(Tt),Gt.unbindTexture()},this.copyTextureToTexture3D=function(S,H,Y=null,K=null,L=0){return S.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,K=arguments[1]||null,S=arguments[2],H=arguments[3],L=arguments[4]||0),Dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,H,Y,K,L)},this.initRenderTarget=function(S){Yt.get(S).__webglFramebuffer===void 0&&D.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?D.setTextureCube(S,0):S.isData3DTexture?D.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?D.setTexture2DArray(S,0):D.setTexture2D(S,0),Gt.unbindTexture()},this.resetState=function(){T=0,P=0,F=null,Gt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Ha=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cs=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fr=class extends Hn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=zn,h=zn,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class extends Bn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new me,Mu=new me,wa=[],bu=new Ui,P1=new me,Ir=new _e,Pr=new Ts,Kn=class extends _e{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,P1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),bu.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Pr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(i),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Mu.multiplyMatrices(i,$s),Ir.matrixWorld=Mu,Ir.raycast(t,wa);for(let a=0,o=wa.length;a<o;a++){let l=wa[a];l.instanceId=r,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(s*this.count),s,this.count,Ac,vi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Va=class n extends Vn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new Z,h=new ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(o,3)),this.setAttribute("uv",new ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var as=class n extends Vn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new Z,p=new Z,f=[],x=[],v=[],m=[];for(let d=0;d<=i;d++){let M=[],y=d/i,_=0;d===0&&a===0?_=.5/e:d===i&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){let T=C/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+y*o),x.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(T+_,1-y),M.push(c++)}h.push(M)}for(let d=0;d<i;d++)for(let M=0;M<e;M++){let y=h[d][M+1],_=h[d][M],C=h[d+1][M],T=h[d+1][M+1];(d!==0||a>0)&&f.push(y,_,T),(d!==i-1||l<Math.PI)&&f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new ze(x,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ga=class extends ss{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Wa=class extends ss{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Sa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function L1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var dr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends dr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Th:r=t,o=2*e-i;break;case Ah:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:a=t,l=2*i-e;break;case Ah:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),v=x*x,m=v*x,d=-p*m+2*p*v-p*x,M=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*x+1,y=(-1-f)*m+(1.5+f)*v+.5*x,_=f*m-f*v;for(let C=0;C!==o;++C)r[C]=d*a[h+C]+M*a[c+C]+y*a[l+C]+_*a[u+C];return r}},lc=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},cc=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sa(e,this.TimeBufferType),this.values=Sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Sa(t.times,Array),values:Sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Ro}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&L1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,p=u-i,f=u+i;for(let x=0;x!==i;++x){let v=e[u+x];if(v!==e[p+x]||v!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,p=a*i;for(let f=0;f!==i;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Gl;var Rs=class extends li{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Pa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends li{};hc.prototype.ValueTypeName="color";var uc=class extends li{};uc.prototype.ValueTypeName="number";var fc=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)We.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xa=class extends li{InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends li{constructor(t,e,i){super(t,e,i)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Pa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends li{};dc.prototype.ValueTypeName="vector";var pc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},D1=new pc,mc=class{constructor(t){this.manager=t!==void 0?t:D1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends An{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},qa=class extends Br{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sl=new me,wu=new Z,Su=new Z,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Eu=new me,Lr=new Z,rl=new Z,gc=class extends Ya{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Lr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Lr),rl.copy(i.position),rl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(rl),i.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Eu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu)}},Za=class extends Br{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},xc=class extends Ya{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new xc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kc="\\[\\]\\.:\\/",k1=new RegExp("["+kc+"]","g"),Uc="[^"+kc+"]",U1="[^"+kc.replace("\\.","")+"]",N1=/((?:WC+[\/:])*)/.source.replace("WC",Uc),F1=/(WCOD+)?/.source.replace("WCOD",U1),O1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),z1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),B1=new RegExp("^"+N1+F1+O1+z1+"$"),H1=["material","materials","bones","map"],vc=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k1,"")}static parseTrackName(t){let e=B1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);H1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=vc;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);var Tu=new me,Ja=class{constructor(t,e,i=0,s=1/0){this.ray=new Ua(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,i=[]){return yc(t,this,i,e),i.sort(Au),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)yc(t[s],this,i,e);return i.sort(Au),i}};function Au(n,t){return n.distance-t.distance}function yc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)yc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Nc=["cutstone","flagstone","brick","plank","plaster","cloth","earth","wicker","brass","skin","pile","smooth"],Vr=Object.fromEntries(Nc.map((n,t)=>[n,t])),Fc=[2,3,1.2,1.2,3,.5,3,.5,.5,1,.5,2],V1=[1,1.1,.9,.7,.55,.5,.8,1,.32,.45,.6,.12],G1=[.86,.8,.88,.72,.93,.92,.97,.8,.34,.7,.96,.6],W1=[.15,.17,.2,.16,.05,.04,.07,.14,.05,.1,.05,.04];function $u(n,t,e=4,i=6,s=.5){let r=t,a=()=>(r=r*1664525+1013904223>>>0)/4294967296,o=new Float32Array(n*n),l=1,c=0;for(let h=0,u=e;h<i&&u<=n;h++,u*=2){let p=new Float32Array(u*u);for(let f=0;f<p.length;f++)p[f]=a();for(let f=0;f<n;f++){let x=f*u/n,v=x|0,m=x-v,d=m*m*(3-2*m),M=(v+1)%u;for(let y=0;y<n;y++){let _=y*u/n,C=_|0,T=_-C,P=T*T*(3-2*T),F=(C+1)%u;o[f*n+y]+=l*((p[v*u+C]*(1-P)+p[v*u+F]*P)*(1-d)+(p[M*u+C]*(1-P)+p[M*u+F]*P)*d)}}c+=l,l*=s}for(let h=0;h<o.length;h++)o[h]/=c;return o}var gr=(n,t=0)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Oi=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Ju=n=>n-Math.round(n);function X1(n){let t=$u(n,7,8,6,.62),e=$u(n,21,3,5,.5),i=(m,d,M)=>m[((M*n|0)&n-1)*n+((d*n|0)&n-1)],s=(m,d,M)=>{let y=[];for(let _=0;_<m;_++)for(let C=0;C<m;C++)y.push([(C+.5+(gr(C+d,_)-.5)*.75)/m,(_+.5+(gr(C,_+d+9)-.5)*.75)/m,gr(C*3+d,_*7)]);return(_,C)=>{let T=9,P=9,F=0;for(let b of y){let g=Math.abs(Ju(_-b[0]))*m,w=Math.abs(Ju(C-b[1]))*m,I=M?Math.max(g,w)*.72+(g+w)*.28:Math.hypot(g,w);I<T?(P=T,T=I,F=b[2]):I<P&&(P=I)}return[P-T,F]}},r=s(5,3,!0),a=s(9,11,!1),o=(m,d,M,y,_,C)=>{d+=(i(e,m,d)-.5)*C;let T=Math.floor(d*M),P=T%2*.5+(gr(T,5)-.5)*.3,F=m*y+P,b=(Math.floor(F)%y+y)%y,g=F-Math.floor(F),w=d*M-T,I=Math.min(Math.min(g,1-g)/y,Math.min(w,1-w)/M);return[Oi(0,_,I+(i(t,m,d)-.5)*_*.9),gr(b+1,(T%M+M)%M+1),b,T]},l={cutstone:(m,d)=>{let[M,y]=o(m,d,4,2,.016,.012),_=i(t,m,d),C=Oi(.62,.78,i(t,m*2,d*2));return[M*(.72+.1*y+.22*_-.16*C),y]},flagstone:(m,d)=>{let M=(i(e,m,d)-.5)*.05,[y,_]=r(m+M,d+M),C=i(t,m,d);return[.12+Oi(0,.17,y+(C-.5)*.12)*(.52+.14*_+.24*C),_]},brick:(m,d)=>{let[M,y]=o(m,d,8,4,.013,.006),_=i(t,m,d);return[M*(.7+.14*y+.24*_),y]},plank:(m,d)=>{let M=i(t,m*3,d*.25),y=i(e,m*2,d),_=Math.sin((y*7+m*9)*6.283),C=Oi(.03,0,Math.abs(i(e,m*4+.4,d*.5+.2)-.5))*Oi(.55,.7,M);return[.58+.3*M+.07*_-.34*C,y]},plaster:(m,d)=>{let M=i(e,m,d),y=i(t,m,d),_=Oi(.012,0,Math.abs(i(e,d+.31,m+.17)-.5))*Oi(.52,.62,M);return[.45+.4*M+.16*y-.3*_,M]},cloth:(m,d)=>{let y=Math.sin(m*26*6.283),_=Math.sin(d*26*6.283);return[.5+.2*((Math.floor(m*26*2)+Math.floor(d*26*2))%2?y*y:_*_)+.12*i(t,m,d),i(e,m,d)]},earth:(m,d)=>{let[M,y]=a(m,d),_=y>.72?Oi(.25,.6,M)*.35:0;return[.35+.4*i(e,m,d)+.2*i(t,m,d)+_,i(e,d,m)]},wicker:(m,d)=>{let y=Math.floor(m*7),_=Math.floor(d*7*2),C=(y+_)%2,T=m*7-y,P=d*7*2-_;return[(C?Math.sin(T*3.14)*.85+.1:.42+.2*Math.sin(P*3.14))*(.85+.2*i(t,m,d)),gr(y,_)]},brass:(m,d)=>{let[M,y]=a(m,d);return[.4+.4*Oi(0,.5,M)+.08*i(t,m,d),y]},skin:(m,d)=>{let M=i(e,m*2,d*2),y=i(t,m,d);return[.3+.5*M+.25*y,y]},pile:(m,d)=>{let M=Math.sin(m*40*6.283),y=i(t,m*2,d*2);return[.45+.12*M+.3*y,i(e,m,d)]},smooth:(m,d)=>[.5+.3*i(e,m,d)+.1*i(t,m,d),i(e,d,m)]},c=Nc.length,h=new Uint8Array(n*n*4*c),u=new Float32Array(n*n);Nc.forEach((m,d)=>{let M=l[m],y=new Float32Array(n*n),_=d*n*n*4;for(let T=0;T<n;T++)for(let P=0;P<n;P++){let F=M(P/n,T/n);u[T*n+P]=F[0],y[T*n+P]=F[1]}let C=V1[d]*n/256/(Fc[d]/2)*3.4;for(let T=0;T<n;T++)for(let P=0;P<n;P++){let F=(g,w)=>u[(w+n)%n*n+(g+n)%n],b=_+(T*n+P)*4;h[b]=Math.min(255,Math.max(0,u[T*n+P]*255)),h[b+1]=Math.min(255,Math.max(0,127.5+(F(P-1,T)-F(P+1,T))*C*127.5)),h[b+2]=Math.min(255,Math.max(0,127.5+(F(P,T-1)-F(P,T+1))*C*127.5)),h[b+3]=Math.min(255,Math.max(0,y[T*n+P]*255))}});let p=new or(h,n,n,c);p.format=En,p.wrapS=p.wrapT=sr,p.minFilter=xi,p.magFilter=fn,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0;let f=new Uint8Array(n*n*4),x=(m,d)=>e[(d+n)%n*n+(m+n)%n]*.7+t[(d+n)%n*n+(m+n)%n]*.3;for(let m=0;m<n;m++)for(let d=0;d<n;d++){let M=(m*n+d)*4;f[M]=x(d,m)*255,f[M+1]=Math.min(255,Math.max(0,127.5+(x(d-1,m)-x(d+1,m))*9*127.5)),f[M+2]=Math.min(255,Math.max(0,127.5+(x(d,m-1)-x(d,m+1))*9*127.5)),f[M+3]=t[m*n+d]*255}let v=new fr(f,n,n,En);return v.wrapS=v.wrapT=sr,v.minFilter=xi,v.magFilter=fn,v.generateMipmaps=!0,v.needsUpdate=!0,Ku={D:h,N:n},{surfaces:p,noise:v}}var Ku;function Oc(n,t,e){let{D:i,N:s}=Ku,r=Vr[n],a=Fc[r],o=l=>(Math.floor(l/a*s)%s+s)%s;return i[(r*s*s+o(e)*s+o(t))*4]/255}var $e={uTime:{value:0},uWind:{value:1},uLibrary:{value:null},uNoise:{value:null},uLamp:{value:null},uLampBox:{value:new Te(-20,-16,40,32)},uLampColor:{value:new Ut("#ffb060")},uLit:{value:1},uGlow:{value:1},uHot:{value:1},uOil:{value:null},uSteps:{value:new Te(0,1,0,0)}};function ju(n){let t=X1(n);$e.uLibrary.value=t.surfaces,$e.uNoise.value=t.noise}var q1=n=>`
  float kitShadow(sampler2D map, vec3 c, float spread){
    float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853;
    float gap=0.,hit=0.;
    ${n>6?`for(int i=0;i<6;i++){float r=sqrt((float(i)+.5)/6.),t=float(i)*2.3999632+a;float d=unpackRGBAToDepth(texture2D(map,c.xy+vec2(cos(t),sin(t))*r*spread*1.6));if(d<c.z){gap+=c.z-d;hit+=1.;}}
    if(hit<.5)return 1.; float s=clamp(gap/hit*22.,.16,1.)*spread;`:"float s=spread*.55;"}
    float lit=0.; for(int i=0;i<${n};i++){float r=sqrt((float(i)+.5)/${n}.),t=float(i)*2.3999632+a*1.7;lit+=step(c.z,unpackRGBAToDepth(texture2D(map,c.xy+vec2(cos(t),sin(t))*r*s)));}
    return lit/${n}.;
  }`;function Qu(n){let t=ue,e="shadowmap_pars_fragment";t[e+"_was"]??=t[e],t[e]=t[e+"_was"].replace("float getShadow(",q1(n)+`
	float getShadow(`).replace(/shadow = texture2DCompare\( shadowMap, shadowCoord\.xy, shadowCoord\.z \);/,"shadow = kitShadow( shadowMap, shadowCoord.xyz, shadowRadius );")}var Y1=`
attribute vec4 aM; attribute vec2 aX;
#ifdef USE_INSTANCING
attribute float iLit;
#endif
uniform float uTime,uWind;
varying vec2 vS; varying vec4 vM; varying vec3 vW; varying float vAo,vLitUp,vId; flat varying int vLayer;
`,Z1=`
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
`,$1=`
precision highp sampler2DArray;
uniform sampler2DArray uLibrary; uniform sampler2D uLamp,uNoise,uOil; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uLit,uGlow,uTime,uHot; uniform vec4 uSteps;
varying vec2 vS; varying vec4 vM; varying vec3 vW; varying float vAo,vLitUp,vId; flat varying int vLayer;
const float kSize[12]=float[12](${Fc.map(n=>n.toFixed(2)).join()});
const float kRough[12]=float[12](${G1.map(n=>n.toFixed(2)).join()});
const float kShade[12]=float[12](${W1.map(n=>n.toFixed(2)).join()});
vec4 kitS; vec4 kitB; float kitWet;
float kitUp(){ return vW.y-clamp(ceil((uSteps.x-vW.z)/uSteps.y),0.,uSteps.w)*uSteps.z; }
`;function Gr(n={},{bump:t=!0,detail:e=!0,onlyLamps:i=!1}={}){let s=n.simple?Wa:Ga;delete n.simple;let r=new s({vertexColors:!0,...n});r.defines={...r.defines};let a=[t,e,i,s.name].join();return r.customProgramCacheKey=()=>"kit"+a,r.onBeforeCompile=o=>{Object.assign(o.uniforms,$e),o.vertexShader=o.vertexShader.replace("#include <common>","#include <common>"+Y1).replace("#include <begin_vertex>",Z1);let l=o.fragmentShader.replace("#include <common>","#include <common>"+$1);l=l.replace("#include <map_fragment>",`
      kitB=texture2D(uNoise,vW.xz*.043+vW.y*.031);
      { float z=kSize[vLayer]; kitS=texture(uLibrary,vec3(vS/z,float(vLayer)));
        vec2 rep=floor(vS/z); float own=fract(kitS.a+fract(sin(dot(rep,vec2(41.3,17.7))+vId*9.)*4375.5));
        float shade=1.+(own-.5)*2.*kShade[vLayer]+(vId-.5)*.07+(kitB.r-.5)*.34;
        diffuseColor.rgb*=shade; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.05,1.,.92),(kitB.a-.5)*1.4+own*.3);
        diffuseColor.rgb*=mix(.56,1.,smoothstep(.04,.45,kitS.r)); }
      kitWet=texture2D(uOil,(vW.xz-uLampBox.xy)/uLampBox.zw).r*step(kitUp(),.35);`),!i&&!r.isMeshLambertMaterial&&(l=l.replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=vM.z<0.?kRough[vLayer]:vM.z;
        roughnessFactor=clamp(roughnessFactor+(.5-kitS.r)*.34+(kitB.r-.5)*.5-kitWet*.42*smoothstep(.35,.7,kitS.r+kitB.a*.3),.12,1.);`).replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"),t&&(l=l.replace("#include <normal_fragment_maps>",`
        { vec2 sl=kitS.gb*2.-1.; ${e?"vec4 fineN=texture2D(uNoise,vS*1.7+vId); sl+=(fineN.gb*2.-1.)*.16;":""}
          vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vS),s1=dFdy(vS); vec3 N=normal;
          vec3 qa=cross(q1,N),qb=cross(N,q0); vec3 T=qa*s0.x+qb*s1.x,B=qa*s0.y+qb*s1.y; float dt=max(dot(T,T),dot(B,B)); float sc=dt==0.?0.:inversesqrt(dt);
          normal=normalize(N+(T*sl.x+B*sl.y)*sc*faceDirection); }`))),l=l.replace("#include <emissivemap_fragment>",`
      if(vM.w>0.){ float on=vLitUp*clamp((uGlow*1.08-fract(vM.w))*14.,0.,1.); totalEmissiveRadiance+=vColor.rgb*vColor.rgb*floor(vM.w)*uHot*on*(.93+.07*sin(uTime*6.+vId*40.)); }`),l=l.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
      { vec4 l=texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw); float I=l.r*l.r*7.; vec3 nW=inverseTransformDirection(normal,viewMatrix);
        float up=kitUp(); vec3 to=normalize(vec3(l.g*2.-1.,.55-smoothstep(.6,2.4,up)*.9,l.b*2.-1.)); irradiance+=uLampColor*I*uLit*(.3+.95*max(0.,dot(nW,to)))*exp(-max(0.,up-1.9)*.62)*vAo; }`),l=l.replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=vAo*mix(.62,1.,kitS.r); reflectedLight.directDiffuse*=mix(1.,vAo,.45); reflectedLight.indirectSpecular*=vAo;"),o.fragmentShader=l},r}function zi(n,t,e){let i=new Kn(n,t,e);return i.lit=new Gn(new Float32Array(e).fill(1),1),i.lit.setUsage(Lc),n.setAttribute("iLit",i.lit),i.instanceMatrix.setUsage(Lc),i.count=0,i.frustumCulled=!1,i}var to=class{constructor(t,e,i,s,r=3){this.x=t,this.z=e,this.w=i,this.d=s,this.nx=Math.round(i*r),this.nz=Math.round(s*r),this.data=new Uint8Array(this.nx*this.nz*4),this.oil=new Uint8Array(this.nx*this.nz*4);let a=o=>{let l=new fr(o,this.nx,this.nz,En);return l.magFilter=l.minFilter=fn,l.needsUpdate=!0,l};this.map=a(this.data),this.oilMap=a(this.oil),$e.uLamp.value=this.map,$e.uOil.value=this.oilMap,$e.uLampBox.value.set(t,e,i,s)}light(t,e){let{nx:i,nz:s,data:r}=this,a=new Float32Array(i*s),o=new Float32Array(i*s),l=new Float32Array(i*s);for(let c of t){let h=c.reach,u=Math.max(0,Math.floor((c.x-h-this.x)/this.w*i)),p=Math.min(i-1,Math.ceil((c.x+h-this.x)/this.w*i)),f=Math.max(0,Math.floor((c.z-h-this.z)/this.d*s)),x=Math.min(s-1,Math.ceil((c.z+h-this.z)/this.d*s));for(let v=f;v<=x;v++)for(let m=u;m<=p;m++){let d=this.x+(m+.5)/i*this.w,M=this.z+(v+.5)/s*this.d,y=c.x-d,_=c.z-M,C=Math.hypot(y,_);if(C>h)continue;let T=1-C/h,P=c.power*T*T/(.35+C*C*.45);if(e){let g=Math.ceil(C/.5);for(let w=1;w<g;w++)if(e(d+y*w/g,M+_*w/g)){P*=.12;break}}let F=v*i+m,b=P/Math.max(C,.6);a[F]+=P,o[F]+=y*b,l[F]+=_*b}}for(let c=0;c<a.length;c++){let h=Math.max(a[c],1e-4);r[c*4]=Math.min(255,Math.sqrt(a[c]/7)*255),r[c*4+1]=127.5+o[c]/h*127,r[c*4+2]=127.5+l[c]/h*127,r[c*4+3]=255}this.field=a,this.map.needsUpdate=!0}at(t,e){let i=Math.floor((t-this.x)/this.w*this.nx),s=Math.floor((e-this.z)/this.d*this.nz);return this.field?.[s*this.nx+i]||0}shine(t){let{nx:e,nz:i,oil:s}=this;s.fill(0);for(let r of t){let a=r.r,o=Math.max(0,Math.floor((r.x-a-this.x)/this.w*e)),l=Math.min(e-1,Math.ceil((r.x+a-this.x)/this.w*e)),c=Math.max(0,Math.floor((r.z-a-this.z)/this.d*i)),h=Math.min(i-1,Math.ceil((r.z+a-this.z)/this.d*i));for(let u=c;u<=h;u++)for(let p=o;p<=l;p++){let f=Math.hypot(r.x-this.x-(p+.5)/e*this.w,r.z-this.z-(u+.5)/i*this.d);if(f<a){let x=(u*e+p)*4;s[x]=Math.max(s[x],(1-f/a)*255)}}}this.oilMap.needsUpdate=!0}};var J1={high:{name:"high",ratio:2,taps:16,shadow:2048,lamps:6,library:512,post:!0,scatter:1,steps:14,msaa:4,blur:26,ao:12,steam:8},medium:{name:"medium",ratio:1.5,taps:9,shadow:1536,lamps:4,library:256,post:!0,scatter:.5,steps:8,msaa:2,blur:16,ao:7,steam:6},low:{name:"low",ratio:1.5,taps:5,shadow:1024,lamps:2,library:256,post:!1,scatter:.15,steps:0,msaa:0,blur:0,ao:0,steam:3}};function e0(){let n=Math.min(screen.width,screen.height)<700,t=matchMedia("(pointer: coarse)").matches;return n||t&&(navigator.hardwareConcurrency||4)<=6?"low":(navigator.hardwareConcurrency||4)>=8&&!t?"high":"medium"}var t0=`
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
}`,eo={kExposure:{value:1}},K1="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",no=class{constructor(t,e){if(this.q=J1[e],this.canvas=t,Qu(this.q.taps),!this.q.post){let r=ue;r.tonemapping_pars_was??=r.tonemapping_pars_fragment,r.tonemapping_pars_fragment=r.tonemapping_pars_was.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",t0.replace(/kExposure/g,"toneMappingExposure").replace("uniform float toneMappingExposure;","")+`
vec3 CustomToneMapping( vec3 color ) { return kitGrade(color); }`)}let i=this.r=new Ba({canvas:t,antialias:!this.q.post,powerPreference:"high-performance",stencil:!1});i.shadowMap.enabled=!0,i.shadowMap.type=Cu,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,i.toneMapping=this.q.post?oi:wc,i.info.autoReset=!1,i.autoClear=!1,ju(this.q.library),this.scene=new Cs,this.after=new Cs,this.cam=new ln(30,1,1,260),this.key=new $a("#ffd9a0",3),this.key.castShadow=!0,this.key.shadow.mapSize.setScalar(this.q.shadow),this.key.shadow.bias=-.0012,this.key.shadow.normalBias=.035,this.key.shadow.radius=.008;let s=this.key.shadow.camera;s.left=-17,s.right=17,s.top=15,s.bottom=-15,s.near=1,s.far=90,this.fill=new qa("#9cc4d8","#8a6a48",.7),this.scene.add(this.key,this.key.target,this.fill),this.pool=Array.from({length:this.q.lamps},()=>{let r=new Za("#ffab55",0,8,1.6);return this.scene.add(r),r}),this.blur=0,this.focus=20,this.bloom=1,this.ratio=1,this.w=this.h=0,this.stats={calls:0,triangles:0},this.q.post&&this.finish()}finish(){let t=(a,o,l={})=>new je({uniforms:a,vertexShader:K1,fragmentShader:o,depthTest:!1,depthWrite:!1,...l});this.quad=new _e(new Ni(2,2)),this.quad.frustumCulled=!1,this.flat=new Cs,this.flat.add(this.quad),this.eye=new cr;let e={type:Ps,minFilter:fn,magFilter:fn,depthBuffer:!1};this.world=new Tn(4,4,{...e,depthBuffer:!0,samples:this.q.msaa}),this.world.depthTexture=new ur(4,4,ki),this.whole=new Tn(4,4,e),this.soft=new Tn(4,4,e),this.glows=Array.from({length:5},()=>[new Tn(4,4,e),new Tn(4,4,e)]);let i="uniform sampler2D tDepth; uniform float near,far; float deep(vec2 u){ float z=texture2D(tDepth,u).r; return near*far/(far-z*(far-near)); }",s=this.lens={tDepth:{value:this.world.depthTexture},near:{value:1},far:{value:260}};this.mShade=t({...s,tMap:{value:this.world.texture},px:{value:new ve},reach:{value:1}},`${i} varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float reach;
      void main(){ vec4 c=texture2D(tMap,vUv); float d=deep(vUv);
        ${this.q.ao?`if(d<120.){ float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))*6.283,o=0.; vec2 g=vec2(deep(vUv+vec2(px.x*2.,0.))-deep(vUv-vec2(px.x*2.,0.)),deep(vUv+vec2(0.,px.y*2.))-deep(vUv-vec2(0.,px.y*2.)))*.25; g=clamp(g,-d*.012,d*.012);
          for(int i=0;i<${this.q.ao};i++){ float r=(float(i)+.7)/${this.q.ao}.; r*=r; float t=float(i)*2.4+a; vec2 s=vec2(cos(t),sin(t))*r*reach/d*vec2(px.x/px.y,1.); float e=d+dot(g,s/px)-deep(vUv+s); o+=smoothstep(.02,.16,e)*(1.-smoothstep(.5,1.6,e)); }
          float l=dot(c.rgb,vec3(.33)); c.rgb*=1.-min(.62,o/${this.q.ao}.*1.25)*(1.-smoothstep(1.2,3.,l)); }`:""}
        gl_FragColor=vec4(c.rgb,1.); }`),this.mBright=t({tMap:{value:null},px:{value:new ve},first:{value:1}},`varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float first;
      vec3 k(vec2 u){ vec3 c=min(texture2D(tMap,u).rgb,vec3(14.)); if(first>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.05,2.6,l); } return c; }
      void main(){ vec3 c=k(vUv)*4.; c+=k(vUv+px*vec2(1.,1.))+k(vUv+px*vec2(-1.,1.))+k(vUv+px*vec2(1.,-1.))+k(vUv+px*vec2(-1.,-1.)); gl_FragColor=vec4(c/8.,1.); }`),this.mGrow=t({tMap:{value:null},tMore:{value:null},px:{value:new ve}},`varying vec2 vUv; uniform sampler2D tMap,tMore; uniform vec2 px;
      void main(){ vec3 c=texture2D(tMore,vUv).rgb*4.; for(int i=0;i<4;i++){ float a=float(i)*1.5708; c+=texture2D(tMore,vUv+vec2(cos(a),sin(a))*px*2.).rgb*2.; c+=texture2D(tMore,vUv+vec2(cos(a+.785),sin(a+.785))*px*1.7).rgb; } gl_FragColor=vec4(texture2D(tMap,vUv).rgb+c/16.*.92,1.); }`);let r="uniform float focus,blur; float coc(float d){ return clamp((d-focus)/focus*blur,-1.,1.); }";this.lensBlur={focus:{value:20},blur:{value:0}},this.mBlur=t({...s,...this.lensBlur,tMap:{value:null},px:{value:new ve}},`${i}${r} varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px;
      void main(){ float me=abs(coc(deep(vUv))),w=1.; vec3 c=min(texture2D(tMap,vUv).rgb,vec3(9.)); float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))*6.283;
        for(int i=0;i<${this.q.blur||1};i++){ float r=sqrt((float(i)+.5)/${this.q.blur||1}.),t=float(i)*2.4+a; vec2 u=vUv+vec2(cos(t),sin(t))*r*px*11.; float s=coc(deep(u)),k=smoothstep(r-.25,r+.1,s<0.?abs(s):min(abs(s),max(me,.02)*1.4)); c+=min(texture2D(tMap,u).rgb,vec3(9.))*k; w+=k; }
        gl_FragColor=vec4(c/w,1.); }`),this.mLast=t({...s,...this.lensBlur,...eo,tMap:{value:this.whole.texture},tSoft:{value:this.soft.texture},tGlow:{value:this.glows[0][1].texture},glow:{value:1},dim:{value:0}},`${i}${r}${t0} varying vec2 vUv; uniform sampler2D tMap,tSoft,tGlow; uniform float glow,dim;
      void main(){ vec3 c=texture2D(tMap,vUv).rgb; if(blur>0.){ c=mix(c,texture2D(tSoft,vUv).rgb,smoothstep(.05,.3,abs(coc(deep(vUv))))); }
        c+=texture2D(tGlow,vUv).rgb*glow*.3; vec2 q=vUv-.5; c*=1.-dot(q,q)*.62; c*=1.-dim; c=kitGrade(c);
        c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
        gl_FragColor=vec4(c,1.); gl_FragColor=sRGBTransferOETF(gl_FragColor); }`)}size(t,e,i=Math.min(devicePixelRatio||1,this.q.ratio)){if(t===this.w&&e===this.h&&i===this.ratio||(this.w=t,this.h=e,this.ratio=i,this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),!this.q.post))return;let s=Math.max(4,Math.floor(t*i)),r=Math.max(4,Math.floor(e*i));this.W=s,this.H=r,this.world.setSize(s,r),this.whole.setSize(s,r),this.soft.setSize(s>>1,r>>1),this.glows.forEach((a,o)=>a.forEach(l=>l.setSize(Math.max(2,s>>o+1),Math.max(2,r>>o+1))))}lend(t,e,i){let s=t.map(r=>[r,(r.x-e.x)**2+(r.z-e.z)**2]).sort((r,a)=>r[1]-a[1]).slice(0,this.pool.length);this.pool.forEach((r,a)=>{let o=s[a]?.[0];r.intensity=o?i*o.power:0,o&&(r.position.set(o.x,o.y,o.z),r.color.set(o.color||"#ffab55"))})}draw(){let{r:t}=this;if(t.info.reset(),!this.q.post){t.setRenderTarget(null),t.toneMappingExposure=eo.kExposure.value,t.clear(),t.render(this.scene,this.cam),t.render(this.after,this.cam),this.stats={calls:t.info.render.calls,triangles:t.info.render.triangles};return}this.lens.near.value=this.cam.near,this.lens.far.value=this.cam.far,t.setRenderTarget(this.world),t.clear(),t.render(this.scene,this.cam);let e=(s,r,a)=>{if(a)for(let o in a){let l=s.uniforms[o];l.value?.isVector2?l.value.set(...a[o]):l.value=a[o]}this.quad.material=s,t.setRenderTarget(r),t.render(this.flat,this.eye)};e(this.mShade,this.whole,{px:[1/this.W,1/this.H],reach:this.cam.projectionMatrix.elements[5]*.45}),xr.uUnder.value=this.world.texture,xr.uDeep.value=this.world.depthTexture,xr.uLens.value.set(this.cam.near,this.cam.far,1/this.W,1/this.H),t.setRenderTarget(this.whole),t.render(this.after,this.cam),this.stats={calls:t.info.render.calls,triangles:t.info.render.triangles};let i=this.whole.texture;this.glows.forEach(([s],r)=>{e(this.mBright,s,{tMap:i,px:[1/(this.W>>r),1/(this.H>>r)],first:r?0:1}),i=s.texture}),i=this.glows[4][0].texture;for(let s=3;s>=0;s--)e(this.mGrow,this.glows[s][1],{tMap:this.glows[s][0].texture,tMore:i,px:[1/(this.W>>s+2),1/(this.H>>s+2)]}),i=this.glows[s][1].texture;this.lensBlur.focus.value=this.focus,this.lensBlur.blur.value=this.blur,this.blur>0&&e(this.mBlur,this.soft,{tMap:this.whole.texture,px:[this.H/this.W/this.H,1/this.H].map(s=>s*(this.H/900))}),e(this.mLast,null,{glow:this.bloom})}},xr={uUnder:{value:null},uDeep:{value:null},uLens:{value:new Te(1,260,0,0)}},Bc="uniform sampler2D uUnder,uDeep; uniform vec4 uLens; float deepAt(vec2 u){ float z=texture2D(uDeep,u).r; return uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); }",zc="uniform vec3 uSky,uKey; ",Ls={uSky:{value:new Ut},uKey:{value:new Ut},uKeyDir:{value:new Z(0,1,0)}};function n0(n){return new je({uniforms:{...$e,...xr,...Ls,deepColor:{value:new Ut("#0c4a52")}},transparent:!0,depthWrite:!1,depthTest:!n.post,vertexShader:`varying vec3 vW; varying vec2 vP; varying float vZ; varying vec4 vC;
      void main(){ vec4 w=vec4(position,1.); 
      #ifdef USE_INSTANCING
      w=instanceMatrix*w;
      #endif
      w=modelMatrix*w; vW=w.xyz; vP=uv; vec4 m=viewMatrix*w; vZ=-m.z; gl_Position=projectionMatrix*m; vC=gl_Position; }`,fragmentShader:`${n.post?Bc:""}${zc} uniform vec3 uKeyDir,deepColor,uLampColor; uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform float uTime,uLit;
      varying vec3 vW; varying vec2 vP; varying float vZ; varying vec4 vC;
      vec2 slope(vec2 p,float t){ return (texture2D(uNoise,p*.31+vec2(t*.013,t*.02)).gb-.5)+(texture2D(uNoise,p*.74-vec2(t*.031,t*.012)).gb-.5)*.7; }
      void main(){
        float r=length(vP),ring=sin(r*26.-uTime*4.2)*exp(-r*2.6); vec2 s=slope(vW.xz,uTime)*.5+normalize(vP+1e-4)*ring*.16; vec3 n=normalize(vec3(-s.x,1.,-s.y)); vec3 e=normalize(cameraPosition-vW);
        float fres=.03+.97*pow(1.-max(dot(n,e),0.),5.);
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz+s*2.-uLampBox.xy)/uLampBox.zw).r,2.)*5.*uLit;
        vec3 h=normalize(uKeyDir+e); vec3 shine=uKey*pow(max(dot(n,h),0.),240.)*3.+lamp*(.12+fres);
        vec3 mirror=mix(uSky*.7,uSky*1.2,n.y)+shine;
        ${n.post?`vec2 uv=vC.xy/vC.w*.5+.5; float d=deepAt(uv); if(d<vZ-.02) discard; float way=d-vZ;
        vec2 bend=uv+s*clamp(way,0.,.8)*.16; float d2=deepAt(bend); if(d2<vZ){ bend=uv; d2=d; } way=d2-vZ;
        vec3 c=texture2D(uUnder,bend).rgb; vec3 pass=exp(-way*vec3(2.1,.62,.5)); c=c*pass+deepColor*(uKey*.10+uSky*.45+lamp*.35)*(1.-pass);
        c+=pow(max(0.,1.-abs(texture2D(uNoise,bend*0.+vW.xz*.9+s*.6+uTime*.02).r-.5)*9.),3.)*pass*(uKey*.10+lamp*.10);
        c=mix(c,mirror,clamp(fres,0.,.85))+shine*.5; float edge=1.-smoothstep(0.,.07,d-vZ); c+=edge*(uSky*.35+lamp*.25+uKey*.05);
        gl_FragColor=vec4(c,1.);`:`float way=1.-r*r*.75; vec3 c=deepColor*(uKey*.12+uSky*.6+lamp*.4); c=mix(c,mirror,clamp(fres*1.2+.05,0.,.85)); float edge=smoothstep(.93,1.,max(abs(vP.x)*0.+r,0.)); c+=edge*(uSky*.3+lamp*.2)+shine*.6;
        gl_FragColor=vec4(c,clamp(mix(.32,.82,way)+fres*.6+edge*.2,0.,.95));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>`}
      }`})}function i0(n){return new je({uniforms:{...$e,...xr,...Ls,uSteam:{value:1}},transparent:!0,depthWrite:!1,depthTest:!n.post,side:n.post?nn:ai,premultipliedAlpha:!0,blending:_c,blendSrc:Mc,blendDst:Nr,vertexShader:n.post?"varying vec3 vL,vE,vW; varying vec4 vC; varying float vZ,vSeed; varying mat4 vI; void main(){ mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); vL=position; vI=inverse(m); vE=(vI*vec4(cameraPosition,1.)).xyz; vW=m[3].xyz; vSeed=fract(m[3].x*3.7+m[3].z*1.9); vec4 v=viewMatrix*w; vZ=-v.z; gl_Position=projectionMatrix*v; vC=gl_Position; }":"varying vec2 vUv; varying vec3 vW; varying float vSeed; uniform float uTime; void main(){ vUv=uv; vec3 o=instanceMatrix[3].xyz; float k=length(instanceMatrix[0].xyz),h=length(instanceMatrix[1].xyz); vSeed=fract(o.x*3.7+o.z*1.9+position.z*3.); vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]); vW=o; vec3 p=o+right*position.x*k*(1.+position.z*2.)+vec3(0.,(position.y+.5)*h,0.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:n.post?`${Bc}${zc} uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uTime,uLit,uSteam; varying vec3 vL,vE,vW; varying vec4 vC; varying float vZ,vSeed; varying mat4 vI;
      float puff(vec3 p){ float h=p.y+.5; vec2 c=vec2(sin(h*5.+uTime*.9+vSeed*40.),cos(h*4.1-uTime*.7+vSeed*30.))*.13*h; float r=length(p.xz-c); float w=mix(.09,.36,h); float body=smoothstep(w,w*.15,r)*smoothstep(0.,.1,h)*(1.-smoothstep(.45,1.,h));
        float a=atan(p.z-c.y,p.x-c.x); float n=texture2D(uNoise,vec2(a*.16+vSeed,h*.55-uTime*.16)).r*.6+texture2D(uNoise,vec2(p.x*.9+vSeed+p.z*.6,h*1.1-uTime*.27)).a*.4; return body*smoothstep(.36,.72,n); }
      void main(){ vec3 d=vL-vE; float far=1.; vec3 inv=1./d,t0=(-.5-vE)*inv,t1=(.5-vE)*inv,mn=min(t0,t1); float a=max(max(mn.x,mn.y),max(mn.z,0.)); float z=deepAt(vC.xy/vC.w*.5+.5); float stop=min(1.,z/vZ); if(stop<=a) discard;
        float st=(stop-a)/${n.steps||1}.,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))),al=0.; float len=length(d)*0.+vZ*(1.-a); for(int i=0;i<${n.steps||1};i++){ float t=a+(float(i)+j)*st; al+=(1.-al)*(1.-exp(-puff(vE+d*t)*st*vZ*2.6)); }
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw).r,2.)*4.*uLit; vec3 c=uSky*.55+uKey*.2+lamp*.6+vec3(.02); al*=uSteam*.75; gl_FragColor=vec4(c*al,al); }`:`${zc} uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uTime,uLit,uSteam; varying vec2 vUv; varying vec3 vW; varying float vSeed;
      void main(){ float h=vUv.y; float x=(vUv.x-.5)*2.-sin(h*5.+uTime*.9+vSeed*40.)*.28*h; float w=mix(.22,.85,h); float al=smoothstep(w,0.,abs(x))*smoothstep(0.,.12,h)*(1.-smoothstep(.4,1.,h)); al*=smoothstep(.34,.75,texture2D(uNoise,vec2(x*.12+vSeed,h*.35-uTime*.12)).r*.6+texture2D(uNoise,vec2(x*.3+vSeed*3.,h*.7-uTime*.2)).a*.4)*.6*uSteam;
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw).r,2.)*4.*uLit; gl_FragColor=vec4(uSky*.55+uKey*.2+lamp*.6,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor=vec4(gl_FragColor.rgb*al,al); }`})}function s0(n){if(n.post)return new As(1,1,1);let t=new Vn,e=[],i=[],s=[];for(let r=0;r<2;r++){let a=r*4;for(let[o,l]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])e.push(o*(r?.7:1),l,r*.2),i.push(o+.5,l+.5);s.push(a,a+1,a+2,a,a+2,a+3)}return t.setAttribute("position",new ze(e,3)),t.setAttribute("uv",new ze(i,2)),t.setIndex(s),t}function r0(n){return new je({uniforms:{...$e,...xr,uBig:{value:n.post?1:1.5}},transparent:!0,depthWrite:!1,depthTest:!n.post,blending:Ia,toneMapped:!1,vertexShader:"attribute float iLit; attribute vec3 iTint; varying vec2 vUv; varying float vOn,vZ; varying vec3 vT; varying vec4 vC; uniform float uTime,uLit,uBig; void main(){ vUv=position.xy*2.; vec3 o=instanceMatrix[3].xyz; float k=length(instanceMatrix[0].xyz)*uBig; vOn=iLit*uLit*(.95+.05*sin(uTime*5.+o.x*7.)); vT=iTint; vec4 v=viewMatrix*vec4(o,1.); v.xy+=position.xy*k; vZ=-v.z; v.z+=.18; gl_Position=projectionMatrix*v; vC=gl_Position; }",fragmentShader:`${n.post?Bc:""} varying vec2 vUv; varying float vOn,vZ; varying vec3 vT; varying vec4 vC;
      void main(){ float r=length(vUv); if(r>1.||vOn<.01) discard; float g=pow(1.-r,2.4)*${n.post?".34":".5"}+pow(max(0.,1.-r*3.),2.)*.5; ${n.post?"g*=smoothstep(-.35,.25,deepAt(vC.xy/vC.w*.5+.5)-vZ);":""} gl_FragColor=vec4(${n.post?"vT":"sqrt(vT)*.8"}*g*vOn,1.); }`})}function a0(n,{top:t,middle:e,low:i,sun:s,power:r}){let a=new Cs,o=new je({side:nn,uniforms:{a:{value:new Ut(t)},b:{value:new Ut(e)},c:{value:new Ut(i)},s:{value:new Ut(s).multiplyScalar(r)}},vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 a,b,c,s; void main(){ vec3 d=normalize(p); vec3 k=mix(b,a,smoothstep(0.,.7,d.y)); k=mix(k,c,smoothstep(.02,-.2,d.y)); float box=smoothstep(.3,.2,abs(d.x+.55))*smoothstep(.32,.2,abs(d.y-.55))*step(0.,d.z); k+=s*box; gl_FragColor=vec4(k,1.); }"});a.add(new _e(new as(10,24,16),o));let l=new hr(n),c=n.toneMapping;n.toneMapping=oi;let h=l.fromScene(a,.03).texture;return n.toneMapping=c,l.dispose(),h}var wt=(n,t=0,e=0)=>{let i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)},Jt=(n,t,e)=>n+(t-n)*e,se=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ee=(n,t,e)=>{let i=se((e-n)/(t-n));return i*i*(3-2*i)},o0=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},os=new Z,ls=new Z,j1=new dn,Q1=new We,tx=new Z(1,1,1),ex=new Z,$t=Math.PI*2,Zt=class n{static detail=1;constructor(){this.P=[],this.N=[],this.U=[],this.C=[],this.M=[],this.X=[],this.I=[],this.m=new me,this.nm=new pe,this.stack=[],this.seed=1,this.paint("smooth","#ffffff")}paint(t,e,{metal:i=0,rough:s=-1,glow:r=0,sway:a=0,ao:o=1}={}){if(!(t in Vr))throw new Error("No surface called "+t);return this.s={layer:Vr[t],color:new Ut(e),metal:i,rough:s,glow:r,sway:a,ao:o},this}place(t,e,i,s,{ry:r=0,rx:a=0,rz:o=0,k:l=1,kx:c=l,ky:h=l,kz:u=l}={}){return this.stack.push(this.m.clone()),this.m.multiply(new me().compose(ex.set(t,e,i),Q1.setFromEuler(j1.set(a,r,o,"YXZ")),tx.clone().set(c,h,u))),this.nm.getNormalMatrix(this.m),s(this),this.m=this.stack.pop(),this.nm.getNormalMatrix(this.m),this}put(t,e,i,s,r,a,o,l,c=1,h=-1,u){let p=this.s,f=u||p.color;return os.set(t,e,i).applyMatrix4(this.m),this.P.push(os.x,os.y,os.z),ls.set(s,r,a).applyMatrix3(this.nm).normalize(),this.N.push(ls.x,ls.y,ls.z),this.U.push(o,l),this.C.push(f.r,f.g,f.b),this.M.push(p.layer,p.metal,p.rough,p.glow),this.X.push(c*p.ao,h<0?p.sway:h),this.P.length/3-1}tri(t,e,i){this.I.push(t,e,i)}box(t,e,i,s,r,a,{bevel:o=Math.min(s,r,a)*.12,ry:l=0,rx:c=0,rz:h=0,ao:u=0,skip:p=""}={}){if(l||c||h)return this.place(t,e,i,b=>b.box(0,0,0,s,r,a,{bevel:o,ao:u,skip:p}),{ry:l,rx:c,rz:h});let f=n.detail<1&&Math.min(s,r,a)<.13?0:Math.min(o,s/2.01,r/2.01,a/2.01),x=s/2,v=a/2,m=this.seed++,d=wt(m)*3,M=wt(m,3)*3,y=this.s.layer===Vr.plank,_=(b,g,w)=>{if(y){let N=Math.max(...w.map(J=>J[0]))-Math.min(...w.map(J=>J[0])),V=Math.max(...w.map(J=>J[1]))-Math.min(...w.map(J=>J[1]));N>V&&(w=w.map(J=>[J[1],J[0]]))}let I=b.map((N,V)=>this.put(t+N[0],e+N[1],i+N[2],...g,w[V][0]+d,w[V][1]+M,1-u*(1-N[1]/r)));this.tri(I[0],I[1],I[2]),I[3]!==void 0&&this.tri(I[0],I[2],I[3])},C=[["z",[[-x+f,f,v],[x-f,f,v],[x-f,r-f,v],[-x+f,r-f,v]],[0,0,1],b=>[b[0],b[1]]],["Z",[[x-f,f,-v],[-x+f,f,-v],[-x+f,r-f,-v],[x-f,r-f,-v]],[0,0,-1],b=>[-b[0],b[1]]],["x",[[x,f,v-f],[x,f,-v+f],[x,r-f,-v+f],[x,r-f,v-f]],[1,0,0],b=>[-b[2],b[1]]],["X",[[-x,f,-v+f],[-x,f,v-f],[-x,r-f,v-f],[-x,r-f,-v+f]],[-1,0,0],b=>[b[2],b[1]]],["y",[[-x+f,r,v-f],[x-f,r,v-f],[x-f,r,-v+f],[-x+f,r,-v+f]],[0,1,0],b=>[b[0],-b[2]]],["Y",[[-x+f,0,-v+f],[x-f,0,-v+f],[x-f,0,v-f],[-x+f,0,v-f]],[0,-1,0],b=>[b[0],b[2]]]];for(let[b,g,w,I]of C)p.includes(b)||_(g,w,g.map(I));if(f<=0)return this;let T=Math.SQRT1_2,P=1/Math.sqrt(3),F=!p.includes("Y");for(let b of[-1,1])for(let g of[-1,1]){let w=[[b*x,f,g*(v-f)],[b*(x-f),f,g*v],[b*(x-f),r-f,g*v],[b*x,r-f,g*(v-f)]];b*g<0&&w.reverse(),_(w,[b*T,0,g*T],w.map(I=>[I[0]+I[2],I[1]]));for(let I of F?[0,1]:[1]){let N=I?r:0,V=I?r-f:f,J=I?1:-1,tt=[[b*x,V,g*(v-f)],[b*(x-f),N,g*(v-f)],[b*(x-f),V,g*v]];b*g*J<0&&tt.reverse(),_(tt,[b*P,J*P,g*P],tt.map(it=>[it[0],it[2]]))}}for(let b of F?[0,1]:[1]){let g=b?r:0,w=b?r-f:f,I=b?1:-1;for(let N of[-1,1]){let V=[[-x+f,w,N*v],[x-f,w,N*v],[x-f,g,N*(v-f)],[-x+f,g,N*(v-f)]];N*I<0&&V.reverse(),_(V,[0,I*T,N*T],V.map(J=>[J[0],J[1]+J[2]])),V=[[N*x,w,v-f],[N*x,w,-v+f],[N*(x-f),g,-v+f],[N*(x-f),g,v-f]],N*I<0&&V.reverse(),_(V,[N*T,I*T,0],V.map(J=>[J[2],J[1]+J[0]]))}}return this}turn(t,e,i,s,r=12,{from:a=0,to:o=$t,hard:l=!1,ribs:c=0,ao:h=0}={}){n.detail<1&&r>6&&(r=r%8===0&&r<17?8:Math.max(6,Math.round(r*n.detail)));let u=[],p=Math.max(...s.map(d=>d[1]))||1,f=0,x=s.map((d,M)=>{let y=s[Math.max(0,M-1)],_=s[Math.min(s.length-1,M+1)],C=_[0]-y[0],T=_[1]-y[1],P=Math.hypot(C,T)||1;return[T/P,-C/P]}),v=(d,M)=>{let[y,_]=s[d],C=[];for(let T=0;T<=r;T++){let P=a+(o-a)*T/r,F=y*(1+c*Math.cos(P*8));C.push(this.put(t+Math.cos(P)*F,e+_,i+Math.sin(P)*F,Math.cos(P)*M[0],M[1],Math.sin(P)*M[0],P*Math.max(y,.08),f,1-h*(1-_/p)))}return C};for(let d=0;d<s.length;d++)d&&(f+=Math.hypot(s[d][0]-s[d-1][0],s[d][1]-s[d-1][1])),l||u.push(v(d,x[d]));let m=(d,M)=>{for(let y=0;y<r;y++)this.tri(d[y],M[y],M[y+1]),this.tri(d[y],M[y+1],d[y+1])};if(l){f=0;for(let d=1;d<s.length;d++){let M=s[d][0]-s[d-1][0],y=s[d][1]-s[d-1][1],_=Math.hypot(M,y)||1,C=[y/_,-M/_],T=v(d-1,C);f+=_,m(T,v(d,C))}}else for(let d=1;d<u.length;d++)m(u[d-1],u[d]);return this}post(t,e,i,s,r,a=8,o=s){return this.turn(t,e,i,[[s,0],[o,r],[0,r]],a,{hard:!0})}plate(t,e,i,s,r=0){let a=this.put(t,e+r,i,0,1,0,0,0),o=s.map(l=>this.put(t+l[0],e+r,i+l[1],0,1,0,l[0],l[1]));for(let l=0;l<s.length;l++)this.tri(a,o[(l+1)%s.length],o[l]);if(r)for(let l=0;l<s.length;l++){let c=s[l],h=s[(l+1)%s.length],u=h[0]-c[0],p=h[1]-c[1],f=Math.hypot(u,p)||1,x=p/f,v=-u/f,m=[this.put(t+c[0],e,i+c[1],x,0,v,0,0),this.put(t+h[0],e,i+h[1],x,0,v,f,0),this.put(t+h[0],e+r,i+h[1],x,0,v,f,r),this.put(t+c[0],e+r,i+c[1],x,0,v,0,r)];this.tri(m[0],m[2],m[1]),this.tri(m[0],m[3],m[2])}return this}floor(t,e,i,s,r=0,a=1,o){let l=Math.max(1,Math.round((i-t)/a)),c=Math.max(1,Math.round((s-e)/a)),h=[],u=o||(()=>r);for(let p=0;p<=c;p++)for(let f=0;f<=l;f++){let x=t+(i-t)*f/l,v=e+(s-e)*p/c,m=.2,d=o?u(x+m,v)-u(x-m,v):0,M=o?u(x,v+m)-u(x,v-m):0,y=Math.hypot(d,2*m,M);h.push(this.put(x,u(x,v),v,-d/y,2*m/y,-M/y,x,v))}for(let p=0;p<c;p++)for(let f=0;f<l;f++){let x=p*(l+1)+f;this.tri(h[x],h[x+l+1],h[x+l+2]),this.tri(h[x],h[x+l+2],h[x+1])}return this}sheet(t,e=8,i=4,{color:s,sway:r,two:a=!0,ao:o}={}){n.detail<1&&(e=Math.max(1,Math.round(e*n.detail)),i=Math.max(1,Math.round(i*n.detail)));let l=new Z,c=new Z,h=new Z,u=.001,p=(x,v,m)=>m.set(...t(x,v)),f=x=>{let v=[],m=[0,0];for(let d=0;d<=i;d++)for(let M=0;M<=e;M++){let y=M/e,_=d/i;p(y,_,l),p(Math.min(1,y+u),_,c),p(Math.max(0,y-u),_,h);let C=c.clone().sub(h),T=C.length()/(Math.min(1,y+u)-Math.max(0,y-u));p(y,Math.min(1,_+u),c),p(y,Math.max(0,_-u),h);let P=c.clone().sub(h),F=P.length()/(Math.min(1,_+u)-Math.max(0,_-u)),b=C.cross(P);b.lengthSq()<1e-14&&b.set(0,1,0),b.normalize().multiplyScalar(x),m=[y*T,_*F],v.push(this.put(l.x+b.x*.004,l.y+b.y*.004,l.z+b.z*.004,b.x,b.y,b.z,m[0],m[1],o?o(y,_,x):1,r?r(y,_):-1,s&&s(y,_)))}for(let d=0;d<i;d++)for(let M=0;M<e;M++){let y=d*(e+1)+M,_=v[y],C=v[y+1],T=v[y+e+2],P=v[y+e+1];x>0?(this.tri(_,C,T),this.tri(_,T,P)):(this.tri(_,T,C),this.tri(_,P,T))}};return f(1),a&&f(-1),this}rope(t,e,i=5,s){n.detail<1&&(i=i>5?5:3);let r=t.map(f=>f.isVector3?f:new Z(...f)),a=typeof e=="function"?e:()=>e,o=[],l=0,c=new Z(0,1,0),h=new Z,u=new Z(1,0,0),p=new Z;for(let f=0;f<r.length;f++){h.copy(r[Math.min(r.length-1,f+1)]).sub(r[Math.max(0,f-1)]).normalize(),f?u.addScaledVector(h,-u.dot(h)).normalize():u.copy(Math.abs(h.y)>.9?new Z(1,0,0):c).cross(h).normalize(),p.copy(h).cross(u),f&&(l+=r[f].distanceTo(r[f-1]));let x=f/(r.length-1),v=a(x),m=[];for(let d=0;d<=i;d++){let M=d/i*$t,y=Math.cos(M),_=Math.sin(M),C=u.x*y+p.x*_,T=u.y*y+p.y*_,P=u.z*y+p.z*_;m.push(this.put(r[f].x+C*v,r[f].y+T*v,r[f].z+P*v,C,T,P,d/i*v*$t,l,1,s?s(x):-1))}o.push(m)}for(let f=1;f<o.length;f++)for(let x=0;x<i;x++){let[v,m]=[o[f-1],o[f]];this.tri(v[x],v[x+1],m[x+1]),this.tri(v[x],m[x+1],m[x])}return this}soft(t,e,i,s,{color:r,ao:a,uv:o=1,rough:l}={}){n.detail<1&&(s*=1.3);let c=Math.ceil((i[0]-e[0])/s)+1,h=Math.ceil((i[1]-e[1])/s)+1,u=Math.ceil((i[2]-e[2])/s)+1,p=new Float32Array(c*h*u),f=(M,y,_)=>M+c*(y+h*_),x=new Int32Array(c*h*u).fill(-1);for(let M=0;M<u;M++)for(let y=0;y<h;y++)for(let _=0;_<c;_++)p[f(_,y,M)]=t(e[0]+_*s,e[1]+y*s,e[2]+M*s);let v=s*.3,m=this.s.rough;for(let M=0;M<u-1;M++)for(let y=0;y<h-1;y++)for(let _=0;_<c-1;_++){let C=0,T=0,P=0,F=0,b=0;for(let q=0;q<8;q++)p[f(_+(q&1),y+(q>>1&1),M+(q>>2))]<0&&b++;if(!b||b===8)continue;for(let[q,mt]of nx){let St=p[f(_+(q&1),y+(q>>1&1),M+(q>>2))],Dt=p[f(_+(mt&1),y+(mt>>1&1),M+(mt>>2))];if(St<0==Dt<0)continue;let te=St/(St-Dt);C++,T+=Jt(q&1,mt&1,te),P+=Jt(q>>1&1,mt>>1&1,te),F+=Jt(q>>2,mt>>2,te)}let g=e[0]+(_+T/C)*s,w=e[1]+(y+P/C)*s,I=e[2]+(M+F/C)*s,N=t(g+v,w,I)-t(g-v,w,I),V=t(g,w+v,I)-t(g,w-v,I),J=t(g,w,I+v)-t(g,w,I-v),tt=Math.hypot(N,V,J)||1;N/=tt,V/=tt,J/=tt;let it=Math.abs(V)>.6;l&&(this.s.rough=l(g,w,I)),x[f(_,y,M)]=this.put(g,w,I,N,V,J,(it?g:Math.abs(N)>Math.abs(J)?I:g)*o,(it?I:w)*o,a?a(g,w,I,N,V,J):1,-1,r&&r(g,w,I,N,V,J))}this.s.rough=m;let d=(M,y,_,C,T)=>{M<0||y<0||_<0||C<0||(T?(this.tri(M,y,_),this.tri(M,_,C)):(this.tri(M,_,y),this.tri(M,C,_)))};for(let M=1;M<u-1;M++)for(let y=1;y<h-1;y++)for(let _=1;_<c-1;_++){let C=p[f(_,y,M)]<0;C!==p[f(_+1,y,M)]<0&&d(x[f(_,y-1,M-1)],x[f(_,y,M-1)],x[f(_,y,M)],x[f(_,y-1,M)],C),C!==p[f(_,y+1,M)]<0&&d(x[f(_-1,y,M-1)],x[f(_-1,y,M)],x[f(_,y,M)],x[f(_,y,M-1)],C),C!==p[f(_,y,M+1)]<0&&d(x[f(_-1,y-1,M)],x[f(_,y-1,M)],x[f(_,y,M)],x[f(_-1,y,M)],C)}return this}add(t,e=0,i=0,s=0,r={}){return this.place(e,i,s,()=>{let a=this.P.length/3,o=t.P.length/3,l=this.nm;for(let h=0;h<o;h++)os.set(t.P[h*3],t.P[h*3+1],t.P[h*3+2]).applyMatrix4(this.m),this.P.push(os.x,os.y,os.z),ls.set(t.N[h*3],t.N[h*3+1],t.N[h*3+2]).applyMatrix3(l).normalize(),this.N.push(ls.x,ls.y,ls.z);let c=r.tint?new Ut(r.tint):null;for(let h=0;h<o;h++)this.U.push(t.U[h*2]+(r.shift||0),t.U[h*2+1]),this.C.push(t.C[h*3]*(c?c.r:1),t.C[h*3+1]*(c?c.g:1),t.C[h*3+2]*(c?c.b:1)),this.M.push(t.M[h*4],t.M[h*4+1],t.M[h*4+2],t.M[h*4+3]),this.X.push(t.X[h*2],t.X[h*2+1]);for(let h of t.I)this.I.push(h+a)},r)}get triangles(){return this.I.length/3}geometry(){let t=new Vn;return t.setAttribute("position",new ze(this.P,3)),t.setAttribute("normal",new ze(this.N,3)),t.setAttribute("uv",new ze(this.U,2)),t.setAttribute("color",new ze(this.C,3)),t.setAttribute("aM",new ze(this.M,4)),t.setAttribute("aX",new ze(this.X,2)),t.setIndex(this.I),t.computeBoundingSphere(),t.computeBoundingBox(),t}},nx=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];var _n=(n,t,e,i,s,r)=>{let a=Math.hypot(n/i,t/s,e/r);return(a-1)*Math.min(i,s,r)*(a<1?1:.85)},Qe=(n,t,e,i,s,r,a=r)=>{let o=n-i[0],l=t-i[1],c=e-i[2],h=s[0]-i[0],u=s[1]-i[1],p=s[2]-i[2],f=se((o*h+l*u+c*p)/(h*h+u*u+p*p));return Math.hypot(o-h*f,l-u*f,c-p*f)-Jt(r,a,f)},Oe=(n,t,e)=>{let i=Math.max(e-Math.abs(n-t),0)/e;return Math.min(n,t)-i*i*e*.25},Je=(n,t=n*.72,e=8,i=0)=>Array.from({length:e*2},(s,r)=>{let a=i+r/(e*2)*$t,o=r%2?t:n;return[Math.cos(a)*o,Math.sin(a)*o]});var O={sand:"#bda484",lime:"#d6c6a8",timber:"#7a4d2a",dark:"#4c2f1b",pale:"#b0834f",brass:"#d6a24a",emerald:"#1d7f5d",teal:"#1b6470",blue:"#274f7d",brick:"#a24a2f",cream:"#f0e2c2",gold:"#dd9a2c",red:"#a8352a",clay:"#b26a42",leaf:"#4d7a35",olive:"#74834e",glass:"#ffcf85",paper:"#ffe2ae",soil:"#4a3120",rope:"#a98a58",iron:"#33302c"},Re=()=>Zt.detail<1,Ln=n=>new Zt().paint("smooth",n).s.color,Dn=(n,t,e,i,s=1,{hang:r=!0,glass:a=O.glass,lit:o=5}={})=>n.place(t,e,i,()=>{n.paint("brass",O.brass,{metal:1}),n.turn(0,0,0,Re()?[[.13,0],[.13,.04],[.1,.055]]:[[.05,0],[.13,.01],[.13,.04],[.105,.055]],8,{hard:!0}),n.turn(0,.3,0,Re()?[[.115,0],[.145,.02],[.085,.1],[.02,.17],[0,.215]]:[[.115,0],[.145,.012],[.14,.03],[.085,.1],[.035,.15],[.02,.17],[.03,.19],[0,.215]],8,{hard:!0});for(let l=0;l<8;l+=Re()?2:1){let c=l/8*$t+$t/16;n.box(Math.cos(c)*.108,.045,Math.sin(c)*.108,.014,.265,.014,{bevel:0,ry:-c,skip:"yY"})}if(!Re())for(let l of[.12,.225])n.turn(0,l,0,[[.112,0],[.112,.012]],8,{hard:!0});r&&!Re()&&n.rope([[0,.5,0],[.028,.53,0],[0,.56,0],[-.028,.53,0],[0,.5,0]],.007,4),n.paint("smooth",a,{glow:o,rough:.3}).turn(0,.05,0,Re()?[[.095,0],[.095,.25]]:[[.092,0],[.098,.125],[.092,.25]],8,{hard:!0})},{k:s}),Wr=(n,t,e,i,s,r,{drop:a=.34,front:o=.5,stripes:l=8}={})=>{let c=Ln(s),h=Ln(r);n.paint("cloth",s);let u=l*2,p=f=>Math.floor(Math.min(.999,f)*l)%2?h:c;for(let f=0;f<l;f++){let x=f/l,v=(f+1)/l,m=p((f+.5)/l),d=M=>(Jt(x,v,M)-.5)*t;n.sheet((M,y)=>{let _=Math.sin(y*Math.PI)*.05+Math.sin(Jt(x,v,M)*Math.PI*3)*.012;return[d(M),i-y*a-_,-e/2+y*(e/2+o)]},2,6,{color:()=>m,sway:(M,y)=>.15*y}),n.sheet((M,y)=>{let _=Math.sin(M*Math.PI);return[d(M),i-a-y*(.09+.075*_),o+.012+.02*y]},4,2,{color:(M,y)=>m,sway:(M,y)=>.25+.6*y})}},cn=(n,t,e,i,s,r,a,o,l=O.timber,c={})=>{n.paint("plank",l);for(let h=0;h<o;h++)n.box(t-s/2+s*(h+.5)/o,e,i,s/o-.012,r*(.985+wt(h,s)*.03),a,{bevel:.008,...c})},Bi=(n,t,e,i,s,r=O.pale)=>n.place(t,0,e,()=>{n.paint("plank",r);for(let a=0;a<3;a++)for(let o of[-1,1])n.box(0,.02+a*.085,o*.16,.42,.07,.018,{bevel:.005}),n.box(o*.2,.02+a*.085,0,.018,.07,.32,{bevel:.005});n.paint("plank",O.dark).box(0,.015,0,.4,.02,.31,{bevel:0})},{k:i,ry:s}),Hc=(n,t,e,i,s,r,a)=>{Zt.detail<1&&(r=Math.round(r*.6));for(let o=0;o<r;o++){let l=o*2.4,c=Math.sqrt((o+.4)/r),h=(1-c*c)*s*.62;a(t+Math.cos(l)*c*s,e+h,i+Math.sin(l)*c*s,o)}},Xr=(n,t,e,i=1,s=O.clay)=>{n.paint("plaster",s,{rough:.8}).turn(t,0,e,[[.13,0],[.2,.02],[.235,.16],[.225,.29],[.25,.31],[.25,.36],[.215,.37],[.2,.31]].map(([r,a])=>[r*i,a*i]),14),n.paint("earth",O.soil).turn(t,0,e,[[.21*i,.315*i],[0,.33*i]],12)},jn=(n,t,e,i,s,r,a,o,{size:l=.12,core:c=.66,seed:h=1,sway:u=.7,fruit:p}={})=>{a=Math.round(a*1.7),Zt.detail<1&&(a=Math.round(a*.3),l*=1.6);let f=Ln(o),x=f.clone().multiplyScalar(.55),v=f.clone();n.paint("skin",o,{sway:u*.6,ao:.6,rough:.95}).soft((m,d,M)=>_n(m-t,d-e,M-i,s*c,r*c,s*c)+s*.12*Math.sin(m*9+h)*Math.sin(d*8)*Math.sin(M*9),[t-s,e-r,i-s],[t+s,e+r,i+s],s*.3,{color:()=>x}),n.paint("skin",o,{sway:u,rough:.62});for(let m=0;m<a;m++){let d=1-2*(m+.5)/a,M=m*2.39996+h,y=Math.sqrt(1-d*d),_=.7+wt(m,h)*.4,C=Math.cos(M)*y,T=Math.sin(M)*y,P=t+C*s*_,F=e+d*r*_,b=i+T*s*_,g=l*(.7+wt(m,4)*.6),w=wt(m,9)*$t;v.copy(f).multiplyScalar((.5+.34*(d*.5+.5)+wt(m,2)*.34)*ee(.55,1.05,_+.12));let I=Math.cos(w)*.8,N=.35+wt(m,6)*.5,V=Math.sin(w)*.8,J=v,tt=.62+.38*ee(-.6,.6,d),it=[[0,0],[-.32,.45],[0,1],[.32,.45]].map(([q,mt])=>n.put(P+(I*mt+-V*q)*g,F+(N*mt-.12*Math.abs(q))*g,b+(V*mt+I*q)*g,C+I*.3,d+.45,T+V*.3,q,mt,tt,-1,J));if(n.tri(it[0],it[1],it[2]),n.tri(it[0],it[2],it[3]),n.tri(it[0],it[2],it[1]),n.tri(it[0],it[3],it[2]),p&&m%p.every===0){if(n.paint("skin",p.color,{sway:u*.6,rough:.45}),p.rose){let q=Ln(p.color);for(let mt=0;mt<3;mt++)n.s.color=q.clone().multiplyScalar(.7+mt*.3),n.place(P,F+mt*p.r*.22,b,()=>n.turn(0,0,0,[[p.r*.3,0],[p.r*(1.05-mt*.28),p.r*.55],[p.r*(.75-mt*.24),p.r*.42],[0,p.r*.3]],7),{rx:T*.6,rz:-C*.6,ry:mt})}else n.turn(P,F-.03,b,[[0,-p.r],[p.r*.8,-p.r*.6],[p.r,0],[p.r*.75,p.r*.65],[0,p.r]],6);n.paint("skin",o,{sway:u,rough:.62})}}},l0=(n,t,e,i,s,r)=>{n.paint("smooth","#e9f3ef",{rough:.2});for(let a=0;a<s;a++){let o=a/s*$t;n.turn(t+Math.cos(o)*r,e,i+Math.sin(o)*r,[[.02,0],[.026,.05],[.022,.05],[.016,.01]],7)}},io=(n,t,e=.02)=>n.paint("brass",O.brass,{metal:1,rough:.3}).turn(0,0,0,[[t*.85,0],[t,e*1.4],[t*.97,e*1.7],[t*.8,e*.7],[0,e*.7]],18),sx=(n,t,e,i,s,r=O.cream)=>n.paint("smooth",r,{rough:.35}).turn(t,e,i,[[s*.45,0],[s*.5,s*.1],[s*.95,s*.6],[s,s*.72],[s*.9,s*.66],[s*.3,s*.2],[0,s*.18]],12),Vc=[],an=(n,t,e,i,s)=>Vc.push({tray:n,id:t,name:e,size:[1,1],layer:"stand",slots:[],lamps:[],open:[],tall:1,...i,make:s});an("walls","sandstone","Sandstone paving",{layer:"ground",tall:.05},n=>{for(let[t,e,i,s]of[[-.25,-.27,.48,.44],[.25,-.17,.48,.64],[-.17,.23,.64,.52],[.33,.33,.32,.32]])n.paint("plaster",O.sand,{rough:.82}).box(t,-.02,e,i,.062+wt(t,e)*.008,s,{bevel:.016,skip:"Y"})});an("walls","startile","Star tiles",{layer:"ground",tall:.05},n=>{if(n.paint("plaster",O.lime,{rough:.6}).box(0,-.02,0,.985,.058,.985,{bevel:.01,skip:"Y"}),Re()){for(let t of[-.25,.25])for(let e of[-.25,.25])n.paint("smooth",O.teal,{rough:.28}).plate(t,.044,e,Je(.225,.166,8,$t/16)),n.paint("smooth",O.gold,{rough:.3}).plate(t,.05,e,Je(.12,.08,4,$t/8));n.paint("smooth",O.emerald,{rough:.28}).plate(0,.044,0,[[.12,0],[0,.12],[-.12,0],[0,-.12]]);return}for(let t of[-.25,.25])for(let e of[-.25,.25])n.paint("smooth",O.teal,{rough:.28}).plate(t,.038,e,Je(.225,.166,8,$t/16),.006),n.paint("smooth",O.cream,{rough:.32}).plate(t,.044,e,Je(.125,.092,8,$t/16),.004),n.paint("smooth",O.gold,{rough:.3}).plate(t,.048,e,Je(.06,.045,8,$t/16),.003);n.paint("smooth",O.emerald,{rough:.28}).plate(0,.038,0,[[.12,0],[0,.12],[-.12,0],[0,-.12]],.006);for(let[t,e]of[[-.49,0],[.49,0],[0,-.49],[0,.49]])n.plate(t,.038,e,t?[[-Math.sign(t)*.115,0],[0,.115],[0,-.115]].sort((i,s)=>Math.atan2(i[1],i[0])-Math.atan2(s[1],s[0])):[[.115,0],[0,-Math.sign(e)*.115],[-.115,0]].sort((i,s)=>Math.atan2(i[1],i[0])-Math.atan2(s[1],s[0])),.005)});an("walls","brickpath","Brick path",{layer:"ground",tall:.05},n=>{n.paint("earth",O.soil).box(0,-.02,0,.99,.045,.99,{bevel:0,skip:"Y"}),n.paint("plaster",O.brick,{rough:.85});let t=.5,e=1/6;for(let i=0;i<6;i++)for(let[s,r]of i%2?[[-.25,t],[.25,t]]:[[-.375,t/2],[0,t],[.375,t/2]])n.box(s,-.01,(i-2.5)*e,r-.016,.055+wt(i,s+2)*.01,e-.016,{bevel:.009,skip:"Y"})});an("walls","deck","Wooden floor",{layer:"ground",tall:.09},n=>{cn(n,0,.03,0,.99,.045,.98,6,O.pale),n.paint("plank",O.dark);for(let t of[-.4,0,.4])n.box(0,-.02,t,.97,.055,.07,{bevel:0})});an("walls","rug","Woven rug",{layer:"rug",size:[2,1],tall:.03},n=>{let t=Re()?0:.001,e=(i,s,r,a,o,l)=>{n.paint("pile",o),n.sheet((c,h)=>[Jt(i,s,c),l+.004*Math.sin(c*9+h*5),Jt(a,r,h)],6,3,{two:!1})};n.paint("pile",O.red).box(0,0,0,1.8,.018,.86,{bevel:.006,skip:"yY"}),e(-.9,.9,-.43,.43,O.red,.018),e(-.82,.82,-.35,.35,"#132f45",.0235),e(-.77,.77,-.3,.3,O.red,.029);for(let i of[-.5,0,.5])n.paint("pile",O.gold).plate(i,.0345,0,Je(.2,.14,8),t),n.paint("pile","#132f45").plate(i,.037,0,Je(.12,.085,8),t),n.paint("pile",O.cream).plate(i,.0395,0,Je(.055,.04,8),t);n.paint("cloth",O.cream,{sway:.1});for(let i of[-1,1])for(let s=0;s<17;s+=Re()?2:1)n.box(i*.935,.004,-.4+s*.05,.075,.008,Re()?.03:.017,{bevel:0,skip:"Y"})});var Gc=(n,t,e,i)=>{n.paint("plaster",O.lime,{rough:.85});let s=Math.round(t/.5);for(let r=0;r<s;r++)n.box(-t/2+(r+.5)*t/s,e,0,t/s-.012,.09,i,{bevel:.02})};an("walls","lowwall","Low wall",{tall:.62},n=>{n.paint("cutstone",O.sand).box(0,0,0,1,.5,.3,{bevel:.015,ao:.4}),Gc(n,1.02,.5,.38)});an("walls","wall","Window wall",{tall:2.3},n=>{n.paint("cutstone",O.sand),n.box(-.38,0,0,.24,2.1,.32,{bevel:.014,ao:.35}),n.box(.38,0,0,.24,2.1,.32,{bevel:.014,ao:.35}),n.box(0,0,0,.54,.85,.32,{bevel:.014,ao:.35}),n.box(0,1.62,0,.54,.48,.32,{bevel:.014}),n.paint("plank",O.dark),n.box(0,.83,0,.6,.05,.4,{bevel:.01}),n.box(0,1.58,0,.6,.06,.38,{bevel:.01});for(let t=0;t<6;t++)n.box(-.215+t*.086,.86,0,.018,.74,.03,{bevel:0}),n.box(0,.92+t*.125,0,.52,.018,.034,{bevel:0});Gc(n,1.04,2.1,.4)});var rx=(n,t,e,i,s,r=16)=>{for(let a=0;a<r;a++){let o=(a+.5)/r,l=o<.5?-1:1,c=l<0?o*2:(1-o)*2,h=c*1.32,u=i*1.28,p=l*(u-i),f=p*-1+l*Math.cos(h)*u*1,x=Math.sin(h)*u;n.box(f*1,e+x-.1,0,.17,.215,s,{rz:l*(h-.06)*1,bevel:.014})}};an("walls","arch","Archway",{size:[3,1],tall:3.1,open:[[1,0]]},n=>{for(let t of[-1,1])n.paint("cutstone",O.sand).box(t,0,0,.62,1.72,.52,{bevel:.018,ao:.3}),n.paint("plaster",O.lime).box(t,1.72,0,.72,.1,.6,{bevel:.02}),n.box(t,0,0,.7,.16,.6,{bevel:.02}),n.paint("cutstone",O.sand).box(t*1.08,1.82,0,.46,.94,.46,{bevel:.014});n.paint("plaster",O.lime),rx(n,3,1.82,.74,.54),n.paint("cutstone",O.sand);for(let t=0;t<9;t++){let e=-.8+t*.2,i=Math.abs(e)/.86,s=.86*Math.sqrt(Math.max(0,1-i**1.7));n.box(e,1.86+s*.97,0,.2,.9-s*.97,.44,{bevel:0})}Gc(n,2.66,2.76,.6);for(let t=-2;t<=2;t++)n.paint("smooth",t%2?O.emerald:O.teal,{rough:.3}),n.place(t*.42,2.98-.12,0,()=>{},{});n.paint("cutstone",O.sand);for(let t=-2;t<=2;t++)n.box(t*.56,2.85,0,.26,.24,.4,{bevel:.03})});var Wc=(n,t,e)=>i=>{i.paint("plank",O.dark);for(let s of[-.94,.94])i.box(s,0,-.4,.075,1.95,.075,{bevel:.01}),i.box(s,0,.36,.075,1.68,.075,{bevel:.01}),i.box(s,1.5,-.02,.05,.05,.8,{bevel:0,rx:0});i.box(0,1.92,-.4,1.95,.06,.06,{bevel:.01}),i.box(0,1.6,.36,1.95,.05,.05,{bevel:.01}),cn(i,0,0,.3,1.8,.72,.045,9,O.timber,{ao:.45}),i.paint("plank",O.timber).box(-.9,0,0,.045,.72,.6,{bevel:.008,ao:.4}).box(.9,0,0,.045,.72,.6,{bevel:.008,ao:.4}),i.paint("plank",O.pale);for(let s=0;s<4;s++)i.box(0,.72,-.24+s*.17,1.92,.05,.16,{bevel:.01});i.paint("cloth",e,{sway:0}),i.sheet((s,r)=>[(s-.5)*1.5,.775-r*.02-(r>.35?(r-.35)*.72:0),.1+Math.min(r,.35)*.76+(r>.35?.012*Math.sin(s*22):0)],20,8,{sway:(s,r)=>r>.5?.15*r:0}),i.paint("cloth",O.gold),i.sheet((s,r)=>[(s-.5)*1.5,.335-r*.05+.012*Math.sin(s*60)*r,.372+.012*Math.sin(s*22)],Re()?10:24,1,{sway:()=>.15}),Wr(i,2.06,.94,2,n,t,{drop:.36,front:.56,stripes:9}),Bi(i,-.62,-.05,.9,.05),Bi(i,.55,-.05,.9,-.08),Dn(i,.78,1.22,.42,.62)},Xc=[[-.6,.78,-.02],[0,.78,-.02],[.6,.78,-.02]],qc=[[.78,1.38,.42,.55]];an("stalls","stallred","Red stall",{size:[2,1],slots:Xc,lamps:qc,tall:2.1},Wc(O.red,O.cream,O.cream));an("stalls","stallgreen","Emerald stall",{size:[2,1],slots:Xc,lamps:qc,tall:2.1},Wc(O.emerald,O.cream,"#17465a"));an("stalls","stallgold","Golden stall",{size:[2,1],slots:Xc,lamps:qc,tall:2.1},Wc(O.gold,"#17465a",O.red));var ax=(n,t,e,i=.3)=>n.place(t,i,e,()=>{n.paint("plank",O.dark);for(let s=0;s<12;s++){let r=s/12*$t;n.place(0,0,0,()=>n.box(i-.03,-.085*(i/.3),0,.055,.17*(i/.3),.06,{bevel:.006}),{rz:r})}n.paint("plank",O.pale);for(let s=0;s<8;s++){let r=s/8*$t;n.place(0,0,0,()=>n.box(0,.03,0,.026,i-.08,.026,{bevel:0}),{rz:r})}n.paint("brass",O.iron,{metal:.8,rough:.5}).box(0,-.05,0,.1,.1,.11,{bevel:.02})}),Yc=n=>{cn(n,0,.42,0,1.5,.04,.72,8,O.timber),n.paint("plank",O.dark);for(let t of[-.35,.35])n.box(0,.44,t,1.5,.16,.035,{bevel:.008});n.box(-.74,.44,0,.035,.16,.7,{bevel:.008}),n.box(.74,.44,0,.035,.16,.7,{bevel:.008});for(let t of[-.41,.41])ax(n,-.18,t,.32)};an("stalls","cart","Hand cart",{size:[2,1],slots:[[-.42,.46,0],[.3,.46,0]],tall:.9},n=>{Yc(n),n.paint("plank",O.pale);for(let t of[-.26,.26])n.rope([[.7,.43,t],[.86,.46,t],[.98,.52,t]],.024,6);n.box(.62,0,-.22,.05,.43,.05,{bevel:.006}),n.box(.62,0,.22,.05,.43,.05,{bevel:.006})});an("stalls","table","Long table",{size:[2,1],slots:[[-.62,.47,0],[0,.47,0],[.62,.47,0]],tall:.5},n=>{n.paint("plank",O.timber);for(let t=0;t<4;t++)n.box(0,.4,-.24+t*.16,1.98,.045,.152,{bevel:.009});n.paint("plank",O.dark);for(let t of[-.78,.78]){for(let e of[-.22,.22])n.box(t,0,e,.075,.4,.075,{bevel:.01});n.box(t,.13,0,.045,.05,.4,{bevel:0})}n.box(0,.13,0,1.55,.05,.045,{bevel:0}),n.paint("cloth",O.cream),n.sheet((t,e)=>{let i=(e-.5)*.42;return[(t-.5)*1.99,.449+.002*Math.sin(t*30),-i]},16,2,{two:!1}),n.paint("cloth",O.emerald);for(let t of[-.17,.17])n.sheet((e,i)=>[(e-.5)*1.99,.4515,t-(i-.5)*.03],16,1,{two:!1})});an("stalls","bench","Bench",{seats:[[0,.3,0]],tall:.4},n=>{n.paint("plank",O.pale);for(let t of[-.13,0,.13])n.box(0,.3,t,.92,.04,.12,{bevel:.008});n.paint("plank",O.dark);for(let t of[-.36,.36])n.box(t,0,0,.06,.3,.36,{bevel:.01});n.box(0,.12,0,.7,.04,.04,{bevel:0})});an("stalls","cushions","Floor cushions",{seats:[[0,.16,0]],tall:.3},n=>{let t=(e,i,s,r,a,o,l,c,h=0)=>n.place(e,i,s,()=>{n.paint("cloth",l).soft((u,p,f)=>{let v=(Math.abs(u/r)**3.2+Math.abs(f/o)**3.2)**.3125;return Math.hypot(Math.max(0,v-.72)*r*1.15,p/(a/.09)*1)*1+Math.max(0,v-1)*r-.088*Math.sqrt(Math.max(0,1.02-v*v*.72))},[-r-.05,-a-.04,-o-.05],[r+.05,a+.04,o+.05],Re()?.075:.042)},{ry:c,rx:h});t(0,.095,.05,.38,.09,.36,O.red,0),t(-.02,.3,-.3,.3,.08,.2,O.gold,.05,1.25),n.paint("cloth",O.cream);for(let e of[-.36,.36])for(let i of[-.28,.38])n.box(e,.06,i,.03,.05,.03,{bevel:.01})});an("stalls","shade","Shade cloth",{layer:"over",size:[2,2],shade:!0,tall:2.3},n=>{n.paint("plank",O.dark);for(let i of[-.93,.93])for(let s of[-.93,.93])n.post(i,0,s,.032,s<0?2.25:1.95,7,.026),n.paint("brass",O.brass,{metal:1}).turn(i,s<0?2.25:1.95,s,[[.035,0],[.045,.03],[0,.09]],8),n.paint("plank",O.dark);let t=Ln(O.cream),e=Ln(O.teal);n.paint("cloth",O.cream).sheet((i,s)=>{let r=(i-.5)*2,a=(.5-s)*2;return[r*.95,Jt(1.93,2.23,s)-.2*(1-r*r)*(1-a*a)-.05*(1-r*r)-.05*(1-a*a),a*.95]},16,16,{color:(i,s)=>Math.min(i,1-i,s,1-s)<.09?e:t,sway:(i,s)=>.7*Math.sin(i*3.14)*Math.sin(s*3.14)})});var cs=(n,t,e,i)=>an("food",n,t,{layer:"top",tall:.25,food:!0,...e},i);cs("dates","Dates",{feeds:4},n=>{n.paint("wicker","#b98b4e").turn(0,0,0,[[.14,0],[.2,.03],[.235,.1],[.245,.11],[.225,.11],[.19,.05]],16),n.paint("skin","#2f1409").turn(0,0,0,[[.2,.07],[.12,.15],[0,.18]],12),n.paint("skin","#5b2712",{rough:.28}),Hc(n,0,.082,0,.2,Re()?40:58,(t,e,i,s)=>n.place(t,e,i,()=>n.turn(0,-.03,0,Re()?[[0,0],[.022,.018],[.019,.045],[0,.06]]:[[0,0],[.017,.012],[.02,.03],[.016,.05],[0,.06]],Re()?5:6),{rx:1.3+wt(s)*.5,ry:wt(s,3)*6}))});cs("bread","Bread",{feeds:4},n=>{n.paint("cloth",O.cream).sheet((i,s)=>[(i-.5)*.5,.01+.012*Math.sin(i*17)*Math.sin(s*11),(.5-s)*.44],10,8,{two:!1});let t=Ln("#d19a52"),e=Ln("#8a4c1c");for(let i=0;i<6;i++)n.paint("skin","#c98f4e",{rough:.8}).place(wt(i,1)*.06-.03+(i%2?.03:-.03),.015+i*.03,wt(i,2)*.05-.02,()=>n.turn(0,0,0,[[.12,0],[.185,.008],[.195,.022],[.17,.034],[.08,.038],[0,.036]],16),{ry:i,rx:.05*(wt(i,6)-.5)});n.paint("skin","#8a4c1c");for(let i=0;i<9;i++)n.plate(Math.cos(i*2.4)*.05*Math.sqrt(i)+.02,.2045-Math.sqrt(i)*.0012,Math.sin(i*2.4)*.05*Math.sqrt(i),Je(.018,.014,4,i))});cs("soup","Pot of soup",{feeds:4,steam:[0,.3,0,.5,.95],tall:.35},n=>{n.paint("brass","#c0703a",{metal:1,rough:.36}).turn(0,0,0,[[.12,0],[.19,.03],[.215,.12],[.2,.21],[.215,.23],[.205,.235],[.185,.215]],18);for(let t of[-1,1])n.rope([[t*.205,.15,-.05],[t*.255,.165,-.03],[t*.255,.165,.03],[t*.205,.15,.05]],.011,5);n.paint("smooth","#c8671d",{rough:.16}).turn(0,0,0,[[.195,.19],[0,.194]],16),n.paint("skin","#5f8f3a");for(let t=0;t<7;t++)n.plate(Math.cos(t*2.4)*.06*Math.sqrt(t),.197,Math.sin(t*2.4)*.06*Math.sqrt(t),Je(.016,.008,3,t));n.paint("plank",O.pale).rope([[.05,.2,.02],[.13,.3,.06],[.2,.4,.09]],.011,5);for(let[t,e]of[[-.24,.17],[.23,.19]])sx(n,t,0,e,.075)});cs("samosas","Samosas",{feeds:4},n=>{io(n,.24),n.paint("skin","#cf8a34",{rough:.45}),Hc(n,0,.03,0,.17,15,(t,e,i,s)=>n.place(t,e,i,()=>{let r=[[.062,0,.036],[-.062,0,.036],[0,0,-.072]],a=[0,.062,0],o=(l,c,h)=>{let u=c[0]-l[0],p=c[1]-l[1],f=c[2]-l[2],x=h[0]-l[0],v=h[1]-l[1],m=h[2]-l[2],d=p*m-f*v,M=f*x-u*m,y=u*v-p*x;n.tri(n.put(...l,d,M,y,l[0],l[2]),n.put(...c,d,M,y,c[0],c[2]),n.put(...h,d,M,y,h[0],h[2]))};o(r[1],r[0],a),o(r[0],r[2],a),o(r[2],r[1],a)},{ry:wt(s)*6,rx:(wt(s,2)-.5)*.7,k:1.05}))});cs("fruit","Fruit",{feeds:4},n=>{n.paint("wicker","#a87a42").turn(0,0,0,[[.14,0],[.21,.04],[.24,.1],[.225,.105],[.18,.05]],16);let t=[["#d9822b",.05],["#b3271e",.053],["#d8b23a",.046],["#7d9a34",.05]];Hc(n,0,.09,0,.17,17,(e,i,s,r)=>{let[a,o]=t[r*7%4];n.paint("skin",a,{rough:.4}).turn(e,i,s,[[0,-o],[o*.72,-o*.7],[o,0],[o*.75,o*.66],[o*.2,o*.94],[0,o*.86]],9)})});cs("water","Water and cups",{feeds:4,tall:.42},n=>{io(n,.25),n.paint("smooth","#2f8c9a",{rough:.16}).turn(0,.02,0,[[.06,0],[.105,.03],[.115,.12],[.07,.21],[.045,.27],[.06,.31],[.05,.305],[.035,.27]],14),n.rope([[.06,.28,0],[.13,.27,0],[.14,.18,0],[.11,.12,0]],.012,6),l0(n,0,.022,0,6,.19)});cs("tea","Mint tea",{feeds:4,steam:[.02,.28,0,.3,.6],tall:.36},n=>{io(n,.25),n.paint("brass","#d9d2bf",{metal:1,rough:.22}).turn(0,.02,0,[[.06,0],[.11,.04],[.115,.1],[.07,.17],[.055,.19],[.06,.2],[.035,.24],[.012,.26],[.018,.28],[0,.295]],14),n.rope([[.09,.07,0],[.16,.12,0],[.18,.2,0],[.2,.21,0]],t=>.02-t*.009,7),n.rope([[-.07,.19,0],[-.15,.2,0],[-.16,.11,0],[-.105,.07,0]],.011,6);for(let t=0;t<5;t++){let e=.6+t*1.02;n.paint("smooth","#7a8f2c",{rough:.12}).turn(Math.cos(e)*.19,.024,Math.sin(e)*.19,[[.02,0],[.026,.035],[0,.036]],7),n.paint("smooth","#dfe9d8",{rough:.15}).turn(Math.cos(e)*.19,.024,Math.sin(e)*.19,[[.027,.033],[.029,.052],[.026,.052]],7)}});cs("sweets","Honey sweets",{feeds:4},n=>{io(n,.24);let t=["#c98a2e","#8d9f3c","#b5651d"];for(let e=0;e<3;e++)for(let i=-3+e;i<=3-e;i++)for(let s=-3+e;s<=3-e;s++)Math.hypot(i,s)*.055>.18-e*.045||n.paint("skin",t[(i+s+e+9)%3],{rough:.26}).box(i*.055,.02+e*.032,s*.055,.045,.03,.045,{bevel:.006,ry:.78*0})});var hs=(n,t,e,i)=>an("lights",n,t,{light:!0,...e},i);hs("fanous","Big lantern",{lamps:[[0,.62,0,1.25]],tall:1.35},n=>{n.paint("cutstone",O.lime).box(0,0,0,.52,.16,.52,{bevel:.03,ao:.3}),n.paint("brass",O.brass,{metal:1}),n.turn(0,.16,0,[[.2,0],[.235,.02],[.235,.07],[.19,.1]],8,{hard:!0}),n.turn(0,.78,0,[[.2,0],[.265,.02],[.25,.06],[.16,.2],[.07,.3],[.04,.33],[.055,.37],[.02,.43],[0,.52]],8,{hard:!0});for(let t=0;t<8;t++){let e=t/8*$t,i=Math.cos(e)*.205,s=Math.sin(e)*.205;n.box(i,.25,s,.026,.54,.026,{bevel:0,ry:-e})}for(let t=0;t<8;t++){let e=(t+.5)/8*$t,i=.196;n.place(Math.cos(e)*i,.52,Math.sin(e)*i,()=>{let s=Je(.065,.045,Re()?4:8);for(let r=0;r<s.length;r++){let a=s[r],o=s[(r+1)%s.length];n.rope([[a[0],a[1],0],[o[0],o[1],0]],.0055,3)}for(let r of[-.19,.19])n.box(0,r-.006,0,.15,.012,.01,{bevel:0});for(let r of[-1,1])n.rope([[0,r*.065,0],[0,r*.19,0]],.0055,3)},{ry:Math.PI/2-e})}for(let t=0;t<8;t++){let e=(t+.5)/8*$t;n.paint("smooth",t%2?"#ffcf85":"#ffb765",{glow:4,rough:.3}).box(Math.cos(e)*.168,.26,Math.sin(e)*.168,.135,.52,.01,{ry:Math.PI/2-e,bevel:0,skip:"yYZ"})}});hs("lamppost","Lamp post",{lamps:[[-.36,1.86,0,.9],[.36,1.86,0,.9]],tall:2.6},n=>{n.paint("cutstone",O.lime).box(0,0,0,.34,.2,.34,{bevel:.03,ao:.3}),n.paint("plank",O.dark).post(0,.2,0,.05,2.1,8,.036),n.box(0,2.2,0,.86,.055,.055,{bevel:.012});for(let t of[-1,1])n.rope([[0,1.88,0],[t*.12,2.05,0],[t*.3,2.21,0]],.018,5),Dn(n,t*.36,1.66,0,.98);n.paint("brass",O.brass,{metal:1}).turn(0,2.28,0,[[.045,0],[.055,.03],[.02,.09],[0,.17]],8)});hs("tablelamp","Table lantern",{layer:"top",lamps:[[0,.18,0,.55]],tall:.36},n=>Dn(n,0,0,0,.95,{hang:!1}));var Zc=n=>t=>{t.paint("plank",O.dark);for(let i of[-1.42,1.42])t.post(i,0,0,.03,2.55,7,.022),t.paint("brass",O.brass,{metal:1}).turn(i,2.55,0,[[.03,0],[.042,.03],[0,.1]],8),t.paint("plank",O.dark);let e=i=>2.48-.34*(1-(i/1.42)**2);t.paint("cloth",O.rope,{sway:.4}).rope(Array.from({length:13},(i,s)=>{let r=-1.42+s/12*2.84;return[r,e(r),0]}),.011,4,()=>.3),n(t,e)};hs("stringlights","String of lanterns",{layer:"over",size:[3,1],lamps:[[-.72,1.85,0,.62],[0,1.75,0,.62],[.72,1.85,0,.62]],tall:2.6},Zc((n,t)=>{for(let e of[-1.08,-.72,-.36,0,.36,.72,1.08]){let i=Math.round(e*100)%72===0;Dn(n,e,t(e)-(i?.46:.36),0,i?.82:.6)}}));var ox=(n,t,e,i,s,r,a)=>{let o=Ln(r);n.paint("smooth",r,{glow:2,rough:.9,sway:.5});let l=a===0?[[.25,0],[.8,.35],[1,.8],[.8,1.25],[.25,1.6]]:a===1?[[.3,0],[1,.55],[.62,.8],[1,1.05],[.3,1.6]]:[[.12,0],[.95,.95],[.3,1.6]],c=Re()?10:16;for(let h=1;h<l.length;h++)for(let u=0;u<c;u++){let p=(T,P)=>{let F=l[T][0]*s*(P%2?1:.82),b=P/c*$t;return[t+Math.cos(b)*F,e+l[T][1]*s,i+Math.sin(b)*F]},f=p(h-1,u),x=p(h,u),v=p(h,u+1),m=p(h-1,u+1),d=(u+.5)/c*$t,M=(l[h-1][0]-l[h][0])*.8,y=u%2?1:.72,_=o.clone().multiplyScalar(y),C=[f,x,v,m].map((T,P)=>n.put(...T,Math.cos(d),M,Math.sin(d),P%3?.1:0,P>1?.1:0,1,-1,_));n.tri(C[0],C[1],C[2]),n.tri(C[0],C[2],C[3])}Re()||n.paint("brass",O.brass,{metal:1,sway:.5}).turn(t,e+1.58*s,i,[[.28*s,0],[.28*s,.02]],8,{hard:!0}),n.paint("cloth",O.gold,{sway:.9}).rope([[t,e,i],[t,e-s*.5,i]],h=>.004+h*.012,4)};hs("paperlanterns","Paper lanterns",{layer:"over",size:[3,1],lamps:[[-.8,1.75,0,.6],[0,1.65,0,.7],[.8,1.75,0,.6]],paper:!0,tall:2.6},Zc((n,t)=>{let e=["#ffb347","#f3d9a0","#e2683a","#3f9c86","#f0a63c","#cf4a35","#f7e3b4","#2f8f9c"];for(let i=0;i<15;i+=Re()&&i%4===2?2:1){let s=-1.2+i/14*2.4,r=.1+wt(i,5)*.055,a=(wt(i,8)-.5)*.7,o=.18+wt(i,3)*.55,l=t(s)-o-1.6*r;n.paint("cloth",O.rope,{sway:.4}).rope([[s,t(s),0],[s,l+1.6*r,a]],.004,3),ox(n,s,l,a,r,e[i*3%8],i%3)}}));hs("banner","Cut-paper banners",{layer:"over",size:[3,1],light:!1,paper:!0,tall:2.6},Zc((n,t)=>{let e=[O.gold,O.emerald,O.cream,O.red,O.teal];for(let i=0;i<9;i++){let s=-1.2+i*.3,r=Ln(e[i%5]),a=t(s);n.paint("cloth",e[i%5],{sway:.8});let o=Je(.075,.053,8),l=.125,c=s,h=a-.19,u=[[-l,0],[-l,-.13],[-l,-.27],[-l*.55,-.34],[0,-.41],[l*.55,-.34],[l,-.27],[l,-.13],[l,0],[l*.6,0],[l*.3,0],[0,0],[-l*.3,0],[-l*.6,0],[-l*.8,0],[-l,0]].map(([v,m])=>[v,m+.19]),p=v=>Math.atan2(v[1],v[0]),f=u.sort((v,m)=>p(v)-p(m)),x=o.map(v=>v).sort((v,m)=>p(v)-p(m));for(let v of[1,-1])for(let m=0;m<16;m++){let d=(m+1)%16,M=[x[m],f[m],f[d],x[d]].map(y=>n.put(c+y[0],h+y[1],v*.002,0,0,v,y[0]*2,y[1]*2,1,.4+1.4*Math.max(0,-y[1]+.1),r));v>0?(n.tri(M[0],M[1],M[2]),n.tri(M[0],M[2],M[3])):(n.tri(M[0],M[2],M[1]),n.tri(M[0],M[3],M[2]))}}}));hs("pennant","Pennant",{light:!1,tall:2.5},n=>{n.paint("cutstone",O.lime).box(0,0,0,.3,.16,.3,{bevel:.03,ao:.3}),n.paint("plank",O.dark).post(0,.16,0,.034,2.25,8,.022),n.paint("brass",O.brass,{metal:1}).turn(0,2.4,0,[[.03,0],[.05,.04],[0,.13]],8);let t=Ln(O.emerald),e=Ln(O.gold);n.paint("cloth",O.emerald).sheet((i,s)=>[.03+i*.62,2.3-s*(.95-.18*Math.abs(i*2-1))-i*.03,.05*Math.sin(i*7+s*2)*i],10,8,{color:(i,s)=>s<.09||s>.9||i>.92?e:t,sway:i=>1.4*i})});hs("moonlamp","Crescent lamp",{lamps:[[0,1.35,0,1.1]],tall:1.9},n=>{n.paint("cutstone",O.lime).box(0,0,0,.42,.14,.42,{bevel:.03,ao:.3}),n.paint("brass",O.brass,{metal:1}).turn(0,.14,0,[[.12,0],[.1,.04],[.035,.09],[.028,.7]],10);let t=[],e=30;for(let s=0;s<=e;s++){let r=.62+s/e*($t-1.24);t.push([Math.cos(r)*.42,Math.sin(r)*.42,r])}let i=s=>{let r=.86+s/e*($t-1.72);return[.115+Math.cos(r)*.315,Math.sin(r)*.315]};n.place(0,1.2,0,()=>{for(let[s,r,a,o]of[[1,"smooth",O.glass,4],[-1,"smooth",O.glass,4]]){n.paint(r,a,{glow:o,rough:.4});for(let l=0;l<e;l++){let c=[t[l],t[l+1],i(l+1),i(l)].map(h=>n.put(h[0],h[1],s*.05,0,0,s,h[0],h[1]));s>0?(n.tri(c[0],c[1],c[2]),n.tri(c[0],c[2],c[3])):(n.tri(c[0],c[2],c[1]),n.tri(c[0],c[3],c[2]))}}if(n.paint("brass",O.brass,{metal:1}),!Re())for(let s of[-.05,.05])n.rope(t.map(r=>[r[0],r[1],s]),.02,5),n.rope(t.map((r,a)=>[...i(a),s]),.016,5);n.rope(t.map(s=>[s[0],s[1],0]),.045,5),n.rope(t.map((s,r)=>[...i(r),0]),.04,5)},{rz:.5}),n.paint("cloth",O.rope).rope([[.1,1.42,0],[.1,1.33,0]],.005,3),Dn(n,.1,1.02,0,.55)});var us=(n,t,e,i)=>an("plants",n,t,{tree:!1,...e},i),so=(n,t=3.1,e=.22,i=1,s=15)=>{let r=h=>e*h*h;n.paint("plank","#8a6a44");let a=Math.round(t*(Re()?3:5.2));for(let h=0;h<a;h++){let u=h/a,p=Jt(.125,.085,u);n.turn(r(u),u*t,0,[[p*.86,0],[p*1.16,t/a*.8],[p*.9,t/a]],9,{ao:.25})}let o=r(1),l=Ln("#5a7d34"),c=Ln("#8b9a4a");n.paint("skin","#5a7d34",{rough:.6});for(let h=0;h<s;h++){let u=h*2.4+i,p=.75-h/s*1.15,f=1.25+wt(h,i)*.35,x=Math.cos(u),v=Math.sin(u),m=d=>{let M=d*f;return[o+x*M*(1-.12*d),t+p*M-.62*M*M*.85,v*M*(1-.12*d)]};n.paint("skin","#7f8a45",{sway:.6}).rope([0,.25,.5,.75,1].map(m),d=>.018*(1-d*.8),3,d=>d*1.1),n.paint("skin","#5a7d34",{rough:.55});for(let d=1;d<13;d+=Zt.detail<1?2:1)for(let M of[-1,1]){let y=.12+d/13*.88,_=m(y),C=m(Math.min(1.05,y+.05)),T=.36*Math.sin(Math.min(1,y*1.3+.15)*2.6)+.06,P=C[0]-_[0],F=C[1]-_[1],b=C[2]-_[2],g=Math.hypot(P,F,b),w=-v*M,I=x*M,N=_[0]+(w*.8+P/g*.7)*T,V=_[1]+(-.32+F/g*.7)*T,J=_[2]+(I*.8+b/g*.7)*T,tt=l.clone().lerp(c,wt(h,d)*.6).multiplyScalar(.75+.4*wt(d,h)),it=Zt.detail<1?.045:.026,q=[[_[0]-P/g*it,_[1],_[2]-b/g*it],[_[0]+P/g*it,_[1]+.006,_[2]+b/g*it],[N,V,J]].map((mt,St)=>n.put(...mt,w*.3,1,I*.3,St*.1,St>1?T:0,.75+.25*y,y*(St>1?1.5:1.1),tt));n.tri(q[0],q[1],q[2]),n.tri(q[0],q[2],q[1])}}n.paint("skin","#a5561c",{sway:.2,rough:.4});for(let h=0;h<3;h++){let u=h*2.1+i;for(let p=0;p<14;p+=Re()?3:1)n.turn(o+Math.cos(u)*(.16+wt(p,h)*.09),t-.16-p/14*.34,Math.sin(u)*(.16+wt(h,p)*.09),[[0,-.032],[Re()?.034:.02,0],[0,.03]],5)}};us("palm","Date palm",{tree:!0,shade:!0,tall:4},n=>{n.paint("earth",O.soil).turn(0,0,0,[[.4,0],[.34,.05],[0,.07]],14),n.paint("cutstone",O.lime);for(let t=0;t<12;t++){let e=t/12*$t;n.box(Math.cos(e)*.4,0,Math.sin(e)*.4,.19,.1,.1,{ry:Math.PI/2-e,bevel:.02})}so(n)});us("olive","Olive tree",{tree:!0,shade:!0,tall:2.6},n=>{n.paint("cutstone",O.lime);for(let[t,e,i,s]of[[0,.43,.96,.1],[0,-.43,.96,.1],[.43,0,.1,.76],[-.43,0,.1,.76]])n.box(t,0,e,i,.17,s,{bevel:.02,ao:.3});n.paint("earth",O.soil).box(0,0,0,.78,.12,.78,{bevel:0,skip:"Y"}),n.paint("plank","#7d6a50").rope([[0,.08,0],[.05,.4,.02],[-.03,.75,.05],[.05,1.1,0]],t=>.12-t*.055,8);for(let[t,e,i]of[[.5,.75,.5],[2.6,.85,.42],[4.5,.95,.45]])n.rope([[0,e,.03],[Math.cos(t)*i*.5,e+.3,Math.sin(t)*i*.5],[Math.cos(t)*i,e+.6,Math.sin(t)*i]],s=>.055-s*.03,6);jn(n,.02,1.72,0,.62,.46,260,"#7d8c58",{size:.17,seed:3}),jn(n,.38,1.5,.22,.34,.27,90,"#74834e",{size:.16,seed:5}),jn(n,-.36,1.58,.1,.36,.28,90,"#86965f",{size:.16,seed:8})});us("lemon","Lemon tree",{tree:!0,tall:1.8},n=>{Xr(n,0,0,1.15),n.paint("plank","#7a5f3e").rope([[0,.35,0],[.02,.65,.01],[0,.95,0]],t=>.036-t*.012,6),jn(n,0,1.24,0,.42,.42,200,"#3f7a35",{size:.15,seed:2,fruit:{every:24,r:.045,color:"#f0c22e"}})});us("jasmine","Jasmine pot",{tall:.9},n=>{Xr(n,0,0,1,"#2a6f7b"),jn(n,0,.58,0,.32,.27,130,"#3c7038",{size:.12,seed:6,fruit:{every:8,r:.026,color:"#fff6df"}})});us("herbs","Herb box",{tall:.6},n=>{cn(n,0,0,.2,.86,.28,.03,4,O.pale),cn(n,0,0,-.2,.86,.28,.03,4,O.pale),n.paint("plank",O.pale).box(-.43,0,0,.03,.28,.42,{bevel:.006}).box(.43,0,0,.03,.28,.42,{bevel:.006}),n.paint("earth",O.soil).box(0,.05,0,.84,.19,.38,{bevel:0,skip:"Y"}),jn(n,-.25,.36,0,.17,.16,60,"#5c9a3c",{size:.09,seed:1}),jn(n,.03,.4,.02,.17,.2,64,"#3f7d3a",{size:.1,seed:4}),jn(n,.29,.34,0,.15,.14,50,"#86a35c",{size:.08,seed:9})});us("rose","Rose bush",{tall:.9},n=>{n.paint("earth",O.soil).turn(0,0,0,[[.4,0],[.32,.05],[0,.07]],14),jn(n,0,.42,0,.4,.36,170,"#3a6b33",{size:.13,seed:11,fruit:{every:13,r:.075,rose:!0,color:"#c02f35"}})});var ci={r:1.12,y:.4,bottom:.06};us("fountain","Fountain",{size:[3,3],water:!0,tall:1.5},n=>{let t=$t/16,e=1.38;n.paint("plaster",O.lime,{rough:.75}).turn(0,0,0,[[e+.06,0],[e+.06,.08],[e,.1]],8,{hard:!0,from:t,to:t+$t,ao:.3}),n.paint("cutstone",O.sand).turn(0,0,0,[[e,.1],[e,.44]],8,{hard:!0,from:t,to:t+$t,ao:.3});for(let i=0;i<8;i++){let s=(i+.5)/8*$t+t,r=2*(e+.02)*Math.sin($t/16),a=(e-.07)*Math.cos($t/16);n.paint("plaster",O.lime,{rough:.62}).box(Math.cos(s)*a,.44,Math.sin(s)*a,r,.09,.27,{ry:Math.PI/2-s,bevel:.025});let o=(e+.006)*Math.cos($t/16);for(let l of Re()?[0]:[-.3,0,.3])n.place(Math.cos(s)*o-Math.sin(s)*l,.27,Math.sin(s)*o+Math.cos(s)*l,()=>{n.paint("smooth",l?O.teal:O.emerald,{rough:.25}).plate(0,Re()?.008:0,0,Je(Re()?.13:.105,Re()?.095:.075,8,$t/16),Re()?0:.008),n.paint("smooth",O.gold,{rough:.3}).plate(0,.008,0,Je(.04,.028,Re()?4:8),Re()?0:.004)},{rx:Math.PI/2,ry:Math.PI/2-s})}n.paint("smooth","#d9d2b4",{rough:.5}).turn(0,0,0,[[ci.r+.09,.44],[ci.r+.07,.26],[ci.r-.12,.16],[.6,ci.bottom+.02],[0,ci.bottom]].map(i=>i),24);for(let[i,s,r,a]of[[.42,8,.12,O.teal],[.68,12,.115,O.gold],[.93,16,.12,"#1f6f8b"]])for(let o=0;o<s;o++){let l=(o+s%3*.5)/s*$t;n.paint("smooth",a,{rough:.35}).plate(Math.cos(l)*i,ci.bottom+.02+ee(.55,1.05,i)*.13,Math.sin(l)*i,Je(r,r*.7,Re()?6:8,l),Re()?0:.004)}n.paint("plaster",O.lime,{rough:.55}).turn(0,0,0,[[.2,.06],[.2,.3],[.13,.4],[.1,.72],[.14,.8],[.36,.9],[.5,1],[.52,1.03],[.48,1.03],[.3,.95],[.08,.94],[.07,1.16],[.11,1.2],[.05,1.26],[0,1.28]],20)});us("jars","Water jars",{cups:!0,tall:.9},n=>{let t=(e,i,s,r)=>n.paint("plaster",r,{rough:.72}).turn(e,.13,i,[[.07,0],[.16,.08],[.2,.22],[.18,.36],[.1,.46],[.085,.5],[.115,.55],[.1,.55],[.07,.5]].map(([a,o])=>[a*s,o*s]),14);n.paint("plank",O.timber).box(0,.09,0,.94,.045,.5,{bevel:.01}),n.paint("plank",O.dark);for(let e of[-.4,.4])n.box(e,0,0,.07,.1,.46,{bevel:.008});t(-.26,-.04,.95,O.clay),t(.17,-.06,1.08,"#c08552"),n.paint("plank",O.pale).turn(.17,.72,-.06,[[.13,0],[.13,.02],[0,.03]],12,{hard:!0}),l0(n,.02,.137,.17,3,.05),n.paint("smooth","#e9f3ef",{rough:.2});for(let e of[-.33,.33])n.turn(e,.137,.19,[[.026,0],[.034,.06],[.028,.06],[.02,.01]],8)});var ro=Vc,Kt=Object.fromEntries(Vc.map(n=>[n.id,n])),c0=[["stalls","Stalls"],["food","Food"],["lights","Lights"],["walls","Paving and walls"],["plants","Plants and water"]];var $c=(n,t,e,i,s=1)=>{let r=new Zt;r.paint("skin","#ffffff");for(let a=0;a<n;a++){let o=a*2.4+s,l=.02+wt(a,s)*.035,c=Math.cos(o),h=Math.sin(o),u=t*(.7+wt(a,3)*.5),p=i*(.5+wt(a,5)),f=[[c*l-h*e,0,h*l+c*e,0],[c*l+h*e,0,h*l-c*e,0],[c*(l+p),u,h*(l+p),1]].map(([x,v,m,d])=>r.put(x,v,m,c*.3,1,h*.3,x,v,.55+.45*d,d*.55));r.tri(f[0],f[1],f[2]),r.tri(f[0],f[2],f[1])}return r.geometry()},lx=()=>{let n=new Zt;n.paint("skin","#ffffff");let t=n.put(0,.028,0,0,1,0,0,0),e=6,i=Array.from({length:e},(s,r)=>{let a=r/e*6.283,o=.055*(.7+wt(r,2)*.6);return n.put(Math.cos(a)*o,0,Math.sin(a)*o,Math.cos(a)*.8,.6,Math.sin(a)*.8,Math.cos(a)*.1,Math.sin(a)*.1,.6)});for(let s=0;s<e;s++)n.tri(t,i[(s+1)%e],i[s]);return n.geometry()},cx=()=>{let n=new Zt;n.paint("smooth","#ffffff");let t=[[-.026,.008,0],[0,.003,-.018],[.03,.012,0],[0,.003,.018]].map(e=>n.put(...e,0,1,0,e[0],e[2]));return n.tri(t[0],t[2],t[1]),n.tri(t[0],t[3],t[2]),n.geometry()},hx=()=>{let n=new Zt;n.paint("smooth","#ffffff",{rough:1});let t=5,e=(a,o,l,c,h)=>Array.from({length:t},(u,p)=>{let f=(p+c)/t*6.283,x=a*(.88+wt(p,a*9)*.24);return n.put(Math.cos(f)*x,o,Math.sin(f)*x,Math.cos(f)*l,.85,Math.sin(f)*l,Math.cos(f)*a,Math.sin(f)*a,h)}),i=e(.19,-.05,.55,0,.9),s=e(.13,.075,.3,.5,1),r=n.put(0,.125,0,0,1,0,0,0);for(let a=0;a<t;a++){let o=(a+1)%t;n.tri(i[a],s[a],i[o]),n.tri(i[o],s[a],s[o]),n.tri(s[a],r,s[o])}return n.geometry()},ux={grass:()=>$c(3,.2,.012,.09),wheat:()=>$c(4,.46,.012,.11,2),straw:()=>$c(3,.012,.004,.13,4),moss:lx,petal:cx,tuft:hx};function h0(n,t,e,{patch:i=10,shadows:s=!1}={}){let r=new yn,a=Gr({simple:!0},{bump:!1,detail:!1}),o=new me,l=new We,c=new Z(0,1,0),h=new Ut,u=0;for(let{kind:p,count:f,spot:x,vary:v=.4}of n){let m=new Map,d=Math.round(f*t),M=0;for(let _=0;M<d&&_<d*40;_++){let C=x(e);if(!C)continue;let T=Math.floor(C[0]/i)+","+Math.floor(C[2]/i);(m.get(T)||m.set(T,[]).get(T)).push(C),M++}let y=ux[p]();u+=M;for(let _ of m.values()){let C=y.clone();C.setAttribute("iLit",new Gn(new Float32Array(_.length).fill(1),1));let T=new Kn(C,a,_.length);T.receiveShadow=!0,T.castShadow=s,_.forEach(([P,F,b,g,w],I)=>{o.compose(new Z(P,F,b),l.setFromAxisAngle(c,e()*6.283),new Z(g,g*(.8+e()*.4),g)),T.setMatrixAt(I,o),T.setColorAt(I,h.set(w).multiplyScalar(1-v/2+e()*v))}),T.computeBoundingSphere(),r.add(T)}}return r.userData.total=u,r}var De=16,Be=12,Jc=[8,9],u0=["#cbb48e","#d9c7a4","#bfa27a","#d3bd99","#c4ab86"],d0=(n,t,e,i,s,r,a=3)=>n.paint("smooth","#ffbe6b",{glow:a+wt(t*3.3+n.m.elements[12],i+e+n.m.elements[14])*.8,rough:.5}).box(t,e,i,s,r,.02,{bevel:0,skip:"yYxXZ"}),oo=(n,t,e,i,s,r,a=5)=>{Zt.detail<1&&(a=Math.min(3,a-1)),n.paint("plank",O.dark);let o=Math.round(a*r/s);for(let l=0;l<=a;l++)n.box(t-s/2+l/a*s,e,i,.022,r,.022,{bevel:0,skip:"yYZ"});for(let l=0;l<=o;l++)n.box(t,e+l/o*r-.011,i+.004,s,.022,.022,{bevel:0,skip:"xXZ"})},fx=(n,t,e,i=.9,s=1.15)=>{d0(n,t,e+.08,.04,i-.1,s-.16),n.paint("plank",O.dark),n.box(t,e-.08,.2,i+.14,.09,.46,{bevel:.015}),n.box(t,e+s,.2,i+.18,.08,.5,{bevel:.015});for(let r of[-1,1])n.box(t+r*i/2,e,.36,.06,s,.06,{bevel:.01}),n.box(t+r*i*.36,e-.34,.12,.07,.3,.2,{bevel:.01,rx:.5});oo(n,t,e,.37,i,s,6),n.place(t,e,.2,()=>oo(n,0,0,i/2,.36,s,3),{ry:Math.PI/2}),n.place(t,e,.2,()=>oo(n,0,0,i/2,.36,s,3),{ry:-Math.PI/2})},Kc=(n,t=7)=>Array.from({length:t+1},(e,i)=>{let s=i/t,r=s<.5?-1:1,a=(r<0?s*2:(1-s)*2)*1.32,o=n*1.28;return[r*(Math.cos(a)*o-(o-n)),Math.sin(a)*o]}),p0=(n,t,e,i=.44,s=.62,r=!0)=>{let a=i/2,o=Kc(a,Zt.detail<1?5:7);n.paint("plaster",O.lime),n.box(t,e-.07,.03,i+.2,.07,.14,{bevel:.015});for(let u of[-1,1])n.box(t+u*(a+.045),e,.02,.09,s,.08,{bevel:.012});for(let u=1;u<o.length;u++){let[p,f]=[o[u-1],o[u]],x=(p[0]+f[0])/2,v=(p[1]+f[1])/2,m=Math.hypot(f[0]-p[0],f[1]-p[1]);n.place(t+x*1.16,e+s+v*1.1,.02,()=>n.box(0,-.04,0,m+.05,.085,.08,{bevel:.01}),{rz:Math.atan2(f[1]-p[1],f[0]-p[0])})}let l=[[-a,0],[a,0],[a,s],...o.slice().reverse().map(([u,p])=>[u,p+s])];n.paint("smooth",r?"#ffbe6b":"#1c2a30",{glow:r?3+wt(t+e,n.m.elements[12]+n.m.elements[14])*.8:0,rough:.4});let c=n.put(t,e+s*.6,.012,0,0,1,0,0),h=l.map(([u,p])=>n.put(t+u,e+p,.012,0,0,1,u,p));for(let u=0;u<h.length;u++)n.tri(c,h[u],h[(u+1)%h.length]);oo(n,t,e,.03,i,s+a*.7,4)},dx=(n,t,e,i=.95,s=1.75)=>{n.paint("plaster",O.lime);for(let o of[-1,1])n.box(t+o*(i/2+.09),0,.04,.18,s,.16,{bevel:.02});let r=Kc(i/2,9);for(let o=1;o<r.length;o++){let[l,c]=[r[o-1],r[o]],h=Math.hypot(c[0]-l[0],c[1]-l[1]);n.place(t+(l[0]+c[0])/2*1.16,s+(l[1]+c[1])/2*1.12,.04,()=>n.box(0,-.08,0,h+.07,.17,.16,{bevel:.015}),{rz:Math.atan2(c[1]-l[1],c[0]-l[0])})}n.paint("plank",e);let a=5;for(let o=0;o<a;o++){let l=(o+.5)/a-.5;n.box(t+l*i,0,.012,i/a-.012,s+i/2*1.05*Math.sqrt(1-(l*2)**2*.92),.05,{bevel:.008})}n.paint("brass",O.brass,{metal:1});for(let o=0;o<(Zt.detail<1?2:4);o++)for(let l=0;l<a;l++)n.box(t+((l+.5)/a-.5)*i,.3+o*(Zt.detail<1?1.1:.42),.045,.035,.035,.02,{bevel:.01});n.place(t+.18,.95,.07,()=>n.rope(Array.from({length:9},(o,l)=>[Math.cos(l/8*$t)*.06,Math.sin(l/8*$t)*.06,0]),.012,4)),n.paint("plaster",O.lime).box(t,0,.22,i+.4,.1,.5,{bevel:.03})},Yr=(n,t,e,i,s,r=.42)=>{n.paint("plaster",O.lime).box(0,i,-e/2,t+.12,.09,e+.12,{bevel:.02}),n.paint("plaster",s);let a=Math.round(t/(r*1.7));for(let o=0;o<a;o++)n.box(-t/2+(o+.5)/a*t,i+.09,-.12,r,.34,.24,{bevel:Zt.detail<1?0:.05})},px=(n,t,e)=>{n.paint("plank",O.dark);let i=Math.round(t/.55);for(let s=0;s<i;s++)n.box(-t/2+(s+.5)/i*t,e,.12,.1,.1,.36,{bevel:.02})},ao=(n,t,e,i,s,r="#3f8f86")=>{n.paint("cutstone",O.sand).turn(t,e,i,[[s*1.08,0],[s*1.08,s*.5]],8,{hard:!0}),n.paint("plaster",O.lime).turn(t,e+s*.5,i,[[s*1.14,0],[s*1.14,.09],[s,.12]],8,{hard:!0}),n.paint("smooth",r,{rough:.36}).turn(t,e+s*.55,i,[[s,0],[s*1.04,s*.28],[s*.95,s*.6],[s*.7,s*.95],[s*.34,s*1.2],[s*.08,s*1.33],[0,s*1.36]],24),n.paint("brass",O.brass,{metal:1}).turn(t,e+s*1.88,i,[[.05,0],[.09,.09],[.03,.18],[.02,.42]],8),n.place(t,e+s*1.88+.58,i,()=>n.rope(Array.from({length:11},(a,o)=>{let l=.75+o/10*($t-1.5);return[Math.sin(l)*.15,-Math.cos(l)*.15,0]}).map(([a,o])=>[o,a,0]),a=>.034*Math.sin(a*Math.PI)+.006,5),{rz:Math.PI/2})};function qr(n,t,e,i,s,r={}){let a=u0[s%u0.length],o=r.stone??s%2;n.paint(o?"cutstone":"plaster",a).box(0,0,-e/2,t,i,e,{bevel:.03,ao:.28,skip:"Y"}),o||n.paint("cutstone",O.sand).box(0,0,-e/2+.03,t+.05,.55,e,{bevel:.03,skip:"Yy"}),Yr(n,t,e,i,a),px(n,t,i-.42),r.door!==void 0&&dx(n,r.door,[O.teal,O.emerald,O.dark,"#7c3a22"][s%4]);for(let[l,c,h]of r.windows||[])h==="m"?fx(n,l,c):p0(n,l,c,.44,.62,h!=="d");if(r.awning!==void 0&&n.place(r.awning,0,.25,()=>{Wr(n,1.7,.5,2.25,r.cloth||O.red,O.cream,{drop:.3,front:.75,stripes:7}),n.paint("plank",O.dark);for(let l of[-.82,.82])n.box(l,1.9,.62,.04,.04,.04,{bevel:0})}),r.pots)for(let l of r.pots)Xr(n,l,.42,.9,wt(l,s)>.5?O.clay:"#2a6f7b"),jn(n,l,.62,.42,.28,.26,40,"#4a7a3c",{size:.15,seed:l*3});r.lamp!==void 0&&(n.paint("brass",O.iron,{metal:.8,rough:.5}).rope([[r.lamp,2.05,0],[r.lamp,2.2,.2],[r.lamp,2.14,.34]],.018,5),Dn(n,r.lamp,1.6,.34,.95))}var vr=n=>{let t=Math.max(0,-10-n);return 3.5+Math.sin(t*.085)*5.2*ee(0,22,t)+Math.sin(t*.19+1)*1.2*ee(6,30,t)},mx=(n,t)=>{let e=Math.max(0,Math.hypot((n+14)*.8,t*1.05)-44);if(e<=0)return 0;let i=Math.sin(n*.061+1.3)*Math.cos(t*.05+.4)+.6*Math.sin(n*.11-t*.09),s=Math.sin(n*.23+t*.17)*.25;return ee(0,60,e)*(13+9*i+3*s)*(.4+.6*ee(0,110,e))},Hi=(n,t)=>-.06+mx(n,t)+(Math.sin(n*.4)*Math.cos(t*.33)*.12-.02)*ee(10,14,Math.max(-n,t-2,n-4,-t))*(1-ee(1.2,3,3-Math.abs(t-vr(n)))*.8),m0=[[-22,11.5,13,8,"#8d7440","wheat"],[-37,13,12,9,"#6f7a3f","grass"],[-24,-9,14,11,"#77803f","grass"],[-41,-8,13,10,"#a08347","wheat"],[-54,10,14,11,"#8d7440","wheat"],[-57,-13,12,9,"#66743d","grass"]],f0=(n,t)=>m0.find(([e,i,s,r])=>Math.abs(n-e)<s/2&&Math.abs(t-i)<r/2);function g0(n){let t=n.name!=="low",e=new Zt,i=new Zt,s=new Zt,r=new Zt,a=[],o=o0(5);e.paint("flagstone","#a59678").floor(-9.4,-7.4,9.4,9.2,0,4),e.paint("brick","#8f7f66").floor(-13,2.52,13,4.48,.006,4),e.paint("plaster","#c9b691",{rough:.8});for(let g=0;g<16;g++)e.box(-7.5+g,-.02,-6.09,.98,.05,.16,{bevel:.015,skip:"Y"}),e.box(-7.5+g,-.02,6.09,.98,.05,.16,{bevel:.015,skip:"Y"});for(let g=0;g<12;g++)for(let w of[-8.09,8.09])g!==8&&g!==9&&e.box(w,-.02,-5.5+g,.16,.05,.98,{bevel:.015,skip:"Y"});let l=[[-7,3.9,3.7,3,{door:.9,windows:[[-.95,1.95,"m"],[.95,2.5]],lamp:.1,pots:[-1.4]}],[-3.05,3.7,4.7,1,{door:-.9,windows:[[.8,1.1],[-.95,2.75,"m"],[.75,3.2]],lamp:0,awning:.75,cloth:O.emerald}],[.75,3.6,3.4,4,{door:0,windows:[[-1.1,1.1],[1.1,1.1],[-1.1,2.15,"d"],[1.1,2.15]],lamp:-.7,pots:[1.35,-1.4]}],[4.5,3.6,4.3,2,{door:1,windows:[[-.7,2.35,"m"],[.95,2.75]],lamp:.1,awning:-.8,cloth:O.gold}],[8.3,3.7,3.7,6,{windows:[[-.8,1.2],[.4,1.2],[-.2,2.4]],pots:[-1.3]}]];for(let[g,w,I,N,V]of l)e.place(g,0,-7.4,J=>qr(J,w,3.4,I,N,V)),V.lamp!==void 0&&a.push({x:g+V.lamp,y:1.85,z:-7.05,power:.55,reach:4});i.place(3.2,0,-14.6,g=>{g.paint("cutstone","#cdb992").box(0,0,-2.6,8.4,5.1,5.2,{bevel:.05,ao:.2}),Yr(g,8.4,5.2,5.1,"#cdb992",.5);for(let w of[-3,-1.5,0,1.5,3])p0(g,w,3.2,.62,.9);ao(g,0,5.2,-2.7,1.9),ao(g,-3.2,5.2,-2.7,.75,"#4b9a8f"),ao(g,3.2,5.2,-2.7,.75,"#4b9a8f")}),i.place(9.6,0,-14.8,g=>{g.paint("cutstone","#d6c39c").box(0,0,0,1.7,5.6,1.7,{bevel:.06}),g.turn(0,5.6,0,[[.72,0],[.64,4.4]],8,{hard:!0}),g.paint("plaster",O.lime).turn(0,10,0,[[.62,0],[1.02,.3],[1.02,.46],[.8,.46]],12,{hard:!0}),g.paint("plank",O.dark);for(let w=0;w<12;w++){let I=w/12*$t;g.box(Math.cos(I)*.96,10.46,Math.sin(I)*.96,.05,.42,.05,{bevel:0})}g.paint("cutstone","#d6c39c").turn(0,10.4,0,[[.46,0],[.44,1.7]],8,{hard:!0}),d0(g,0,10.75,.43,.3,.9,4),ao(g,0,12,0,.5)});for(let[g,w,I,N,V,J]of[[-6.4,-12.4,4.6,4,5.4,5],[-1.9,-13.4,3.4,3.6,4.4,8],[-11,-11.8,4.4,4.4,4.4,7],[13.6,-11.6,5,5,4.9,9],[-9.4,-18,7,5,6.4,11],[15.5,-18,6,5,6.1,10]])i.place(g,0,w,tt=>qr(tt,I,N,V,J,{windows:[[-I*.24,V-1.45],[I*.24,V-1.45]]}));let c=(g,w,I,N,V)=>{e.place(9.4,0,g,J=>qr(J,w,3.4,I,N,V),{ry:-Math.PI/2})};c(-4.6,4.9,4.1,7,{door:-1.1,windows:[[1.1,1.15],[.95,2.35,"m"],[-1.1,2.75]],lamp:0,pots:[-2.1]}),c(-.15,4.1,3.5,5,{door:1,windows:[[-.9,1.2],[-.6,2.35],[.9,2.4,"d"]],awning:-.9,cloth:O.red}),c(7.35,4.4,3.8,1,{windows:[[-.8,1.2],[.8,1.2],[0,2.5,"m"]],pots:[0]}),a.push({x:9.05,y:1.85,z:-4.6,power:.55,reach:4});let h=(g,w,I)=>{for(let V of[-1.62,1.62])g.paint("cutstone","#c3ab84").box(V,0,0,1,w,I,{bevel:.03,ao:.25}),g.paint("plaster",O.lime).box(V,0,0,1.1,.22,I+.12,{bevel:.03});let N=Kc(1.12,13);g.paint("plaster",O.lime);for(let V=1;V<N.length;V++){let[J,tt]=[N[V-1],N[V]],it=Math.hypot(tt[0]-J[0],tt[1]-J[1]);g.place((J[0]+tt[0])/2*1.1,1.7+(J[1]+tt[1])/2*1.1,0,()=>g.box(0,-.12,0,it+.1,.25,I+.08,{bevel:.02}),{rz:Math.atan2(tt[1]-J[1],tt[0]-J[0])})}g.paint("cutstone","#c3ab84");for(let V=0;V<11;V++){let J=-1.1+V*.22,tt=1.25*Math.sqrt(Math.max(0,1-Math.abs(J/1.2)**1.7));g.box(J,1.72+tt,0,.225,w-1.72-tt,I,{bevel:0})}Yr(g,4.2,I,w,"#c3ab84",.36),g.place(0,0,-I,()=>Yr(g,4.2,.1,w,"#c3ab84",.36))};e.place(10.4,0,3.5,g=>h(g,3.6,1.6),{ry:-Math.PI/2}),e.paint("smooth","#17262b").box(11.3,0,3.5,.02,3.4,2.4,{bevel:0});let u=(g,w)=>e.place(-10,0,g,I=>{I.paint("cutstone","#c3ab84").box(0,0,0,w,3,1,{bevel:.03,ao:.28,skip:"Y"}),I.place(0,0,.5,()=>Yr(I,w,1,3,"#c3ab84",.4))},{ry:Math.PI/2});u(-3.55,9.8),u(8,4.8),e.place(-10,0,3.5,g=>{h(g,4.3,1.5),g.paint("plank",O.dark);for(let w of[-1,1])g.place(w*1.06,0,.9,()=>{cn(g,w*0,0,.5,.06,2,.98,1,O.timber)},{ry:0});for(let w of[-1.62,1.62])g.paint("smooth",O.teal,{rough:.3}),g.place(w,2.4,.755,()=>g.plate(0,0,0,Je(.3,.21,8),.02),{rx:Math.PI/2}),g.paint("smooth",O.gold,{rough:.3}),g.place(w,2.4,.775,()=>g.plate(0,0,0,Je(.13,.09,8),.01),{rx:Math.PI/2})},{ry:Math.PI/2});for(let g of[1.95,5.05])e.place(-9.2,0,g,w=>{w.paint("brass",O.iron,{metal:.8,rough:.5}).rope([[0,2.05,0],[.22,2.2,0],[.34,2.14,0]],.018,5),Dn(w,.34,1.6,0,.95)}),a.push({x:-8.86,y:1.85,z:g,power:.4,reach:3});e.place(-8.8,0,-5.9,()=>{Bi(e,0,0,1.3,.2),Bi(e,.1,.7,1.2,1.2)}),e.place(-8.7,0,.4,g=>{Xr(g,0,0,1.1),jn(g,0,.75,0,.36,.34,60,"#4a7a3c",{size:.16})}),e.paint("cutstone",O.sand).box(0,0,9.3,19.4,.42,.4,{bevel:.03,ao:.4}),e.paint("plaster",O.lime);for(let g=0;g<20;g++)e.box(-9.2+g*.97,.42,9.3,.95,.09,.5,{bevel:.02});let p=t?3:5;s.paint("earth","#a78c60");let f=s.P.length;s.floor(-150,-120,90,60,0,p,Hi);let x=new Ut("#a78c60"),v=new Ut("#7f8350"),m=new Ut("#8a7a5e");for(let g=f;g<s.P.length;g+=3){let w=s.P[g],I=s.P[g+1],N=s.P[g+2],V=x.clone().lerp(v,ee(.35,.7,Math.sin(w*.13+2)*Math.cos(N*.17)*.5+.5)*.7).lerp(m,ee(3,13,I));s.C[g]=V.r,s.C[g+1]=V.g,s.C[g+2]=V.b}r.paint("earth","#c0a272"),r.sheet((g,w)=>{let I=-10.2-g*74,N=vr(I)+(w-.5)*(2.3+.3*Math.sin(I*.8));return[I,Hi(I,N)+.05-.04*Math.abs(w-.5)*2,N]},t?74:40,4,{two:!1});for(let[g,w,I,N,V]of m0){r.paint("earth",V);let J=t?14:7;for(let tt=0;tt<J;tt++){let it=w-N/2+(tt+.5)/J*N;r.sheet((q,mt)=>{let St=g+(q-.5)*I,Dt=it+(.5-mt)*(N/J)*.96;return[St,Hi(St,Dt)+.05+.09*Math.sin(mt*Math.PI),Dt]},t?6:2,t?3:2,{two:!1})}if(r.paint("cutstone","#b39c76"),t)for(let tt=0;tt<10;tt++)wt(tt,g)>.25&&r.box(g-I/2+(tt+.5)/10*I,Hi(g,w)-.05,w+(w>3?-1:1)*(N/2+.35),I/10-.05,.36+wt(tt,w)*.12,.34,{bevel:.06})}let d=new Zt,M=new Zt,y=Zt.detail;Zt.detail=.55,so(d,3.8,.5,2,t?12:8),so(M,3.1,-.4,5,t?11:7),Zt.detail=y;for(let[g,w,I]of[[-13.4,9.6,1.1],[-14.6,11,.9],[-13.6,-1.5,1],[-17,-2.6,1.15],[-29.5,8,1.1],[-31,6.7,.95],[-31.4,-5,1.1],[-33,-6.4,.9],[-46,4.5,1.1],[-48,-1.2,1],[-30,-16,1.2],[-14,-10,1.15],[-15.5,-14,1.2],[13.2,-6.5,1.25],[12.6,1.2,1.1],[-12.6,-17,1.2],[6.6,-12.2,1.35],[-4.2,-10.9,1.3]].slice(0,t?99:9).concat(t?[]:[[6.6,-12.2,1.35]]))(g<-20?r:s).add(wt(g,w)>.5?d:M,g,Hi(g,w),w,{ry:wt(g)*6,k:I});r.place(-35,Hi(-35,-14),-15,g=>qr(g,5,4,2.7,3,{door:.8,windows:[[-1,1.1]]})),r.place(-47,Hi(-47,18),19.5,g=>qr(g,5.4,4,2.6,4,{door:-.8,windows:[[1,1.1]]}),{ry:Math.PI});let _=(g,w)=>Math.abs(g)<9.2&&w>-7.2&&w<9,C=(g,w)=>Oc("flagstone",g,w)<.2,T=["#6c7440","#7d7f4a","#5c6839","#8a8450"],P=(g,w)=>Oc("plaster",g*.7+1,w*.7),F=h0([{kind:"moss",count:7200,spot:g=>{let w=g()<.42,I=g()*18.4-9.2,N=g()*16-7;if(w){let V=g();V<.4?N=-7.25+g()*g()*.8:V<.6?I=9.25-g()*g()*.8:V<.8?I=-9.3+g()*g()*.8:N=9-g()*g()*.7}return!_(I,N)||N>2.5&&N<4.5||!C(I,N)||!w&&P(I,N)<.5+g()*.2?null:[I,-.008,N,.34+g()*.5,T[g()*4|0]]}},{kind:"straw",count:1500,spot:g=>{let w=g()*18-9,I=g()<.5?2+g()*3:g()*15-7;return[w,.012,I,.6+g()*.8,"#c7a25a"]}},{kind:"petal",count:1300,spot:g=>{let w=g()*18-9,I=g()*15-7;return[w,.006,I,.7+g()*.7,["#d98a3a","#efe2c2","#c24a3a"][g()*3|0]]}},{kind:"grass",count:1600,spot:g=>{let w=g()*18.4-9.2,I=g()<.6?-7.25+g()*g()*.5:9-g()*g()*.4;return C(w,I)?[w,0,I,.5+g()*.6,T[g()*4|0]]:null}},{kind:"wheat",count:10500,spot:g=>{let w=-10-g()*55,I=-20+g()*40;return f0(w,I)?.[5]==="wheat"?[w,Hi(w,I)+.08,I,1+g()*.7,g()<.5?"#c9a24c":"#d8b565"]:null}},{kind:"grass",count:10500,spot:g=>{let w=-10.8-g()*52,I=-22+g()*44,N=f0(w,I),V=Math.abs(I-vr(w));return V<1.35||N?.[5]==="wheat"||!N&&g()<.45&&V>4?null:[w,Hi(w,I)+(N?.09:0),I,1+g()*1.1,["#7f8f45","#6b7f3b","#96984f"][g()*3|0]]}}],n.scatter,o),b=t?null:new Zt;if(b){let g=(w,I,N,V,J)=>b.box(w,0,I,N,V,J,{bevel:0,skip:"Y"});for(let[w,I,N]of l)g(w,-9.1,I,N+.4,3.4);for(let[w,I,N]of[[-4.6,4.9,4.1],[-.15,4.1,3.5],[7.35,4.4,3.8]])g(11.1,w,3.4,N+.4,I);for(let[w,I]of[[-3.55,9.8],[8,4.8]])g(-10,w,1,3.3,I);for(let[w,I,N]of[[-10,4.6,1.5],[10.4,3.9,1.6]]){for(let V of[1.88,5.12])g(w,V,N,I,1);b.box(w,2.9,3.5,N,I-2.9,2.4,{bevel:0})}}return{near:e.geometry(),back:i.geometry(),out:s.geometry(),west:r.geometry(),cast:b?.geometry(),lamps:a,clumps:F}}function x0(){let n={top:{value:new Ut},low:{value:new Ut},sun:{value:new Ut},dir:{value:new Z(-1,.3,.3)},night:{value:0},t:{value:0},tN:{value:null}},t=new _e(new as(230,40,24),new je({side:nn,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 p; uniform vec3 top,low,sun,dir; uniform float night,t; uniform sampler2D tN;
      void main(){ vec3 d=normalize(p); float h=max(d.y,0.); vec3 c=mix(low,top,pow(smoothstep(0.,.75,h),.55)); float s=max(dot(d,normalize(dir)),0.); c+=sun*(pow(s,6.)*.28+pow(s,48.)*.5)*(1.-night*.9);
        vec2 q=d.xz/(d.y+.22); float cl=smoothstep(.5,.78,texture2D(tN,q*.055+t*.0009).r*.65+texture2D(tN,q*.17-t*.0014).a*.35)*smoothstep(.02,.25,d.y); c=mix(c,mix(low*1.12+sun*.12,top*1.25,night),cl*.5);
        vec2 g=vec2(atan(d.z,d.x)*42.,d.y*66.),i=floor(g),f=fract(g)-.5; float r=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453); vec2 o=vec2(fract(r*17.),fract(r*41.))-.5; c+=vec3(.85,.93,1.)*smoothstep(.09,0.,length(f-o*.7))*step(.82,r)*night*smoothstep(.05,.3,d.y)*(.7+.3*sin(t*2.+r*60.))*1.3;
        vec3 mo=normalize(vec3(-.35,.42,-.84)); float a=length(d-mo),b=length(d-normalize(mo+vec3(.022,.012,.0))); c+=vec3(1.5,1.4,1.1)*smoothstep(.043,.04,a)*smoothstep(.036,.04,b)*smoothstep(.35,.8,night)+vec3(.25,.24,.18)*exp(-a*14.)*night;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return t.frustumCulled=!1,t.renderOrder=-5,t.userData=n,t}var jc={day:{key:"#ffd9a6",power:3.9,dir:[-.6,.62,.46],fill:"#c9d6d6",under:"#94775a",soft:.62,top:"#4f8fa1",low:"#ecdab4",sun:"#ffdca4",env:.5,light:1.08,lit:.06,glow:0,fog:"#dfd0ae",from:62,to:190,at:[-1,.42,-.42],night:0},sunset:{key:"#ff9c4e",power:2.5,dir:[-.86,.27,.36],fill:"#93b2b4",under:"#7b5a3e",soft:.5,top:"#24596b",low:"#f0ab62",sun:"#ffb260",env:.42,light:1.06,lit:.55,glow:.4,fog:"#cf9a68",from:48,to:175,at:[-.8,.03,-.75],night:.1},night:{key:"#93b9dc",power:.62,dir:[-.42,.72,.5],fill:"#437590",under:"#2c3239",soft:.46,top:"#0a2431",low:"#1f4f5c",sun:"#7fa8b8",env:.46,light:1.22,lit:1,glow:1,fog:"#183a45",from:40,to:165,at:[-.8,-.05,-.75],night:1},dawn:{key:"#ffd0a0",power:1.35,dir:[.7,.36,.42],fill:"#8fb4bd",under:"#5f5648",soft:.6,top:"#1f5a6d",low:"#f3cf98",sun:"#ffd9a0",env:.46,light:1.12,lit:.6,glow:.7,fog:"#a9b39c",from:44,to:170,at:[.75,.04,-.8],night:.25}},Qc=["day","sunset","night"],Xe=(n,t,e)=>new Z(n,t,e),th=Xe(0,1,0),eh=n=>-n*Math.PI/2,Zr=(n,t)=>t%2?[n.size[1],n.size[0]]:n.size;function yi(n,[t,e,i]){let s=eh(n.r),r=Math.cos(s),a=Math.sin(s),[o,l]=Zr(Kt[n.id],n.r);return[n.x+o/2-De/2+t*r+i*a,(n.y||0)+e,n.z+l/2-Be/2-t*a+i*r]}var lo=class{constructor(t,e){this.stage=new no(t,e),this.q=this.stage.q;let{scene:i,after:s,r}=this.stage;Zt.detail=this.q.name==="low"?.55:1,$e.uHot.value=this.q.post?1:.42,this.mat=Gr({},{detail:this.q.name==="high"}),this.ghostMat=Gr({transparent:!0,opacity:.62,depthWrite:!1},{detail:!1,bump:!1}),this.sky=x0(),this.sky.userData.tN.value=$e.uNoise.value,i.add(this.sky),i.fog=new Ha("#dfd0ae",60,190);let a=g0(this.q);this.town=a;for(let v of["near","back","out","west"]){let m=new _e(a[v],this.mat);m.castShadow=!a.cast,m.receiveShadow=!0,i.add(m),this["town_"+v]=m}if(i.add(a.clumps),a.cast){let v=new _e(a.cast,new rs({colorWrite:!1,depthWrite:!1}));v.castShadow=!0,i.add(v)}this.field=new to(-20,-16,40,32,this.q.name==="low"?2.5:4),this.shapes={},this.items=[],this.lamps=[],this.day=Object.fromEntries(Object.entries(jc).map(([v,m])=>[v,a0(r,{top:new Ut(m.top).lerp(new Ut("#d8c8a4"),.45),middle:m.low,low:m.under,sun:m.key,power:m.power*1.1})]));let o=new Va(ci.r+.07,48);o.rotateX(-Math.PI/2);let l=o.attributes.uv,c=o.attributes.position;for(let v=0;v<l.count;v++)l.setXY(v,c.getX(v)/ci.r,c.getZ(v)/ci.r);let h=(v,m,d,M)=>{let y=new Kn(v,m,d);return y.count=0,y.frustumCulled=!1,y.renderOrder=M,s.add(y),y};this.water=h(o,n0(this.q),6,1),this.steam=h(s0(this.q),i0(this.q),24,3);let u=new Ni(1,1);u.setAttribute("iLit",new Gn(new Float32Array(420).fill(1),1)),u.setAttribute("iTint",new Gn(new Float32Array(1260),3)),this.glow=h(u,r0(this.q),420,4);let p=new as(.016,5,4),f=this.q.name==="low"?90:220;p.setAttribute("seed",new Gn(Float32Array.from({length:f*3},()=>Math.random()),3)),this.beads=new Kn(p,new je({uniforms:{...$e,...Ls,at:{value:Xe(0,-9,0)}},vertexShader:"attribute vec3 seed; uniform float uTime; uniform vec3 at; varying float h; void main(){ float a=seed.x*6.2831, inner=step(seed.y,.42), t=fract(uTime*(inner>.5?.95:.8)+seed.z), sp=inner>.5?.36:.42; vec3 o=inner>.5?vec3(cos(a),0.,sin(a))*(.02+sp*t)+vec3(0.,1.26+.34*t-.66*t*t,0.):vec3(cos(a),0.,sin(a))*(.5+sp*t*.7)+vec3(0.,1.02-.62*t*t,0.); h=t; vec3 q=position*(1.+vec3(0.,1.6*t,0.)); gl_Position=projectionMatrix*viewMatrix*vec4(at+o+q,1.); }",fragmentShader:`uniform vec3 uSky,uKey,uLampColor; uniform float uLit; varying float h; void main(){ gl_FragColor=vec4(uSky*.9+uKey*.3+uLampColor*uLit*.5,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),f),this.beads.frustumCulled=!1,this.beads.visible=!1,i.add(this.beads);let x=new Ni(1,1);x.rotateX(-Math.PI/2),x.setAttribute("iKind",new Gn(new Float32Array(64),1)),this.marked=new Kn(x,new je({transparent:!0,depthWrite:!1,uniforms:{uTime:$e.uTime},vertexShader:"attribute float iKind; varying vec2 p,s; varying float k; void main(){ k=iKind; s=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)); p=position.xz*s; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 p,s; varying float k; uniform float uTime; void main(){ float a; vec3 c; if(k<.5){ float r=length(p),t=atan(p.y,p.x),e=.27+.045*cos(t*8.); a=smoothstep(e,e-.03,r)*(.35+.3*smoothstep(.12,.16,r))*(.75+.25*sin(uTime*2.5+gl_FragCoord.x*.01)); c=vec3(.36,.86,1.); } else if(k<1.5){ vec2 q=abs(p)-s*.5+.09; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.07; a=smoothstep(.022,.0,abs(d+.012))+.13*step(d,0.); c=vec3(1.,.74,.3); } else { vec2 q=abs(fract(p)-.5); float l=smoothstep(.482,.497,max(q.x,q.y)); a=l*.2; c=vec3(1.,.95,.8); } if(a<.01) discard; gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`}),64),this.marked.count=0,this.marked.frustumCulled=!1,this.marked.renderOrder=1,i.add(this.marked),this.view={x:0,z:.6,a:.16,p:.86,d:21,y:.4},this.want={...this.view},this.hour=-1,this.setHour(0),this.ray=new Ja,this.floor=new ri(th,0),this.time=0,this.quake=0,this.arrange([])}setHour(t){if(t=se(t,0,1),t===this.hour)return;let e=t*2,i=Math.min(1,Math.floor(e));this.setSky(Qc[i],Qc[i+1],e-i),this.hour=t}setSky(t,e,i){this.hour=-1;let s=this.stage,r=jc[t],a=jc[e],o=u=>new Ut(r[u]).lerp(new Ut(a[u]),i),l=u=>Jt(r[u],a[u],i),c=l("glow");this.now=[t,e,i],s.key.color.copy(o("key")),s.key.intensity=l("power"),this.dir=Xe(...r.dir).lerp(Xe(...a.dir),i).normalize(),s.fill.color.copy(o("fill")),s.fill.groundColor.copy(o("under")),s.fill.intensity=l("soft")*1.15,s.scene.environment=this.day[i<.5?t:e],s.scene.environmentIntensity=l("env")*(.72+.56*Math.abs(i-.5));let h=this.sky.userData;h.top.value.copy(o("top")),h.low.value.copy(o("low")),h.sun.value.copy(o("sun")),h.dir.value.set(...r.at).lerp(Xe(...a.at),i),h.night.value=l("night"),s.scene.fog.color.copy(o("fog")),s.scene.fog.near=l("from"),s.scene.fog.far=l("to"),eo.kExposure.value=l("light")*.94*(this.q.post?1:1-.13*c),$e.uLit.value=l("lit"),$e.uGlow.value=c,Ls.uSky.value.copy(o("fill")).multiplyScalar(l("soft")*1.1),Ls.uKey.value.copy(o("key")).multiplyScalar(l("power")*.7),Ls.uKeyDir.value.copy(this.dir),s.bloom=Jt(.7,1.05,c),this.shade()}shade(t){t&&!this.q.post&&(this.beat=(this.beat||0)+1)%4||(this.stage.r.shadowMap.needsUpdate=!0)}shape(t){let e=this.items.filter(l=>l.id===t).length,i=this.shapes[t];if(i&&i.room>=e)return i;let s=i?.mesh.geometry||(()=>{let l=new Zt;return Kt[t].make(l),l.geometry()})(),r=Math.max(8,Math.ceil(e*1.6));i&&(this.stage.scene.remove(i.mesh),i.mesh.dispose());let a=zi(s,this.mat,r),o=this.q.name==="low"?["ground","rug","over","top"]:["ground","rug"];return a.castShadow=!o.includes(Kt[t].layer),a.receiveShadow=!0,this.stage.scene.add(a),this.shapes[t]={mesh:a,room:r}}arrange(t){this.items=t;let e=new Set(t.map(c=>c.id));for(let c in this.shapes)e.has(c)||(this.shapes[c].mesh.count=0);for(let c of e)this.shape(c);this.pose(),this.lamps=[...this.town.lamps,...this.extra||[]].map(c=>({...c}));let i=[],s=[],r=[];for(let c of t){let h=Kt[c.id];for(let u of h.lamps){let[p,f,x]=yi(c,u);this.lamps.push({x:p,y:f,z:x,power:u[3],reach:3.2+u[3]*2.4,item:c})}if(h.steam){let[u,p,f]=yi(c,h.steam);i.push([u,p,f,h.steam[3],h.steam[4]])}if(h.water&&s.push(yi(c,[0,ci.y,0])),h.food){let[u,,p]=yi(c,[0,0,0]);r.push({x:u,z:p+.5,r:1.5})}if(h.water){let[u,,p]=yi(c,[0,0,0]);r.push({x:u,z:p,r:2.6})}}let a=new Set;for(let c of t)c.id==="wall"&&a.add(c.x+","+c.z);this.field.light(this.lamps,a.size&&((c,h)=>a.has(Math.floor(c+De/2)+","+Math.floor(h+Be/2)))),this.field.shine(r);let o=new me,l=new We;this.water.count=Math.min(6,s.length),s.slice(0,6).forEach((c,h)=>this.water.setMatrixAt(h,o.makeTranslation(...c))),this.water.instanceMatrix.needsUpdate=!0,this.beads.visible=s.length>0,s[0]&&this.beads.material.uniforms.at.value.set(s[0][0],0,s[0][2]),this.warm=i,this.lamps.slice(0,420).forEach((c,h)=>{this.glow.setMatrixAt(h,o.compose(Xe(c.x,c.y,c.z),l,Xe(1,1,1).multiplyScalar(1.25*Math.sqrt(c.power)))),this.glow.geometry.attributes.iTint.setXYZ(h,1,.6,.24),this.glow.geometry.attributes.iLit.setX(h,c.glow??c.lit??1)}),this.glow.count=Math.min(420,this.lamps.length),this.glow.instanceMatrix.needsUpdate=!0,this.glow.geometry.attributes.iTint.needsUpdate=this.glow.geometry.attributes.iLit.needsUpdate=!0,this.shade()}pose(){let t={},e=new me,i=new We,s=new Ut("#ffffff"),r=!1;for(let a of this.items){let o=this.shapes[a.id].mesh,l=t[a.id]=(t[a.id]??-1)+1,c=this.time-(a.born??-9),[h,u,p]=yi(a,[0,0,0]),f=1,x=0;if(c<.45){r=!0;let v=se(c/.45);f=1+Math.sin(v*9)*.1*(1-v),x=(1-ee(0,.5,v))*.55}a===this.hidden&&(f=1e-4),e.compose(Xe(h,u+x,p),i.setFromAxisAngle(th,eh(a.r)),Xe(1+(f-1)*-.6,f,1+(f-1)*-.6).multiplyScalar(a===this.hidden?1e-4:1)),o.setMatrixAt(l,e),o.lit.setX(l,a.lit??1)}for(let a in this.shapes){let o=this.shapes[a].mesh;o.count=(t[a]??-1)+1,o.instanceMatrix.needsUpdate=!0,o.lit.needsUpdate=!0}(r||this.moving)&&this.shade(),this.moving=r}ghost(t,e,i){if(!t){this.ghostMesh&&(this.ghostMesh.visible=!1);return}this.shapes[t]||(this.items.length,this.shape(t),this.shapes[t].mesh.count=0),this.ghostId!==t&&(this.ghostMesh&&this.stage.scene.remove(this.ghostMesh),this.ghostMesh=zi(this.shapes[t].mesh.geometry.clone(),this.ghostMat,1),this.ghostMesh.count=1,this.ghostMesh.renderOrder=2,this.stage.scene.add(this.ghostMesh),this.ghostId=t);let[s,r,a]=yi(e,[0,0,0]);this.ghostMesh.visible=!0,this.ghostMesh.setMatrixAt(0,new me().compose(Xe(s,r+.03,a),new We().setFromAxisAngle(th,eh(e.r)),Xe(1,1,1))),this.ghostMesh.instanceMatrix.needsUpdate=!0,this.ghostMat.color.set(i?"#ffffff":"#ff8a66"),this.ghostMat.opacity=i?.68:.4}marks(t){let e=new me,i=new We;t.slice(0,64).forEach((s,r)=>{this.marked.setMatrixAt(r,e.compose(Xe(s.x+(s.w||1)/2-De/2,s.kind===2?.055:.1,s.z+(s.d||1)/2-Be/2),i,Xe(s.w||1,1,s.d||1))),this.marked.geometry.attributes.iKind.setX(r,s.kind||0)}),this.marked.count=Math.min(64,t.length),this.marked.instanceMatrix.needsUpdate=!0,this.marked.geometry.attributes.iKind.needsUpdate=!0}touch(t,e){this.ray.setFromCamera(new ve(t*2-1,1-e*2),this.stage.cam);let i=Object.entries(this.shapes).filter(([,a])=>a.mesh.count).map(([a,o])=>(o.mesh.userData.id=a,o.mesh.boundingSphere=null,o.mesh)),s=this.ray.intersectObjects(i,!1)[0];return s&&this.items.filter(a=>a.id===s.object.userData.id)[s.instanceId]||null}thumb(t,e,i){let{r:s,scene:r}=this.stage,a=i?{size:[1,1],layer:i.layer}:Kt[t];i||(this.shape(t),this.items.some(F=>F.id===t)||(this.shapes[t].mesh.count=0));let o=new _e(i?i.geometry:this.shapes[t].mesh.geometry,this.mat),l=e.width,c=e.height,h=r.children.filter(F=>F.visible&&!F.isLight);h.forEach(F=>F.visible=!1),r.add(o),o.position.set(0,0,400);let u=[this.now,r.background,r.fog.near,r.fog.far,s.shadowMap.needsUpdate,$e.uLit.value];this.setHour(0),$e.uGlow.value=1,$e.uLit.value=0,s.shadowMap.needsUpdate=!1,r.background=new Ut(i?.back||"#0e323c"),r.fog.near=900,r.fog.far=1e3;let p=this.q.post,f=this.stage.key.intensity,x=this.stage.fill.intensity;p&&(this.stage.key.intensity*=.42,this.stage.fill.intensity*=.6),this.stage.pool.forEach(F=>F.intensity=0);let v=o.geometry.boundingBox,m=v.getCenter(Xe(0,0,0)),d=v.getSize(Xe(0,0,0)).length()/2,M=new ln(24,l/c,.1,60),y=v.getSize(Xe(0,0,0)),_=a.layer==="plate"?Math.max(y.x/2*(c/l),y.y*.5+y.x*.24)*1.06/Math.tan(12*Math.PI/180):d*(a.size[0]>2?.86:.98)/Math.sin(12*Math.PI/180);M.position.set(m.x+_*.34,m.y+_*(a.layer==="ground"||a.layer==="rug"?.75:a.layer==="plate"?.62:.42),400+m.z+_*.8),M.lookAt(m.x,m.y,400+m.z),M.updateMatrixWorld();let C=s.getPixelRatio(),T=[this.stage.w,this.stage.h];s.setRenderTarget(null),s.setViewport(0,0,l/C,c/C),s.setScissor(0,0,l/C,c/C),s.setScissorTest(!0),s.clear(),s.render(r,M),s.setScissorTest(!1),s.setViewport(0,0,...T),e.getContext("2d").drawImage(s.domElement,0,s.domElement.height-c,l,c,0,0,l,c),r.remove(o),h.forEach(F=>F.visible=!0),p&&(this.stage.key.intensity=f,this.stage.fill.intensity=x),[,r.background,r.fog.near,r.fog.far]=u;let P=u[0];this.setSky(...P),P[0]!=="dawn"&&P[1]!=="dawn"&&(this.hour=(Qc.indexOf(P[0])+P[2])/2),s.shadowMap.needsUpdate=!0}lift(t){this.up=t;let{cam:e,w:i,h:s}=this.stage;t?e.setViewOffset(i,s,0,t,i,s):e.clearViewOffset()}resize(t,e){this.stage.size(t,e,this.ratio),this.tallScreen=t<e,this.stage.cam.fov=this.fov||(t<e?46:t/e<1.3?36:30),this.lift(this.up||0),this.stage.cam.updateProjectionMatrix()}pick(t,e,i=0){this.ray.setFromCamera(new ve(t*2-1,1-e*2),this.stage.cam),this.floor.constant=-i;let s=this.ray.ray.intersectPlane(this.floor,Xe(0,0,0));return s&&[s.x,s.z]}screen(t,e,i){let s=Xe(t,e,i).project(this.stage.cam);return[(s.x+1)/2,(1-s.y)/2,s.z]}frame(t){this.time+=t,$e.uTime.value=this.time,this.sky.userData.t.value=this.time;let e=this.stage,i=this.view,s=this.want;if((this.moving||this.items.some(h=>this.time-(h.born??-9)<.5))&&this.pose(),this.path)this.path(t);else{let h=1-Math.exp(-t*7);for(let f in i)i[f]+=((s[f]??i[f])-i[f])*h;let u=Math.cos(i.p),p=Math.sin(i.p)*i.d;e.cam.position.set(i.x+Math.sin(i.a)*p,i.y+u*i.d,i.z+Math.cos(i.a)*p),e.cam.lookAt(i.x,i.y,i.z),e.focus=i.d,this.center=Xe(i.x,0,i.z)}this.sky.position.copy(e.cam.position);let r=this.center||Xe(0,0,0),a=Xe(Math.round(r.x/2)*2,0,Math.round(r.z/2)*2);Math.abs(r.x)<9&&a.set(0,0,0),(!this.keyAt||this.keyAt.distanceTo(a)>.1||!this.keyDir||this.keyDir.distanceTo(this.dir)>.002)&&(this.keyAt=a,this.keyDir=this.dir,e.key.target.position.copy(a),e.key.target.updateMatrixWorld(),this.shade()),e.key.position.copy(a).addScaledVector(this.dir,42),e.lend(this.lamps.filter(h=>(h.lit??1)>.4&&!h.soft),r,$e.uLit.value*4.4);let o=new me,l=new We,c=(this.warm||[]).map(h=>[h,(h[0]-r.x)**2+(h[2]-r.z)**2]).sort((h,u)=>h[1]-u[1]).slice(0,this.q.steam);c.sort((h,u)=>h[0][2]-u[0][2]).forEach(([h],u)=>this.steam.setMatrixAt(u,o.compose(Xe(h[0],h[1]+h[4]/2,h[2]),l,Xe(h[3],h[4],h[3])))),this.steam.count=c.length,this.steam.instanceMatrix.needsUpdate=!0,e.draw()}};var Wn=n=>new Ut(n),Ds=(n,t,e)=>new Z(n,t,e),yv=Ds(0,1,0);function gx({robe:n,over:t,head:e,skin:i,wrap:s="turban",tall:r=1,wide:a=1,staff:o=!1},l){let c=new Zt,h=Zt.detail<1?1.35:1,u=Wn(n),p=Wn(t),f=Wn(e),x=Wn(i),v=l?.34:.86,m=.052*h,d=(b,g,w)=>{let I=se(g/(v+.5)),N=Math.atan2(w,b),V=(Jt(.27,.165,ee(0,.85,I))+.014*Math.sin(N*7+g*2)*(1-I))*a;return Math.max(Math.hypot(b,w/.82)-V,g-(v+.5),.015-g)},M=(b,g,w)=>Oe(_n(b,g-.12,w-.14,.4*a,.13,.25),_n(b,g-.17,w+.02,.25,.17,.24),.12),y=(b,g,w)=>{let I=l?Oe(M(b,g,w),Qe(b,g,w/.85,[0,.2,0],[0,v+.36,0],.17*a,.15),.12):d(b,g,w);return I=Oe(I,Qe(b,g,w,[-.13*a,v+.43,0],[.13*a,v+.43,0],.085),.1),I},_=[.09,v+(l?.05:.17),.21],C=(b,g,w)=>{let I=Math.abs(b);return Oe(Qe(I,g,w,[.19*a,v+.41,0],[.265*a,v+.2,.05],.068,.072),Qe(I,g,w,[.265*a,v+.2,.05],_,.075,.07),.05)};c.paint("cloth",n).soft((b,g,w)=>Oe(y(b,g,w),C(b,g,w),.04),[-.46,-.03,-.42],[.46,v+.56,.46],m,{color:(b,g,w)=>{let I=w>0&&g>(l?.3:.03)?1-ee(.045,.085,Math.abs(b)):0,N=l?1-ee(.24,.3,g):1-ee(.09,.14,g);return p.clone().lerp(u,Math.max(I,N))},ao:(b,g)=>Jt(.7,1,ee(0,.4,g))}),c.paint("skin",i,{rough:.75});for(let b of[-1,1])c.turn(b*.055,_[1]-.035,_[2]+.035,[[0,0],[.034,.015],[.036,.04],[0,.065]],7);let T=v+.665,P=(b,g,w)=>_n(b,g-T,w-.012,.092,.122,.1);if(c.soft((b,g,w)=>Oe(P(b,g,w),Qe(b,g,w,[0,v+.48,0],[0,T-.05,0],.045),.04),[-.12,v+.45,-.13],[.12,T+.15,.14],.034*(h>1?1.2:1),{color:()=>x}),s==="turban"){c.paint("cloth",e);for(let b=0;b<4;b++)c.place(0,T+.055+b*.026,-.01,()=>c.rope(Array.from({length:h>1?9:13},(g,w)=>{let I=w/(h>1?8:12)*$t,N=.104-Math.abs(b-1)*.012;return[Math.cos(I)*N,.012*Math.sin(I*2+b),Math.sin(I)*N]}),.028,6),{rx:.16*(b%2?1:-1),ry:b});c.turn(0,T+.09,-.01,[[.1,0],[.07,.07],[0,.09]],10)}else s==="kufi"?c.paint("cloth",e).turn(0,T+.035,-.008,[[.103,0],[.106,.05],[.088,.1],[.04,.115],[0,.116]],14):c.paint("cloth",e).soft((b,g,w)=>{let I=_n(b,g-T-.012,w+.022,.128,.152,.132),N=Qe(b,g,w*1.05,[0,v+.36,-.01],[0,T-.05,-.015],.215*a,.1);return Math.max(Oe(I,N,.09),-_n(b,g-T+.002,w-.135,.072,.096,.09))},[-.26,v+.12,-.26],[.26,T+.18,.24],.042*(h>1?1.25:1),{color:()=>f});o&&c.paint("plank",O.pale).rope([[.27,0,.18],[.255,.6,.16],[.26,1.15,.14],[.3,1.24,.13],[.36,1.2,.13]],.016,6);let F=c.geometry();return F.scale(r,r,r),F}var co=[{id:"salma",wrap:"scarf",robe:"#e9d9b8",over:"#1f6d62",head:"#e2b355",skin:"#a9744a"},{id:"tariq",wrap:"turban",robe:"#efe6d2",over:"#24506c",head:"#efe6d2",skin:"#8a5a38"},{id:"karim",wrap:"kufi",robe:"#efe2c6",over:"#a4502f",head:"#f4ead4",skin:"#b07f55",wide:1.12},{id:"huda",wrap:"scarf",robe:"#d9c39c",over:"#6d5a3a",head:"#f0e6d0",skin:"#9c6a44",tall:.93,staff:!0},{id:"hamza",wrap:"turban",robe:"#e6dcc6",over:"#5c6b3c",head:"#c9a04a",skin:"#7d4f31",tall:.95,staff:!0},{id:"child",wrap:"kufi",robe:"#e7b04a",over:"#2b8076",head:"#e9e0cb",skin:"#a87449",tall:.68},{id:"nadia",wrap:"scarf",robe:"#f0dcae",over:"#a8352f",head:"#f2e3c4",skin:"#c0885c"},{id:"bakr",wrap:"kufi",robe:"#d8ccb0",over:"#3f5a4c",head:"#2b4b46",skin:"#5f3b25"},{id:"amna",wrap:"scarf",robe:"#c9d8c4",over:"#d08a2c",head:"#1f5f6b",skin:"#8c5b3a",tall:.97},{id:"girl",wrap:"scarf",robe:"#f3d9a4",over:"#c8503a",head:"#f0b64c",skin:"#b57e52",tall:.66},{id:"muezzin",wrap:"turban",robe:"#f7f1e2",over:"#f4ecd8",head:"#fffaf0",skin:"#94623e",tall:1.04},{id:"traveler",wrap:"turban",robe:"#cbb489",over:"#7a4a2c",head:"#b5472f",skin:"#76492d"}],v0=co.map(n=>n.id),y0=["huda","hamza"],yr=v0.filter(n=>!["huda","hamza","muezzin"].includes(n));function xx(){let n=new Zt,t=Wn("#8b7f73"),e=Wn("#d8cdb8"),i=Wn("#4a4038"),s=(a,o,l)=>{let c=_n(a,o-.78,l,.47,.235,.2);c=Oe(c,_n(a-.34,o-.8,l,.2,.22,.175),.12),c=Oe(c,_n(a+.36,o-.8,l,.19,.22,.18),.12),c=Oe(c,Qe(a,o,l,[.42,.88,0],[.7,1.2,0],.145,.105),.14),c=Oe(c,Qe(a,o,l,[.72,1.24,0],[.98,1.05,0],.112,.074),.07),c=Oe(c,_n(a-.985,o-1.03,l,.082,.078,.074),.05);let h=Math.abs(l);return c=Oe(c,Qe(a,o,h,[.68,1.3,.055],[.62,1.55,.125],.055,.03),.035),c=Oe(c,Qe(a,o,l,[-.5,.86,0],[-.6,.55,0],.03,.03),.05),c};n.paint("skin","#8b7f73",{rough:.95}).soft(s,[-.75,.4,-.3],[1.15,1.7,.3],.058,{color:(a,o,l)=>a>.92||o<.66&&Math.abs(a)<.4?e:a>.38&&a<.74&&Math.abs(l)<.035&&o>1||a<-.57?i:t}),n.paint("pile",O.red).sheet((a,o)=>{let l=(o-.5)*2.7;return[(a-.5)*.52,.785+Math.cos(l)*.25,-Math.sin(l)*.222*(1+.12*Math.abs(o-.5))]},4,12,{color:a=>Math.abs(a-.5)>.38?Wn(O.gold):Math.abs(a-.5)<.07?Wn(O.cream):Wn(O.red)}),n.paint("cloth",O.rope);for(let a of[-.2,.2])n.rope([[.42,.88,a*.9],[0,.78,a*1.28],[-.62,.66,a*1.5],[-1.15,.52,a*1.4]],.014,4);n.rope(Array.from({length:11},(a,o)=>{let l=o/10*$t;return[.47+Math.sin(l)*.1,.94+Math.sin(l)*.17,Math.cos(l)*.175]}),.026,5);let r=new Zt;r.paint("skin","#8b7f73",{rough:.95}).turn(0,-.66,0,[[.052,0],[.054,.05],[.036,.09],[.034,.26],[.048,.34],[.05,.42],[.078,.58],[.05,.68],[0,.7]],8);for(let a=0;a<r.C.length;a+=3)r.P[a+1]<-.57&&(r.C[a]=i.r,r.C[a+1]=i.g,r.C[a+2]=i.b);return{body:n,leg:r}}function vx(){let n=new Zt,t=Wn("#e8923a"),e=Wn("#c4691c"),i=Wn("#fff0d2");n.paint("skin","#e8923a",{rough:.95}).soft((s,r,a)=>{let o=_n(s,r-.1,a,.2,.115,.155);o=Oe(o,_n(s-.12,r-.1,a-.1,.085,.078,.08),.04);let l=s-.12,c=a-.1;for(let[h,u]of[[-.045,-.035],[.05,-.02]])o=Oe(o,Qe(s,r,a,[.12+h,.15,.1+u],[.12+h*1.25,.2,.1+u*1.3],.026,.008),.02);for(let h=0;h<6;h++){let u=2.7+h*.42,p=u+.42;o=Oe(o,Qe(s,r,a,[Math.cos(u)*.2,.05,Math.sin(u)*.165],[Math.cos(p)*.2,.05,Math.sin(p)*.165],.036,.034),.02)}return o},[-.28,-.02,-.25],[.28,.25,.25],.026,{color:(s,r,a)=>Math.hypot(s-.17,r-.075,a-.15)<.055?i:Math.sin(s*46)>.55&&r>.12?e:t,ao:(s,r)=>Jt(.6,1,ee(0,.1,r))}),n.paint("cloth","#0f8a5f");for(let s of[-1,1])n.place(.06,.085,.165,()=>n.turn(s*.03,0,0,[[0,-.022],[.026,-.018],[.026,.018],[0,.022]],6),{});return n}function yx(){let n=new Zt;Dn(n,0,-.22,0,1.05,{lit:5});let t=e=>{let i=new Zt;i.paint("cloth","#d8c79c",{glow:1});for(let s=0;s<4;s++)i.sheet((r,a)=>{let o=.36-s*.055,l=.75-s*.42,c=.075*Math.sin(Math.min(1,r*1.15+.08)*Math.PI);return[e*(.1+Math.cos(l)*o*r),.02+Math.sin(l)*o*r+(a-.5)*c*1.4,-.03-.03*s*r+.03*Math.sin(r*3)]},6,2);return i};return{body:n,left:t(-1),right:t(1)}}var ho=class{constructor(t){this.world=t;let{scene:e}=t.stage,i=t.mat;this.list=[],this.meshes=[];let s=t.q.name==="low";if(s){let h=new Zt;h.turn(0,0,0,[[.27,0],[.2,.7],[.24,1.28],[.1,1.42],[.13,1.62],[0,1.72]],6),this.shadows=new Kn(h.geometry(),new rs({colorWrite:!1,depthWrite:!1}),60),this.shadows.castShadow=!0,this.shadows.count=0,this.shadows.frustumCulled=!1,e.add(this.shadows)}co.forEach((h,u)=>{for(let p of[0,1]){let f=zi(gx(h,p),i,8);f.castShadow=!s,f.receiveShadow=!0,e.add(f),(this.meshes[u]||=[])[p]=f}});let r=xx();this.donkey=new yn;let a=new _e(r.body.geometry(),i);this.legs=[[.36,.1],[.36,-.1],[-.36,.1],[-.36,-.1]].map(([h,u])=>{let p=new _e(r.leg.geometry(),i);return p.position.set(h,.66,u),this.donkey.add(p),p}),this.donkey.add(a);let o=new Zt;Yc(o),o.paint("plank",O.pale);for(let h of[-.3,.3])o.rope([[.7,.45,h],[1.2,.5,h],[1.75,.62,h*.9]],.026,6);let l=(h,u,p,f,x)=>{let v=new Zt;Kt[h].make(v),o.add(v,u,p,f,{k:x})};o.place(0,.46,0,()=>Bi(o,-.42,.02,.9,.1)),l("fruit",-.42,.66,.02,.95),l("dates",.05,.46,.12,1.1),l("bread",.45,.46,-.05,1),l("dates",0,.46,-.2,.9),this.cart=new _e(o.geometry(),i),this.cat=new _e(vx().geometry(),i);let c=yx();this.noor=new yn,this.noor.add(new _e(c.body.geometry(),i),this.left=new _e(c.left.geometry(),i),this.right=new _e(c.right.geometry(),i));for(let h of[this.donkey,this.cart,this.cat,this.noor])h.traverse(u=>{u.castShadow=u.receiveShadow=!!u.isMesh}),e.add(h),h.visible=!1;this.noorAt=Ds(0,1.6,2),this.noorTo=this.noorAt.clone()}add(t,e,i,s=0){let r=typeof t=="number"?t%co.length:v0.indexOf(t),a={k:r,x:e,z:i,y:0,face:s,sit:0,speed:1.25+wt(this.list.length,r)*.35,path:null,phase:wt(r,this.list.length)*6,wait:0};return this.list.push(a),a}clear(){this.list=[],this.show()}walk(t,e,i){t.path=e.slice(),t.then=i,t.sit=0,t.y=0}update(t){let e=!1;for(let s of this.list){if(s.wait>0){s.wait-=t;continue}if(!s.path)continue;e=!0;let r=s.path[0];if(!r){s.path=null,s.then?.(s);continue}let a=r[0]-s.x,o=r[1]-s.z,l=Math.hypot(a,o),c=s.speed*t;if(l<=c)s.x=r[0],s.z=r[1],s.path.shift(),s.path.length||(s.path=null,s.then?.(s));else{s.x+=a/l*c,s.z+=o/l*c;let u=Math.atan2(a,o)-s.face;u=Math.atan2(Math.sin(u),Math.cos(u)),s.face+=u*Math.min(1,t*8)}s.phase+=t*7.5*s.speed}this.show(e),this.moved=e;let i=this.world.time;if(this.noor.visible){this.noorAt.lerp(this.noorTo,1-Math.exp(-t*2.4)),this.noor.position.copy(this.noorAt),this.noor.position.y+=Math.sin(i*1.9)*.07;let s=Math.sin(i*13)*.42+.1;this.left.rotation.y=s,this.right.rotation.y=-s,this.noor.rotation.y=this.world.view.a+Math.sin(i*.7)*.25}return e}show(t=!0){let e=this.meshes.map(()=>[0,0]),i=new me,s=new We,r=new dn,a=this.world.time,o=0,l=this.list;if(this.shadows&&l.length>12){let c=this.world.stage.cam,h=Ds(0,0,0);l=l.filter(u=>Math.abs(h.set(u.x,1,u.z).project(c).x)<1.2),l.length>20&&(l=l.slice().sort((u,p)=>p.z-u.z).slice(0,20))}for(let c of l){let h=c.sit?1:0,u=this.meshes[c.k][h],p=e[c.k][h]++;if(p>=8)continue;let f=c.path&&!(c.wait>0),x=f?Math.abs(Math.sin(c.phase))*.035:Math.sin(a*1.6+c.phase)*.004;if(r.set(f?.05:0,c.face,f?Math.sin(c.phase)*.045:0,"YXZ"),u.setMatrixAt(p,i.compose(Ds(c.x,c.y+x,c.z),s.setFromEuler(r),Ds(1,1,1))),this.shadows&&o<60){let v=co[c.k].tall||1;this.shadows.setMatrixAt(o++,i.compose(Ds(c.x,c.y,c.z),s,Ds(h?1.5:1,v*(h?.68:1),h?1.3:1)))}}this.shadows&&(this.shadows.count=o,this.shadows.instanceMatrix.needsUpdate=!0),this.meshes.forEach((c,h)=>c.forEach((u,p)=>{u.count=e[h][p],u.instanceMatrix.needsUpdate=!0})),t&&this.world.shade(!0)}drive(t,e,i,s,r){this.donkey.visible=this.cart.visible=!0;let a=Math.cos(s),o=Math.sin(s);this.donkey.position.set(t,e+Math.abs(Math.sin(r*2))*.012,i),this.donkey.rotation.y=s,this.cart.position.set(t-a*1.72,e,i+o*1.72),this.cart.rotation.y=s,this.cart.rotation.z=Math.sin(r*3.1)*.008,this.legs.forEach((l,c)=>{l.rotation.z=Math.sin(r*2+(c===0||c===3?0:Math.PI))*.38}),this.world.shade(!0)}park(){this.donkey.visible=this.cart.visible=!1,this.world.shade()}};var _x=260,nh=1,Mx={sandstone:.042,startile:.05,brickpath:.045,deck:.075},Mn=class{constructor(t=[]){this.items=[],this.back=[],this.ahead=[],this.load(t)}save(){let t=new Map(this.items.filter(e=>!e.on).map((e,i)=>[e,i]));return[...t.keys()].map(e=>[e.id,e.x,e.z,e.r]).concat(this.items.filter(e=>e.on).map(e=>[e.id,t.get(e.on),e.slot,e.r,1]))}load(t){let e=[];this.items=[];for(let i of Array.isArray(t)?t:[]){let s=Kt[i?.[0]];if(!s||s.layer==="top"||i[4])continue;let r={uid:nh++,id:i[0],x:i[1]|0,z:i[2]|0,r:(i[3]|0)&3};e.push(r),this.fits(s,r.x,r.z,r.r)&&this.items.push(r)}for(let i of Array.isArray(t)?t:[]){let s=Kt[i?.[0]],r=i?.[4]&&e[i[1]];s?.layer==="top"&&r&&this.items.includes(r)&&Kt[r.id].slots[i[2]]&&!this.items.some(a=>a.on===r&&a.slot===i[2])&&this.items.push({uid:nh++,id:i[0],on:r,slot:i[2],r:(i[3]|0)&3})}this.settle()}settle(){let t=new Map,e=new Map;for(let i of this.items)if(!i.on){let s=Kt[i.id].layer;if(s==="ground"&&t.set(i.x+","+i.z,Mx[i.id]),s==="rug")for(let r of this.cells(i))e.set(r+"",1)}for(let i of this.items)if(!i.on){let s=Kt[i.id].layer,r=this.cells(i).map(a=>t.get(a+"")||0);i.y=s==="ground"?0:s==="rug"?Math.max(.004,...r):s==="over"?0:Math.min(...r)+(this.cells(i).every(a=>e.has(a+""))?.03:0)}for(let i of this.items)if(i.on){let[s,r,a]=yi(i.on,Kt[i.on.id].slots[i.slot]);i.x=s+De/2-.5,i.z=a+Be/2-.5,i.y=r}}cells(t,e=Kt[t.id]){let[i,s]=Zr(e,t.r),r=[];for(let a=0;a<i;a++)for(let o=0;o<s;o++)r.push([t.x+a,t.z+o]);return r}openCells(t){let e=Kt[t.id],[i,s]=e.size;return e.open.map(([r,a])=>{let o=r,l=a;return t.r===1&&([o,l]=[s-1-a,r]),t.r===2&&([o,l]=[i-1-r,s-1-a]),t.r===3&&([o,l]=[a,i-1-r]),[t.x+o,t.z+l]})}fits(t,e,i,s,r){let a=this.cells({x:e,z:i,r:s},t);if(a.some(([l,c])=>l<0||c<0||l>=De||c>=Be))return!1;let o=new Set(a.map(String));return!this.items.some(l=>l!==r&&!l.on&&Kt[l.id].layer===t.layer&&this.cells(l).some(c=>o.has(c+"")))}near(t,e,i,s,r){let[a,o]=Zr(t,s),l=Math.round(e-a/2),c=Math.round(i-o/2),h=[];for(let p=-1;p<=1;p++)for(let f=-1;f<=1;f++){let x=Math.min(De-a,Math.max(0,l+p)),v=Math.min(Be-o,Math.max(0,c+f));h.push([x,v,Math.hypot(x+a/2-e,v+o/2-i)])}h.sort((p,f)=>p[2]-f[2]);let u=h.find(([p,f])=>this.fits(t,p,f,s,r));return u?{x:u[0],z:u[1],ok:!0}:{x:h[0][0],z:h[0][1],ok:!1}}slot(t,e,i){let s=null,r=1.15;for(let a of this.items)!a.on&&a!==i&&Kt[a.id].slots.forEach((o,l)=>{if(this.items.some(p=>p.on===a&&p.slot===l&&p!==i))return;let[c,,h]=yi(a,o),u=Math.hypot(c+De/2-t,h+Be/2-e);u<r&&(r=u,s={on:a,slot:l})});return s}on(t){return this.items.filter(e=>e.on===t)}mark(){this.back.push(this.save()),this.back.length>60&&this.back.shift(),this.ahead=[]}put(t,e,i,s){if(this.items.length>=_x)return null;let r={uid:nh++,id:t,r:i,born:s,...e};return delete r.ok,this.items.push(r),this.settle(),r}take(t){let e=[t,...this.on(t)];return this.items=this.items.filter(i=>!e.includes(i)),this.settle(),e}turn(t,e){let i=Kt[t.id];if(t.on)return t.r=t.r+1&3,t.born=e,!0;let[s,r]=Zr(i,t.r),a=t.x+s/2,o=t.z+r/2;for(let l=1;l<4;l++){let c=t.r+l&3,h=this.near(i,a,o,c,t);if(h.ok)return Object.assign(t,{x:h.x,z:h.z,r:c,born:e}),this.settle(),!0}return!1}undo(){return this.back.length?(this.ahead.push(this.save()),this.load(this.back.pop()),!0):!1}redo(){return this.ahead.length?(this.back.push(this.save()),this.load(this.ahead.pop()),!0):!1}walls(){let t=new Set;for(let e of this.items)if(!e.on&&Kt[e.id].layer==="stand"){let i=new Set(this.openCells(e).map(String));for(let s of this.cells(e))i.has(s+"")||t.add(s+"")}return t}path(t,e){let i=this.walls(),s=(o,l)=>l===e[1]&&o===e[0]||(o>=0&&o<De&&l>=0&&l<Be||Jc.includes(l)&&o>=-4&&o<De+3||o>=-1&&o<=De&&l>=-1&&l<=Be)&&!i.has(o+","+l),r=new Map([[t+"",null]]),a=[t];for(;a.length;){let o=a.shift();if(o[0]===e[0]&&o[1]===e[1]){let l=[],c=o;for(;c;)l.unshift(c),c=r.get(c+"");return l}for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=[o[0]+l,o[1]+c];!r.has(h+"")&&s(...h)&&(r.set(h+"",o),a.push(h))}}return null}count(t){return this.items.filter(e=>t(Kt[e.id],e)).length}stalls(){return this.items.filter(t=>t.id.startsWith("stall"))}seats(){let t=[],e=this.walls();for(let i of this.items)if(Kt[i.id].seats&&t.push({x:i.x,z:i.z,item:i,y:i.y+Kt[i.id].seats[0][1]}),i.id==="rug")for(let s of this.cells(i))e.has(s+"")||t.push({x:s[0],z:s[1],item:i,y:i.y+.03,rug:!0});return t}shaded(){let t=new Set;for(let e of this.items)if(Kt[e.id].shade){let i=this.cells(e);if(Kt[e.id].layer==="over")i.forEach(s=>t.add(s+""));else for(let[s,r]of i)for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)t.add([s+a,r+o]+"")}return t}paved(){let t=new Set;for(let e of this.items)Kt[e.id].layer==="ground"&&t.add([e.x,e.z]+"");for(let e=0;e<De;e++)for(let i of Jc)t.add([e,i]+"");return t}longTable(){let t=this.items.filter(s=>s.id==="table"),e=new Set(t),i=[];for(;e.size;){let s=[e.values().next().value];e.delete(s[0]);for(let r=0;r<s.length;r++)for(let a of[...e])this.cells(s[r]).some(([o,l])=>this.cells(a).some(([c,h])=>Math.abs(o-c)+Math.abs(l-h)===1))&&(e.delete(a),s.push(a));s.length>i.length&&(i=s)}return i}};var _0=["Tonight is the first night of Ramadan.","Your stall opens before the sun does."],_i={sehri:{name:"Sehri",prayer:"Fajr",start:"Serve everybody before Fajr!",end:"It is time for Fajr. Everybody goes to pray.",early:"All served, with time to spare before Fajr!",line:"The stars are still out, and people are hungry."},iftari:{name:"Iftari",prayer:"Maghrib",start:"Every plate has to be ready before Maghrib!",end:"The sun has set. Bismillah.",line:"Nobody eats yet. They take their plates to the mats and wait together."},after:{name:"After iftari",prayer:"Taraweeh",start:"Maghrib is over and everybody is hungry!",end:"It is time for Taraweeh. The pots can rest.",early:"All served, with time to walk to Taraweeh!",line:"This is the biggest crowd of the day."},eid:{name:"Eid morning",prayer:"",start:"Eid Mubarak! Sheer khurma for everybody!",end:"The whole bazaar has eaten. Eid Mubarak!",line:"No clock today, and nothing to pay."}},ih=["Shukran!","JazakAllah khair!","Still hot!","Just like my mother's!","MashaAllah!","You are quick!","Smells wonderful!","For my whole family!"],bn={gift:"I have no money today.",giftThanks:"They paid with a smile, and the whole line feels lighter.",muezzin:"Quickly please, I call the adhan!",elder:"Elders first",elderThanks:"May Allah reward you, child.",miss:"Auntie Salma gave them dates.",late:"Everybody left gets dates to take along.",burn:["Too crispy! Chutney the goat says yes please.","Chutney calls it extra crunchy.","The goat has never eaten so well."],cousin:"Zaid saved it!",full:"Every pan is full.",no:"Nobody is asking for that right now.",tasting:["No tasting! You are fasting too.","It smells good. That is allowed."],quick:n=>`Quick hands! ${n} in a row`,almost:n=>`${n} is close!`,empty:"Empty! Tap it to fill it again."},sh={paratha:"Somebody wants a paratha. Tap the dough!",flip:"Flip it!",ready:"It's golden. Tap it to serve!",chai:"Tap the kettle to pour chai.",scoop:"Tap it, and it goes to whoever is waiting.",pot:"Tap the pot to serve a plate.",pan:"Tap it to start cooking.",chop:"Tap three times to chop!",elder:"Let the elder go first. Tap them!"},rh={egg:"Eggs share the tawa with the parathas, so watch the space.",yogurt:"Yogurt is ready at once.",lassi:"Lassi takes a little longer to pour.",water:"Water is ready at once.",samosa:"Samosas and pakoras share one karahi. Take turns!",sharbat:"Rose sharbat is cold, sweet and very pink.",chaat:"Tap the fruit three times to chop it.",jalebi:"Jalebis fry fast, and burn fast too.",kebab:"Kebabs go on the grill. Turn them once.",haleem:"Haleem cooks all day. The pot holds five plates.",shorba:"Hot lentil soup, with lemon. One pot fills six bowls.",halwa:"Sweet halwa keeps people going until sunset.",kunafa:"One tray of kunafa makes six slices. Then tap for a new tray.",ful:"Ful is slow-cooked beans with warm bread.",mint:"Mint lemonade is what everybody wants after a hot day.",dolma:"Vine leaf rolls are ready at once.",gulab:"Gulab jamun is ready at once, and very hard to stop eating."},M0={"7after":"A caravan has arrived, and every traveler wants chai.","11iftari":"The whole school is here, and children love rose sharbat!","16sehri":"It is a cold morning. Everybody wants hot parathas.","18after":"Many elders are out tonight. Let them go first!","20iftari":"Tonight many people have no money. Everybody eats at your stall!","22sehri":"The hens have been busy. Eggs for everybody!","24after":"People smelled your grill from the next village.","27after":"This is the biggest crowd you have ever seen!","29sehri":"Everybody is up early today!","30after":"Eid is tomorrow, and the whole town is out!"},b0=[{at:[1,"sehri"],text:"The Prophet Muhammad ﷺ told people to eat sehri, because there is blessing in it.",from:["Bukhari 1923","https://sunnah.com/bukhari/30/32"]},{at:[1,"iftari"],text:"The Prophet Muhammad ﷺ broke his fast with fresh dates before he prayed. If there were none he had dry dates, and if there were none of those, a few sips of water.",from:["Abu Dawud 2356","https://sunnah.com/abudawud:2356"]},{at:[2,"iftari"],text:"The Prophet Muhammad ﷺ said that whoever feeds a fasting person earns the same reward, and the fasting person loses nothing.",from:["Tirmidhi 807","https://sunnah.com/tirmidhi:807"]},{at:[3,"after"],text:"The Prophet Muhammad ﷺ said that the food of two people is enough for three, and the food of three is enough for four.",from:["Bukhari 5392","https://sunnah.com/bukhari:5392"]},{at:[5,"sehri"],text:"The Prophet Muhammad ﷺ taught that being gentle with the young and honoring our elders is part of who we are.",from:["Tirmidhi 1920","https://sunnah.com/tirmidhi:1920"]},{at:[7,"after"],text:"The Prophet Muhammad ﷺ told his friend Abu Dharr (may Allah be pleased with him) to add water when he made broth, and to give some to his neighbors.",from:["Muslim 2625","https://sunnah.com/muslim:2625b"]},{at:[10,"iftari"],text:"The Prophet Muhammad ﷺ told of a man who climbed down a well to bring water to a thirsty dog. Allah thanked him and forgave him. There is a reward for kindness to every living thing.",from:["Bukhari 2363","https://sunnah.com/bukhari:2363"]},{at:[14,"sehri"],text:"The Prophet Muhammad ﷺ taught that clearing something harmful from the road is an act of charity.",from:["Bukhari 2989","https://sunnah.com/bukhari:2989"]}],yt={intro:"Cook, pour and serve the line before the call to prayer. Then get ready for the crowd after iftari!",open:(n,t)=>n>30?"Eid morning":`Day ${n}: ${t}`,first:"Open the stall",days:"All days",stall:"My stall",bazaar:"My bazaar",settings:"Settings",home:"Front page",close:"Close",back:"Back",next:n=>`Next: ${n}`,again:"Play again",nextDay:n=>`Day ${n}`,eidNext:"Eid morning!",go:"Start cooking",newFood:"New on the menu",special:"Today is special",keep:"A light to keep",source:"Where this comes from",served:(n,t)=>`${n} of ${t} people served`,coins:"Coins",quickBest:n=>`Best streak: ${n} in a row`,crispy:n=>n===1?"1 treat for Chutney the goat":`${n} treats for Chutney the goat`,stars:["Auntie Salma fed everybody you could not reach. Next time will go faster!","The line is very happy with you.","Nobody left hungry. What a cook!"],buy:"Buy",have:"You have this",shopText:"Coins come only from cooking. Nothing here costs real money.",shop:{pans:"Bigger pans",kettle:"A better kettle",fire:"A hotter fire",counter:"A longer counter",cousin:"Cousin Zaid",cloth:"New roof cloth"},speed:"Speed",speeds:{calm:"Calm",busy:"Busy",rush:"Rush"},speedText:{calm:"People wait a long time, and the food they want lights up.",busy:"A proper bazaar.",rush:"Very fast hands only."},day:n=>`Day ${n}`,eid:"Eid",locked:"Not yet",pause:"The stall is paused",carry:"Carry on",stop:"Close the stall",stopText:"This rush will start again from the beginning.",comfort:n=>`Your bazaar makes people ${n}% more patient.`,eidDone:"Thirty days and ninety rushes, and the whole bazaar is fed. Eid Mubarak!",tilSky:n=>`Until ${n}`,markets:["The first bazaar","The second bazaar","The third bazaar"],marketText:"The first bazaar is the one behind your stall. Lanterns, plants, water, seats and shade make people more patient.",empty:"Empty. Start something new.",pieces:n=>n===1?"1 piece":n+" pieces",clear:"Clear this bazaar",clearSure:"Clear everything here? Undo can bring it back.",yes:"Yes, clear it",no:"Keep it",needsTable:"Food and table lanterns need a stall, a cart or a table to sit on.",full:"There is no room there. Try the next square.",most:"This bazaar is full to the brim! Take something away to add more.",moved:"Now tap its new place.",taken:"Put away. Undo brings it back.",undo:"Undo",redo:"Do it again",turn:"Turn",move:"Move",away:"Put away",photo:"Take a picture",hours:["Afternoon","Sunset","Night"],sound:"Sounds",voice:"Read aloud",calm:"Less movement",looks:"Picture quality",look:{auto:"Best for this device",low:"Fast",medium:"Good",high:"Beautiful"},reload:"The game opens again to change this. Everything is saved.",photoTip:"Turn and zoom to find a good view. Then press the button.",blur:"Make it look tiny",save:"Save the picture",another:"Another one",skip:"Tap to skip",noSave:"This browser is not letting the game save. You can still play, but your stall will be gone when you close it.",help:["Tap the food on your counter to cook it, pour it or serve it. It goes to the person who has waited longest.","On a keyboard, the number keys tap the food, and Space turns or lifts whatever is ready.","In My bazaar, drag to look around. On a phone, one finger moves along the square and two turn it."],no3d:"This browser cannot show 3D pictures. Try another browser, or update this one."},Ae={name:"Tonight’s biryani",ask:"Who cooks tonight’s biryani?",askText:"A pot you cook yourself feeds more people after iftari.",me:"I will cook it",salma:"Auntie Salma cooks it",door:"Cook biryani",help:"Help me",of:(n,t)=>`Step ${n} of ${t}`,chop:{title:"Slice the onion",text:"Swipe down through it. Even slices fry evenly."},half:"Lovely. A few more!",fry:{title:"Fry it golden",text:"Stir around the pot, slow and steady."},fast:"Gently! The oil splashes when you hurry.",golden:"Golden",fill:{title:"Fill the pot",text:"Chicken, yogurt and spices go in first. Rice goes on top."},left:n=>n?`${n===1?"One more":"Two more"}, and then the rice.`:"Now the rice, on top of everything.",early:"The rice goes in last, so it can steam on top.",saffron:{title:"Paint it with saffron",text:"Move the cup around. A little everywhere is best."},cup:"Saffron milk",lid:{title:"Close the lid",text:"Tap the lid, or drag it onto the pot."},wait:{title:"Now wait",text:"Good rice needs patience. Leave the lid closed until steam pushes out.",tap:"Not yet. Watch the edge of the lid."},peek:["Not yet! The steam is what cooks the rice.","Still cooking. Patience is an ingredient too.","The children are waiting nicely. So can we!"],ready:"Here comes the steam. Swipe up to lift the lid!",done:{title:"Biryani!",text:"MashaAllah, smell that!"},end:["A warm, filling pot. The next one will be even better!","The children are already asking for more.","Every grain is golden. What a cook!"],feeds:n=>`Enough for ${n} plates tonight`,marks:{even:"Even slices",steady:"A steady spoon",golden:"Golden rice",patient:"Patience"},best:"Beautiful",good:"Good",next:"Try again",again:"Cook it again",pause:"The kitchen is paused",stop:"Stop cooking",stopText:"The pot will start again from the beginning."},ah=["Try a path of star tiles around the fountain.","Paper lanterns look lovely close together.","Press Night to see your bazaar with the lanterns lit.","An archway makes a good front door for a bazaar.","Leave a cushion free. Biscuit the cat will find it."];function w0(n){let{$:t,el:e,sound:i,toast:s,S:r,keep:a,open:o,shut:l,button:c}=n,h=t("#view"),u=new Mn([]),p=0,f=null,x=null,v=null,m="stalls",d=null,M,y=()=>n.world,_=()=>n.people,C=()=>n.mode==="build",T=()=>C()||n.mode==="photo",P=()=>y().tallScreen?{x:0,z:.4,a:.05,p:.72,d:25,y:.4}:{x:0,z:.5,a:.14,p:.84,d:22.5,y:.4};function F(U){p=U,l(),J(),n.go("build"),_().clear(),_().park(),u=new Mn(r.free[U]),y().want=P(),y().view={...y().want},b()}function b(){n.mode="build",n.show("#hud"),y().fov=0,y().resize(innerWidth,innerHeight),y().path=null,y().stage.blur=0,M=void 0,y().setHour(r.set.hour||0),Pe("#hours"),I(),Ot(),n.beds(),_().noor.visible=!0,_().noorTo.set(-3,2.5,3),g()}function g(){n.biscuit(u)}let w=new Map;function I(){t("#tabs").replaceChildren(...c0.map(([U,z])=>e("button",{role:"tab",textContent:z,"aria-selected":String(U===m),onclick:()=>{i.wake(),i.tap(),m=U,I()}}))),t("#pieces").replaceChildren(...ro.filter(U=>U.tray===m).map(U=>{let z=w.get(U.id)||e("canvas",{width:184,height:136});return w.set(U.id,z),e("button",{role:"option","aria-selected":String(f?.id===U.id&&!f.carry),"data-id":U.id,onclick:()=>{if(i.wake(),f?.id===U.id&&!f.carry)return J();i.tap(),V(U.id)}},z,U.name)})),t("#pieces").scrollLeft=0,n.measure()}function N(){let U=ro.find(st=>st.tray===m&&w.has(st.id)&&!w.get(st.id).done);if(!U)return;let z=w.get(U.id);z.done=!0,y().thumb(U.id,z)}function V(U,z=0){f?.carry&&it(),re(null),f={id:U,r:z},tt(),q()}function J(){f?.carry&&it(),f=null,y()&&(y().ghost(null),tt(),C()&&q())}function tt(){document.querySelectorAll("#pieces button").forEach(U=>U.setAttribute("aria-selected",String(!!f&&!f.carry&&U.dataset.id===f.id)))}function it(){f=null,u.undo(),u.ahead=[],_t()}function q(){let U=[];if(f&&Kt[f.id].layer!=="top"&&U.push({x:0,z:0,w:De,d:Be,kind:2}),x){let z=x.on?[[Math.round(x.x*2)/2,Math.round(x.z*2)/2]]:u.cells(x),st=Math.min(...z.map(pt=>pt[0])),ht=Math.min(...z.map(pt=>pt[1]));U.push({x:st,z:ht,w:Math.max(...z.map(pt=>pt[0]))-st+1,d:Math.max(...z.map(pt=>pt[1]))-ht+1,kind:1})}v&&U.push({x:v[0],z:v[1],kind:1}),y().marks(U)}function mt(U,z){let st=Kt[f.id];if(st.layer==="top"){let ht=u.slot(U,z);return ht&&{...ht,ok:!0}}return u.near(st,U,z,f.r)}function St(U,z){let st=y().pick(U,z,f&&Kt[f.id].layer==="top"?.62:0);return st&&[st[0]+De/2,st[1]+Be/2]}function Dt(U,z){if(!f)return;let st=mt(U,z);if(!st)return y().ghost(null);let ht={id:f.id,r:f.r,x:st.x,z:st.z,y:0,...st};if(st.on){let pt={id:f.id,r:f.r,on:st.on,slot:st.slot};u.items.push(pt),u.settle(),u.items.pop(),Object.assign(ht,pt)}y().ghost(f.id,ht,st.ok)}function te(U,z,st){let ht=mt(U,z),pt=Kt[f.id];if(!ht)return i.no(),s(yt.needsTable),!1;if(!ht.ok)return st||(i.no(),s(yt.full)),!1;if(st&&(ht.x!==Math.floor(U)||ht.z!==Math.floor(z)))return!1;if(f.carry){let[bt,...lt]=f.carry;delete ht.ok,ht.on?Object.assign(bt,ht):Object.assign(bt,{x:ht.x,z:ht.z}),bt.r=f.r,bt.born=y().time,u.items.push(bt,...lt),u.settle(),f=null,y().ghost(null)}else if(u.mark(),!u.put(f.id,ht,f.r,y().time))return u.back.pop(),s(yt.most),!1;return i.put(pt.tray),Ot(),tt(),q(),u.items.length>=10&&n.quest("my-bazaar"),!0}function re(U){x=U,t("#bar").hidden=!U,U&&(t("#bar b").textContent=Kt[U.id].name,i.tap(),t("#status").textContent=Kt[U.id].name),C()&&q()}function ct(U){let z=x;if(z){if(U==="close")return re(null);if(u.mark(),U==="turn"&&(u.turn(z,y().time)?i.put(Kt[z.id].tray):(u.back.pop(),i.no(),s(yt.full)),Ot(),q()),U==="away"&&(u.take(z),re(null),i.away(),Ot(),s(yt.taken,!1)),U==="move"){let st=u.take(z);re(null),f={id:z.id,r:z.r,carry:st},_t(),q(),s(yt.moved,!1)}}}function _t(){y().arrange(u.items),_().catSeat&&!u.items.includes(_().catSeat)&&g()}function Ot(){_t(),t("#bUndo").disabled=!u.back.length,t("#bRedo").disabled=!u.ahead.length,r.free[p]=u.save(),a(),i.bed("water",u.count(U=>U.water)?.7:0),q()}function At(){if(f?.carry)return J();re(null),u.undo()&&(i.away(),Ot())}function jt(){re(null),u.redo()&&(i.tap(),Ot())}function Ht(){i.bell(.07,2),s(ah[(Ht.n=(Ht.n??-1)+1)%ah.length])}function fe(){J(),re(null),n.mode="photo",n.show("#snap"),y().stage.blur=de()?1.1:0,y().marks([]),t("#snap p").textContent=yt.photoTip,t("#snapClose").textContent=yt.back,Pe("#snapHours"),t("#shutter").focus()}let de=()=>t("#snapBlur").getAttribute("aria-pressed")==="true",oe=[0,.5,1];function Pe(U){t(U).replaceChildren(...yt.hours.map((z,st)=>e("button",{textContent:z,"aria-pressed":String(Math.abs((M??y().hour)-oe[st])<.26),onclick:()=>{i.tap(),M=oe[st],r.set.hour=oe[st],a(),[...t(U).children].forEach((ht,pt)=>ht.setAttribute("aria-pressed",String(pt===st)))}})))}function X(){i.bell(.1,3);let U=de(),z=y().stage,st=z.w,ht=z.h,pt=Math.min(2.5,1920/Math.max(st,ht)),bt=z.ratio;z.q.post&&z.size(st,ht,pt),y().frame(0);let lt=e("canvas",{width:z.r.domElement.width,height:z.r.domElement.height}),Ct=lt.getContext("2d");if(Ct.drawImage(z.r.domElement,0,0),U&&!z.q.post){let Nt=(le,Se)=>{let W=e("canvas",{width:lt.width>>le,height:lt.height>>le}),R=W.getContext("2d");return R.imageSmoothingQuality="high",R.drawImage(Se,0,0,W.width,W.height),W},Xt=Nt(0,Nt(2,Nt(5,Nt(2,lt)))),Rt=Xt.getContext("2d");Rt.globalCompositeOperation="destination-in";let he=Rt.createLinearGradient(0,0,0,Xt.height);he.addColorStop(0,"#000f"),he.addColorStop(.3,"#0000"),he.addColorStop(.68,"#0000"),he.addColorStop(1,"#000f"),Rt.fillStyle=he,Rt.fillRect(0,0,Xt.width,Xt.height),Ct.drawImage(Xt,0,0)}z.q.post&&z.size(st,ht,bt),lt.toBlob(Nt=>{if(!Nt)return;let Xt=URL.createObjectURL(Nt);d&&URL.revokeObjectURL(d),d=Xt,o(e("img",{src:Xt,alt:"Your bazaar"}),e("div",{className:"doors"},c(yt.save,()=>{let Rt=e("a",{href:Xt,download:"My Ramadan Bazaar.jpg"});document.body.append(Rt),Rt.click(),Rt.remove()},"big gold"),c(yt.another,l)))},"image/jpeg",.92)}let ge=new Map,Vt=null,ae=U=>{let z=h.getBoundingClientRect();return[(U.clientX-z.left)/z.width,(U.clientY-z.top)/z.height]},Gt=()=>{let[U,z]=[...ge.values()];return z?{d:Math.hypot(U[0]-z[0],U[1]-z[1]),x:(U[0]+z[0])/2,y:(U[1]+z[1])/2,t:Math.atan2(z[1]-U[1],z[0]-U[0]),w:{...y().want}}:null},ye=(U,z)=>{let st=y().want,ht=2*st.d*Math.tan(y().stage.cam.fov*Math.PI/360)/innerHeight,pt=Math.cos(st.a),bt=Math.sin(st.a),lt=z*Math.min(2,1/Math.cos(st.p));st.x=se(st.x-(U*pt+lt*bt)*ht,-7.5,7.5),st.z=se(st.z-(-U*bt+lt*pt)*ht,-5,6)},Yt=(U,z)=>{let st=y().want;st.a=se(st.a-U,-.95,.82),st.p=se(st.p-z,.32,1.22)};h.addEventListener("pointerdown",U=>{i.wake(),T()&&(h.setPointerCapture(U.pointerId),ge.set(U.pointerId,[U.clientX,U.clientY]),v=null,Vt=ge.size===1?{far:0,pan:U.button===2||U.shiftKey||U.pointerType!=="mouse"&&y().tallScreen&&C(),paint:C()&&f&&!f.carry&&Kt[f.id].layer==="ground"&&U.button===0,done:new Set}:{...Vt,far:99,pinch:Gt(),paint:!1})}),h.addEventListener("pointermove",U=>{let z=ge.get(U.pointerId);if(!z){if(C()&&f&&U.pointerType==="mouse"){let bt=St(...ae(U));bt&&Dt(...bt)}return}let st=U.clientX-z[0],ht=U.clientY-z[1];if(ge.set(U.pointerId,[U.clientX,U.clientY]),!Vt||!T())return;let pt=y().want;if(ge.size>1&&Vt.pinch){let bt=Gt(),lt=Vt.pinch;bt&&(pt.d=se(lt.w.d*lt.d/Math.max(20,bt.d),6,28),ye(bt.x-lt.x,bt.y-lt.y),Yt(-Math.atan2(Math.sin(bt.t-lt.t),Math.cos(bt.t-lt.t)),0),Object.assign(lt,{x:bt.x,y:bt.y,t:bt.t}));return}if(Vt.far+=Math.abs(st)+Math.abs(ht),!(Vt.far<9)){if(Vt.paint){let bt=St(...ae(U));if(bt&&bt[0]>0&&bt[1]>0&&bt[0]<De&&bt[1]<Be){let lt=Math.floor(bt[0])+","+Math.floor(bt[1]);Vt.done.has(lt)||(Vt.done.add(lt),u.fits(Kt[f.id],Math.floor(bt[0]),Math.floor(bt[1]),0)&&te(...bt,!0))}return}Vt.pan?ye(st,ht):Yt(st*.0052,ht*.0042)}});let D=U=>{if(!ge.delete(U.pointerId)||!Vt)return;if(ge.size){Vt.pinch=null;return}let st=Vt;if(Vt=null,st.far>9||U.type==="pointercancel"||!C()||U.button===2){U.button===2&&st.far<=9&&J();return}et(...ae(U))};h.addEventListener("pointerup",D),h.addEventListener("pointercancel",D),h.addEventListener("contextmenu",U=>U.preventDefault()),h.addEventListener("wheel",U=>{U.preventDefault(),T()&&(y().want.d=se(y().want.d*Math.exp(se(U.deltaY,-90,90)*.0016),6,28))},{passive:!1});function E(U,z){let st=y().touch(U,z);if(st)return st;let ht=y().pick(U,z,0);if(!ht)return null;let pt=Math.floor(ht[0]+De/2),bt=Math.floor(ht[1]+Be/2);return u.items.find(lt=>!lt.on&&Kt[lt.id].layer==="stand"&&u.cells(lt).some(Ct=>Ct[0]===pt&&Ct[1]===bt))||null}function et(U,z){if(f){let bt=St(U,z);if(!bt)return;let lt=bt[0]>-.6&&bt[1]>-.6&&bt[0]<De+.6&&bt[1]<Be+.6;if((lt&&mt(...bt))?.ok)return te(...bt);let Nt=!f.carry&&y().touch(U,z);if(Nt&&Kt[f.id].layer!=="top")return J(),re(Nt);lt&&te(...bt);return}let st=E(U,z);if(x)return re(st===x?null:st);if(st)return re(st);let ht=_().noor.position,pt=y().screen(ht.x,ht.y,ht.z);_().noor.visible&&Math.hypot(pt[0]-U,pt[1]-z)<.06&&Ht()}function ut(U){let z=y().want,st=U.key.toLowerCase(),ht=document.activeElement!==h&&document.activeElement!==document.body;if(st==="q")z.a=se(z.a-.16,-.95,.82);else if(st==="e")z.a=se(z.a+.16,-.95,.82);else if(st==="+"||st==="=")z.d=se(z.d*.88,6,28);else if(st==="-")z.d=se(z.d*1.14,6,28);else if(C())if((U.ctrlKey||U.metaKey)&&st==="z")U.shiftKey?jt():At();else if((U.ctrlKey||U.metaKey)&&st==="y")jt();else if(st==="escape")x?re(null):J(),v=null,q();else if(st==="r")f?(f.r=f.r+1&3,v&&Dt(v[0]+.5,v[1]+.5)):ct("turn");else if(st==="m"&&x)ct("move");else if((st==="delete"||st==="backspace")&&x)ct("away");else if(st.startsWith("arrow")&&!ht){v||=[8,6];let pt={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[st];v=[se(v[0]+pt[0],0,De-1),se(v[1]+pt[1],0,Be-1)],f&&Dt(v[0]+.5,v[1]+.5),q()}else if((st==="enter"||st===" ")&&!ht&&v)if(f)te(v[0]+.5,v[1]+.5);else{let[pt,bt]=v,lt=u.items.filter(Nt=>Nt.on?Math.abs(Nt.x-pt)<.6&&Math.abs(Nt.z-bt)<.6:u.cells(Nt).some(Xt=>Xt[0]===pt&&Xt[1]===bt)),Ct={over:0,ground:1,rug:2,stand:3,top:4};lt.sort((Nt,Xt)=>Ct[Kt[Xt.id].layer]-Ct[Kt[Nt.id].layer]),re(lt[(lt.indexOf(x)+1)%Math.max(1,lt.length)]||null)}else return;else{st==="escape"&&b();return}U.preventDefault()}t("#bUndo").onclick=At,t("#bRedo").onclick=jt,t("#bHint").onclick=Ht,t("#bPhoto").onclick=()=>{i.tap(),fe()};for(let U of document.querySelectorAll("#bar button"))U.textContent=yt[U.dataset.do],U.onclick=()=>ct(U.dataset.do);return t("#snapClose").onclick=()=>{i.tap(),b()},t("#shutter").onclick=X,t("#snapBlur").textContent=yt.blur,t("#snapBlur").onclick=U=>{let z=!de();U.currentTarget.setAttribute("aria-pressed",String(z)),y().stage.blur=z?1.1:0},{enter:F,key:ut,HOME:P,get market(){return u},get hand(){return f},leave(){J(),re(null),y().marks([])},clear(){u.mark(),u.items=[],re(null),Ot()},resize(){C()&&(y().want=P())},tick(U){if(M!==void 0){let z=y(),st=M-z.hour;Math.abs(st)<.004?(z.setHour(M),M=void 0):z.setHour(z.hour+Math.sign(st)*Math.min(Math.abs(st),U*.4))}C()&&N()}}}var Me={paratha:{name:"Paratha",raw:"Dough",rush:"sehri",day:1,how:"pan",pan:"tawa",cook:[2.4,1.9],burn:5,price:4},chai:{name:"Chai",rush:"both",day:1,how:"pour",time:1.3,price:2},egg:{name:"Eggs",raw:"Eggs",rush:"sehri",day:2,how:"pan",pan:"tawa",cook:[2.6],burn:4.5,price:4},yogurt:{name:"Yogurt",rush:"sehri",day:3,how:"scoop",price:2},lassi:{name:"Lassi",rush:"sehri",day:5,how:"pour",time:1.7,price:3},dates:{name:"Dates",rush:"iftari",day:1,how:"scoop",price:1},pakora:{name:"Pakoras",raw:"Batter",rush:"iftari",day:1,how:"pan",pan:"karahi",batch:3,cook:[3.6],burn:5,price:4},water:{name:"Water",rush:"iftari",day:1,how:"scoop",price:1},samosa:{name:"Samosas",raw:"Samosas",rush:"iftari",day:3,how:"pan",pan:"karahi",batch:3,cook:[4.4],burn:5,price:5},sharbat:{name:"Rose sharbat",rush:"iftari",day:2,how:"pour",time:1.3,price:3},chaat:{name:"Fruit chaat",rush:"iftari",day:6,how:"chop",taps:3,price:4},biryani:{name:"Biryani",rush:"after",day:1,how:"pot",plates:6,refill:3.6,price:6},jalebi:{name:"Jalebi",raw:"Jalebi mix",rush:"after",day:2,how:"pan",pan:"karahi",batch:3,cook:[3.2],burn:4.5,price:4},kebab:{name:"Kebab and naan",raw:"Skewers",rush:"after",day:4,how:"pan",pan:"grill",cook:[2.3,2],burn:5,price:6},haleem:{name:"Haleem",rush:"after",day:8,how:"pot",plates:5,refill:4,price:6},shorba:{name:"Lentil soup",rush:"iftari",day:9,how:"pot",plates:6,refill:3.4,price:4},halwa:{name:"Halwa",rush:"sehri",day:10,how:"pot",plates:5,refill:3.4,price:5},kunafa:{name:"Kunafa",rush:"after",day:12,how:"pot",flat:!0,plates:6,refill:3.6,price:6},ful:{name:"Ful and bread",rush:"sehri",day:13,how:"pot",plates:5,refill:3.8,price:5},mint:{name:"Mint lemonade",rush:"after",day:14,how:"pour",time:1.4,price:3},dolma:{name:"Vine leaf rolls",rush:"iftari",day:15,how:"scoop",price:4},gulab:{name:"Gulab jamun",rush:"after",day:17,how:"scoop",price:3},sheer:{name:"Sheer khurma",rush:"eid",day:31,how:"scoop",price:0}},_r=["sehri","iftari","after"],hi=30,bx={sehri:["paratha","chai"],iftari:["dates","water","pakora"],after:["chai","biryani"]},S0=6;function fo(n,t){if(n==="eid")return["chai","dates","sheer"];let e=Object.keys(Me).filter(r=>{let a=Me[r];return(a.rush===n||a.rush==="both"&&n!=="iftari")&&a.day<=t});if(e.length<=S0)return e;let i=new Set(e.filter(r=>bx[n].includes(r)||r===E0[t+n]?.food||Me[r].day===t&&t>1)),s=e.filter(r=>!i.has(r));for(let r=0;i.size<S0;r++)i.add(s[(t*2+r)%s.length]);return e.filter(r=>i.has(r))}var E0={"7after":{food:"chai",look:"traveler"},"11iftari":{food:"sharbat",look:"child"},"16sehri":{food:"paratha"},"18after":{guest:"elder"},"20iftari":{guest:"gift"},"22sehri":{food:"egg"},"24after":{food:"kebab"},"27after":{crowd:1.2},"29sehri":{crowd:1.2},"30after":{crowd:1.15}},oh=(n,t)=>fo(n,t).filter(e=>Me[e].day===t&&t>1&&!(e==="chai"&&n==="after")),po={calm:{wait:2.4,come:1.9},busy:{wait:1.12,come:1},rush:{wait:.78,come:.74}},wx=n=>{let t=Me[n];return t.how==="chop"?t.taps:t.how!=="pan"?1:t.batch?1.7:1+t.cook.length},lh=[{id:"kettle",price:[150,1200],what:["Cups fill faster","Cups fill in a blink"]},{id:"pans",price:[300,2e3],what:["Room for one more on every pan","Room for two more, and a second karahi"]},{id:"fire",price:[500,2600],what:["Food cooks faster","Food cooks much faster"]},{id:"counter",price:[900],what:["Four people can order at once"]},{id:"cousin",price:[1600],what:["Cousin Zaid saves food before it burns, and refills the big pots"]},{id:"cloth",price:[300,300,300],what:["A red roof for the stall","A gold roof for the stall","A teal roof with gold stripes"]}],Sx=(n,t)=>n[Math.floor(t()*n.length)%n.length];function Ex(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var uo=class{constructor({kind:t="sehri",day:e=1,speed:i="busy",have:s={},comfort:r=0,seed:a,cooked:o={}}={}){let l=this.r=Ex(a??e*97+t.length*13),c=po[i],h=Math.min(30,e),u=h/30;Object.assign(this,{kind:t,day:e,speed:i,have:s,t:0,coins:0,happy:0,missed:0,combo:0,best:0,since:9,elders:0,gifts:0,crispy:0,fast:0,out:[],over:!1}),this.foods=fo(t,e),this.eid=t==="eid";let[p,f]={sehri:[12,.6],iftari:[13,.62],after:[16,.72],eid:[30,0]}[t],x=this.today=E0[e+t]||{};this.total=Math.round((p+h*f)*(x.crowd||1));let v=Array.from({length:this.total},(C,T)=>this.guest(T,l,u)),m=v.reduce((C,T)=>C+T.want.reduce((P,F)=>P+wx(F.food),0),0);this.long=Math.round(m/(.6+.58*Math.sqrt(u))*c.come+12),this.wait=(25-u*8)*c.wait*(1+Math.min(.35,r)),this.places=s.counter?4:3;let d=1+(s.pans||0);this.pans={};for(let C of this.foods){let T=Me[C].pan;T&&(this.pans[T]||=Array.from({length:T==="karahi"?(s.pans||0)>1?2:1:1+d},()=>null))}this.cups=Object.fromEntries(this.foods.filter(C=>Me[C].how==="pour").map(C=>[C,[]])),this.pots=Object.fromEntries(this.foods.filter(C=>Me[C].how==="pot").map(C=>[C,{plates:Me[C].plates+2*(o[C]||0),fill:0}])),this.board=Object.fromEntries(this.foods.filter(C=>Me[C].how==="chop").map(C=>[C,0])),this.shelf=[],this.trays=Object.fromEntries(this.foods.filter(C=>Me[C].batch).map(C=>[C,0])),this.fire=[1,1.22,1.5][s.fire||0],this.pour=[1,.68,.4][s.kettle||0],this.coming=[];let M=.5,y=this.long*.8;for(let C=0;C<this.total;C++){this.coming.push({at:M,...v[C]});let T=l()<.2+u*.25;M+=C<2?1.3:T?.6:y/this.total*(.75+l()*.8)}let _=y/Math.max(y,M);this.coming.forEach((C,T)=>T>2&&(C.at*=_)),this.line=[],this.at=Array(this.places).fill(null),this.id=0}guest(t,e,i){let s=this.eid?null:t===Math.floor(this.total*.55)&&this.kind!=="after"&&this.day>1?"muezzin":t>1&&e()<(this.today.guest==="elder"?.45:.14)?"elder":t>2&&e()<(this.today.guest==="gift"?.45:.1)?"gift":null,r={sehri:.3,iftari:.75,after:.7,eid:.4}[this.kind],a=Math.min(3,1+(e()<r+i*.5?1:0)+(e()<r*.2+i*.45?1:0)),o=[],l=this.foods.slice();for(let c of oh(this.kind,this.day))l.push(c,c);if(this.today.food)for(let c=0;c<6;c++)l.push(this.today.food);for(;o.length<(this.day===1&&t<(this.kind==="sehri"?3:2)?1:a);){let c=t===0&&!o.length?this.foods[0]:Sx(l,e);o.push({food:c,done:!1})}return{special:s,want:o,look:Math.floor(e()*1e6),as:e()<.7?this.today.look:""}}say(t,e={}){this.out.push({type:t,...e})}news(){let t=this.out;return this.out=[],t}update(t){if(this.over)return;for(this.t+=t,this.since+=t,this.since>5.5&&this.combo&&(this.combo=0);this.coming.length&&this.coming[0].at<=this.t;){let i=this.coming.shift();i.id=this.id++,i.lamp=1,i.state="line",i.long=this.wait*(.8+.2*i.want.length)*(i.special==="muezzin"?.62:1),this.line.push(i),this.say("come",{c:i})}for(let i=0;i<this.places;i++)if(!this.at[i]&&this.line.length){let s=this.line.shift();s.state="walk",s.walk=.9,s.place=i,this.at[i]=s,this.say("step",{c:s})}for(let i of this.line)this.eid||(i.lamp=Math.max(.35,i.lamp-t/i.long*.18));for(let i of this.at){if(!i)continue;if(i.state==="walk"){if(i.walk-=t,i.walk<=0){i.state="order",this.say("order",{c:i});for(let r of[...this.shelf])i.state==="order"&&this.who(r.food)&&this.give(r.food,"shelf",()=>this.shelf.splice(this.shelf.indexOf(r),1));for(let r in this.cups)for(let a of this.cups[r])a.full&&!a.gone&&this.give(r,"s:"+r,()=>a.gone=!0)}continue}if(this.eid)continue;let s=i.lamp;i.lamp-=t/i.long,s>.3&&i.lamp<=.3&&this.say("low",{c:i}),i.lamp<=0&&this.go(i,!1)}for(let i in this.pans)this.pans[i].forEach((s,r)=>{if(!s)return;let a=Me[s.food];if(s.t+=t*(s.state==="cook"?this.fire:1),s.state==="cook"&&s.t>=a.cook[s.side])s.t=0,s.state=s.side<a.cook.length-1?"flip":"ready",this.say("ready",{at:`p:${i}:${r}`,food:s.food,flip:s.state==="flip"});else if(s.state!=="cook"&&s.t>=a.burn){if(this.have.cousin){s.state==="flip"?(s.side++,s.state="cook",s.t=0):a.batch||this.who(s.food)||this.shelf.length<3?this.tap(`p:${i}:${r}`):s.t=0,this.say("cousin",{at:`p:${i}:${r}`});return}this.pans[i][r]=null,this.crispy++,this.combo=0,this.say("burn",{at:`p:${i}:${r}`,food:s.food})}});for(let i in this.cups){for(let s of this.cups[i])s.full||(s.t+=t/(Me[i].time*this.pour),s.t>=1&&(s.full=!0,this.say("full",{at:"s:"+i,food:i}),this.give(i,"s:"+i,()=>s.gone=!0)));this.cups[i]=this.cups[i].filter(s=>!s.gone)}for(let i in this.pots){let s=this.pots[i];s.fill>0?(s.fill-=t,s.fill<=0&&(s.fill=0,s.plates=Me[i].plates,this.say("ready",{at:"s:"+i,food:i}))):!s.plates&&this.have.cousin&&(s.fill=Me[i].refill,this.say("fill",{at:"s:"+i,food:i}))}let e=this.coming.length+this.line.length+this.at.filter(Boolean).length;if(!e||this.t>=this.long&&!this.eid){for(let i of[...this.at,...this.line])i&&this.go(i,!1,!0);this.coming=[],this.over=!0,this.say("end",{early:!e})}}get stars(){let t=this.happy/Math.max(1,this.total);return this.eid||t>=.88?3:t>=.65?2:1}get sky(){return Math.min(1,this.t/this.long)}who(t){return this.at.filter(e=>e?.state==="order"&&e.want.some(i=>i.food===t&&!i.done)).sort((e,i)=>e.lamp-i.lamp)[0]}give(t,e,i){let s=this.who(t);return s?(i?.(),s.want.find(r=>r.food===t&&!r.done).done=!0,this.say("give",{food:t,from:e,c:s}),s.want.every(r=>r.done)?this.go(s,!0):s.lamp=Math.min(1,s.lamp+.12),!0):!1}go(t,e,i){let s=this.at.indexOf(t);if(s>=0?this.at[s]=null:this.line=this.line.filter(r=>r!==t),t.state="gone",e){this.happy++,this.combo=this.since<5.5?this.combo+1:1,this.since=0,this.best=Math.max(this.best,this.combo);let r=0;if(t.special==="gift"){this.gifts++;for(let a of[...this.at,...this.line])a&&(a.lamp=Math.min(1,a.lamp+.3))}else this.eid||(r=t.want.reduce((a,o)=>a+Me[o.food].price,0)+Math.round(t.lamp*3)+Math.min(5,this.combo-1));this.coins+=r,this.say("happy",{c:t,coins:r,combo:this.combo})}else this.missed++,i||(this.combo=0),this.say("miss",{c:t,late:i})}tap(t){if(this.over)return"";let[e,i,s]=t.split(":");if(e==="c"){let a=this.line.find(o=>o.id===+i);return!a||a.special!=="elder"||a.first?"":(this.line=[a,...this.line.filter(o=>o!==a)],a.first=!0,a.lamp=1,this.elders++,this.say("elder",{c:a}),"elder")}if(e==="p"){let a=this.pans[i]?.[+s];if(!a)return"";let o=Me[a.food];if(a.state==="cook")return"";if(a.state==="flip")return a.side++,a.state="cook",a.t=0,this.say("flip",{at:t}),"flip";if(o.batch)return this.pans[i][+s]=null,this.trays[a.food]+=o.batch,this.say("lift",{at:t,food:a.food}),this.give(a.food,t)&&this.trays[a.food]--,"lift";if(!this.give(a.food,t))if(this.shelf.length<3)this.shelf.push({food:a.food}),this.say("shelf",{food:a.food,from:t});else return"full";return this.pans[i][+s]=null,"give"}let r=Me[i];if(!r||!this.foods.includes(i))return"";if(r.how==="scoop")return this.give(i,t)?"give":"no";if(r.how==="pour"){let a=this.cups[i].find(o=>o.full&&!o.gone);return a&&this.give(i,t,()=>a.gone=!0)?(this.cups[i]=this.cups[i].filter(o=>!o.gone),"give"):this.cups[i].length>=2?"full":(this.cups[i].push({t:0}),this.say("pour",{at:t,food:i}),"pour")}if(r.how==="pot"){let a=this.pots[i];return a.fill>0?"":a.plates?this.give(i,t)?(--a.plates===0&&this.say("empty",{at:t,food:i}),"give"):"no":(a.fill=r.refill,this.say("fill",{at:t,food:i}),"fill")}if(r.how==="chop")return this.who(i)?(this.board[i]++,this.say("chop",{at:t,food:i,n:this.board[i]}),this.board[i]>=r.taps?(this.board[i]=0,this.give(i,t),"give"):"chop"):"no";if(r.how==="pan"){if(this.trays[i]&&this.give(i,t))return this.trays[i]--,"give";if(this.trays[i]>=6)return"no";let a=this.pans[r.pan].indexOf(null);return a<0?"full":(this.pans[r.pan][a]={food:i,state:"cook",side:0,t:0},this.say("start",{at:`p:${r.pan}:${a}`,food:i,from:t}),"start")}return""}advise(){for(let s in this.pans)for(let[r,a]of this.pans[s].entries())if(a&&(a.state==="flip"||a.state==="ready"&&this.who(a.food)))return`p:${s}:${r}`;let t=this.line.find(s=>s.special==="elder"&&!s.first);if(t)return"c:"+t.id;let e={},i=this.at.filter(s=>s?.state==="order").sort((s,r)=>s.lamp-r.lamp);for(let s of i)for(let r of s.want)r.done||(e[r.food]=(e[r.food]||0)+1);for(let s of i)for(let r of s.want)if(!r.done){let a=Me[r.food],o="s:"+r.food;if(a.how==="scoop"||a.how==="chop")return o;if(a.how==="pot"){if(!this.pots[r.food].fill)return o;continue}if(a.how==="pour"){if(this.cups[r.food].length<Math.min(2,e[r.food]))return o;continue}if(this.trays[r.food]||this.pans[a.pan].filter(c=>c?.food===r.food).length*(a.batch||1)<e[r.food]&&this.pans[a.pan].includes(null))return o}for(let s in this.pans)for(let[r,a]of this.pans[s].entries())if(a?.state==="ready"&&this.shelf.length<3&&(Me[a.food].batch||1)===1)return`p:${s}:${r}`;for(let s in this.pans)for(let[r,a]of this.pans[s].entries())if(a?.state==="ready"&&Me[a.food].batch)return`p:${s}:${r}`;for(let s in this.pots)if(!this.pots[s].plates&&!this.pots[s].fill)return"s:"+s;return""}};var bi=(n,t,e,i,s)=>{Zt.detail<1&&(i=Math.round(i*.65));for(let r=0;r<i;r++){let a=r*2.4,o=Math.sqrt((r+.4)/i);s(Math.cos(a)*o*t,e+(1-o*o)*t*.5,Math.sin(a)*o*t,r)}},Mi=(n,t=.2,e="#f0e6cf")=>n.paint("smooth",e,{rough:.28}).turn(0,0,0,[[t*.6,0],[t*.95,t*.12],[t,t*.17],[t*.93,t*.17],[t*.6,t*.07],[0,t*.06]],20).paint("smooth",O.teal,{rough:.25}).turn(0,.002,0,[[t*.94,t*.175],[t*.87,t*.155]],20),Cn=(n,t=.15,e=O.clay,i=.75)=>n.paint("plaster",e,{rough:.55}).turn(0,0,0,[[t*.5,0],[t*.6,t*.08],[t*.95,t*i*.7],[t,t*i],[t*.9,t*i],[t*.82,t*i*.7]],18),en=(n,t,e,i,s=.3)=>n.paint("skin",i,{rough:s}).turn(0,0,0,[[t,e],[t*.6,e+t*.1],[0,e+t*.13]],16),fs=(n,t,e,i,s=.85)=>{n.paint("smooth","#dfeae6",{rough:.12}).turn(0,0,0,[[t*.72,0],[t*1.02,e],[t*.94,e],[t*.9,e*s]],12),n.paint("smooth",i,{rough:.2}).turn(0,0,0,[[t*.74,e*.06],[t*.99,e*s],[0,e*s]],12)},He=(n,t,e,i,s,r,a="#4f8f3a")=>{n.paint("skin",a,{rough:.6}),n.place(t,e,i,()=>{let o=[[0,0,0],[.018,.008,.02],[0,.004,.048],[-.018,.008,.02]].map(l=>n.put(...l,0,1,0,l[0],l[2]));n.tri(o[0],o[2],o[1]),n.tri(o[0],o[3],o[2]),n.tri(o[0],o[1],o[2]),n.tri(o[0],o[2],o[3])},{ry:r,k:s})},Jr=(n,t,e,i,s=1,r=.05)=>{let a=[[t*.94,0],[t,e*.4],[t*.93,e*.9],[t*.5,e],[0,e*.98]];n.paint("skin",i,{rough:.72}).turn(0,0,0,a,20,{ribs:r*.5})},ch=(n,t,e,i,s,r=.03,a=0)=>{n.paint("skin",s,{rough:.8});for(let o=0;o<i;o++){let l=o*2.4+a,c=Math.sqrt((o+.5)/i)*t*.82;n.place(Math.cos(l)*c,e,Math.sin(l)*c,()=>n.plate(0,0,0,Je(r*(.6+wt(o,a)*.7),r*.5,5,o),.001))}},uh=(n,t,e,i,s,r,a)=>n.paint("skin",r,{rough:.5}).place(t,e,i,()=>n.turn(0,0,0,[[0,-s*.7],[s*.8,-s*.45],[s*(.9+wt(a)*.25),.05*s],[s*.7,s*.55],[0,s*.75]],7,{ribs:.09}),{ry:a,rx:wt(a,2)-.5}),fh=(n,t,e,i,s,r,a)=>{n.paint("skin",a,{rough:.5}),n.place(t,e,i,()=>{let o=[[.062,0,.036],[-.062,0,.036],[0,0,-.072]],l=[0,.066,0],c=(h,u,p)=>{let f=u[0]-h[0],x=u[1]-h[1],v=u[2]-h[2],m=p[0]-h[0],d=p[1]-h[1],M=p[2]-h[2],y=x*M-v*d,_=v*m-f*M,C=f*d-x*m;n.tri(n.put(...h,y,_,C,h[0],h[2]),n.put(...u,y,_,C,u[0],u[2]),n.put(...p,y,_,C,p[0],p[2]))};c(o[1],o[0],l),c(o[0],o[2],l),c(o[2],o[1],l)},{ry:r,rx:(wt(r)-.5)*.5,k:s})},T0=(n,t,e,i,s,r,a)=>n.paint("smooth",r,{rough:.14}).place(t,e,i,()=>n.rope(Array.from({length:22},(o,l)=>{let c=l/21,h=c*$t*2.6+a,u=s*(.2+.8*c);return[Math.cos(h)*u,.004*Math.sin(h*3),Math.sin(h)*u]}),s*.15,5)),Kr=(n,t,e,i,s,r,a=0)=>n.place(t,e,i,()=>{n.paint("plank",O.pale).rope([[0,0,-s*.62],[0,0,s*.62]],.007,4),n.paint("skin",r,{rough:.55}),n.rope(Array.from({length:13},(o,l)=>[0,0,-s*.42+l/12*s*.84]),o=>.034+.006*Math.sin(o*40)-.02*Math.max(0,Math.abs(o-.5)*2-.86)*7,7)},{ry:a}),A0=(n,t,e,i)=>{en(n,t,e,"#efdcae",.7),n.paint("smooth","#fff3d6",{rough:.5});let s=["#fff6e0","#f3b63a","#ffefc8","#e8872c"];bi(n,t*.95,e+.015,i,(r,a,o,l)=>{n.paint("smooth",s[l%4],{rough:.45}),n.box(r,a,o,.036,.009,.01,{ry:l*1.7,rz:(wt(l)-.5)*.8,bevel:0})});for(let r=0;r<3;r++)uh(n,Math.cos(r*2.1)*t*.45,e+t*.42,Math.sin(r*2.1)*t*.45,t*.2,"#7a3d1c",r+2);for(let r=0;r<5;r++)He(n,Math.cos(r*1.4)*t*.5,e+t*.5,Math.sin(r*1.4)*t*.5,1,r)},C0=(n,t,e,i)=>{for(let s=0;s<i;s++)n.paint("skin",s%3?"#f3e2bd":"#6f9c3c",{rough:.6}).box(Math.cos(s*2.4)*t*Math.sqrt((s+.5)/i),e,Math.sin(s*2.4)*t*Math.sqrt((s+.5)/i),.026,.007,.012,{ry:s*1.9,bevel:0})},hh=(n,t,e,i,s=.11)=>n.place(t,e,i,()=>n.turn(0,-s,0,[[0,0],[.026,.008],[.031,s],[.026,s*2-.008],[0,s*2]],8),{rx:Math.PI/2}),R0=n=>[[0,-n],[n*.7,-n*.7],[n,0],[n*.7,n*.7],[0,n]],Tx=(n,t,e)=>{let s=[[0,-t*.6],[Math.sin(.5)*t,Math.cos(.5)*t-t*.6],[0,t*.42],[-Math.sin(.5)*t,Math.cos(.5)*t-t*.6]];n.paint("skin","#f4dfae",{rough:.6}).plate(0,0,0,s,e*.7),n.paint("pile","#e2832a",{rough:.5}).plate(0,e*.7,0,s.map(r=>[r[0]*.99,r[1]*.99]),e*.3)},I0={paratha:n=>{Mi(n);for(let t=0;t<2;t++)n.place(.01*t,.03+t*.022,0,()=>Jr(n,.165,.022,"#cf9446",t),{ry:t});ch(n,.16,.076,12,"#8d5220",.022)},egg:n=>{Mi(n),n.paint("skin","#fbf4e2",{rough:.35}).soft((t,e,i)=>Math.hypot(t,e*5,i)-.125-.018*Math.sin(Math.atan2(i,t)*5),[-.17,-.01,-.17],[.17,.05,.17],.022,{}),n.place(0,.03,0,()=>{}),n.paint("smooth","#f2a51f",{rough:.16}).turn(.01,.024,.01,[[.05,0],[.045,.02],[.02,.034],[0,.036]],14),He(n,.09,.03,.05,1,1),He(n,-.08,.03,.06,1,3)},chai:n=>{n.paint("smooth",O.cream,{rough:.3}).turn(0,0,0,[[.07,0],[.12,.012],[.125,.02],[.07,.014],[0,.014]],16),n.place(0,.014,0,()=>{n.paint("plaster","#b9693c",{rough:.6}).turn(0,0,0,[[.042,0],[.062,.05],[.072,.115],[.064,.115],[.06,.095]],14),n.paint("smooth","#b5763a",{rough:.18}).turn(0,0,0,[[.061,.098],[0,.1]],14)})},yogurt:n=>{Cn(n,.13),en(n,.115,.07,"#fbf6e8",.35),n.paint("skin","#a5562a");for(let t=0;t<6;t++)n.box(Math.cos(t*2)*.05,.083,Math.sin(t*2)*.05,.012,.004,.012,{bevel:0});He(n,.03,.088,0,1,2)},lassi:n=>{fs(n,.066,.2,"#fbf1dc"),n.paint("smooth","#fffaf0",{rough:.6}).turn(0,.168,0,[[.062,0],[.05,.022],[0,.028]],12),n.paint("skin","#5a8a36");for(let t=0;t<5;t++)n.box(Math.cos(t*2.2)*.03,.192,Math.sin(t*2.2)*.03,.012,.004,.007,{bevel:0,ry:t})},dates:n=>{Mi(n,.18),n.paint("skin","#5b2712",{rough:.26}),bi(n,.11,.045,14,(t,e,i,s)=>n.place(t,e,i,()=>n.turn(0,-.034,0,[[0,0],[.02,.014],[.023,.034],[.018,.056],[0,.068]],7),{rx:1.35+wt(s)*.4,ry:wt(s,3)*6}))},water:n=>fs(n,.066,.17,"#a9d6dc",.8),sharbat:n=>{fs(n,.064,.2,"#d8364a",.86),n.paint("smooth","#ffe9e4",{rough:.1}).box(.015,.165,.01,.034,.03,.034,{ry:.5,bevel:.006}),He(n,-.02,.18,0,1.2,1),He(n,-.01,.182,.01,1.1,3)},pakora:n=>{Mi(n),bi(n,.13,.055,9,(t,e,i,s)=>uh(n,t,e,i,.045,s%3?"#c67c24":"#d99237",s+1)),He(n,.12,.06,.06,1.2,2)},samosa:n=>{Mi(n);for(let t=0;t<3;t++)fh(n,Math.cos(t*2.1)*.08,.03,Math.sin(t*2.1)*.08,1.35,t*2,"#cf8a34");n.paint("smooth","#4f8a34",{rough:.2}).turn(0,.02,0,[[.04,0],[.045,.02],[0,.02]],10)},chaat:n=>{Cn(n,.14,"#2a6f7b");let t=["#d9402f","#f2a52c","#f7ecc4","#7dab3c","#c93a52","#f3d04a"];bi(n,.11,.075,22,(e,i,s,r)=>n.paint("skin",t[r%6],{rough:.3}).box(e,i,s,.036,.032,.036,{ry:r,rx:wt(r)*.8,bevel:.007})),He(n,0,.15,0,1.3,2)},biryani:n=>{Mi(n,.21),n.place(0,.015,0,()=>A0(n,.15,.02,46))},jalebi:n=>{Mi(n);for(let t=0;t<3;t++)T0(n,Math.cos(t*2.1)*.065,.045+t*.012,Math.sin(t*2.1)*.065,.075,"#e8801a",t)},kebab:n=>{Mi(n,.21),n.place(-.03,.02,0,()=>Jr(n,.155,.02,"#dcae6a",2,.1),{kz:1.15,kx:.95}),ch(n,.13,.042,8,"#9a6228",.02),Kr(n,.03,.075,0,.28,"#6b2f17",.25),Kr(n,.1,.07,0,.28,"#74351a",.18),He(n,-.08,.05,.08,1.3,1)},haleem:n=>{Cn(n,.145),en(n,.125,.078,"#9a5a24",.45),n.paint("skin","#5a2a10");for(let t=0;t<9;t++)n.box(Math.cos(t*2.4)*.06,.092,Math.sin(t*2.4)*.06,.03,.005,.006,{ry:t,bevel:0});He(n,.02,.1,.02,1.2,1),n.paint("smooth","#f2cf3c",{rough:.3}).box(-.05,.095,0,.045,.02,.02,{ry:.6})},shorba:n=>{Cn(n,.145,"#2a6f7b"),en(n,.125,.078,"#e3a22e",.35),n.paint("skin","#f6dd62",{rough:.4}).turn(.045,.092,.02,[[.034,0],[.034,.008],[0,.009]],10),He(n,-.05,.095,0,1.4,1),He(n,-.03,.097,.03,1.2,3),n.paint("skin","#b5441f");for(let t=0;t<6;t++)n.box(Math.cos(t*2.4)*.05-.01,.094,Math.sin(t*2.4)*.05,.01,.003,.01,{bevel:0})},halwa:n=>{Cn(n,.14,O.cream),en(n,.122,.082,"#d98a26",.4),C0(n,.07,.1,9)},ful:n=>{Cn(n,.15),en(n,.13,.076,"#7d4a26",.4),n.paint("skin","#5d3018",{rough:.4}),bi(n,.09,.085,11,(t,e,i,s)=>n.turn(t,e-.012,i,[[0,0],[.018,.01],[0,.024]],6)),He(n,.03,.115,.02,1.3,1),n.place(.1,.05,-.06,()=>Jr(n,.1,.016,"#dcae6a",3),{rx:-.7,rz:-.3})},dolma:n=>{Mi(n),n.paint("skin","#4d6b2c",{rough:.42});for(let[t,e,i]of[[-.07,.05,0],[0,.05,0],[.07,.05,0],[-.035,.1,0],[.035,.1,0]])hh(n,t,e,i);n.paint("skin","#f3d04a",{rough:.4}).turn(.1,.045,.1,[[.032,0],[.032,.012],[0,.013]],10)},kunafa:n=>{Mi(n,.2),n.place(0,.03,-.02,()=>Tx(n,.22,.05)),n.paint("skin","#6f9c3c",{rough:.7});for(let t=0;t<14;t++){let e=.02+wt(t)*.12;n.box((wt(t,2)-.5)*e*.9,.083,e-.06,.012,.007,.012,{ry:t,bevel:0})}},mint:n=>{fs(n,.064,.2,"#c6d877",.86),n.paint("smooth","#f4fbe8",{rough:.1}).box(.018,.165,.008,.034,.03,.034,{ry:.5,bevel:.006});for(let t=0;t<4;t++)He(n,-.02,.178,0,1.4,t*1.4)},gulab:n=>{Cn(n,.14,O.cream),en(n,.12,.062,"#d08a2c",.12);for(let t=0;t<4;t++)n.paint("skin","#7d3612",{rough:.2}).turn(t<3?Math.cos(t*2.1)*.055:0,t<3?.095:.14,t<3?Math.sin(t*2.1)*.055:0,R0(.044),10);n.paint("skin","#6f9c3c");for(let t=0;t<5;t++)n.box(Math.cos(t*2)*.02,.183,Math.sin(t*2)*.02,.01,.005,.01,{bevel:0})},sheer:n=>{Cn(n,.14,O.cream),en(n,.122,.076,"#fff1d2",.3),n.paint("smooth","#f0d8a0");for(let t=0;t<12;t++)n.box(Math.cos(t*2.4)*.06,.09,Math.sin(t*2.4)*.06,.05,.003,.004,{ry:t*1.3,bevel:0});n.paint("skin","#6b3416",{rough:.3});for(let t=0;t<4;t++)n.box(Math.cos(t*1.7)*.05,.094,Math.sin(t*1.7)*.05,.022,.01,.012,{ry:t});n.paint("skin","#6e9a3c");for(let t=0;t<6;t++)n.box(Math.cos(t*2.9)*.07,.092,Math.sin(t*2.9)*.07,.014,.006,.008,{ry:t,bevel:0})}},P0={paratha:n=>{Jr(n,.2,.026,"#d29a50",1),ch(n,.19,.026,13,"#8d5220",.026)},egg:n=>Ax(n),pakora:n=>bi(n,.17,.02,9,(t,e,i,s)=>uh(n,t,.025,i,.05,s%3?"#c67c24":"#d99237",s+1)),samosa:n=>{for(let t=0;t<6;t++)fh(n,Math.cos(t*1.05)*.13,.005,Math.sin(t*1.05)*.13,1.25,t*2,"#cf8a34")},jalebi:n=>{for(let t=0;t<5;t++)T0(n,t?Math.cos(t*1.57)*.125:0,.02,t?Math.sin(t*1.57)*.125:0,.068,"#e8801a",t)},kebab:n=>{Kr(n,-.05,.03,0,.42,"#6b2f17"),Kr(n,.05,.03,0,.42,"#74351a")}};function Ax(n){n.paint("skin","#fbf4e2",{rough:.35}).soft((t,e,i)=>Math.hypot(t,e*5,i)-.15-.022*Math.sin(Math.atan2(i,t)*5),[-.2,-.01,-.2],[.2,.06,.2],.026,{}),n.paint("smooth","#f2a51f",{rough:.16}).turn(.01,.022,.01,[[.055,0],[.05,.022],[.022,.036],[0,.038]],14)}var Cx=(n,t)=>{n.paint("smooth","#ff7a2a",{glow:3,rough:.9}).turn(0,.05,0,[[t,0],[0,.02]],10),n.paint("earth","#2a211c");for(let e=0;e<9;e++)n.box(Math.cos(e*2.4)*t*.3*Math.sqrt(e),.05,Math.sin(e*2.4)*t*.3*Math.sqrt(e),.07,.05,.06,{ry:e,bevel:.012})},ui=(n,t,e=.2)=>{n.paint("plaster","#a5653f",{rough:.9}).turn(0,0,0,[[t*1.04,0],[t*1.1,e*.3],[t*1.02,e*.9],[t*.92,e],[t*.84,e*.94],[t*.8,e*.2]],20),Cx(n,t*.8)},$r=(n,t,e,i="#b9693a")=>{n.paint("brass",i,{metal:1,rough:.32}).turn(0,0,0,[[t*.62,0],[t*.98,e*.14],[t*1.05,e*.5],[t*.86,e*.86],[t*.97,e],[t*.91,e],[t*.8,e*.84]],26);for(let s of[-1,1])n.rope([[s*t*1.02,e*.62,-.06],[s*t*1.2,e*.68,-.03],[s*t*1.2,e*.68,.03],[s*t*1.02,e*.62,.06]],.014,6)},go={tawa:{w:1.25,make:n=>{ui(n,.5),n.paint("brass","#3a3735",{metal:.85,rough:.42}).turn(0,.2,0,[[.54,0],[.585,.028],[.57,.04],[.3,.05],[0,.052]],30),n.rope([[0,.235,.56],[0,.26,.74],[0,.25,.86]],.02,6)},top:.255,spots:n=>n===2?[[-.24,0],[.24,0]]:n===3?[[-.23,.13],[.23,.13],[0,-.26]]:[[-.23,-.21],[.23,-.21],[-.23,.21],[.23,.21]],k:1.04},karahi:{w:1,make:n=>{ui(n,.38,.17),n.paint("brass","#3a3735",{metal:.85,rough:.4}).turn(0,.14,0,[[.16,0],[.36,.1],[.45,.21],[.46,.225],[.44,.225],[.34,.11]],26);for(let t of[-1,1])n.rope([[t*.44,.33,-.07],[t*.54,.37,-.05],[t*.54,.37,.05],[t*.44,.33,.07]],.015,6);n.paint("smooth","#d08a1e",{rough:.08}).turn(0,0,0,[[.4,.305],[0,.307]],24)},top:.305,spots:()=>[[0,0]],k:1.35},grill:{w:1.25,make:n=>{n.paint("brass","#4a433c",{metal:.7,rough:.55}),n.box(0,0,-.27,1.12,.24,.03,{bevel:.008}),n.box(0,0,.27,1.12,.24,.03,{bevel:.008});for(let t of[-.55,.55])n.box(t,0,0,.03,.24,.55,{bevel:.008});n.box(0,0,0,1.1,.03,.53,{bevel:0}),n.paint("smooth","#ff7a2a",{glow:3,rough:.9}).box(0,.09,0,1.06,.02,.5,{bevel:0,skip:"yY".replace("y","")}),n.paint("earth","#2a211c");for(let t=0;t<34;t++)n.box((wt(t)-.5)*1.02,.095,(wt(t,3)-.5)*.46,.085,.05,.07,{ry:t,bevel:.014})},top:.235,spots:n=>Array.from({length:n},(t,e)=>[((e+.5)/n-.5)*1,0]),k:1.12}},mo=(n,t,e,i,s=2)=>{for(let r=0;r<s;r++)n.place(t+r*.13,0,e+r%2*.05,()=>i(n))},L0={paratha:n=>{cn(n,0,0,0,.68,.035,.46,3,O.pale),n.paint("smooth","#f2e4c6",{rough:.85}),bi(n,.17,.075,7,(t,e,i)=>n.turn(t-.09,e-.02,i,[[.045,-.03],[.066,0],[.05,.035],[0,.05]],12)),n.paint("plank",O.pale).rope([[.14,.075,-.2],[.16,.075,-.13]],.018,7),n.rope([[.16,.075,-.13],[.2,.075,.1]],.036,9),n.rope([[.2,.075,.1],[.215,.075,.18]],.018,7)},egg:n=>{n.paint("wicker","#b98b4e").turn(0,0,0,[[.2,0],[.28,.05],[.3,.13],[.285,.135],[.24,.06]],20),n.paint("cloth","#d9c79a").turn(0,0,0,[[.26,.09],[0,.11]],14),bi(n,.17,.125,9,(t,e,i,s)=>{n.paint("smooth",s%3?"#f3e3c8":"#d9a878",{rough:.45}),n.place(t,e,i,()=>n.turn(0,-.045,0,[[0,0],[.034,.016],[.045,.045],[.034,.082],[0,.11]],10),{rx:.5+wt(s),ry:s})})},chai:n=>{n.place(-.08,0,0,()=>{ui(n,.19,.1),n.paint("brass","#c9923c",{metal:1,rough:.24}).turn(0,.1,0,[[.13,0],[.205,.07],[.215,.16],[.14,.27],[.09,.295],[.1,.31],[.05,.35],[.018,.37],[.028,.4],[0,.42]],20),n.rope([[.16,.2,0],[.27,.27,0],[.31,.38,0],[.35,.4,0]],t=>.034-t*.014,8),n.rope([[-.15,.32,0],[-.12,.48,0],[0,.53,0],[.12,.48,0],[.13,.33,0]],.013,6)})},yogurt:n=>{n.place(-.06,0,-.02,()=>{Cn(n,.25,O.clay,.62),en(n,.22,.13,"#fbf6e8",.3),n.paint("plank",O.pale).rope([[.05,.15,.02],[.16,.25,.08],[.24,.34,.12]],.013,5)});for(let t=0;t<3;t++)n.place(.25,t*.04,.12,()=>Cn(n,.085,"#a55d38"))},lassi:n=>{n.paint("plaster","#b56b3f",{rough:.7}).turn(-.06,0,-.02,[[.1,0],[.21,.08],[.23,.2],[.17,.32],[.13,.36],[.16,.4],[.14,.4],[.115,.36]],18),n.paint("smooth","#fffaf0",{rough:.6}).turn(-.06,0,-.02,[[.13,.375],[0,.39]],14),n.paint("plank",O.dark).post(-.06,.3,-.02,.015,.34,6),mo(n,.2,.13,t=>fs(t,.05,.15,"#dfeae6",.1),1)},dates:n=>{let t=new Zt;Kt.dates.make(t),n.add(t,0,0,0,{k:1.25})},water:n=>{n.paint("smooth","#2f8c9a",{rough:.16}).turn(-.07,0,-.03,[[.1,0],[.17,.05],[.185,.17],[.11,.3],[.065,.39],[.095,.45],[.08,.445],[.05,.39]],18),n.paint("smooth",O.gold,{rough:.3});for(let t=0;t<8;t++){let e=t/8*$t;n.place(-.07+Math.cos(e)*.186,.17,-.03+Math.sin(e)*.186,()=>n.plate(0,0,0,Je(.035,.024,8),.003),{rx:Math.PI/2,ry:Math.PI/2-e})}mo(n,.16,.12,t=>fs(t,.05,.13,"#a9d6dc",.75))},sharbat:n=>{n.place(-.07,0,-.02,()=>{n.paint("smooth","#dfeae6",{rough:.1}).turn(0,0,0,[[.12,0],[.155,.04],[.15,.26],[.11,.33],[.125,.38],[.11,.375]],18),n.paint("smooth","#d02c42",{rough:.16}).turn(0,0,0,[[.118,.012],[.157,.05],[.152,.25],[0,.255]],18),n.rope([[-.13,.32,0],[-.24,.3,0],[-.25,.16,0],[-.15,.09,0]],.016,6);for(let t=0;t<4;t++)He(n,Math.cos(t*1.6)*.05,.27,Math.sin(t*1.6)*.05,2,t)}),mo(n,.17,.12,t=>fs(t,.05,.14,"#dfeae6",.1))},pakora:n=>{n.place(-.05,0,0,()=>{Cn(n,.23,"#2a6f7b",.66),en(n,.2,.125,"#dba83e",.35);for(let t=0;t<7;t++)He(n,Math.cos(t*2.4)*.11,.15,Math.sin(t*2.4)*.11,1.4,t,t%2?"#5f8f3a":"#a5622a");n.paint("plank",O.pale).rope([[.03,.15,0],[.16,.24,.06],[.27,.32,.1]],.014,5)}),n.paint("skin","#a5622a",{rough:.35}).turn(.26,.05,.13,[[0,-.05],[.04,-.03],[.05,0],[.03,.035],[0,.055]],10)},samosa:n=>{cn(n,0,0,0,.62,.03,.44,3,O.timber);for(let t=0;t<8;t++)fh(n,(t%4-1.5)*.14,.03,t<4?-.1:.1,1.15,t*1.3,"#ecd9ae")},jalebi:n=>{n.place(-.08,0,0,()=>{Cn(n,.2,O.cream,.7),en(n,.17,.118,"#ef8f22",.2)}),n.paint("cloth",O.cream).place(.2,.05,.02,()=>n.turn(0,0,0,[[.012,0],[.085,.16],[.07,.22],[.03,.25],[.05,.29],[0,.3]],12,{ribs:.05}),{rx:1.15,ry:.5})},kebab:n=>{cn(n,0,0,0,.62,.03,.46,3,O.pale);for(let t=0;t<6;t++)Kr(n,-.23+t*.092,.065,0,.36,"#b0573a",.08);He(n,.24,.04,.12,2,1)},chaat:n=>{cn(n,0,0,0,.62,.035,.44,3,O.pale);let t=[["#c9302a",.052,-.18,-.08],["#f0a02a",.055,-.06,-.12],["#7d9a34",.05,.07,-.1]];for(let[e,i,s,r]of t)n.paint("skin",e,{rough:.32}).turn(s,.035+i,r,[[0,-i],[i*.8,-i*.6],[i,0],[i*.75,i*.66],[0,i*.88]],12);n.paint("skin","#f0cf3f",{rough:.5}).rope([[.13,.07,-.1],[.2,.08,-.04],[.23,.07,.06]],e=>.03*Math.sin(Math.min(1,e*.8+.18)*3.1)+.006,7),bi(n,.09,.05,12,(e,i,s,r)=>n.paint("skin",["#d9402f","#f2a52c","#f7ecc4","#7dab3c"][r%4],{rough:.3}).box(e-.1,i,s+.1,.034,.03,.034,{ry:r,bevel:.006})),n.paint("smooth","#dfe6e4",{rough:.18,metal:.9}).box(.1,.037,.13,.2,.006,.04,{ry:.3,bevel:0}),n.paint("plank",O.dark).box(.24,.035,.085,.11,.024,.03,{ry:.3})},biryani:n=>{ui(n,.27,.12),n.place(0,.12,0,()=>{$r(n,.34,.36),A0(n,.28,.3,70),n.paint("brass",O.brass,{metal:1}).rope([[.08,.4,.05],[.22,.52,.1],[.34,.62,.14]],.014,6)})},haleem:n=>{ui(n,.25,.12),n.place(0,.12,0,()=>{$r(n,.31,.32,"#8d8578"),en(n,.26,.268,"#96551f",.4);for(let t=0;t<6;t++)He(n,Math.cos(t*2.4)*.12,.31,Math.sin(t*2.4)*.12,1.5,t);n.paint("plank",O.pale).rope([[.04,.3,.02],[.1,.5,.05],[.15,.68,.08]],.018,6)})},shorba:n=>{ui(n,.27,.12),n.place(0,.12,0,()=>{$r(n,.33,.33,"#c98a3c"),en(n,.27,.27,"#e3a22e",.35);for(let t=0;t<5;t++)He(n,Math.cos(t*2.4)*.13,.315,Math.sin(t*2.4)*.13,1.6,t);n.paint("brass",O.brass,{metal:1}).rope([[.06,.3,.03],[.14,.5,.07],[.2,.68,.1]],.016,6)})},halwa:n=>{ui(n,.27,.12),n.place(0,.12,0,()=>{$r(n,.33,.28,"#b9693a"),en(n,.27,.235,"#d98a26",.4),C0(n,.2,.275,16),n.paint("plank",O.pale).rope([[.05,.27,.03],[.17,.42,.08],[.28,.55,.13]],.018,6)})},ful:n=>{ui(n,.25,.12),n.paint("brass","#c07a45",{metal:1,rough:.34}).turn(0,.12,0,[[.16,0],[.29,.07],[.31,.18],[.2,.31],[.17,.36],[.22,.42],[.2,.42],[.15,.37]],22),n.place(0,.12,0,()=>{en(n,.165,.37,"#7d4a26",.4),n.paint("plank",O.pale).rope([[.02,.36,.02],[.1,.55,.05],[.17,.72,.08]],.016,6)});for(let t=0;t<3;t++)n.place(.34,.01+t*.022,.16,()=>Jr(n,.13,.02,"#dcae6a",t+4),{ry:t})},dolma:n=>{cn(n,0,0,0,.62,.03,.46,3,O.timber),n.paint("skin","#4d6b2c",{rough:.42});for(let t=0;t<7;t++)hh(n,-.21+t*.07,.062,-.02,.13);for(let t=0;t<5;t++)hh(n,-.14+t*.07,.118,-.02,.12);n.paint("skin","#f3d04a",{rough:.4});for(let t of[-.12,.08])n.turn(t,.03,.18,[[.045,0],[.045,.015],[0,.016]],12)},kunafa:n=>{n.paint("brass","#c9923c",{metal:1,rough:.28}).turn(0,0,0,[[.34,0],[.38,.05],[.365,.055],[.34,.03]],26),n.paint("pile","#e2832a",{rough:.45}).turn(0,0,0,[[.345,.03],[.34,.055],[0,.06]],24),n.paint("skin","#6f9c3c",{rough:.8});for(let t=0;t<26;t++){let e=.13*Math.sqrt((t+.4)/26);n.box(Math.cos(t*2.4)*e,.058,Math.sin(t*2.4)*e,.022,.009,.018,{ry:t,bevel:0})}n.paint("skin","#b5601c");for(let t=0;t<3;t++)n.box(0,.056,0,.66,.005,.008,{ry:t*Math.PI/3,bevel:0})},mint:n=>{n.place(-.07,0,-.02,()=>{n.paint("smooth","#dfeae6",{rough:.1}).turn(0,0,0,[[.12,0],[.155,.04],[.15,.26],[.11,.33],[.125,.38],[.11,.375]],18),n.paint("smooth","#bcd166",{rough:.16}).turn(0,0,0,[[.118,.012],[.157,.05],[.152,.25],[0,.255]],18),n.rope([[-.13,.32,0],[-.24,.3,0],[-.25,.16,0],[-.15,.09,0]],.016,6);for(let t=0;t<7;t++)He(n,Math.cos(t*2.4)*.05,.36+t%3*.02,Math.sin(t*2.4)*.05,2.2,t)}),mo(n,.2,.13,t=>fs(t,.05,.15,"#c6d877"))},gulab:n=>{Cn(n,.27,O.cream,.55),en(n,.235,.125,"#d08a2c",.12),n.paint("skin","#7d3612",{rough:.2}),bi(n,.17,.16,11,(t,e,i)=>n.turn(t,e,i,R0(.055),9)),n.paint("skin","#6f9c3c");for(let t=0;t<9;t++)n.box(Math.cos(t*2.4)*.06,.29-t%3*.008,Math.sin(t*2.4)*.06,.012,.006,.012,{bevel:0})},sheer:n=>{ui(n,.27,.12),n.place(0,.12,0,()=>{$r(n,.34,.32,"#d2a24a"),en(n,.28,.265,"#fff1d2",.3),n.paint("skin","#6b3416",{rough:.3});for(let t=0;t<9;t++)n.box(Math.cos(t*2.4)*.15,.3,Math.sin(t*2.4)*.15,.035,.014,.02,{ry:t})})}};function xo(){let n=new Zt,t="#efe5d2",e="#8a5a38";n.paint("skin",t,{rough:.95}).soft((i,s,r)=>{let a=Math.abs(r),o=_n(i,s-.55,r,.36,.2,.17);o=Oe(o,Qe(i,s,r,[.28,.62,0],[.42,.86,0],.1,.075),.1),o=Oe(o,Qe(i,s,r,[.43,.9,0],[.6,.78,0],.082,.052),.05),o=Oe(o,Qe(i,s,a,[.4,.92,.06],[.36,.83,.19],.03,.022),.03),o=Oe(o,Qe(i,s,r,[.57,.74,0],[.55,.62,0],.024,.006),.03),o=Oe(o,Qe(i,s,r,[-.34,.64,0],[-.42,.76,0],.03,.015),.04);for(let l of[-.22,.22])o=Oe(o,Qe(i,s,a,[l,.5,.1],[l,.03,.1],.044,.03),.05);return o},[-.5,-.02,-.28],[.72,1.05,.28],.046,{color:(i,s,r)=>new Zt().paint("smooth",i<.02+.1*Math.sin(s*9+r*6)&&s>.36||i>.33&&s>.86?e:s<.07?"#3a2c22":t).s.color}),n.paint("skin","#8d7a60",{rough:.6});for(let i of[-1,1])n.rope([[.4,.95,i*.035],[.35,1.05,i*.05],[.27,1.08,i*.065]],s=>.022-s*.014,6);return n.paint("cloth",O.red).rope(Array.from({length:11},(i,s)=>{let r=s/10*$t;return[.34+Math.sin(r)*.05,.74+Math.sin(r)*.075,Math.cos(r)*.1]}),.017,5),n.paint("brass",O.brass,{metal:1}).turn(.4,.62,0,[[.03,0],[.03,.03],[.012,.055],[0,.06]],8),n}var Rx=[[1,"stallgreen",1,0,0],[1,"rug",1,4,0],[1,"rug",1,5,0],[1,"stringlights",5,6,0],[1,"table",12,4,0],[1,"cushions",12,3,2],[1,"cushions",13,3,2],[1,"cushions",12,5,0],[1,"cushions",13,5,0],[1,"lamppost",4,2,0],[1,"stallgold",12,0,0],[2,"paperlanterns",8,5,0],[2,"rug",3,4,0],[2,"palm",0,2,0],[3,"fanous",11,2,0],[3,"stallred",4,0,0],[4,"paperlanterns",5,4,0],[4,"rug",3,5,0],[5,"lamppost",11,6,0],[5,"jasmine",0,0,0],[6,"fountain",7,0,0],[7,"stringlights",2,6,0],[8,"banner",8,3,0],[9,"olive",15,2,0],[10,"paperlanterns",11,7,0],[10,"moonlamp",0,6,0],[12,"table",14,4,0],[12,"cushions",14,5,0],[12,"cushions",15,5,0],[12,"cushions",14,3,2],[13,"paperlanterns",2,3,0],[14,"lemon",11,0,0],[15,"shade",1,4,0],[16,"stringlights",11,3,0],[18,"rose",6,1,0],[18,"rose",10,1,0],[20,"paperlanterns",5,2,0],[21,"fanous",5,3,0],[22,"banner",5,5,0],[24,"paperlanterns",8,6,0],[26,"stringlights",8,4,0],[28,"paperlanterns",1,7,0],[30,"fanous",10,3,0],[30,"banner",11,5,0],...[[6,0],[6,1],[6,2],[7,0],[8,0],[9,0],[10,0],[10,1],[10,2],[6,3],[7,3],[8,3],[9,3],[10,3],[7,1],[8,1],[9,1],[7,2],[8,2],[9,2]].map(([n,t])=>[6,"startile",n,t,0])];function Vi(n){let t=Rx.filter(o=>o[0]<=n).map(o=>o.slice(1)),e=(o,l=0)=>t.filter(c=>!c[4]).map((c,h)=>[c[0],h]).filter(c=>c[0]===o)[l]?.[1],i=(o,l,c)=>l!==void 0&&t.push([o,l,c,0,1]),s=e("stallgreen"),r=e("stallgold"),a=e("table");return i("dates",s,0),i("fruit",s,1),i("bread",s,2),i("sweets",r,0),i("tea",r,1),i("samosas",r,2),i("bread",a,0),i("tablelamp",a,1),i("water",a,2),t}var vo=n=>{let t=[],e=new Map;return n.forEach((i,s)=>{if(i[4])return;let r=Kt[i[0]];if(!r)return;let[a,o]=i[3]%2?[r.size[1],r.size[0]]:r.size;!(r.layer==="stand"&&i[1]<11&&i[1]+a>5&&i[2]+o>6)&&!(r.layer==="over"&&i[2]+o>10)&&(e.set(s,t.length),t.push(i))}),t.concat(n.filter(i=>i[4]&&e.has(i[1])).map(i=>[i[0],e.get(i[1]),i[2],i[3],1]))};function jr(n){let t=(e,i)=>Math.min(i,n.filter(s=>e(Kt[s.id])).length);return Math.min(.35,t(e=>e.lamps.length,8)*.018+t(e=>e.tray==="plants"&&!e.water,5)*.014+t(e=>e.water,1)*.05+t(e=>e.seats||e.id==="rug",8)*.01+t(e=>e.shade,2)*.02)}var D0=Vi(30);var Gi=(n,t,e)=>new Z(n,t,e),fi=.92,Ix={paratha:[1.5,2.6,6],egg:[.86,.93,.95],pakora:[1.7,2.3,4],samosa:[1.45,2.6,6],jalebi:[1.15,2,6],kebab:[4.2,2.4,2.6]};function k0(n){let{$:t,el:e,sound:i,toast:s,S:r}=n,a=()=>n.world,o=()=>n.people,l=null,c="",h=0,u=null,p=!0,f=[],x={},v={},m={},d=[],M=new Map,y=[],_=new Map,C=0,T=0,P={},F=null,b=new Map,g=null,w=0,I=null,N=null,V="",J=1,tt=new Map,it=(R,A)=>{if(!tt.has(R)){let k=new Zt;A(k),tt.set(R,k.geometry())}return tt.get(R)},q=(R,A,k,$,at=1)=>{let Q=new _e(R,a().mat);return Q.position.set(A,k,$),Q.scale.setScalar(at),Q.castShadow=Q.receiveShadow=!0,u.add(Q),Q},mt=R=>it("plate "+R,I0[R]);function St(R){b.has(R)||b.set(R,e("canvas",{width:128,height:112}));let A=b.get(R);A.done||(A.done=!0,a().thumb("plate",A,{geometry:mt(R),layer:"plate",back:"#f7ebcf"}));let k=e("canvas",{width:128,height:112});return k.getContext("2d").drawImage(A,0,0),k}let Dt=R=>Me[R].how==="pot"&&!Me[R].flat||R==="sheer";function te(){p=innerWidth/innerHeight>1.12;let R=[],A=[];for(let Ie in l.pans)l.pans[Ie].length&&(Ie==="karahi"?l.pans[Ie].forEach((pn,Ze)=>R.push({pan:Ie,i:Ze,w:go[Ie].w})):R.push({pan:Ie,i:-1,w:go[Ie].w}));let k=!p&&R.length>1;for(let Ie of l.foods.slice().sort((pn,Ze)=>k*(Dt(Ze)-Dt(pn))))(Dt(Ie)&&!k||Ie==="sheer"?R:A).push({food:Ie,w:Dt(Ie)?.95:.9});let $=p?6.2:3.75,at=!p&&A.length>3,Q=p?[7.98,8.95]:at?[8,9.08,10.1]:[8.05,9.5],gt=R.reduce((Ie,pn)=>Ie+pn.w,0),Wt=Math.min(p||at?1.2:1.45,($-.35)/(gt+.12*R.length)),rt=-(gt+.12*(R.length-1))*Wt/2;for(let Ie of R)Ie.x=rt+Ie.w*Wt/2,Ie.z=Q[0],Ie.k=Wt,rt+=(Ie.w+.12)*Wt;let zt=p?A.length:Math.ceil(A.length/(Q.length-1));A.forEach((Ie,pn)=>{let Ze=Math.floor(pn/zt),Rn=Math.min(zt,A.length-Ze*zt),wn=Math.min(p?1.12:1.5,($-.55-(Ze?.35:0))/Rn);Ie.x=(pn-Ze*zt-(Rn-1)/2)*wn,Ie.z=Q[Ze+1],Ie.k=Math.min(p?1.12:1.4,wn/.86)});let ie=Q[Q.length-1]+(p||at?.62:.85),Ye=p?[0,3.6,12.35]:[0,5.05,13.55],Nn=innerWidth/innerHeight,un=p?53:2*Math.atan(Math.tan(.55)*Math.min(1,Math.max(.68,.57/Nn)))*(180/Math.PI),ei=(un/2-.5)*(Math.PI/180)-Math.atan2(Ye[1]-fi,Ye[2]-ie);return I={from:Ye,fov:un,to:[0,Ye[1]+Math.tan(ei)*6,Ye[2]-6]},{back:R,front:A,CW:$,end:ie}}function re(){u&&a().stage.scene.remove(u),u=new yn,a().stage.scene.add(u),f=[],x={};for(let rt of Object.values(v))rt.dispose();v={},m={},d=[];let R=te(),A=new Zt,k=Math.round((R.end-7.5)/.3);A.paint("plank",O.pale);for(let rt=0;rt<k;rt++)A.box(0,fi-.07,7.52+(rt+.5)*(R.end-7.52)/k,R.CW,.07,(R.end-7.52)/k-.012,{bevel:.012});cn(A,0,0,7.56,R.CW-.1,fi-.07,.05,12,O.timber),A.paint("cloth",O.red).sheet((rt,zt)=>[(rt-.5)*(R.CW-.4),fi-.02-zt*.55,7.5-.014*Math.sin(rt*60)],24,3,{});let $=R.CW/2+.1;A.paint("plank",O.dark);for(let rt of[-1,1])A.box(rt*$,0,7.6,.1,3.5,.1,{bevel:.012});A.box(0,3.42,7.6,R.CW+.4,.08,.08,{bevel:.012}),A.place(0,0,7.62,()=>Wr(A,R.CW+.3,.3,3.56,...[[O.emerald,O.cream],[O.red,O.cream],[O.gold,O.cream],[O.teal,O.gold]][r.have.cloth||0],{drop:.12,front:.12,stripes:p?15:9}));for(let rt of[-1,1])Dn(A,rt*($-.02),2.35,7.82,1.05);A.paint("brass",O.iron,{metal:.8});for(let rt of[-1,1])A.rope([[rt*$,3.05,7.6],[rt*($-.02),3.06,7.74],[rt*($-.02),2.93,7.82]],.014,5);let at=p?-4.3:-2.55;A.place(at,0,6.75,()=>{Bi(A,0,0,1.5,.1);let rt=new Zt;Kt.dates.make(rt),A.add(rt,0,.42,0,{k:1.2})}),q(A.geometry(),0,0,0);for(let rt of R.back)if(rt.pan){let zt=go[rt.pan];q(it("pan "+rt.pan,zt.make),rt.x,fi,rt.z,rt.k);let ie=zt.spots(rt.i<0?l.pans[rt.pan].length:1);ie.forEach(([Ye,Nn],un)=>{let ei=rt.i<0?un:rt.i;x[`p:${rt.pan}:${ei}`]={x:rt.x+Ye*rt.k,y:fi+zt.top*rt.k,z:rt.z+Nn*rt.k,k:zt.k*rt.k*(rt.pan==="tawa"&&ie.length>2?.86:1),r:rt.pan==="karahi"?.46*rt.k:rt.pan==="grill"?.5*rt.k*Math.min(1,2/ie.length):.25*rt.k}})}else ct(rt);for(let rt of R.front)ct(rt);for(let rt of l.foods)if(Me[rt].pan){let zt=zi(it("in "+rt,P0[rt]).clone(),a().mat,4);zt.setColorAt(0,new Ut(1,1,1)),zt.castShadow=zt.receiveShadow=!0,u.add(zt),v[rt]=zt}g=q(it("goat",rt=>{let zt=xo();rt.add(zt)}),p?4.2:2.35,0,p?6.7:6.9,1.15),g.rotation.y=Math.PI*.86;let Q=R.CW/2;a().extra=[{x:-Q,y:2.55,z:7.85,power:1.25,reach:5.5},{x:Q,y:2.55,z:7.85,power:1.25,reach:5.5},{x:0,y:2.2,z:8.6,power:1.7,reach:5.5,glow:0,soft:!0}];let gt=Math.tan(I.fov*Math.PI/360)*(innerWidth/innerHeight),Wt=a().q.name!=="low"?F.items:F.items.filter(rt=>{let[zt,ie]=Kt[rt.id].size,Ye=rt.x+zt/2-De/2,Nn=rt.z+ie/2-Be/2;return Kt[rt.id].layer!=="top"&&Math.abs(Ye)<(I.from[2]-Nn)*gt+1.4+zt/2});a().arrange(Wt),a().town_west.visible=a().q.name!=="low",_t(),Ot()}function ct(R){q(it("station "+R.food,L0[R.food]),R.x,fi,R.z,R.k),f.push({id:"s:"+R.food,food:R.food,x:R.x,y:fi+(R.w>.92?.34:.12)*R.k,z:R.z,r:(R.w>.92?.42:.4)*R.k,k:R.k})}function _t(){let R=t("#spots");R.replaceChildren();let A=0;for(let k of f){let $=Me[k.food];k.key=++A,k.badge=e("i",{className:"badge"}),k.ring=e("i",{className:"ring"}),k.b=e("button",{className:"spot","aria-label":($.raw||$.name)+($.raw&&$.raw!==$.name?", for "+$.name:"")},k.ring,k.badge,e("b",{},e("kbd",{textContent:k.key}),$.raw||$.name)),k.b.addEventListener("pointerdown",at=>{at.preventDefault(),pt(k.id)}),k.b.addEventListener("click",at=>{at.detail===0&&pt(k.id)}),R.append(k.b)}for(let k in x){let $=x[k];$.ring=e("i",{className:"ring"}),$.b=e("button",{className:"spot pan","aria-label":"Pan"},$.ring,$.sign=e("i",{className:"sign"})),$.b.addEventListener("pointerdown",at=>{at.preventDefault(),pt(k)}),$.b.addEventListener("click",at=>{at.detail===0&&pt(k)}),R.append($.b)}}function Ot(){let R=a();R.fov=I.fov,R.up=0,R.resize(innerWidth,innerHeight),At(I.from,I.to),R.stage.cam.updateMatrixWorld();let A=(k,$,at,Q,gt,Wt)=>{let[rt,zt]=R.screen($,at,Q),[ie]=R.screen($+gt,at,Q),Ye=Math.max(Wt,(ie-rt)*innerWidth*2);k.style.cssText=`left:${(rt*innerWidth).toFixed(1)}px;top:${(zt*innerHeight).toFixed(1)}px;width:${Ye.toFixed(0)}px;height:${(Ye*.92).toFixed(0)}px`};for(let k of f)A(k.b,k.x,k.y,k.z,k.r,58);for(let k in x){let $=x[k];A($.b,$.x,$.y+.03,$.z,$.r,46)}}function At(R,A){let k=a(),$=k.stage.cam;$.position.set(...R),$.lookAt(...A),k.center={x:0,z:Math.min(5,A[2])},k.stage.focus=Math.hypot(R[1]-1.2,R[2]-7.2)}function jt(R,A,k,$){N=k,n.go("stall"),l=new uo({kind:A,day:R,speed:r.speed,have:r.have,comfort:r.free[0].length>5?jr(new Mn(r.free[0]).items):jr(new Mn(Vi(R)).items)*.6,seed:Date.now()%1e6,cooked:$}),c="intro",h=0,C=0,V="",o().clear(),o().park(),o().noor.visible=!1,M=new Map,_.forEach(gt=>gt.remove()),_=new Map,t("#bubbles").replaceChildren(),t("#stall").classList.remove("over"),t("#stall").classList.toggle("four",l.places>3),F=new Mn(vo(r.free[0].length>5?r.free[0]:Vi(R))),a().marks([]),n.biscuit(F),a().stage.blur=0,re(),Ct(),lt(),y=F.seats().filter(gt=>gt.item!==o().catSeat||gt.rug).map(gt=>({x:gt.x+.5-De/2,z:gt.z+.5-Be/2,y:gt.y-.02,face:Math.atan2(-(gt.x+.5-De/2)*.4,1)})).filter(gt=>Math.abs(gt.x)>1.8||gt.z<0);for(let gt=0;gt<14;gt++)y.push({x:(gt%2?1:-1)*(2.6+gt%7*.75),z:1.4-Math.floor(gt/7)*1.1,y:0,face:0});let at=o().add("salma",p?-4.3:-2.6,6.05,.5);if(at.stay=!0,r.have.cousin){let gt=o().add("bakr",p?3.35:2,7,Math.PI);gt.stay=!0}let Q=_i[A];D(Q.start,2.6,Q.name),i.drum(),n.voice(Q.start),n.show("#stall"),t("#skyName").textContent=Q.prayer,t("#sky").className=A,Ht(),o().show(),n.beds(),l.coming.slice(0,3).forEach((gt,Wt)=>X(gt,.3+Wt*.3))}let Ht=(R=l.coins)=>t("#coins b").textContent=r.coins+R;function fe(){c="outro",h=0,J=l.sky;let R=_i[l.kind];t("#stall").classList.add("over"),_.forEach(A=>A.remove()),_.clear(),D("",0);for(let[A,k]of M)A.state!=="seated"&&Gt(k,A,l.kind==="iftari");if(i.sizzle(0),i.bell(.12,0),n.caption(J<.93&&l.kind!=="iftari"&&!l.eid?R.early:R.end),l.kind==="iftari"){for(let A of o().list)if(!A.stay&&!A.sit){let k=y.shift();k&&ae(A,k)}}}let de=()=>a().q.name==="low",oe=R=>[(R-(l.places-1)/2)*(p?l.places>3?1.45:1.75:l.places>3?.98:1.24),6.85],Pe=R=>{let A=Math.floor(R/3),k=p?1.25:.95;return R<9?[(R%3-1)*k+(A%2?.42:-.3),5.55-A*1]:[-3.2-(R-9)*.7,3.5+R%2*.4]};function X(R,A){let k=R.special==="elder"?y0[R.look%2]:R.special==="muezzin"?"muezzin":R.as==="child"?["child","girl"][R.look%2]:R.as||yr[R.look%yr.length],$=R.look%3>0,at=o().add(k,A?R.look%5*.5-1:$?-9.6:9.9,A?5.2-A:3.5,0);return at.c=R,M.set(R,at),ge(at,...Pe(Math.min(9,l.line.length+(A?A*3-1:2))),Math.max(.6,A||R.at-l.t)),at}function ge(R,A,k,$,at){R.gx===A&&R.gz===k||(R.gx=A,R.gz=k,R.speed=se(Math.hypot(R.x-A,R.z-k)/Math.max(.35,$),1.3,4.2),R.sit=0,R.y=0,o().walk(R,[[A,k]],Q=>{Q.face=at?Q.face:0,at?.(Q)}))}let Vt=R=>{o().list=o().list.filter(A=>A!==R)};function ae(R,A){R.c&&(R.c.state="seated"),R.gx=void 0,R.speed=2,o().walk(R,[[se(A.x,-3,3),Math.max(A.z,2.6)],[A.x,A.z]],k=>{k.sit=1,k.x=A.x,k.z=A.z,k.y=A.y,k.face=A.face})}function Gt(R,A,k){M.delete(A);let $=!de()||o().list.length<24;if(k||$&&(l.kind==="iftari"&&A.done||A.done&&l.kind!=="sehri"&&y.length>6&&A.look%2)){let Q=y.shift();if(Q)return ae(R,Q)}let at=A.look%2?1:-1;R.speed=2.2,R.gx=void 0,o().walk(R,[[at*(p?3.1:2.3),5.9],[at*5,3.6],[at*10.4,3.5]],Vt)}function ye(R){let A=e("div",{className:"order"+(R.special?" "+R.special:""),role:"group","aria-label":"Order: "+R.want.map(k=>Me[k.food].name).join(", ")},e("div",{className:"foods"},...R.want.map(k=>{let $=e("span",{},St(k.food));return k.k=$,$})),e("i",{className:"lamp"},e("i")));return R.special==="gift"&&A.append(e("small",{textContent:bn.gift})),R.special==="muezzin"&&A.append(e("small",{textContent:bn.muezzin})),t("#bubbles").append(A),A.lamp=A.querySelector(".lamp i"),_.set(R,A),A}function Yt(R,A,k,$,at=""){let[Q,gt]=a().screen(R,A,k),Wt=e("div",{className:"pop "+at,textContent:$});Wt.style.left=Q*100+"%",Wt.style.top=gt*100+"%",t("#pops").append(Wt),setTimeout(()=>Wt.remove(),1300)}function D(R,A=1.4,k=""){let $=t("#shout");$.replaceChildren(...k?[e("strong",{textContent:k})]:[],R),$.classList.toggle("on",!!R),T=A}let E=R=>{if(R==="shelf")return Gi(et(0)[0],fi+.1,7.75);let A=x[R]||f.find(k=>k.id===R);return A?Gi(A.x,A.y+.1,A.z):Gi(0,1.2,8)},et=R=>[(p?2.82:1.62)-R*.4,fi,7.72];function ut(R,A,k,$,at=1.15){let Q=new _e(mt(R),a().mat);Q.castShadow=!0,Q.scale.setScalar(at),u.add(Q),d.push({m:Q,a:A,b:k,t:0,then:$})}let U=(R,A)=>{let k=l;setTimeout(()=>l===k&&R(),A)};function z(R){let{c:A}=R,k=A&&M.get(A);if(R.type==="come"&&(k||X(A,.8),A.special==="elder"&&st(A)),R.type==="step"){let $=k||X(A,.5);ge($,...oe(A.place),.85),ht(A)}if(R.type==="order"&&(ye(A),i.tap(),t("#status").textContent="Order: "+A.want.map($=>Me[$.food].name).join(", ")),R.type==="give"){let $=A.want.find(Q=>Q.food===R.food&&Q.done&&!Q.seen);$&&($.seen=!0);let at=oe(A.place);ut(R.food,E(R.from),Gi(at[0],1.18,at[1]+.32),()=>{$?.k?.classList.add("done"),i.plate()}),C=0}if(R.type==="happy"){A.done=!0;let $=oe(A.place),at=_.get(A);U(()=>{at?.classList.add("bye"),U(()=>at?.remove(),350)},260),_.delete(A),U(()=>{Yt($[0],1.95,$[1],A.special==="gift"?"♥":l.eid?"Eid Mubarak!":"+"+R.coins,A.special==="gift"?"heart":"coin"),A.special==="gift"?i.glad():i.coin(R.combo),Ht()},380),A.special==="gift"?(D(bn.giftThanks,2.6),n.quest("a-free-meal")):[3,6,10,15,20,25,30,40].includes(R.combo)?D(bn.quick(R.combo),1.3):wt(A.look)>.72&&Yt($[0],2.35,$[1],ih[A.look%ih.length],"words"),R.combo>=12&&n.quest("quick-hands"),U(()=>k&&Gt(k,A),420)}if(R.type==="miss"&&(_.get(A)?.remove(),_.delete(A),ht(A),k&&!R.late&&(M.delete(A),k.gx=void 0,k.speed=2,Yt(k.x,1.9,k.z,bn.miss,"words"),o().walk(k,[[p?-3.6:-2.1,5.9]],$=>{$.wait=1.2,o().walk($,[[-5,3.6],[-10.6,3.5]],Vt)}),i.no())),R.type==="low"&&(_.get(A)?.classList.add("low"),i.tone(330,.12,.05,{to:300})),R.type==="start"&&i.hiss(3200,.5,.35,.16),R.type==="flip"&&i.hiss(2600,.6,.25,.14),R.type==="ready"&&i.ding(R.flip?0:2),R.type==="pour"&&i.pour(Me[R.food].time*l.pour),R.type==="full"&&i.ding(1),R.type==="fill"&&i.pour(1.4),R.type==="empty"&&Yt(...Object.values(E(R.at)),bn.empty,"words"),R.type==="chop"&&i.chop(),R.type==="lift"&&i.hiss(4200,.5,.3,.12),R.type==="cousin"&&Yt(...Object.values(E(R.at)),bn.cousin,"words"),R.type==="burn"){let $=bn.burn[l.crispy%bn.burn.length];ut(R.food,E(R.at),Gi(g.position.x,.95,g.position.z+.3),()=>{w=1.6,i.bleat()},.9),D($,2.2)}R.type==="shelf"&&(C=0,i.plate()),R.type==="elder"&&(ht(A),D(bn.elderThanks,2),i.glad(),r.elders=(r.elders||0)+1,r.elders>=5&&n.quest("elders-first"),k&&(k.gx=void 0)),R.type==="end"&&fe()}function st(R){let A=e("button",{className:"tag",textContent:bn.elder});A.addEventListener("pointerdown",k=>{k.preventDefault(),pt("c:"+R.id)}),A.addEventListener("click",k=>k.detail===0&&pt("c:"+R.id)),t("#bubbles").append(A),R.tag=A}let ht=R=>{R.tag?.remove(),R.tag=null};function pt(R){if(i.wake(),c!=="run")return;let[A,k,$]=R.split(":");if(A==="p"&&!(l.pans[k][+$]?.state!=="cook"&&l.pans[k][+$])){let gt=l.pans[k].map((Wt,rt)=>[Wt&&Wt.state!=="cook"?Wt.t/Me[Wt.food].burn:-1,rt]).sort((Wt,rt)=>rt[0]-Wt[0])[0];gt[0]>=0&&(R=`p:${k}:${gt[1]}`)}let at=l.tap(R);C=0;let Q=x[R]?.b||f.find(gt=>gt.id===R)?.b;Q&&at&&at!=="no"&&at!=="full"&&(Q.classList.remove("hit"),Q.offsetWidth,Q.classList.add("hit")),(at==="pour"||at==="start")&&i.tap(),at==="full"&&(i.no(),D(bn.full,1.2)),at==="no"&&(i.no(),Q&&(Q.classList.remove("shake"),Q.offsetWidth,Q.classList.add("shake")),l.kind==="iftari"&&Math.random()<.3?D(bn.tasting[l.happy%2],1.6):D(bn.no,1.2)),bt()}let bt=()=>l.news().forEach(z);function lt(R=l.sky){let A=a();l.kind==="sehri"?A.setSky("night","dawn",ee(.12,1,R)):l.kind==="iftari"?A.setSky("day","sunset",ee(.05,1,R)):l.kind==="eid"?A.setSky("dawn","day",.45+.55*ee(0,1,R)):A.setSky("night","night",0)}function Ct(){let R=[];for(let A in x){let[,k,$]=A.split(":");l.pans[k][+$]&&R.push([x[A].x,x[A].y,x[A].z,.36,.75])}for(let A of f){let k=Me[A.food];Dt(A.food)&&R.push([A.x,A.y+.05,A.z,.5,.95]),A.food==="chai"&&R.push([A.x,A.y+.32,A.z,.26,.6])}a().warm=R}function Nt(){let R=l.day===1&&r.day===1?1.1:l.speed==="calm"?4:8,A=C>R?l.advise():"";if(A===V||(V=A,document.querySelectorAll(".tip").forEach(Wt=>Wt.classList.remove("tip")),!A))return;let[k,$,at]=A.split(":");if((k==="p"?x[A]?.b:k==="s"?f.find(Wt=>Wt.id===A)?.b:l.line.find(Wt=>Wt.id===+$)?.tag)?.classList.add("tip"),l.day>3)return;let gt=k==="c"?"elder":k==="p"?l.pans[$][+at]?.state==="flip"?"flip":"ready":$==="paratha"||$==="chai"?$:Me[$].how;(P[gt]=(P[gt]||0)+1)<3&&(D(sh[gt]||"",3.2),n.voice(sh[gt]))}function Xt(R){if(!l)return;h+=R;let A=a();if(T>0&&(T-=R)<=0&&t("#shout").classList.remove("on"),c==="intro"&&h>1.5&&(c="run",h=0),c==="run"&&(l.update(R),C+=R,bt(),c==="run"&&(Nt(),lt())),c!=="outro"){l.line.forEach((k,$)=>{let at=M.get(k);at&&ge(at,...Pe($),.8)});for(let k of l.coming){if(k.at-l.t>3.6)break;!M.has(k)&&o().list.length<(de()?24:34)&&X(k)}}for(let[k,$]of _){if(!M.get(k))continue;let[Q,gt]=A.screen(oe(k.place)[0],1.86,6.85);$.style.transform=`translate(calc(${(Q*innerWidth).toFixed(1)}px - 50%), calc(${(gt*innerHeight).toFixed(1)}px - 100%))`,$.lamp.style.transform=`scaleX(${se(k.lamp).toFixed(3)})`,k.lamp>.34&&$.classList.remove("low")}for(let k of l.line)if(k.tag){let $=M.get(k);if($){let[at,Q]=A.screen($.x,1.95,$.z);k.tag.style.transform=`translate(calc(${(at*innerWidth).toFixed(1)}px - 50%), calc(${(Q*innerHeight).toFixed(1)}px - 100%))`}}if(W(R),c==="run"){t("#sun").style.left=l.sky*100+"%";let k=l.total-l.happy-l.missed;t("#left").textContent=k,l.sky>.8&&!l.told&&!l.eid&&(l.told=!0,D(bn.almost(_i[l.kind].prayer),2),i.drum())}if(c==="outro"){h<1.35&&lt(Jt(J,1,ee(0,1.3,h)));let k=l.kind==="iftari"||l.eid?7:3.6,$=n.calm()?h>.3?1:0:ee(.2,k*.75,h);if(l.kind==="iftari"||l.eid){let Q=I.from.map((Wt,rt)=>Jt(Wt,p?[0,6.2,11.6][rt]:[0,8.6,14][rt],$)),gt=I.to.map((Wt,rt)=>Jt(Wt,p?[0,.6,.6][rt]:[0,0,1][rt],$));At(Q,gt),A.stage.focus=10,A.stage.blur=n.calm()?0:.7*$,l.kind==="iftari"&&h>1.3&&A.setSky("sunset","night",ee(1.3,5.4,h)*.8)}else At(I.from,I.to);h>k&&(c="done",t("#caption").classList.remove("on"),i.bed("people",.2),N?.(l))}else c!=="done"&&At(I.from,I.to)}let Rt=new Ut,he=new me,le=new We,Se=Gi(0,1,0);function W(R){let A=0,k={},$=a().time;for(let Q in x){let[,gt,Wt]=Q.split(":"),rt=l.pans[gt][+Wt],zt=x[Q];if(!rt){zt.is!==""&&(zt.is="",zt.b.className="spot pan",zt.b.setAttribute("aria-label","Empty pan"));continue}let ie=Me[rt.food],Ye=ie.cook.length,Nn=v[rt.food],un=k[rt.food]=(k[rt.food]??-1)+1,ei=rt.state==="cook"?rt.t/ie.cook[rt.side]:1,Ie=se((rt.side+ei)/Ye),pn=rt.state!=="cook"?rt.t/ie.burn:0;A++;let Ze=Ix[rt.food],Rn=ee(0,1,Ie),wn=1-.8*ee(.55,1,pn);Rt.setRGB(Jt(Ze[0],1,Rn)*wn,Jt(Ze[1],1,Rn)*wn,Jt(Ze[2],1,Rn)*wn);let G=rt.side&&rt.state==="cook"&&rt.t<.3?Math.sin(rt.t/.3*Math.PI):0,ot=gt==="karahi"?Math.sin($*9)*.008:0;Nn.setMatrixAt(un,he.compose(Gi(zt.x,zt.y+.01+G*.42+ot,zt.z),le.setFromAxisAngle(G?Gi(1,0,0):Se,G?rt.t/.3*Math.PI*2:+Wt*1.7),Gi(zt.k,zt.k,zt.k))),Nn.setColorAt(un,Rt);let dt="spot pan "+rt.state+(pn>.55?" hurry":"");if(zt.is!==dt){zt.is=dt;let It=zt.b.classList.contains("tip");zt.b.className=dt+(It?" tip":""),zt.b.setAttribute("aria-label",`${ie.name}: ${rt.state==="cook"?"cooking":rt.state==="flip"?"turn it":"ready"}`)}zt.ring.style.setProperty("--p",(rt.state==="cook"?rt.t/ie.cook[rt.side]:1-pn).toFixed(3))}for(let Q in v){let gt=v[Q];gt.count=(k[Q]??-1)+1,gt.instanceMatrix.needsUpdate=!0,gt.instanceColor&&(gt.instanceColor.needsUpdate=!0)}A!==W.n&&(W.n=A,i.sizzle(c==="run"?A:0),Ct());let at=new Map;for(let Q of f){let gt=Me[Q.food],Wt=0,rt="";if(gt.how==="pour"&&(l.cups[Q.food].forEach((ie,Ye)=>{at.set(Q.food+Ye,[Q.food,Q.x+.3*Q.k+Ye*.02,Q.z+(Ye?.26:.08)*Q.k,.95*Q.k]),ie.full?Wt=1:Wt=Math.max(Wt,ie.t)}),Q.b.classList.toggle("ready",l.cups[Q.food].some(ie=>ie.full))),gt.how==="pot"){let ie=l.pots[Q.food];Wt=ie.fill>0?1-ie.fill/gt.refill:0,rt=ie.fill>0?"":ie.plates||"!",Q.b.classList.toggle("empty",!ie.plates&&!ie.fill)}if(gt.how==="chop"&&(Wt=l.board[Q.food]/gt.taps),gt.batch){let ie=l.trays[Q.food];rt=ie||"",ie&&at.set(Q.food+"t",[Q.food,Q.x+.24*Q.k,Q.z-.2*Q.k,.95*Q.k]),Q.b.classList.toggle("ready",ie>0&&!!l.who(Q.food))}Q.was!==rt&&(Q.was=rt,Q.badge.textContent=rt),Q.ring.style.setProperty("--p",Wt.toFixed(3)),Q.b.classList.toggle("busy",Wt>0);let zt=l.speed==="calm"&&!!l.who(Q.food);Q.wanted!==zt&&Q.b.classList.toggle("wanted",Q.wanted=zt)}l.shelf.forEach((Q,gt)=>at.set("shelf"+gt,[Q.food,et(gt)[0],et(gt)[2],.9]));for(let Q in m)(!at.has(Q)||m[Q].food!==at.get(Q)[0])&&(u.remove(m[Q]),delete m[Q]);for(let[Q,[gt,Wt,rt,zt]]of at)m[Q]||(m[Q]=q(mt(gt),Wt,fi,rt,zt),m[Q].food=gt);for(let Q of[...d]){Q.t+=R/.36;let gt=Math.min(1,Q.t);Q.m.position.lerpVectors(Q.a,Q.b,gt),Q.m.position.y+=Math.sin(gt*Math.PI)*.55,Q.m.rotation.y=gt*3,gt>=1&&(u.remove(Q.m),d.splice(d.indexOf(Q),1),Q.then?.())}g&&(w=Math.max(0,w-R),g.rotation.x=w?Math.sin($*16)*.05:0,g.position.y=w?Math.abs(Math.sin($*9))*.05:0)}return{start:jt,tick:Xt,tap:pt,get rush(){return l},get phase(){return c},icon:St,get order(){return f.map(R=>R.food)},get panOrder(){return Object.keys(x)},close(){u&&a()?.stage.scene.remove(u),u=null,l=null,c="",i.sizzle(0),t("#bubbles").replaceChildren(),t("#spots").replaceChildren(),_.clear(),M.clear(),a()&&(a().fov=0,a().warm=[],a().extra=null,a().town_west.visible=!0)},resize(){if(l&&u){let R=M;re(),M=R,Ct()}},key(R){let A=+R.key;if(A&&f[A-1])pt(f[A-1].id);else if(R.key===" "){let k=Object.keys(x).find($=>{let[,at,Q]=$.split(":"),gt=l.pans[at][+Q];return gt&&gt.state!=="cook"});k&&pt(k)}else return;R.preventDefault()},foods:(R,A)=>fo(R,A)}}var Mr=["chop","fry","fill","saffron","lid","wait","done"];var Qr=["chicken","yogurt","spices"];var ks=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),yo=class{constructor(){Object.assign(this,{step:"chop",out:[],t:0,edges:[-.94,.94],turned:0,last:null,spin:0,splashes:0,calm:1,inside:[],cup:1,heat:0,peeks:0}),this.rice=[];for(let t=0;t<160;t++){let e=t*2.39996,i=Math.sqrt((t+.5)/160)*.94;this.rice.push({x:Math.cos(e)*i,z:Math.sin(e)*i,gold:0})}}say(t,e={}){this.out.push({type:t,...e})}news(){let t=this.out;return this.out=[],t}go(t){this.step=t,this.last=null,this.spin=0,this.say("step",{step:t})}get slices(){return this.edges.length-1}cut(t){if(this.step!=="chop")return!1;let e=this.edges;t=ks(t,-.94+.07,.94-.07);let i=e.findIndex((r,a)=>a&&t<r);if(i<1&&(i=e.length-1),e[i]-e[i-1]<.14){let r=e.slice(1).map((a,o)=>[a-e[o],o]).sort((a,o)=>o[0]-a[0])[0];t=e[r[1]]+r[0]/2,i=r[1]+1}else t=ks(t,e[i-1]+.07,e[i]-.07);return e.splice(i,0,t),this.say("cut",{x:t,at:i}),this.slices>=7&&this.go("fry"),!0}get even(){let t=this.edges.slice(1).map((s,r)=>s-this.edges[r]),e=t.reduce((s,r)=>s+r,0)/t.length,i=t.reduce((s,r)=>s+Math.abs(r-e),0)/t.length/e;return ks(1.25-i*1.25)}stir(t,e,i){if(this.step!=="fry")return;if(t===null){this.last=null,this.spin=0;return}let s=Math.hypot(t,e),r=Math.atan2(e,t),a=this.last;if(this.last=s>.12?r:null,a===null||this.last===null||i<=0)return;let o=r-a;o>Math.PI&&(o-=Math.PI*2),o<-Math.PI&&(o+=Math.PI*2),this.spin=o/i;let l=Math.abs(this.spin)>12;this.turned+=Math.min(Math.abs(o),12*i)*(l?.55:1),this.calm=Math.min(1,this.calm+i*.8),l&&this.calm>=1&&(this.calm=0,this.splashes++,this.say("splash")),this.gold>=1&&(this.say("golden"),this.go("fill"))}get gold(){return ks(this.turned/(5*Math.PI*2))}may(t){return this.step==="fill"&&!this.inside.includes(t)&&(t!=="rice"||Qr.every(e=>this.inside.includes(e)))}add(t){return this.step!=="fill"||this.inside.includes(t)?!1:this.may(t)?(this.inside.push(t),this.say("add",{what:t}),t==="rice"&&this.go("saffron"),!0):(this.say("early",{what:t}),!1)}pour(t,e,i){if(this.step==="saffron"&&!(Math.hypot(t,e)>1.12)){this.cup=Math.max(0,this.cup-i/8.5);for(let s of this.rice){let r=Math.hypot(s.x-t,s.z-e);r<.36&&(s.gold=Math.min(1,s.gold+i*5.5*(1-r/.4)))}(this.cover>.94||!this.cup)&&(this.say("painted",{cover:this.cover}),this.go("lid"))}}get cover(){return this.rice.reduce((t,e)=>t+(e.gold>.35?1:0),0)/this.rice.length}close(){return this.step!=="lid"?!1:(this.go("wait"),!0)}get ready(){return this.step==="wait"&&this.heat>=1}lift(){return this.step!=="wait"?!1:this.ready?(this.go("done"),!0):(this.peeks++,this.peeks<4&&(this.heat=Math.max(0,this.heat-.12)),this.say("peek",{n:this.peeks}),!1)}update(t){this.t+=t,this.step==="wait"&&this.heat<1&&(this.heat+=t/7,this.heat>=1&&(this.heat=1,this.say("steam")))}get marks(){return{even:this.even,steady:ks(1-this.splashes*.14),golden:ks((this.cover-.3)/.6),patient:ks(1-this.peeks*.34)}}get stars(){let t=Object.values(this.marks),e=t.reduce((i,s)=>i+s,0)/t.length;return e>=.8?3:e>=.5?2:1}help(t=.1){if(this.step==="chop"){let e=this.edges,i=e.slice(1).map((a,o)=>[a-e[o],o]).sort((a,o)=>o[0]-a[0]||a[1]-o[1])[0],s=7-this.slices,r=Math.max(2,Math.round(i[0]/(2*.94/7)));return this.cut(e[i[1]]+i[0]/r)}if(this.step==="fry"){this.way=(this.way||0)+6.5*t;let e=[Math.cos(this.way)*.6,Math.sin(this.way)*.6];return this.stir(...e,t),e}if(this.step==="fill")return this.add([...Qr,"rice"].find(e=>this.may(e)));if(this.step==="saffron"){this.path=(this.path||0)+t/(8.5*.92);let e=Math.min(1,this.path),i=Math.sqrt(e)*17,s=Math.sqrt(e)*.84,r=[Math.cos(i)*s,Math.sin(i)*s];return this.pour(...r,t),r}return this.step==="lid"?this.close():this.step==="wait"?this.ready&&this.lift():!1}};var qe=(n,t,e)=>new Z(n,t,e),kn=n=>new Ut(n),ly=qe(0,1,0),Ce=.92,Et=qe(0,Ce+.17,8.3),Ve=.585,di=Et.y+.17,hn=Et.y+.3,be=qe(-1.55,Ce+.05,8.62),Xn=.29,Px=.235,_o=[...Qr,"rice"],N0={chicken:[-.81,9.42],yogurt:[-.27,9.5],spices:[.27,9.5],rice:[.81,9.42]},F0=qe(1.02,Ce,8.95),br=n=>.115*(1-n*n)+.012*Math.sin(n*9),dh=(n,t,e,i,s)=>{let[r,a,o]=t,l=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],c=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],h=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],u=e[0],p=h[0]*u[0]+h[1]*u[1]+h[2]*u[2]>0,f=t.map((x,v)=>n.put(...x,...e[v],...i[v],1,-1,s?.[v]));p?n.tri(...f):n.tri(f[0],f[2],f[1])},O0=(n,t,e,i,s)=>{let r=(a,...o)=>a&&o.map(l=>a[l]);dh(n,r(t,0,1,2),r(e,0,1,2),r(i,0,1,2),r(s,0,1,2)),dh(n,r(t,0,2,3),r(e,0,2,3),r(i,0,2,3),r(s,0,2,3))};function Lx(n,t){let e=new Zt,i=Math.max(2,Math.round((t-n)*9)),s=Zt.detail<1?12:30,r=(n+t)/2,a=d=>Px*Math.pow(Math.max(0,1-d*d),.6)+.004,o=kn("#e3d6a2"),l=kn("#f4ecca"),c=kn("#dfe2ac"),h=kn("#8e6230");e.paint("smooth","#f4ecca",{rough:.2});let u=(d,M)=>{let y=Math.PI*M/s,_=a(d);return[(d-r)*Xn,Math.sin(y)*_,Math.cos(y)*_]},p=(d,M)=>{let y=Math.PI*M/s;return[d*.9,Math.sin(y),Math.cos(y)]},f=(d,M)=>{let y=(M%3?l:o).clone().lerp(c,ee(.35,.85,Math.abs(d))*.75),_=Math.abs(d);return _>.88?y.lerp(h,se((_-.88)*14)):y};for(let d=0;d<i;d++)for(let M=0;M<s;M++){let y=Jt(n,t,d/i),_=Jt(n,t,(d+1)/i),C=[[y,M],[_,M],[_,M+1],[y,M+1]];O0(e,C.map(T=>u(...T)),C.map(T=>p(...T)),C.map(([T,P])=>[T*Xn,P*.05]),C.map(T=>f(...T)))}let x=6,v=kn("#fffbe9"),m=kn("#c3cb86");for(let[d,M]of[[n,-1],[t,1]])for(let y=0;y<x;y++)for(let _=0;_<s;_++){let C=a(d),T=[[y/x,_],[(y+.8)/x,_],[(y+.8)/x,_+1],[y/x,_+1]],P=[[(y+.8)/x,_],[(y+1)/x,_],[(y+1)/x,_+1],[(y+.8)/x,_+1]],F=([b,g])=>[(d-r)*Xn,Math.sin(Math.PI*g/s)*C*b,Math.cos(Math.PI*g/s)*C*b];for(let[b,g]of[[T,v],[P,m]])O0(e,b.map(F),b.map(()=>[M,.15,0]),b.map(([w,I])=>[w*.3,I*.05]),b.map(()=>g))}return e.geometry()}var Dx=n=>{n.paint("brass","#f0a878",{metal:.8,rough:.34}).turn(0,0,0,[[.46,0],[.62,.035],[.69,.13],[.695,.24],[.66,.33],[.72,.4],[.73,.415],[.69,.415],[.63,.335]],44),n.paint("brass","#efe4c8",{metal:.7,rough:.4}).turn(0,0,0,[[.645,.36],[.62,.3],[.63,.16],[.58,.07],[0,.05]],40),n.paint("brass","#e0a052",{metal:1,rough:.22});for(let t=0;t<28;t++){let e=t/28*$t;n.place(Math.cos(e)*.695,.215,Math.sin(e)*.695,()=>n.plate(0,0,0,t%2?[[.03,0],[0,.018],[-.03,0],[0,-.018]]:[[.016,0],[0,.03],[-.016,0],[0,-.03]],.004),{rx:Math.PI/2,ry:Math.PI/2-e})}for(let t of[-1,1])n.rope([[t*.68,.25,-.1],[t*.8,.3,-.09],[t*.85,.32,0],[t*.8,.3,.09],[t*.68,.25,.1]],.02,8)},kx=n=>{n.paint("brass","#f0a878",{metal:.8,rough:.34}).turn(0,0,0,[[.71,0],[.745,.012],[.735,.04],[.64,.09],[.45,.155],[.2,.2],[0,.21]],44),n.paint("brass","#e0a052",{metal:1,rough:.2}).turn(0,.2,0,[[.07,0],[.04,.03],[.055,.06],[.075,.09],[.05,.125],[.014,.14],[.022,.16],[0,.18]],18);for(let t=0;t<12;t++){let e=t/12*$t;n.place(Math.cos(e)*.6,.106,Math.sin(e)*.6,()=>n.plate(0,0,0,[[.05,0],[0,.026],[-.05,0],[0,-.026]],.004),{ry:-e,rz:-.36})}for(let t=0;t<26;t++){let e=t*2.4,i=.19+.17*wt(t),s=.2-i*i*.34;t%2?n.paint("smooth","#ff6a1e",{glow:3.4,rough:.9}):n.paint("earth","#3a2c25"),n.box(Math.cos(e)*i,s-.012,Math.sin(e)*i,.058,.044,.05,{ry:t,rx:wt(t,2)*.5,bevel:.012})}},Ux=n=>{n.paint("brass","#c9923c",{metal:1,rough:.28}).turn(0,0,0,[[.33,0],[.35,.02],[.35,.12],[.335,.12],[.33,.03],[0,.025]],30);let t=["#c22f1a","#e0a31e","#8a5a2c","#b98b3e","#5f3a1e","#d8682a","#7a8a3a"];for(let e=0;e<7;e++){let i=e/6*$t,s=e<6?Math.cos(i)*.215:0,r=e<6?Math.sin(i)*.215:0;n.paint("brass","#d6c9a8",{metal:.9,rough:.35}).turn(s,.03,r,[[.075,0],[.098,.07],[.09,.07]],14),n.paint("pile",t[e],{rough:.95}).turn(s,.03,r,[[.09,.05],[.05,.078],[0,.092]],14)}},Nx=n=>{n.paint("brass","#dfe5e3",{metal:1,rough:.2});let t=[[0,0,-.42],[0,0,.12],[0,.13,.12],[0,.13,-.2],[0,.06,-.36]],e=.008;for(let i of[-1,1])for(let s=1;s<4;s++)dh(n,[t[0],t[s],t[s+1]].map(r=>[i*(r[1]?e:.001),r[1],r[2]]),[0,1,2].map(()=>[i,.1,0]),[[0,0],[.1,0],[.1,.1]]);n.box(0,.128,-.04,e*2,.008,.33,{bevel:0}),n.paint("plank",O.dark).box(0,.05,.25,.04,.07,.27,{bevel:.012}),n.paint("brass",O.brass,{metal:1});for(let i of[.17,.25,.33])n.box(0,.075,i,.046,.018,.018,{bevel:0})},Fx={chicken:n=>{for(let t=0;t<6;t++)ph(n,Math.cos(t*1.05)*.055,.14+t%2*.06,Math.sin(t*1.05)*.055,{ry:-t*1.05,rz:.2,k:.98,meat:t%2?"#edbd9f":"#e5aa8a"});He(n,.02,.27,.02,1.8,1),He(n,0,.27,0,1.6,3)},yogurt:n=>{en(n,.2,.12,"#fdf8ea",.35),n.paint("skin","#fffdf4",{rough:.35}).rope(Array.from({length:12},(t,e)=>{let i=e*.8,s=.13-e*.01;return[Math.cos(i)*s,.137+e*.002,Math.sin(i)*s]}),.016,5)},spices:n=>{let t=["#c22f1a","#e0a31e","#8a5a2c","#d8682a"];for(let e=0;e<4;e++){let i=e/4*$t+.4;n.paint("pile",t[e],{rough:.95}).turn(Math.cos(i)*.085,.09,Math.sin(i)*.085,[[.1,0],[.055,.055],[0,.085]],14)}n.paint("skin","#5a2f16");for(let e=0;e<3;e++)n.rope([[-.06+e*.05,.17,-.05],[-.02+e*.05,.18,.06]],.011,5)},rice:n=>{en(n,.235,.13,"#fff6e2",.6),n.paint("smooth","#fffaf0",{rough:.45});for(let t=0;t<90;t++){let e=t*2.4,i=Math.sqrt((t+.4)/90)*.21;n.box(Math.cos(e)*i,.133+.03*(1-i*i/.05),Math.sin(e)*i,.036,.009,.01,{ry:t*1.7,rz:(wt(t)-.5)*.7,bevel:0})}}},ph=(n,t,e,i,{k:s=1,ry:r=0,rz:a=0,meat:o="#e9b394"}={})=>n.place(t,e,i,()=>{n.place(.03,0,0,()=>{n.paint("skin",o,{rough:.4}).turn(0,0,0,[[0,-.12],[.056,-.105],[.084,-.055],[.08,0],[.052,.06],[.026,.1],[.017,.112]],14),n.paint("smooth","#fbf3de",{rough:.4}).turn(0,0,0,[[.014,.1],[.013,.16],[.026,.172],[.024,.194],[0,.202]],8)},{rz:-Math.PI/2})},{k:s,ry:r,rz:a}),Ox={chicken:["#2a6f7b",.23],yogurt:[O.cream,.23],spices:["#b9693c",.21],rice:["#1d7f5d",.27]};function z0(n){let{$:t,el:e,sound:i}=n,s=()=>n.world,r=()=>n.people,a=null,o=null,l=null,c=!1,h=0,u=0,p=0,f=0,x=null,v=null,m=null,d="",M=null,y=!1,_=0,C=0,T=0,P=0,F=0,b="",g=!1,w=[],I={},N={},V,J,tt,it,q,mt,St,Dt,te,re,ct=[],_t=[],Ot=new me,At=new We,jt=new dn,Ht=qe(0,0,0),fe=qe(1,1,1),de=new Ut,oe=()=>s().q.name==="low",Pe=()=>innerWidth<innerHeight,X=(G,ot)=>_t.push({t:G,act:ot}),ge=G=>{let ot=new Zt;return G(ot),ot.geometry()},Vt=(G,ot,dt=1)=>{let It=new _e(G,s().mat);return It.position.copy(ot),It.scale.setScalar(dt),It.castShadow=It.receiveShadow=!0,o.add(It),It},ae=(G,ot,dt=!0)=>{let It=zi(G,s().mat,ot);return It.setColorAt(0,de.set("#fff")),It.castShadow=dt&&!oe(),It.receiveShadow=!0,o.add(It),It};function Gt(G,ot,dt,It,ce,{rx:S=0,ry:H=0,rz:Y=0,k:K=1,kx:L=K,ky:B=K,kz:j=K,c:ft}={}){G.setMatrixAt(ot,Ot.compose(Ht.set(dt,It,ce),At.setFromEuler(jt.set(S,H,Y,"YXZ")),fe.set(L,B,j))),ft&&G.setColorAt(ot,ft)}let ye=(G,ot)=>{G.count=ot,G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0)};function Yt(){o=new yn,s().stage.scene.add(o),w=[],N={},I={},ct.length=_t.length=0,Vt(ge(L=>{L.paint("plank",O.pale);for(let B=0;B<9;B++)L.box(0,Ce-.07,7.52+(B+.5)*.3,6.4,.07,.288,{bevel:.012});cn(L,0,0,7.56,6.3,Ce-.07,.05,12,O.timber),L.paint("cloth",O.red).sheet((B,j)=>[(B-.5)*6,Ce-.02-j*.55,7.5-.014*Math.sin(B*60)],24,3,{}),L.paint("plank",O.dark);for(let B of[-1,1])L.box(B*3.3,0,7.6,.1,3.5,.1,{bevel:.012});for(let[B,j]of[[-2.05,7.82],[2.2,7.8]])Dn(L,B,Ce,j,1.15,{hang:!0});L.place(Et.x,Ce,Et.z,()=>{ui(L,.68,.17)}),L.place(1.32,Ce,7.92,()=>Ux(L)),L.paint("cloth",O.teal).sheet((B,j)=>[be.x+(B-.5)*1.5,Ce+.012+.006*Math.sin(B*23+j*9),be.z+.04+(j-.5)*.86],14,8,{two:!1}),L.paint("cloth",O.gold);for(let B of[-.36,.44])L.box(be.x,Ce+.014,be.z+B,1.5,.006,.035,{bevel:0});cn(L,be.x,Ce+.012,be.z,1.16,be.y-Ce-.012,.66,4,"#a87443"),L.place(-2.3,Ce,8.5,()=>{L.paint("wicker","#b98b4e").turn(0,0,0,[[.2,0],[.29,.06],[.31,.16],[.29,.165],[.24,.07]],22);for(let B=0;B<6;B++){let j=B*1.05;L.paint("skin",B%2?"#c98a3a":"#b87430",{rough:.32}).turn(Math.cos(j)*.14*(B?1:0),.13+(B?0:.09),Math.sin(j)*.14*(B?1:0),[[0,-.09],[.07,-.07],[.1,0],[.06,.065],[.016,.1],[.01,.14],[0,.145]],14)}}),L.place(be.x-.62,Ce+.13,be.z+.5,()=>{L.paint("skin","#c98a3a",{rough:.3}).turn(0,0,0,[[0,-.14],[.1,-.12],[.17,-.05],[.185,.01],[.178,.02]],24);for(let B=0;B<18;B++){let j=ft=>.178*(1-Math.floor(ft/2)/9-(ft%2?.085:0));L.paint("smooth",B%2?"#dfe0b0":"#fdf8e2",{rough:.2}).turn(0,.02+B*3e-4,0,[[j(B),0],[Math.max(.004,j(B+1)),2e-4]],26)}L.paint("smooth","#fffbe9",{rough:.2}).turn(0,.0245,0,[[.026,0],[0,.001]],12)},{rx:.5,rz:.3,k:.82}),L.paint("skin","#c98a3a",{rough:.35});for(let[B,j,ft]of[[-.44,-.2,.4],[-.5,.16,2],[.42,-.24,4]])L.place(be.x+B,be.y+.006,be.z+j,()=>L.sheet((Pt,Lt)=>[(Pt-.5)*.15,.035*Math.sin(Pt*Math.PI)*Math.sin(Lt*Math.PI),(Lt-.5)*.11*Math.sin(Pt*2.6+.3)],6,5,{}),{ry:ft});L.place(2.25,Ce,8.65,()=>{L.paint("plaster",O.clay,{rough:.8}).turn(0,0,0,[[.1,0],[.16,.02],[.18,.19],[.2,.2],[.2,.24],[.17,.24]],16),L.paint("earth",O.soil).turn(0,0,0,[[.17,.2],[0,.21]],12);for(let B=0;B<34;B++){let j=B*2.4,ft=.17*Math.sqrt(B/34);He(L,Math.cos(j)*ft,.24+.17*(1-B/34)+.05*wt(B),Math.sin(j)*ft,1.9,j+1.57,B%3?"#4f8f3a":"#6fae4a")}}),L.place(-.98,Ce,7.86,()=>{L.paint("brass",O.brass,{metal:1,rough:.3}).turn(0,0,0,[[.1,0],[.12,.02],[.08,.05],[.13,.12],[.15,.24],[.16,.25],[.14,.25],[.11,.14]],18),L.rope([[-.02,.12,0],[.12,.36,.05],[.15,.42,.06]],B=>.026-.008*Math.sin(B*6),8)})}),qe(0,0,0)),Vt(ge(Dx),Et),I.lid=Vt(ge(kx),qe(1.86,Ce,8.72)),I.lid.rotation.y=.4,I.knife=Vt(ge(Nx),qe(be.x+.5,be.y+.02,be.z+.06)),I.knife.rotation.set(0,.25,Math.PI/2-.1),I.spoon=Vt(ge(L=>{L.paint("plank","#b98550").rope([[0,.03,0],[.12,.3,.13],[.27,.66,.3],[.4,.98,.46]],B=>.021-B*.004,8),L.place(0,.015,0,()=>L.turn(0,0,0,[[0,-.03],[.07,-.02],[.092,.012],[.07,.03],[0,.018]],14),{kx:.85,kz:1.25,ky:1,ry:.8})}),qe(1,Ce+.02,8.35)),I.spoon.visible=!1,I.cup=Vt(ge(L=>{L.paint("brass","#d6a24a",{metal:1,rough:.22}).turn(0,0,0,[[.06,0],[.09,.03],[.1,.13],[.115,.16],[.095,.155],[.085,.05]],20),L.rope([[.095,.12,0],[.16,.12,0],[.16,.05,0],[.09,.05,0]],.012,6),L.paint("smooth","#ef9a1c",{rough:.12,glow:.12}).turn(0,0,0,[[.094,.13],[0,.132]],18),L.paint("skin","#c8391a");for(let B=0;B<9;B++)L.box(Math.cos(B*2.4)*.05,.133,Math.sin(B*2.4)*.05,.034,.004,.005,{ry:B*1.9,bevel:0})}),F0),D(-.94,.94);for(let L of _o){let[B,j]=Ox[L],ft=qe(N0[L][0],Ce,N0[L][1]),Pt=new yn;Pt.position.copy(ft),o.add(Pt);let Lt=new _e(ge(qt=>{Cn(qt,j,B,.62),qt.paint("plaster",B,{rough:.5,ao:.8}).turn(0,0,0,[[j*.84,j*.46],[j*.7,j*.2],[j*.45,j*.09],[0,j*.07]],20),qt.paint("smooth",B===O.cream?O.teal:O.gold,{rough:.3}).turn(0,0,0,[[j*1.004,j*.56],[j*1.012,j*.62],[j*.95,j*.625]],22)}),s().mat),Qt=new _e(ge(Fx[L]),s().mat);Lt.castShadow=Qt.castShadow=Lt.receiveShadow=Qt.receiveShadow=!0,Pt.add(Lt,Qt),N[L]={b:Pt,food:Qt,home:ft,t:-1,from:ft.clone(),full:!0,r:j}}tt=ae(ge(L=>L.paint("smooth","#ffffff",{rough:.12}).turn(0,0,0,[[.62,0],[.3,.004],[0,.005]],40)),1,!1);let G=oe()?30:54;V=ae(ge(L=>L.paint("skin","#fff9e6",{rough:.35}).rope(Array.from({length:9},(B,j)=>{let ft=j/8*3.6;return[Math.cos(ft)*.1,.012*Math.sin(ft*2),Math.sin(ft)*.085]}),B=>.0135*(.45+Math.sin(B*Math.PI)*.75),6)),G+18),V.list=Array.from({length:G},(L,B)=>({r:Math.sqrt((B+.5)/G)*.46,a:B*2.4,y:wt(B,2)*.035,ry:wt(B)*6,rx:(wt(B,5)-.5)*.7,rz:(wt(B,6)-.5)*.7,k:.8+wt(B,3)*.5,tone:wt(B,8)})),V.show=0,J=ae(ge(L=>ph(L,0,0,0)),7),J.list=Array.from({length:7},(L,B)=>({r:B>5?.03:.33+.05*(B%2),a:B*1.05+.3,ry:B>5?.9:-B*1.05+.6,k:.95+wt(B)*.2,t:-1})),J.on=!1,mt=ae(ge(L=>L.paint("skin","#ffffff",{rough:.5}).box(0,-.5,0,1,1,1,{bevel:.25})),130),St=ae(ge(L=>L.paint("smooth","#ff9d1e",{rough:.1,glow:.35}).turn(0,0,0,[[0,-.02],[.012,-.008],[.009,.01],[0,.03]],7)),22,!1);let ot=17,dt=44,It=new Zt,ce=kn("#fbf0d6");It.paint("skin","#fbf0d6",{rough:.72});for(let L=0;L<=ot;L++)for(let B=0;B<=dt;B++){let j=L/ot,ft=B/dt*$t,Pt=Math.cos(ft)*j,Lt=Math.sin(ft)*j,Qt=.23*j/Ve;It.put(Pt*Ve*1.02,br(j)+.006*Math.sin(ft*7+j*20)*j*(1-j),Lt*Ve*1.02,Qt*Math.cos(ft),1,Qt*Math.sin(ft),Pt*Ve,Lt*Ve,1,-1,ce)}for(let L=0;L<ot;L++)for(let B=0;B<dt;B++){let j=L*(dt+1)+B;It.tri(j,j+dt+2,j+dt+1),It.tri(j,j+1,j+dt+2)}it=Vt(It.geometry(),qe(Et.x,hn-.1,Et.z)),it.visible=!1,it.gold=new Float32Array((ot+1)*(dt+1)),it.places=Array.from({length:it.gold.length},(L,B)=>{let j=Math.floor(B/(dt+1)),ft=B%(dt+1)/dt*$t;return[Math.cos(ft)*j/ot,Math.sin(ft)*j/ot]});let S=oe()?340:s().q.name==="high"?1150:800;q=ae(ge(L=>L.paint("smooth","#ffffff",{rough:.42}).turn(0,0,0,[[0,-.034],[.0072,-.018],[.0082,.004],[.0052,.023],[0,.032]],6)),S,!1),q.list=Array.from({length:S},(L,B)=>{let j=Math.sqrt((B+.5)/S)*.97,ft=B*2.39996,Pt=Math.cos(ft)*j,Lt=Math.sin(ft)*j;return{x:Pt,z:Lt,y:br(j),at:wt(B,7)*1.5,rx:Math.PI/2+(wt(B)-.5)*.7,ry:wt(B,4)*6,gold:0,most:wt(B,11)<.24?.1:wt(B,11)<.55?.52:1,t:-1}}),q.on=!1,Dt=Vt(ge(L=>L.paint("skin","#ecd9b0",{rough:.8}).rope(Array.from({length:49},(B,j)=>{let ft=j/48*$t;return[Math.cos(ft)*.725,.007*Math.sin(ft*11),Math.sin(ft)*.725]}),.03,7)),qe(Et.x,Et.y+.418,Et.z)),Dt.visible=!1,te=Vt(ge(L=>{for(let B=0;B<5;B++){let j=B*1.257+.5,ft=.27;ph(L,Math.cos(j)*ft,br(ft/Ve)+.035,Math.sin(j)*ft,{ry:-j+.35,rz:-.14,k:1.12,meat:B%2?"#a86430":"#b87236"})}for(let B=0;B<16;B++){let j=B*2.4+1,ft=.1+.34*wt(B,2);He(L,Math.cos(j)*ft,br(ft/Ve)+.035,Math.sin(j)*ft,1.7,j,B%3?"#4f8f3a":"#77b04c")}for(let B=0;B<3;B++){let j=B*2.1+1.9,ft=.45;L.paint("smooth","#f7dc5a",{rough:.3}).place(Math.cos(j)*ft,br(ft/Ve)+.05,Math.sin(j)*ft,()=>L.turn(0,0,0,[[.055,-.008],[.058,0],[.055,.008],[.046,.009],[0,.009]],14),{rx:.5,ry:j})}}),qe(Et.x,hn,Et.z)),te.visible=!1;let H=Vt(xo().geometry(),qe(2.55,0,6.75),1.15);H.rotation.y=Math.PI*.9,I.goat=H,re={x:0,y:2.1,z:9.1,power:1.5,reach:5,glow:0,soft:!0},s().extra=[{x:-2.05,y:Ce+.24,z:7.82,power:.75,reach:4.4},{x:2.2,y:Ce+.24,z:7.8,power:.75,reach:4.4},{x:0,y:Ce+.5,z:8.3,power:.55,reach:2.4,glow:0,soft:!0},re];let Y=new Mn(vo(n.S.free[0].length>5?n.S.free[0]:Vi(Math.max(6,n.S.day))));n.biscuit(Y),s().arrange(Y.items.filter(L=>{let[B]=Kt[L.id].size,j=L.x+B/2-De/2;return!(["over","stand"].includes(Kt[L.id].layer)&&Kt[L.id].lamps.length&&Math.abs(j)<1.3+B/2&&L.z>2)})),r().clear(),r().park(),r().noor.visible=!1;let K=[["child",-1.62,6.8,.4],["girl",1.6,6.72,-.35],["salma",-3.1,6.3,.6]];for(let[L,B,j,ft]of K)r().add(L,B,j,ft).stay=!0;Y.seats().filter(L=>L.item!==r().catSeat).slice(0,7).forEach((L,B)=>{let j=r().add(yr[(B*3+1)%yr.length],L.x+.5-De/2,L.z+.5-Be/2,0);j.stay=!0,j.sit=1,j.y=L.y-.02}),r().show()}function D(G,ot,dt=(G+ot)/2*Xn){let It=Vt(Lx(G,ot),qe(be.x+dt,be.y,be.z)),ce={a:G,b:ot,m:It,x:dt};return w.push(ce),w.sort((S,H)=>S.a-H.a),ce}function E(G){let ot=Pe(),dt={chop:[be.x,Ce+.12,be.z+.02,1.5,1.05,47,-5],fry:[0,Et.y+.24,Et.z+.04,1.7,1.3,46,0],fill:[0,Et.y+.12,8.8,2.25,1.75,45,0],saffron:[0,hn+.05,Et.z+.02,1.62,1.28,52,0],lid:ot?[0,Et.y+.1,8.8,1.8,2.2,44,0]:[.86,Et.y+.12,8.55,3.4,1.7,38,6],wait:[0,Et.y+.42,Et.z,1.95,1.25,17,0],done:[0,hn+.06,Et.z,1.6,1.2,38,-10]}[G],[It,ce,S,H,Y,K,L]=dt,B=innerWidth/innerHeight,j=Math.tan(et*Math.PI/360),ft=Math.max(Y/2/j,H/2/(j*B))+.45,Pt=K*Math.PI/180,Lt=L*Math.PI/180;return{x:It,y:ce,z:S,d:ft,p:Pt,r:Lt}}let et=38;function ut(G){v!==a.step&&(v=a.step);let ot=E(v);a.step==="done"&&!n.calm()&&(ot.r+=Math.sin(h*.25)*.14,ot.d*=1-.07*ee(0,3,u)),x||(x={...ot});let dt=n.calm()?1:1-Math.exp(-G*3.4);for(let Y in ot)x[Y]+=(ot[Y]-x[Y])*dt;let It=s(),ce=It.stage.cam,S=Math.cos(x.p)*x.d,H=P>0&&!n.calm()?Math.sin(h*70)*.006*P:0;ce.position.set(x.x+Math.sin(x.r)*S+H,x.y+Math.sin(x.p)*x.d,x.z+Math.cos(x.r)*S),ce.lookAt(x.x+H,x.y,x.z),It.center={x:0,z:6},It.stage.focus=x.d,It.stage.blur=n.calm()?0:.5}let U=(G,ot,dt)=>s().pick(G/innerWidth,ot/innerHeight,dt),z=(G,ot=di)=>{let dt=G&&U(G.x,G.y,ot);return dt?[(dt[0]-Et.x)/Ve,(dt[1]-Et.z)/Ve]:[9,9]};function st(G){if(i.wake(),!(p>0||c)){if(m={x:G.clientX,y:G.clientY},M={...m,t:h},f=0,g=!0,t("#touch").setPointerCapture?.(G.pointerId),a.step==="fill"){let ot=_o.filter(dt=>N[dt].full&&N[dt].t<0).map(dt=>{let[It,ce]=s().screen(N[dt].home.x,Ce+.12,N[dt].home.z),[S]=s().screen(N[dt].home.x+.27,Ce+.12,N[dt].home.z);return[dt,Math.hypot(It*innerWidth-G.clientX,ce*innerHeight-G.clientY),Math.max(44,(S-It)*innerWidth*1.25)]}).filter(([,dt,It])=>dt<It).sort((dt,It)=>dt[1]-It[1])[0];ot&&(d=ot[0],i.tap())}a.step==="lid"&&(d="lid")}}function ht(G){g&&(m={x:G.clientX,y:G.clientY},f=0,a.step==="chop"&&M&&!M.used&&Math.abs(m.y-M.y)>innerHeight*.07&&bt((m.x+M.x)/2,(m.y+M.y)/2),a.step==="wait"&&M&&!M.used&&M.y-m.y>innerHeight*.09&&(M.used=!0,a.lift(),Nt()))}function pt(){if(!g)return;g=!1;let G=M&&Math.hypot(m.x-M.x,m.y-M.y)<14;if(a.step==="chop"&&M&&!M.used&&G&&bt(m.x,m.y),a.step==="fry"&&a.stir(null),a.step==="wait"&&G&&a.ready?a.lift():a.step==="wait"&&G&&lt(Ae.wait.tap,2),d&&d!=="lid"){let[ot,dt]=z(m,Et.y+.4),It=d;(G||Math.hypot(ot,dt)<1.5)&&(a.add(It)||(N[It].wob=.5))}if(d==="lid"&&a.step==="lid"){let[ot,dt]=z(m,Et.y+.42);(G||Math.hypot(ot,dt)<1.1)&&a.close()}d="",M=null,a.step!=="saffron"&&(m=null),Nt()}function bt(G,ot){if(p>0)return;M&&(M.used=!0);let dt=U(G,ot,be.y+.12);if(!dt)return;let It=dt[0]-be.x,ce=w.find(S=>Math.abs(It-S.x)<(S.b-S.a)/2*Xn+.02)||Math.abs(It)<Xn+.2&&w.slice().sort((S,H)=>Math.abs(S.x-It)-Math.abs(H.x-It))[0];ce&&(a.cut((ce.a+ce.b)/2+(It-ce.x)/Xn),Nt())}function lt(G,ot=0){let dt=t("#cookText span");dt.textContent=G,t("#status").textContent=G,n.voice(G),C=ot}function Ct(){let G=Ae[a.step];if(!G)return;t("#cookText strong").textContent=G.title,lt(G.text),t("#cookSteps").replaceChildren(...Mr.slice(0,6).map((dt,It)=>{let ce=Mr.indexOf(a.step);return e("li",{className:It<ce?"on":It===ce?"now":""})})),t("#cookSteps").setAttribute("aria-label",Ae.of(Math.min(6,Mr.indexOf(a.step)+1),6));let ot={fry:Ae.golden,saffron:Ae.cup}[a.step];t("#cookBar").hidden=!ot,ot&&(t("#cookBar b").textContent=ot)}function Nt(){for(let G of a.news())Xt(G)}function Xt(G){if(G.type==="cut"){let ot=w.find(dt=>G.x>dt.a&&G.x<dt.b);if(!ot)return;o.remove(ot.m),ot.m.geometry.dispose(),w.splice(w.indexOf(ot),1),D(ot.a,G.x,ot.x-(ot.b-G.x)/2*Xn),D(G.x,ot.b,ot.x+(G.x-ot.a)/2*Xn),I.knife.cut=.24,I.knife.at=ot.x+(G.x-(ot.a+ot.b)/2)*Xn,i.chop(),a.slices===4&&lt(Ae.half,1.6)}if(G.type==="step"){u=0,f=0,_=0,g=!1,d="",M=null,t("#guide").classList.remove("on"),G.step==="fry"&&(p=1.7,X(.35,()=>w.forEach((dt,It)=>X(It*.07,()=>{dt.fly=0,dt.from=dt.m.position.clone(),i.tone(500+It*40,.05,.03)}))),X(1.05,()=>{i.hiss(3400,.5,.9,.22),Rt(14,"#f2c469")}),X(1.7,()=>I.spoon.visible=!0)),G.step==="fill"&&(p=.8,X(.5,()=>I.spoon.visible=!1)),G.step==="saffron"&&(p=2.6),G.step==="lid"&&(p=.7,i.glad()),G.step==="wait"&&(p=.9,I.lid.on=0,I.lid.from=I.lid.position.clone(),X(.55,()=>{Dt.visible=!0,i.tone(160,.25,.3,{to:90,type:"triangle"}),i.plate()})),G.step==="done"&&(t("#cookFoot").hidden=!0,p=99,I.lid.off=0,Dt.visible=!1,te.visible=!0,i.hiss(2200,.4,1.6,.3),X(.25,()=>i.glad()),X(.5,()=>Rt(26,"#f7d98a",!0)),X(3.6,()=>{c=!0,l?.(a)}));let ot={fry:.9,saffron:1.9,lid:.3}[G.step]||0;ot?X(ot,()=>Ct()):Ct()}if(G.type==="splash"&&(Rt(10,"#f2b84b"),i.hiss(4200,.6,.4,.2),P=.5,lt(Ae.fast,1.8)),G.type==="golden"&&(i.ding(2),Rt(8,"#ffd98a")),G.type==="add"){let ot=N[G.what];ot.t=0,ot.from=ot.b.position.clone(),ot.full=!1,G.what!=="rice"&&X(1.9,()=>{a.step==="fill"&&lt(Ae.left(Qr.filter(dt=>!a.inside.includes(dt)).length),0)})}G.type==="early"&&(i.no(),lt(Ae.early,2.4)),G.type==="painted"&&i.ding(1),G.type==="peek"&&(I.lid.peek=.7,i.hiss(3e3,.5,.35,.16),X(.45,()=>i.plate()),lt(Ae.peek[(G.n-1)%Ae.peek.length],2.6)),G.type==="steam"&&(i.hiss(5200,1.2,.9,.14),lt(Ae.ready),t("#cookText").classList.add("big"))}function Rt(G,ot,dt){let It=a.inside.includes("rice")?hn+.1:di;for(let ce=0;ce<G;ce++){let S=Math.random()*$t,H=Math.random()*.4;ct.push({from:qe(Et.x+Math.cos(S)*H,It,Et.z+Math.sin(S)*H),to:qe(Et.x+Math.cos(S)*(H+.18),It,Et.z+Math.sin(S)*(H+.18)),up:(dt?.5:.18)+Math.random()*.25,t:0,time:.5+Math.random()*.4,k:.014+Math.random()*.014,c:kn(ot)})}}let he={yogurt:["#fffaf0"],spices:["#c22f1a","#e0a31e","#8a5a2c","#d8682a"]},le=[1,1,1],Se=[.84,.42,.1],W=[.42,.16,.035],R=(G,ot,dt)=>de.setRGB(Jt(G[0],ot[0],dt),Jt(G[1],ot[1],dt),Jt(G[2],ot[2],dt)),A=kn("#d79a35"),k=kn("#ffffff"),$=kn("#fbf0d6"),at=kn("#f5ae24"),Q=kn("#e8761a"),gt=new Ut,Wt=(G,ot)=>G<.5?gt.copy(ot).lerp(at,G*2):gt.copy(at).lerp(Q,G*2-1),rt=0,zt=qe(.3,0,0),ie=0,Ye=0;function Nn(G){if(!a)return;h+=G,u+=G,p=Math.max(0,p-G),f+=G,P=Math.max(0,P-G*1.6);for(let nt of[..._t])(nt.t-=G)<=0&&(_t.splice(_t.indexOf(nt),1),nt.act());if(!a)return;C>0&&(C-=G)<=0&&Ae[a.step]&&!a.ready&&(t("#cookText span").textContent=Ae[a.step].text),a.update(G);let ot=null;if(y&&!p){f=0,F-=G;let nt=!["fry","saffron"].includes(a.step);if(!nt||F<=0){nt&&(F=.55);let xt=a.help(G);Array.isArray(xt)&&(ot=xt)}}else if(g&&m&&!p){if(a.step==="fry"){ot=z(m);let nt=Math.hypot(...ot);nt>.86&&(ot=ot.map(xt=>xt/nt*.86)),a.stir(...ot,G)}a.step==="saffron"&&(ot=z(m,hn+.06),a.pour(...ot,G))}if(Nt(),!a)return;let dt=a.step,It=s().time,ce=(w.length-1)/2;w.forEach((nt,xt)=>{if(nt.fly===void 0){let Ft=ee(2,6,w.length),ne=(nt.a+nt.b)/2*Xn+(xt-ce)*(.012+.046*Ft);nt.x+=(ne-nt.x)*Math.min(1,G*12),nt.m.position.set(be.x+nt.x,be.y,be.z),nt.lean=Jt(nt.lean||0,-((xt-ce)/Math.max(1,ce))*.62*Ft,Math.min(1,G*9)),nt.m.rotation.z=nt.lean,nt.m.position.y+=Math.abs(Math.sin(nt.lean))*((nt.b-nt.a)/2)*Xn}else{nt.fly+=G/.6;let Ft=Math.min(1,nt.fly);nt.m.position.lerpVectors(nt.from,Ht.set(Et.x+(wt(nt.a)-.5)*.5,di,Et.z+(wt(nt.b)-.5)*.5),Ft),nt.m.position.y+=Math.sin(Ft*Math.PI)*.75,nt.m.rotation.x+=G*5,nt.m.scale.setScalar(1-.35*Ft)}});for(let nt of w.filter(xt=>xt.fly>=1))o.remove(nt.m),nt.m.geometry.dispose(),w.splice(w.indexOf(nt),1);let S=I.knife;if(dt==="chop"){S.cut=Math.max(0,(S.cut||0)-G);let nt=g&&m?U(m.x,m.y,be.y+.2):null,xt=S.cut>0?S.at:nt?se(nt[0]-be.x,-.5,.5):S.at??.42,Ft=S.cut>0?Math.sin(S.cut/.24*Math.PI):0;S.at===void 0&&!nt||(S.position.lerp(Ht.set(be.x+xt,be.y+Jt(.3,.004,Ft),be.z+.04+.1*Ft),Math.min(1,G*(S.cut>0?40:16))),S.rotation.set(Jt(.24,0,Ft),0,0))}else u>.3&&(S.position.lerp(Ht.set(be.x+.1,be.y+.014,be.z+.16),Math.min(1,G*6)),S.rotation.set(0,Jt(S.rotation.y,1.2,Math.min(1,G*6)),Jt(S.rotation.z,Math.PI/2-.05,Math.min(1,G*6))));dt==="fry"&&ot?(rt+=(a.spin*.5-rt)*Math.min(1,G*5),zt.lerp(Ht.set(ot[0]*Ve,0,ot[1]*Ve),Math.min(1,G*18))):rt*=Math.exp(-G*1.6),I.spoon.visible&&(I.spoon.position.set(Et.x+zt.x,di+.012,Et.z+zt.z),I.spoon.rotation.y=-.1+zt.x*.25),T+=(a.gold-T)*Math.min(1,G*4);let H=Mr.indexOf(dt)>=1&&u+(dt==="fry"?0:9)>1.25;V.show=se(V.show+(H?G*2.4:0));let Y=se((a.inside.includes("yogurt")?.4:0)+(a.inside.includes("spices")?.6:0)),K=it.visible?Ve*(.4+.6*it.k)-.03:0,L=0;if(!it.visible||it.k<.95)for(let nt of V.list){if(nt.r<K)continue;nt.a+=rt*G*(1.25-nt.r)+Math.sin(It*5+nt.ry)*8e-4;let xt=Math.cos(nt.a)*nt.r,Ft=Math.sin(nt.a)*nt.r,ne=Math.hypot(xt-zt.x,Ft-zt.z),Tt=I.spoon.visible&&ne<.17?(.17-ne)*.5:0,ke=se(T*1.12-nt.tone*.12);R(le,Se,ee(0,.75,ke)),ke>.7&&de.lerp(gt.setRGB(...W),(ke-.7)*1.5),Y&&de.lerp(gt.setRGB(.62,.24,.07),Y*.7),Gt(V,L++,Et.x+xt+(xt-zt.x)*Tt*2,di+.012+nt.y+Tt*.3,Et.z+Ft+(Ft-zt.z)*Tt*2,{rx:nt.rx,ry:nt.ry-nt.a,rz:nt.rz,k:nt.k*V.show*(1-.18*T),c:de})}ye(V,V.show>0?L:0);let B=gt.copy(A);if(a.inside.includes("yogurt")&&B.lerp(de.set("#f3dcae"),.7),a.inside.includes("spices")&&B.lerp(de.set("#b8481a"),.88),(tt.now||=B.clone()).lerp(B,Math.min(1,G*1.4)),Gt(tt,0,Et.x,di-.02+(Y?.035*Y:0),Et.z,{c:tt.now}),ye(tt,1),H&&!it.visible&&Math.random()<G*(oe()?8:22)){let nt=Math.random()*$t,xt=Math.random()*.5;ct.push({bubble:!0,at:qe(Et.x+Math.cos(nt)*xt,di+(Y?.02:-.012),Et.z+Math.sin(nt)*xt),t:0,time:.35+Math.random()*.4,k:.018+Math.random()*.03,c:tt.now.clone().lerp(k,.18)})}for(let nt of _o){let xt=N[nt],Ft=xt.b;if(xt.wob=Math.max(0,(xt.wob||0)-G),xt.t<0){let Si=xt.home.x,gn=Ce,Xi=xt.home.z;if(d===nt&&m&&Math.hypot(m.x-M.x,m.y-M.y)>10){let Le=U(m.x,m.y,Ce+.62);Le&&(Si=se(Le[0],-1.4,1.4),Xi=se(Le[1],7.6,9.8),gn=Ce+.62)}Ft.position.lerp(Ht.set(Si,gn,Xi),Math.min(1,G*14)),Ft.rotation.z=xt.wob?Math.sin(xt.wob*40)*.12:0;continue}xt.t+=G;let ne=xt.home.x<0?-1:1,Tt=ee(0,.5,xt.t),ke=ee(.45,.8,xt.t)*(1-ee(1.75,2.1,xt.t)),xe=ee(1.85,2.5,xt.t),mn=Ht.set(Et.x+ne*.46,Et.y+.86,Et.z+.14);Ft.position.lerpVectors(xt.from,mn,Tt),Ft.position.y+=Math.sin(Tt*Math.PI)*.12,xe&&Ft.position.lerp(un.copy(xt.home),xe),Ft.rotation.z=ne*ke*1.95,xt.food.visible=xt.t<.72,xt.t>.7&&!xt.out&&(xt.out=!0,ei(nt,ne))}J.on&&(J.list.forEach((nt,xt)=>{nt.t+=G;let Ft=se((nt.t-xt*.06)/.42),ne=Math.cos(nt.a+rt*.1)*nt.r,Tt=Math.sin(nt.a)*nt.r,ke=Y;de.setRGB(1,1,1).lerp(gt.setRGB(.56,.23,.085),ke*ee(.3,2.2,nt.t)),Gt(J,xt,Et.x+Jt(J.side*.3,ne,Ft),Jt(Et.y+.85,di+.025,Ft*Ft)+Math.sin(It*3+xt)*.004,Et.z+Jt(.1,Tt,Ft),{ry:nt.ry+(1-Ft)*4,rx:(1-Ft)*3,k:Ft>0&&!(it.visible&&nt.r<Ve*(.4+.6*it.k)-.05)?nt.k:0,c:de})}),ye(J,it.visible&&it.k>.9?0:7)),q.on&&(q.t+=G,it.k=ee(.2,1.75,q.t),it.visible=it.k>0,it.position.y=hn-.13*(1-it.k),it.scale.set(.4+.6*it.k,.25+.75*it.k,.4+.6*it.k),(q.t<2.6||q.dirty)&&(q.dirty=!1,q.list.forEach((nt,xt)=>{let Ft=se((q.t-nt.at)/.34);if(de.copy(Wt(nt.gold,k)),Ft<=0)return Gt(q,xt,0,-9,0,{k:.001});Gt(q,xt,Et.x+Jt(.34,nt.x*Ve,Ft)+(1-Ft)*(wt(xt,3)-.5)*.1,Jt(Et.y+.82,it.position.y+nt.y*it.scale.y+.007,Ft*Ft),Et.z+Jt(.12,nt.z*Ve,Ft)+(1-Ft)*(wt(xt,9)-.5)*.1,{rx:nt.rx+(1-Ft)*5,ry:nt.ry,c:de})}),ye(q,q.list.length)));let j=I.cup,ft=dt==="saffron"&&ot&&!p&&Math.hypot(...ot)<1.12;if(ie=se(ie+(ft?G*7:-G*7)),dt==="saffron"&&!p){let nt=ot||(j.last||=[.5,.2]);j.last=[se(nt[0],-1.2,1.2),se(nt[1],-1.2,1.2)],j.position.lerp(Ht.set(Et.x+j.last[0]*Ve+.13,hn+.42+(1-ie)*.1,Et.z+j.last[1]*Ve-.02),Math.min(1,G*14)),j.rotation.z=ie*1.35,j.rotation.y=0}else dt!=="saffron"&&(j.position.lerp(F0,Math.min(1,G*6)),j.rotation.z*=Math.exp(-G*8));if(ft){let[nt,xt]=ot,Ft=(Tt,ke)=>{let xe=Math.hypot(Tt-nt,ke-xt);return xe<.38?G*6.6*(1-xe/.4):0},ne=it.geometry.attributes.color;it.places.forEach(([Tt,ke],xe)=>{let mn=Ft(Tt,ke);mn&&(it.gold[xe]=Math.min(.42+.3*wt(xe),it.gold[xe]+mn),Wt(it.gold[xe],$),ne.setXYZ(xe,gt.r,gt.g,gt.b))}),ne.needsUpdate=!0;for(let Tt of q.list){let ke=Ft(Tt.x,Tt.z);ke&&(Tt.gold=Math.min(Tt.most,Tt.gold+ke*(.6+wt(Tt.at)*.7)))}q.dirty=!0,F-=G,!y&&F<=0&&(F=.5,i.pour(.5))}let Pt=0;if(ie>.6&&ot)for(let nt=0;nt<20;nt++){let xt=(It*3.2+nt/20)%1,Ft=.012*(1+xt);Gt(St,Pt++,Et.x+ot[0]*Ve+Math.sin(nt*7)*Ft+.035*(1-xt),Jt(j.position.y+.02,hn+.05,xt*xt),Et.z+ot[1]*Ve+Math.cos(nt*5)*Ft,{k:1.1})}ye(St,Pt);let Lt=I.lid;if(dt==="lid"){let nt=Pe()?Ht.set(.1,Ce+.02,9.42):Ht.set(1.86,Ce,8.72);if(d==="lid"&&m&&Math.hypot(m.x-M.x,m.y-M.y)>10){let xt=U(m.x,m.y,Et.y+.7);xt&&nt.set(se(xt[0],-1.5,2.3),Et.y+.6,se(xt[1],7.6,9.8))}Lt.position.lerp(nt,Math.min(1,G*(p?4:14)))}if(Lt.on!==void 0&&dt==="wait"){Lt.on+=G;let nt=ee(0,.55,Lt.on);Lt.peek=Math.max(0,(Lt.peek||0)-G);let xt=Math.sin(se(Lt.peek/.7)*Math.PI),Ft=a.ready?Math.max(0,Math.sin(It*21))*.006*(.5+.5*Math.sin(It*3)):0;Lt.position.lerpVectors(Lt.from,Ht.set(Et.x,Et.y+.412,Et.z),nt),Lt.position.y+=Math.sin(nt*Math.PI)*.45+xt*.16+Ft,Lt.rotation.x=-xt*.22,Lt.rotation.z=Ft*2.4,Dt.scale.y=1-xt*.6}if(dt==="done"){Lt.off+=G;let nt=ee(0,1.15,Lt.off);Lt.position.set(Et.x+nt*2.1,Et.y+.42+Math.sin(nt*2.2)*1.05,Et.z-nt*.35),Lt.rotation.set(-nt*.5,.4,-nt*.55),Lt.visible=nt<.99,te.scale.setScalar(ee(.35,.95,u)*(1+.12*Math.sin(se((u-.4)/.7)*Math.PI)));let xt=0;if(u>.45)for(;xt<16;xt++){let Ft=xt*2.4+.6,ne=.06+.36*wt(xt,5),Tt=se((u-.5-xt*.035)/.4);R(Se,W,.5+wt(xt)*.45),Gt(V,xt,Et.x+Math.cos(Ft)*ne,Jt(hn+.9,hn+br(ne/Ve)+.035,Tt*Tt),Et.z+Math.sin(Ft)*ne,{ry:xt*2,rx:(wt(xt,2)-.5)*.6,k:Tt?.95:0,c:de})}ye(V,xt)}let Qt=0;for(let nt of[...ct]){nt.t+=G;let xt=nt.t/nt.time;if(xt>=1&&!nt.stay){ct.splice(ct.indexOf(nt),1);continue}if(xt<0||Qt>=130)continue;if(nt.bubble){let ke=Math.sin(xt*Math.PI)*nt.k;Gt(mt,Qt++,nt.at.x,nt.at.y,nt.at.z,{kx:ke,ky:ke*.7,kz:ke,c:nt.c});continue}let Ft=Math.min(1,xt);Ht.lerpVectors(nt.from,nt.to,(nt.drop,Ft));let ne=nt.drop?Jt(nt.from.y,nt.to.y,Ft*Ft):Ht.y+Math.sin(Ft*Math.PI)*nt.up,Tt=nt.k*(nt.spread?1+Ft*nt.spread:1);Gt(mt,Qt++,Ht.x,ne,Ht.z,{rx:xt*6,ry:xt*5,k:Tt,c:nt.c})}ye(mt,Qt);let qt=Mr.indexOf(dt),we=se((qt+Math.min(1,u/6))/5.2);T===void 0||(we<1?s().setSky("day","sunset",.45+.55*we):s().setSky("sunset","night",.32*ee(0,3,dt==="done"?u:0))),Ie(dt),ut(G),pn(),t("#cookBar i i").style.transform=`scaleX(${(dt==="fry"?a.gold:a.cup).toFixed(3)})`,t("#cookBar").classList.toggle("low",dt==="saffron"&&a.cup<.25),i.sizzle(c?.5:dt==="fry"&&u>1?1.6+Math.abs(rt)*.2:dt==="fill"?1.4:["saffron","lid"].includes(dt)?.6:dt==="wait"?.5+a.heat:0),a.ready&&Math.random()<G*1.4&&i.hiss(5200,1.2,.5,.06),I.goat.rotation.x=Math.sin(It*1.3)*.02,s().shade(!0)}let un=qe(0,0,0);function ei(G,ot){i.hiss(3e3,.5,.7,.22);let dt=()=>qe(Et.x+ot*.34+(Math.random()-.5)*.1,Et.y+.8,Et.z+.12+(Math.random()-.5)*.12),It=(ce=.5)=>{let S=Math.random()*$t,H=Math.sqrt(Math.random())*ce;return qe(Et.x+Math.cos(S)*H,di+.02,Et.z+Math.sin(S)*H)};G==="chicken"&&(J.on=!0,J.side=ot,J.list.forEach(ce=>ce.t=0),X(.35,()=>Rt(10,"#f2c469"))),G==="rice"&&(q.on=!0,q.t=0,i.pour(1.6));for(let[ce,S]of he[G]?Array.from({length:G==="spices"?60:22},(H,Y)=>[Y,kn(he[G][Y%he[G].length])]):[])ct.push({from:dt(),to:It(),drop:!0,t:-ce*(G==="spices"?.013:.03),time:.42,k:G==="spices"?.012+Math.random()*.012:.05+Math.random()*.03,spread:G==="yogurt"?.8:0,c:S})}function Ie(G){let ot=G==="wait"?a.ready?"ready":a.heat>.55?"soon":"shut":G==="done"?u<2.4?"burst":"done":["fry","fill"].includes(G)&&u+(G==="fill"?9:0)>1.3?"open":G;if(ot===b)return;b=ot,s().steam.material.uniforms.uSteam.value={ready:2,burst:1.5,soon:1.5}[ot]||1;let dt=Et.x,It=Et.z,ce=Et.y;s().warm={open:[[dt,di,It,.75,.85]],ready:[[dt-.6,ce+.4,It+.34,.95,1.5],[dt+.62,ce+.4,It+.3,.95,1.4],[dt+.08,ce+.4,It+.74,.8,1.05]],soon:[[dt+.62,ce+.4,It+.3,.45,.55]],burst:[[dt,hn,It,2.3,2.3],[dt-.3,hn+.05,It+.1,1.8,1.9],[dt+.35,hn,It+.05,1.8,2]],done:[[dt,hn,It,.95,1.15]],saffron:[[dt,hn,It,.6,.5]],lid:[[dt,hn,It,.7,.7]]}[ot]||[]}function pn(){let G=t("#guide"),ot=a.step,dt=_?3.2:1.6;if(!(f>dt&&!p&&!c&&ot!=="done"&&!(ot==="wait"&&!a.ready))){G.classList.remove("on");return}let ce=h*.62%1,S=(Y,K,L)=>s().screen(Y,K,L),H;if(ot==="chop"){let Y=w.slice().sort((L,B)=>B.b-B.a-(L.b-L.a))[0],K=be.x+Y.x+(Y.b-Y.a>.9?.25:0)*(Y.b-Y.a)*Xn*.5;H=S(K,be.y+.2,be.z+Jt(-.3,.32,ee(.1,.8,ce)))}if(ot==="fry"){let Y=h*4;H=S(Et.x+Math.cos(Y)*Ve*.6,di+.05,Et.z+Math.sin(Y)*Ve*.6)}if(ot==="fill"){let Y=_o.find(K=>a.may(K));if(Y){let K=ee(.15,.8,ce);H=S(Jt(N[Y].home.x,Et.x,K),Jt(Ce+.2,Et.y+.5,K),Jt(N[Y].home.z,Et.z,K))}}if(ot==="saffron"){let Y=h*2.6,K=.2+.6*(.5+.5*Math.sin(h*.7));H=S(Et.x+Math.cos(Y)*Ve*K,hn+.06,Et.z+Math.sin(Y)*Ve*K)}if(ot==="lid"){let Y=ee(.15,.8,ce),K=I.lid.position;H=S(Jt(K.x,Et.x,Y),Jt(Ce+.2,Et.y+.5,Y),Jt(K.z,Et.z,Y))}ot==="wait"&&(H=S(Et.x,Jt(Et.y+.5,Et.y+1.15,ee(.1,.8,ce)),Et.z)),H&&(G.style.transform=`translate(${(H[0]*innerWidth).toFixed(1)}px, ${(H[1]*innerHeight).toFixed(1)}px)`,G.style.opacity=["fry","saffron"].includes(ot)||Math.sin(se(ce*1.15)*Math.PI)>.2?1:0,G.classList.add("on"),f>dt+4&&(_=1))}let Ze=t("#touch");Ze.addEventListener("pointerdown",st),Ze.addEventListener("pointermove",ht),Ze.addEventListener("pointerup",pt),Ze.addEventListener("pointercancel",pt);let Rn=t("#cookHelp");Rn.textContent=Ae.help;let wn=G=>ot=>{ot.preventDefault?.(),i.wake(),y=G,F=0,!G&&a?.step==="fry"&&a.stir(null)};Rn.addEventListener("pointerdown",wn(!0));for(let G of["pointerup","pointerleave","pointercancel"])Rn.addEventListener(G,wn(!1));return Rn.addEventListener("contextmenu",G=>G.preventDefault()),addEventListener("blur",()=>y=!1),{start(G){n.go("kitchen"),l=G,a=new yo,c=!1,h=u=f=_=T=rt=ie=P=0,p=.5,x=v=null,m=M=null,g=y=!1,d="",b="-",zt.set(.3,0,.1);let ot=s();ot.fov=et,ot.up=0,ot.resize(innerWidth,innerHeight),Yt(),t("#cookText").classList.remove("big"),n.show("#kitchen"),ot.lift(-innerHeight*.05),t("#cookFoot").hidden=!1,i.bed("day",.5),i.bed("night",0),i.bed("people",.25),Ct(),ut(1)},tick:Nn,close(){if(!a)return;let G=s();G.stage.scene.remove(o),o.traverse(ot=>ot.geometry?.dispose()),o=null,a=null,_t.length=0,y=!1,i.sizzle(0),G.fov=0,G.warm=[],G.extra=null,G.stage.blur=0,G.steam.material.uniforms.uSteam.value=1},resize(){a&&(s().lift(-innerHeight*.05),x=null,ut(1))},key(G,ot){return G.key!==" "&&G.key!=="Enter"||G.target?.closest?.("button")&&G.target.id!=="cookHelp"?!1:(G.preventDefault(),(!ot||!G.repeat)&&wn(ot)(G),!0)},get dish(){return a},get over(){return c},get busy(){return p},set helping(G){y=G}}}var Mo=class{constructor(){this.on=!0,this.c=null,this.beds={}}wake(){if(this.on){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.c=new t}catch{return}this.out=this.c.createGain(),this.out.gain.value=.8,this.out.connect(this.c.destination);let e=this.c.sampleRate*2;this.noise=this.c.createBuffer(1,e,this.c.sampleRate);let i=this.noise.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1;for(let s in this.wanted||{})this.bed(s,this.wanted[s])}this.c.state==="suspended"&&!this.held&&this.c.resume()}}set(t){this.on=t,t?(this.wake(),this.held||this.c?.resume()):this.c?.suspend()}hold(t){this.held=t,this.c&&(t?this.c.suspend():this.on&&this.c.resume())}tone(t,e,i,{type:s="sine",to:r=t,at:a=0,soft:o=.004}={}){let l=this.c;if(!l||!this.on)return;let c=l.currentTime+a,h=l.createOscillator(),u=l.createGain();h.type=s,h.frequency.setValueAtTime(t,c),r!==t&&h.frequency.exponentialRampToValueAtTime(r,c+e),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(i,c+o),u.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(u).connect(this.out),h.start(c),h.stop(c+e+.05)}hiss(t,e,i,s,r=0){let a=this.c;if(!a||!this.on)return;let o=a.currentTime+r,l=a.createBufferSource(),c=a.createBiquadFilter(),h=a.createGain();l.buffer=this.noise,c.type="bandpass",c.frequency.value=t,c.Q.value=e,h.gain.setValueAtTime(s,o),h.gain.exponentialRampToValueAtTime(1e-4,o+i),l.connect(c).connect(h).connect(this.out),l.start(o,Math.random()),l.stop(o+i+.05)}tap(){this.tone(520,.06,.07,{to:420})}put(t){let e={walls:170,stalls:260,food:420,lights:640,plants:230}[t]||260;this.tone(e,.12,.2,{to:e*.62,type:"triangle"}),this.hiss(e*5,.8,.07,.16),t==="lights"&&this.bell(.09,1),t==="plants"&&this.hiss(3800,.6,.2,.05)}away(){this.tone(360,.13,.1,{to:540,type:"triangle"})}no(){this.tone(300,.14,.06,{to:280})}bell(t=.12,e=0){let i=[784,880,988,1175,1319][e%5];for(let[s,r,a]of[[1,1,1.5],[2.01,.4,.9],[2.98,.22,.6],[4.2,.1,.35]])this.tone(i*s,a,t*r,{soft:.003})}glad(){[0,2,3,4].forEach((t,e)=>setTimeout(()=>this.bell(.1,t),e*170))}plate(){this.tone(1650,.05,.05,{to:1500}),this.tone(620,.07,.07,{type:"triangle"})}ding(t=0){let e=[880,1175,1320][t];this.tone(e,.35,.09),this.tone(e*2,.2,.03)}coin(t=1){let e=1100*Math.pow(1.06,Math.min(10,t));this.tone(e,.08,.07,{type:"triangle"}),this.tone(e*1.5,.26,.07,{at:.07,type:"triangle"})}chop(){this.hiss(1400,1.2,.04,.3),this.tone(210,.05,.16,{to:120,type:"triangle"})}pour(t){if(!(!this.c||!this.on)){for(let i=0;i<t;i+=.045)this.tone(500+i/t*700+Math.random()*160,.05,.025,{at:i,to:900+i/t*700});this.hiss(2400,.7,t,.05)}}drum(){for(let[t,e,i]of[[0,110,.4],[.24,170,.2],[.36,170,.2],[.6,110,.4],[.84,170,.24]])this.tone(e,.2,i,{to:e*.55,at:t}),this.hiss(e*12,.8,.05,i*.3,t)}bleat(){let t=this.c;if(!t||!this.on)return;let e=t.currentTime,i=t.createOscillator(),s=t.createGain(),r=t.createOscillator(),a=t.createGain(),o=t.createBiquadFilter();i.type="sawtooth",i.frequency.setValueAtTime(430,e),i.frequency.linearRampToValueAtTime(350,e+.6),r.frequency.value=11,a.gain.value=45,r.connect(a).connect(i.frequency),o.type="bandpass",o.frequency.value=1100,o.Q.value=1.4,s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.13,e+.05),s.gain.exponentialRampToValueAtTime(1e-4,e+.62),i.connect(o).connect(s).connect(this.out),i.start(e),r.start(e),i.stop(e+.7),r.stop(e+.7);for(let l=0;l<4;l++)this.hiss(3e3,1,.05,.12,.75+l*.16)}sizzle(t){this.bed("pan",Math.min(1,t*.3))}hoof(){this.tone(190,.05,.16,{to:110,type:"triangle"}),this.hiss(900,1.5,.04,.12)}bed(t,e){(this.wanted||={})[t]=e;let i=this.c;if(!i)return;let s=this.beds[t];if(!s){if(!e)return;let r=i.createGain();r.gain.value=0,r.connect(this.out),s=this.beds[t]={g:r};let a=(o,l,c,h)=>{let u=i.createBufferSource(),p=i.createBiquadFilter(),f=i.createGain();return u.buffer=this.noise,u.loop=!0,p.type=o,p.frequency.value=l,p.Q.value=c,f.gain.value=h,u.connect(p).connect(f).connect(r),u.start(0,Math.random()),[p,f]};if(t==="water"&&(a("bandpass",1500,.5,.1),a("highpass",5200,.4,.025),s.beat=()=>this.tone(700+Math.random()*900,.05,.016*s.loud,{to:1700}),s.every=.16),t==="day"){let[o]=a("lowpass",420,.3,.05);s.beat=()=>{let l=2300+Math.random()*1500,c=2+(Math.random()*4|0);for(let h=0;h<c;h++)this.tone(l*(1+.12*Math.random()),.09,.018*s.loud,{to:l*1.25,at:h*.13})},s.every=3.4}if(t==="night"&&(a("lowpass",300,.3,.04),s.beat=()=>{for(let o=0;o<5;o++)this.tone(4300,.03,.009*s.loud,{at:o*.055,type:"triangle"})},s.every=.95),t==="pan"&&(a("bandpass",5200,.35,.085),a("bandpass",2600,.6,.03),s.beat=()=>this.hiss(4e3+Math.random()*3500,2,.03,.07*s.loud),s.every=.09),t==="people")for(let[o,l]of[[230,3],[430,3.5],[760,3]]){let[,c]=a("bandpass",o,l,.13),h=i.createOscillator(),u=i.createGain();h.frequency.value=1.7+Math.random()*2.2,u.gain.value=.07,h.connect(u).connect(c.gain),h.start()}}s.loud=e,s.g.gain.setTargetAtTime(e,i.currentTime,t==="pan"?.12:.9)}beat(t){if(!(!this.c||!this.on||this.held))for(let e in this.beds){let i=this.beds[e];!i.beat||!i.loud||(i.t=(i.t??1)-t,i.t<=0&&(i.t=i.every*(.5+Math.random()),i.beat()))}}};function B0(n){let t=window.speechSynthesis;if(!t)return;t.cancel();let e=new SpeechSynthesisUtterance(n.replace(/ﷺ/g,", peace be upon him,"));e.lang="en-US",e.rate=.92,t.speak(e)}var bo=()=>window.speechSynthesis?.cancel();var wo=class{constructor(t,e){this.name=t,this.works=!0,this.data=e;try{let i=localStorage.getItem(t);if(i){let s=JSON.parse(i);s&&typeof s=="object"&&(this.data={...e,...s,set:{...e.set,...s.set}})}localStorage.setItem(t,JSON.stringify(this.data))}catch{this.works=!1}}keep(){try{localStorage.setItem(this.name,JSON.stringify(this.data)),this.works=!0}catch{this.works=!1}return this.works}};var Ne=n=>document.querySelector(n),Mt=(n,t={},...e)=>{let i=Object.assign(document.createElement(n),t);for(let s in t)(s.includes("-")||s==="role")&&i.setAttribute(s,t[s]);return i.append(...e.filter(s=>s!=null)),i},Eo=new URLSearchParams(location.search),wr=window.NoorBridge||{completeQuest(){},busy(){},onMessage(){}},X0=new wo("noor-ramadan-bazaar",{v:2,day:1,step:0,stars:{},coins:0,have:{},speed:"busy",elders:0,quests:[],free:[[],[],[]],opened:!1,set:{sound:!0,voice:!1,calm:matchMedia("(prefers-reduced-motion: reduce)").matches,look:"auto",hour:0}}),Bt=X0.data,Fe=new Mo,zx=Ne("#view");Fe.on=Bt.set.sound;po[Bt.speed]||(Bt.speed="busy");var qn=null,vh=!1,H0,V0,Bx=["#front","#hud","#stall","#kitchen","#snap","#film"],vt={$:Ne,el:Mt,sound:Fe,S:Bt,mode:"front",world:null,people:null,calm:()=>Bt.set.calm,voice:n=>n&&Bt.set.voice&&B0(n),toast(n,t=!0){let e=Ne("#toast");e.textContent=n,e.classList.add("on"),Ne("#status").textContent=n,clearTimeout(H0),H0=setTimeout(()=>e.classList.remove("on"),2600+n.length*42),t&&vt.voice(n)},keep(){!X0.keep()&&!vt.told&&(vt.told=!0,vt.toast(yt.noSave))},show(n){for(let t of Bx)Ne(t).hidden=t!==n;Ne("#caption").classList.remove("on"),Ne("#toast").classList.remove("on"),vt.measure()},measure(){if(!vt.world)return;let n=Ne("#hud").hidden?0:Ne("#tray").offsetHeight;document.documentElement.style.setProperty("--trayH",n+"px"),vt.world.lift(n/2)},caption(n){let t=Ne("#caption");clearTimeout(V0),t.classList.remove("on"),n&&(V0=setTimeout(()=>{t.textContent=n,t.classList.add("on"),vt.voice(n)},60))},quest(n){Bt.quests.includes(n)||(Bt.quests.push(n),vt.keep()),wr.completeQuest(n)},open(...n){Ne("#cardBody").replaceChildren(...n.filter(Boolean)),Qn.open||Qn.showModal(),Qn.scrollTop=0},shut(){Qn.open&&Qn.close()},button:(n,t,e="big")=>Mt("button",{className:e,textContent:n,onclick:()=>{Fe.wake(),Fe.tap(),t()}}),beds(){let n=vt.world.now,t=n[0]==="night"||n[1]==="night"?1:0,e=vt.mode==="stall";Fe.bed("day",t?0:.8),Fe.bed("night",t?.8:0),Fe.bed("water",0),Fe.bed("people",e?.55:0)},biscuit(n){let t=n.items.find(i=>i.id==="cushions"&&wt(i.x,i.z)>.4)||n.items.find(i=>i.id==="rug"),e=vt.people.cat;e.visible=!0,t?(e.position.set(t.x+.5-De/2,t.y+(t.id==="rug"?.03:.17),t.z+.5-Be/2+.03),vt.people.catSeat=t):(e.position.set(6.6,0,-6.6),vt.people.catSeat=null),e.rotation.y=.6,vt.world.shade()},go(n){vt.mode==="stall"&&Yn.close(),vt.mode==="kitchen"&&wi.close(),(vt.mode==="build"||vt.mode==="photo")&&ti.leave(),qn=null,vt.world.path=null,vt.mode=n,wr.busy(n!=="front")}},{open:pi,shut:Un,button:Ke}=vt,Qn=Ne("#card"),ti=w0(vt),Yn=k0(vt),wi=z0(vt),ta=(n,t)=>Bt.stars[n+t]||0,Hx=(n,t)=>n>hi?"":_i[_r[t]].name;function ps(){vt.go("front"),vt.people.clear(),vt.people.park(),vt.people.noor.visible=!1;let n=new Mn(Bt.free[0].length>24?Bt.free[0]:D0),t=vt.world;t.fov=0,t.resize(innerWidth,innerHeight),t.arrange(n.items),t.setHour(.8),t.marks([]),vt.biscuit(n),t.stage.blur=vt.calm()?0:1.15,t.want={...ti.HOME(),...t.tallScreen?{d:19,a:-.3,x:.6,z:.6,p:.98}:{d:15.5,a:-.34,x:-2.4,z:1,p:1.08}},t.view={...t.want},vt.show("#front"),Ne("#toStall").textContent=Bt.day===1&&!Bt.step?yt.first:yt.open(Bt.day,Hx(Bt.day,Bt.step)),Ne("#purse b").textContent=Bt.coins,Ne("#purse").hidden=!Bt.coins,yh(Ne("#speed")),vt.beds()}function yh(n){n.replaceChildren(...Object.keys(po).map(t=>Mt("button",{textContent:yt.speeds[t],title:yt.speedText[t],"aria-pressed":String(Bt.speed===t),onclick:()=>{Fe.wake(),Fe.tap(),Bt.speed=t,vt.keep(),yh(n)}})))}function Wi(n,t){Un();let e=n>hi?"eid":_r[t];if(n===1&&t===0&&!Bt.opened)return Wx(()=>Wi(n,t));let i=e==="eid"?[]:oh(e,n).filter(o=>rh[o]),s=M0[n+e],r=o=>{Un(),Yn.start(n,e,l=>Gx(l,n,t),o)},a=e==="after"?()=>Vx(n,t,r):()=>r();if(!i.length&&!s||ta(n,e))return a();vt.go("stall"),vt.show("#stall"),Ne("#spots").replaceChildren(),Ne("#bubbles").replaceChildren(),pi(Mt("h2",{textContent:i.length?yt.newFood:yt.special}),s&&Mt("p",{className:"lead",textContent:s}),...i.map(o=>{let l=Yn.icon(o);return l.className="dish",Mt("div",{className:"new"},l,Mt("p",{},Mt("strong",{textContent:Me[o].name})," ",rh[o]))}),Mt("div",{className:"doors"},Ke(yt.go,a,"big gold")))}function Vx(n,t,e){let i=()=>Ao(r=>e({biryani:r}),n,t);if(!Bt.pot)return i();vt.mode!=="stall"&&(vt.go("stall"),vt.show("#stall"),Ne("#spots").replaceChildren(),Ne("#bubbles").replaceChildren());let s=Yn.icon("biryani");s.className="dish",pi(Mt("h2",{textContent:Ae.ask}),Mt("div",{className:"new"},s,Mt("p",{textContent:Ae.askText})),Mt("div",{className:"doors"},Ke(Ae.me,i,"big gold"),Ke(Ae.salma,()=>e())))}function Ao(n){Un(),wi.start(t=>{let e=t.stars,i=t.marks;Bt.pot=Math.max(Bt.pot||0,e),vt.keep(),Fe.glad(),wr.busy(!1);let s=r=>r>=.8?2:r>=.5?1:0;pi(Mt("h2",{textContent:Ae.name}),Mt("div",{className:"big3",role:"img","aria-label":`${e} of 3 stars`},...[1,2,3].map(r=>Mt("i",{className:r<=e?"on":""}))),Mt("p",{textContent:Ae.end[e-1]}),Mt("ul",{className:"marks"},...Object.entries(i).map(([r,a])=>Mt("li",{className:"m"+s(a)},Ae.marks[r],Mt("b",{textContent:[Ae.next,Ae.good,Ae.best][s(a)]})))),n?Mt("p",{},Mt("strong",{textContent:Ae.feeds(Me.biryani.plates+2*e)+"."})):null,Mt("div",{className:"doors"},n?Ke(yt.first,()=>{Un(),n(e)},"big gold"):Ke(yt.home,()=>{Un(),ps()},"big gold"),Ke(Ae.again,()=>Ao(n))))})}function Gx(n,t,e){let i=n.kind,s=ta(t,i),r=!s,a=n.stars;Bt.coins+=n.coins,Bt.stars[t+i]=Math.max(s,a),t===Bt.day&&e===Bt.step&&(t>hi?Bt.step=0:++Bt.step>2&&(Bt.step=0,Bt.day++)),vt.keep(),i==="eid"?vt.quest("eid-morning"):vt.quest({sehri:"first-sehri",iftari:"first-iftari",after:"after-iftari-rush"}[i]),Bt.day>10&&vt.quest("ten-days"),Bt.day>20&&vt.quest("twenty-days"),Fe.glad(),wr.busy(!1);let o=t>hi?null:e<2?[t,e+1]:[t+1,0],l=b0.find(h=>h.at[0]===t&&h.at[1]===i),c=lh.find(h=>h.price[Bt.have[h.id]||0]<=Bt.coins);pi(Mt("h2",{textContent:i==="eid"?_i.eid.name:`${yt.day(t)}: ${_i[i].name}`}),Mt("div",{className:"big3",role:"img","aria-label":`${a} of 3 stars`},...[1,2,3].map(h=>Mt("i",{className:h<=a?"on":""}))),Mt("p",{textContent:i==="eid"?yt.eidDone:yt.stars[a-1]}),Mt("ul",{className:"facts"},Mt("li",{textContent:yt.served(n.happy,n.total)}),n.coins?Mt("li",{},Mt("b",{className:"coin",textContent:"+"+n.coins})," "+yt.coins.toLowerCase()):null,n.best>2?Mt("li",{textContent:yt.quickBest(n.best)}):null,n.crispy&&!(l&&r)?Mt("li",{textContent:yt.crispy(n.crispy)}):null),l&&r?Mt("div",{className:"keep"},Mt("h3",{textContent:yt.keep}),Mt("p",{textContent:l.text}),Mt("p",{className:"from"},yt.source+": ",Mt("a",{href:l.from[1],target:"_blank",rel:"noopener",textContent:l.from[0]}))):null,Mt("div",{className:"doors"},o?Ke(o[0]>hi?yt.eidNext:o[1]?yt.next(_i[_r[o[1]]].name):yt.next(yt.day(o[0])),()=>Wi(...o),"big gold"):Ke(yt.bazaar,()=>ti.enter(0),"big gold"),c&&o?Ke(yt.stall,()=>_h(()=>Wi(...o)),"big"):Ke(yt.again,()=>Wi(t,e))),Mt("div",{className:"small"},c&&o?Ke(yt.again,()=>Wi(t,e),"plain"):null,Ke(yt.home,()=>{Un(),ps()},"plain")))}function Wx(n){vt.go("opening"),vt.people.clear(),vt.people.noor.visible=!1;let t=vt.world;t.fov=0,t.resize(innerWidth,innerHeight),t.arrange(new Mn(Vi(1)).items),t.marks([]),vt.show("#film"),Ne("#skip").textContent=yt.skip,Fe.bed("day",.6),Fe.bed("night",0);let e=8.4,i=-34,s=()=>{Bt.opened=!0,vt.keep(),qn=null,vt.people.park(),vt.caption(""),n()},r=0,a=0;qn={t:0,end:s,tick(o){let l=se(o/e),c=i+o*2.75,h=c<-10?vr(c):3.5,u=c+.8<-10?vr(c+.8):3.5,p=o*4.4;vt.people.drive(c,.01,h,-Math.atan2(u-h,.8),p),p>r&&(r=p+.78,Fe.hoof()),t.setSky("sunset","night",ee(.1,1,l));let f=[c+3.4,1.5,h+5.2,c-.6,1,h],x=[c-5.5,3.6,h+4.2,c+3,1.3,h-.3],v=vt.calm()?f:f.map((m,d)=>Jt(m,x[d],ee(.15,.85,l)));Xx(...v),t.stage.blur=vt.calm()?0:1,a<2&&o>[.5,4.4][a]&&vt.caption(_0[a++]),o>e&&s()}}}function Xx(n,t,e,i,s,r){let a=vt.world,o=a.stage.cam;o.position.set(n,t,e),o.lookAt(i,s,r),a.center={x:i,z:r},a.stage.focus=Math.hypot(n-i,t-s,e-r)}function _h(n){let t=()=>_h(n),e=Bt.free[0].length>5?new Mn(Bt.free[0]).items:new Mn(Vi(Bt.day)).items;pi(Mt("h2",{textContent:yt.stall}),Mt("p",{className:"purse"},Mt("b",{className:"coin",textContent:Bt.coins})," "+yt.coins.toLowerCase()+". "+yt.shopText),...lh.map(i=>{let s=Bt.have[i.id]||0,r=i.price[s];return Mt("div",{className:"line"},Mt("span",{},Mt("strong",{textContent:yt.shop[i.id]}),Mt("small",{textContent:i.what[Math.min(s,i.what.length-1)]})),r?Mt("button",{className:"buy",disabled:r>Bt.coins,"aria-label":`${yt.buy} ${yt.shop[i.id]}, ${r} ${yt.coins.toLowerCase()}`,onclick:()=>{Bt.coins-=r,Bt.have[i.id]=s+1,vt.keep(),Fe.glad(),t()}},Mt("b",{className:"coin",textContent:r})):Mt("em",{textContent:yt.have}))}),Mt("p",{className:"line",textContent:yt.comfort(Math.round(jr(e)*(Bt.free[0].length>5?100:60)))}),Mt("div",{className:"doors"},Ke(n?yt.carry:yt.close,()=>{if(n)return n();Un(),ps()},"big gold")))}function q0(){let n=t=>{let e=t>hi?["eid"]:_r,i=t<Bt.day||t===Bt.day,s=e.reduce((r,a)=>r+ta(t,a),0);return Mt("button",{className:"day"+(t===Bt.day?" now":"")+(s===e.length*3?" full":""),disabled:!i,"aria-label":`${t>hi?yt.eid:yt.day(t)}. ${i?s+" of "+e.length*3+" stars":yt.locked}`,onclick:()=>{Fe.tap(),t>hi?Wi(t,0):qx(t)}},Mt("b",{textContent:t>hi?yt.eid:t}),Mt("span",{},...e.map(r=>Mt("i",{className:"s"+ta(t,r)}))))};pi(Mt("h2",{textContent:yt.days}),Mt("div",{className:"month"},...Array.from({length:hi+1},(t,e)=>n(e+1))),Mt("div",{className:"doors"},Ke(yt.close,Un)))}function qx(n){pi(Mt("h2",{textContent:yt.day(n)}),Mt("div",{className:"steps"},..._r.map((t,e)=>{let i=n<Bt.day||e<=Bt.step;return Mt("button",{disabled:!i,onclick:()=>{Fe.wake(),Fe.tap(),Wi(n,e)}},_i[t].name,Mt("span",{className:"mini"},...[1,2,3].map(s=>Mt("i",{className:s<=ta(n,t)?"on":""}))))})),Mt("div",{className:"doors"},Ke(yt.back,q0)))}function Yx(){pi(Mt("h2",{textContent:yt.bazaar}),Mt("p",{textContent:yt.marketText}),Mt("div",{className:"steps"},...Bt.free.map((n,t)=>Mt("button",{onclick:()=>{Fe.wake(),ti.enter(t)}},yt.markets[t],Mt("small",{textContent:n.length?yt.pieces(n.length):yt.empty})))),Mt("div",{className:"doors"},Ke(yt.close,Un)))}function ds(){let n=(i,s,r)=>Mt("div",{className:"line"},Mt("span",{textContent:i}),Mt("div",{className:"choice",role:"group","aria-label":i},...[["On",!0],["Off",!1]].map(([a,o])=>Mt("button",{textContent:a,"aria-pressed":String(Bt.set[s]===o),onclick:()=>{Bt.set[s]=o,vt.keep(),r?.(o),Fe.tap(),ds()}})))),t=Mt("div",{className:"choice",role:"group","aria-label":yt.speed});yh(t);let e=Mt("div",{className:"choice",role:"group","aria-label":yt.looks},...Object.entries(yt.look).map(([i,s])=>Mt("button",{textContent:s,"aria-pressed":String(Bt.set.look===i),onclick:()=>{Bt.set.look!==i&&(Bt.set.look=i,delete Bt.set.guess,vt.keep(),ds.again=!0,ds())}})));pi(Mt("h2",{textContent:yt.settings}),Mt("div",{className:"line"},Mt("span",{textContent:yt.speed}),t),n(yt.sound,"sound",i=>Fe.set(i)),n(yt.voice,"voice",i=>!i&&bo()),n(yt.calm,"calm"),Mt("div",{className:"line"},Mt("span",{textContent:yt.looks}),e),ds.again?Mt("p",{textContent:yt.reload}):null,Mt("ul",{},...yt.help.map(i=>Mt("li",{textContent:i}))),vt.mode==="build"?Ke(yt.clear,()=>pi(Mt("p",{textContent:yt.clearSure}),Mt("div",{className:"doors"},Ke(yt.no,Un,"big gold"),Ke(yt.yes,()=>{ti.clear(),Un()}))),"plain"):null,Mt("div",{className:"doors"},Ke(ds.again?yt.go:yt.close,()=>{if(ds.again)return location.reload();Un(),vt.mode==="front"&&ps()},"big gold")))}function ea(){let n=vt.mode==="kitchen";n&&wi.over||pi(Mt("h2",{textContent:n?Ae.pause:yt.pause}),Mt("div",{className:"doors"},Ke(yt.carry,Un,"big gold"),Ke(n?Ae.stop:yt.stop,()=>{Un(),ps()})),Mt("p",{textContent:n?Ae.stopText:yt.stopText}))}Ne("#intro").textContent=yt.intro;for(let[n,t,e]of[["#toStall",yt.first,()=>Wi(Bt.day,Bt.step)],["#toDays",yt.days,q0],["#toCook",Ae.door,()=>Ao()],["#toShop",yt.stall,()=>_h()],["#toBazaar",yt.bazaar,Yx],["#toSettings",yt.settings,ds],["#bHome","",ps],["#bGear","",ds],["#bPause","",ea],["#bPauseCook","",ea]])t&&(Ne(n).textContent=t),Ne(n).onclick=()=>{Fe.wake(),Fe.tap(),e()};Ne("#skip").onclick=()=>qn?.end();Ne("#film").addEventListener("pointerdown",n=>{Fe.wake(),n.target.id!=="skip"&&qn?.end()});Qn.addEventListener("close",bo);Qn.addEventListener("cancel",n=>{vt.mode==="kitchen"&&wi.over&&n.preventDefault(),vt.mode==="stall"&&Yn.phase!=="run"&&Yn.phase!=="intro"&&n.preventDefault()});addEventListener("keydown",n=>{if(!(Qn.open||n.repeat)){if(qn){["Escape","Enter"," "].includes(n.key)&&(n.preventDefault(),qn.end());return}if(vt.mode==="stall")return n.key==="Escape"||n.key.toLowerCase()==="p"?(n.preventDefault(),ea()):Yn.key(n);if(vt.mode==="kitchen")return n.key==="Escape"||n.key.toLowerCase()==="p"?(n.preventDefault(),ea()):wi.key(n,!0);(vt.mode==="build"||vt.mode==="photo")&&ti.key(n)}});addEventListener("keydown",n=>{n.repeat&&!Qn.open&&vt.mode==="build"&&/^Arrow|^[qe+-]$/i.test(n.key)&&ti.key(n)});addEventListener("keyup",n=>vt.mode==="kitchen"&&wi.key(n,!1));var To=0,mh=0,G0=0,So=0,gh=Eo.has("robot");function Y0(n){if(requestAnimationFrame(Y0),vh||document.hidden){To=n;return}let t=(n-To)/1e3;if(To=n,gh)return;let e=Math.min(.1,t);if(xh(e),Fe.beat(e),t<.5&&!Qn.open&&(mh+=t,++G0===70)){let i=mh/70,s=vt.world.q.name==="low"?1/27:1/34;if(i>s&&So<4){So++;let r=vt.world.stage;vt.world.ratio=r.ratio*.84,vt.world.resize(innerWidth,innerHeight),So===2&&(vt.world.q=r.q={...r.q,steam:1}),So===4&&Bt.set.look==="auto"&&r.q.name!=="low"&&(Bt.set.guess=r.q.name==="high"?"medium":"low",vt.keep())}mh=G0=0}}function xh(n){let t=vt.world;Qn.open&&(vt.mode==="stall"&&["run","intro"].includes(Yn.phase)||vt.mode==="kitchen"&&!wi.over)&&(n=0);let i=qn||vt.mode==="stall"&&Yn.rush||vt.mode==="kitchen";qn&&(qn.t+=n,qn.tick(qn.t)),t.path=i?()=>{}:null,vt.mode==="front"&&!vt.calm()&&(t.want.a=-.34+Math.sin(t.time*.07)*.2),vt.people.update(n),vt.mode==="stall"&&Yn.tick(n),vt.mode==="kitchen"&&wi.tick(n),ti.tick(n),t.frame(n)}addEventListener("resize",()=>{vt.world&&(vt.world.resize(innerWidth,innerHeight),vt.measure(),vt.mode==="stall"?Yn.resize():vt.mode==="kitchen"?wi.resize():ti.resize())});wr.onMessage((n,t)=>{n==="pause"&&(vh=t,Fe.hold(t),t&&(bo(),vt.keep()))});document.addEventListener("visibilitychange",()=>{Fe.hold(document.hidden||vh),document.hidden&&(vt.mode==="stall"&&Yn.phase==="run"||vt.mode==="kitchen")&&!Qn.open&&ea()});function W0(){let n=Eo.get("q")||(Bt.set.look!=="auto"?Bt.set.look:Bt.set.guess||e0());try{vt.world=new lo(zx,n)}catch(t){console.error(t),Ne("#front").hidden=!1,Ne("#intro").textContent=yt.no3d;for(let e of document.querySelectorAll("#front button, #speed"))e.hidden=!0;return}Eo.get("r")&&(vt.world.ratio=+Eo.get("r")),vt.people=new ho(vt.world),vt.world.resize(innerWidth,innerHeight);for(let t of Bt.quests)wr.completeQuest(t);ps(),gh&&(window.BAZAAR={g:vt,S:Bt,stall:Yn,builder:ti,kitchen:wi,cook:Ao,get mode(){return vt.mode},get market(){return ti.market},get hand(){return ti.hand},pieceTray:t=>Kt[t].tray,get world(){return vt.world},get film(){return qn},play:Wi,front:ps,step(t,e=.1,i=1){let s=vt.world.stage.draw;i||(vt.world.stage.draw=()=>{});for(let r=0;r<t-1e-6;r+=e)xh(e);vt.world.stage.draw=s}}),requestAnimationFrame(t=>{To=t,Y0(t),gh&&xh(.016)})}document.readyState==="loading"?addEventListener("DOMContentLoaded",W0):W0();})();
