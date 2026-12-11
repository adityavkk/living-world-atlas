var Jh=0,Rl=1,Kh=2;var Oc=1,jh=2,xn=3,Hn=0,Ct=1,Ot=2,zn=0,Pi=1,ki=2,Ll=3,Il=4,Qh=5,ti=100,eu=101,tu=102,nu=103,iu=104,su=200,ru=201,au=202,ou=203,Na=204,Da=205,lu=206,cu=207,hu=208,uu=209,du=210,pu=211,fu=212,mu=213,gu=214,Ua=0,ka=1,Fa=2,Fi=3,Ba=4,Oa=5,za=6,Va=7,zc=0,_u=1,yu=2,Vn=0,vu=1,xu=2,bu=3,Jo=4,Mu=5,Su=6,Tu=7;var Vc=300,Bi=301,Oi=302,Ha=303,Ga=304,Ur=306,si=1e3,rn=1001,qa=1002,Xt=1003,wu=1004;var Us=1005;var zt=1006,na=1007;var Mn=1008;var wn=1009,Hc=1010,Gc=1011,ms=1012,Ko=1013,ri=1014,dn=1015,Ss=1016,jo=1017,Qo=1018,zi=1020,qc=35902,Wc=1021,$c=1022,Wt=1023,Xc=1024,Yc=1025,Ni=1026,Vi=1027,el=1028,tl=1029,Zc=1030,nl=1031;var il=1033,lr=33776,cr=33777,hr=33778,ur=33779,Wa=35840,$a=35841,Xa=35842,Ya=35843,Za=36196,Ja=37492,Ka=37496,ja=37808,Qa=37809,eo=37810,to=37811,no=37812,io=37813,so=37814,ro=37815,ao=37816,oo=37817,lo=37818,co=37819,ho=37820,uo=37821,dr=36492,po=36494,fo=36495,Jc=36283,mo=36284,go=36285,_o=36286;var pr=2300,yo=2301,ia=2302,Pl=2400,Nl=2401,Dl=2402;var Eu=3200,Au=3201;var Cu=0,Ru=1,sn="",At="srgb",$i="srgb-linear",kr="linear",Qe="srgb";var gi=7680;var Ul=519,Lu=512,Iu=513,Pu=514,Kc=515,Nu=516,Du=517,Uu=518,ku=519,kl=35044;var Fl="300 es",Sn=2e3,fr=2001,Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sa=Math.PI/180,vo=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function Fu(i,e){return(i%e+e)%e}function ra(i,e,t){return(1-t)*i+t*e}function ss(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],b=s[1],x=s[4],v=s[7],A=s[2],T=s[5],E=s[8];return r[0]=a*_+o*b+l*A,r[3]=a*m+o*x+l*T,r[6]=a*f+o*v+l*E,r[1]=c*_+h*b+u*A,r[4]=c*m+h*x+u*T,r[7]=c*f+h*v+u*E,r[2]=d*_+p*b+g*A,r[5]=d*m+p*x+g*T,r[8]=d*f+p*v+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(aa.makeScale(e,t)),this}rotate(e){return this.premultiply(aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},aa=new ke;function jc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bu(){let i=gs("canvas");return i.style.display="block",i}var Bl={};function ds(i){i in Bl||(Bl[i]=!0,console.warn(i))}function Ou(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function zu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ge={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Qe&&(i.r=Tn(i.r),i.g=Tn(i.g),i.b=Tn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Qe&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===sn?kr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Di(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ol=[.64,.33,.3,.6,.15,.06],zl=[.2126,.7152,.0722],Vl=[.3127,.329],Hl=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ge.define({[$i]:{primaries:Ol,whitePoint:Vl,transfer:kr,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:zl,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:Ol,whitePoint:Vl,transfer:Qe,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:zl,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});var _i,xo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_i===void 0&&(_i=gs("canvas")),_i.width=e.width,_i.height=e.height;let n=_i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tn(t[n]/255)*255):t[n]=Tn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hu=0,mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oa(s[a].image)):r.push(oa(s[a]))}else r=oa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gu=0,Nt=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=rn,s=rn,r=zt,a=Mn,o=Wt,l=wn,c=i.DEFAULT_ANISOTROPY,h=sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Ts(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case rn:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case rn:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Vc;Nt.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,v=(p+1)/2,A=(f+1)/2,T=(h+d)/4,E=(u+_)/4,R=(g+m)/4;return x>v&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=E/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=R/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bo=class extends Gn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Nt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new mr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends bo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*_,b=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let A=Math.sqrt(x),T=Math.atan2(A,f*b);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}let v=o*b;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ql.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},la=new B,ql=new qn,An=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),Fs.subVectors(this.max,rs),yi.subVectors(e.a,rs),vi.subVectors(e.b,rs),xi.subVectors(e.c,rs),Dn.subVectors(vi,yi),Un.subVectors(xi,vi),Yn.subVectors(yi,xi);let t=[0,-Dn.z,Dn.y,0,-Un.z,Un.y,0,-Yn.z,Yn.y,Dn.z,0,-Dn.x,Un.z,0,-Un.x,Yn.z,0,-Yn.x,-Dn.y,Dn.x,0,-Un.y,Un.x,0,-Yn.y,Yn.x,0];return!ca(t,yi,vi,xi,Fs)||(t=[1,0,0,0,1,0,0,0,1],!ca(t,yi,vi,xi,Fs))?!1:(Bs.crossVectors(Dn,Un),t=[Bs.x,Bs.y,Bs.z],ca(t,yi,vi,xi,Fs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mn=[new B,new B,new B,new B,new B,new B,new B,new B],en=new B,ks=new An,yi=new B,vi=new B,xi=new B,Dn=new B,Un=new B,Yn=new B,rs=new B,Fs=new B,Bs=new B,Zn=new B;function ca(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zn.fromArray(i,r);let o=s.x*Math.abs(Zn.x)+s.y*Math.abs(Zn.y)+s.z*Math.abs(Zn.z),l=e.dot(Zn),c=t.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qu=new An,as=new B,ha=new B,Cn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);let t=as.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(ha)),this.expandByPoint(as.copy(e.center).sub(ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gn=new B,ua=new B,Os=new B,kn=new B,da=new B,zs=new B,pa=new B,Hi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ua.copy(e).add(t).multiplyScalar(.5),Os.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(ua);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Os),o=kn.dot(this.direction),l=-kn.dot(Os),c=kn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ua).addScaledVector(Os,d),p}intersectSphere(e,t){gn.subVectors(e.center,this.origin);let n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,n,s,r){da.subVectors(t,e),zs.subVectors(n,e),pa.crossVectors(da,zs);let a=this.direction.dot(pa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,e);let l=o*this.direction.dot(zs.crossVectors(kn,zs));if(l<0)return null;let c=o*this.direction.dot(da.cross(kn));if(c<0||l+c>a)return null;let h=-o*kn.dot(pa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/bi.setFromMatrixColumn(e,0).length(),r=1/bi.setFromMatrixColumn(e,1).length(),a=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wu,e,$u)}lookAt(e,t,n){let s=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Fn.crossVectors(n,Gt),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Fn.crossVectors(n,Gt)),Fn.normalize(),Vs.crossVectors(Gt,Fn),s[0]=Fn.x,s[4]=Vs.x,s[8]=Gt.x,s[1]=Fn.y,s[5]=Vs.y,s[9]=Gt.y,s[2]=Fn.z,s[6]=Vs.z,s[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],b=n[3],x=n[7],v=n[11],A=n[15],T=s[0],E=s[4],R=s[8],M=s[12],y=s[1],L=s[5],F=s[9],I=s[13],P=s[2],q=s[6],O=s[10],J=s[14],V=s[3],te=s[7],re=s[11],ae=s[15];return r[0]=a*T+o*y+l*P+c*V,r[4]=a*E+o*L+l*q+c*te,r[8]=a*R+o*F+l*O+c*re,r[12]=a*M+o*I+l*J+c*ae,r[1]=h*T+u*y+d*P+p*V,r[5]=h*E+u*L+d*q+p*te,r[9]=h*R+u*F+d*O+p*re,r[13]=h*M+u*I+d*J+p*ae,r[2]=g*T+_*y+m*P+f*V,r[6]=g*E+_*L+m*q+f*te,r[10]=g*R+_*F+m*O+f*re,r[14]=g*M+_*I+m*J+f*ae,r[3]=b*T+x*y+v*P+A*V,r[7]=b*E+x*L+v*q+A*te,r[11]=b*R+x*F+v*O+A*re,r[15]=b*M+x*I+v*J+A*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+_*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],b=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,x=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,v=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,A=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,T=t*b+n*x+s*v+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=b*E,e[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*E,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*f+n*l*f)*E,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*E,e[4]=x*E,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*E,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*E,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*E,e[8]=v*E,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*f-t*u*f)*E,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*f+t*o*f)*E,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*E,e[12]=A*E,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*E,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*E,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,b=l*c,x=l*h,v=l*u,A=n.x,T=n.y,E=n.z;return s[0]=(1-(_+f))*A,s[1]=(p+v)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(d+f))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+x)*E,s[9]=(m-b)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=bi.set(s[0],s[1],s[2]).length(),a=bi.set(s[4],s[5],s[6]).length(),o=bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],tn.copy(this);let c=1/r,h=1/a,u=1/o;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Sn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===Sn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===fr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Sn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h,g,_;if(o===Sn)g=(a+r)*u,_=-2*u;else if(o===fr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bi=new B,tn=new rt,Wu=new B(0,0,0),$u=new B(1,1,1),Fn=new B,Vs=new B,Gt=new B,Wl=new rt,$l=new qn,an=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $l.setFromEuler(this),this.setFromQuaternion($l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xu=0,Xl=new B,Mi=new qn,_n=new rt,Hs=new B,os=new B,Yu=new B,Zu=new qn,Yl=new B(1,0,0),Zl=new B(0,1,0),Jl=new B(0,0,1),Kl={type:"added"},Ju={type:"removed"},Si={type:"childadded",child:null},fa={type:"childremoved",child:null},Dt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new an,n=new qn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ke}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.premultiply(Mi),this}rotateX(e){return this.rotateOnAxis(Yl,e)}rotateY(e){return this.rotateOnAxis(Zl,e)}rotateZ(e){return this.rotateOnAxis(Jl,e)}translateOnAxis(e,t){return Xl.copy(e).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yl,e)}translateY(e){return this.translateOnAxis(Zl,e)}translateZ(e){return this.translateOnAxis(Jl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hs.copy(e):Hs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(os,Hs,this.up):_n.lookAt(Hs,os,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),Mi.setFromRotationMatrix(_n),this.quaternion.premultiply(Mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kl),Si.child=e,this.dispatchEvent(Si),Si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ju),fa.child=e,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kl),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,Yu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,Zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Dt.DEFAULT_UP=new B(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=new B,yn=new B,ma=new B,vn=new B,Ti=new B,wi=new B,jl=new B,ga=new B,_a=new B,ya=new B,va=new ut,xa=new ut,ba=new ut,ni=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),nn.subVectors(e,t),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){nn.subVectors(s,t),yn.subVectors(n,t),ma.subVectors(e,t);let a=nn.dot(nn),o=nn.dot(yn),l=nn.dot(ma),c=yn.dot(yn),h=yn.dot(ma),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return va.setScalar(0),xa.setScalar(0),ba.setScalar(0),va.fromBufferAttribute(e,t),xa.fromBufferAttribute(e,n),ba.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(va,r.x),a.addScaledVector(xa,r.y),a.addScaledVector(ba,r.z),a}static isFrontFacing(e,t,n,s){return nn.subVectors(n,t),yn.subVectors(e,t),nn.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),nn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ti.subVectors(s,n),wi.subVectors(r,n),ga.subVectors(e,n);let l=Ti.dot(ga),c=wi.dot(ga);if(l<=0&&c<=0)return t.copy(n);_a.subVectors(e,s);let h=Ti.dot(_a),u=wi.dot(_a);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ti,a);ya.subVectors(e,r);let p=Ti.dot(ya),g=wi.dot(ya);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(wi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return jl.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(jl,o);let f=1/(m+_+d);return a=_*f,o=d*f,t.copy(n).addScaledVector(Ti,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Ma(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ge.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ge.workingColorSpace){if(e=Fu(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ma(a,r,e+1/3),this.g=Ma(a,r,e),this.b=Ma(a,r,e-1/3)}return Ge.toWorkingColorSpace(this,s),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=Qc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return Ge.fromWorkingColorSpace(Et.copy(this),e),Math.round(Bt(Et.r*255,0,255))*65536+Math.round(Bt(Et.g*255,0,255))*256+Math.round(Bt(Et.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.fromWorkingColorSpace(Et.copy(this),t);let n=Et.r,s=Et.g,r=Et.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=At){Ge.fromWorkingColorSpace(Et.copy(this),e);let t=Et.r,n=Et.g,s=Et.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Gs);let n=ra(Bn.h,Gs.h,t),s=ra(Bn.s,Gs.s,t),r=ra(Bn.l,Gs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new Fe;Fe.NAMES=Qc;var Ku=0,Wn=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Ts(),this.name="",this.blending=Pi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Da,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Na&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Jt=class extends Wn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new B,qs=new je,ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kl,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qs.fromBufferAttribute(this,t),qs.applyMatrix3(e),this.setXY(t,qs.x,qs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ss(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kl&&(e.usage=this.usage),e}};var _r=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},ju=0,Zt=new rt,Sa=new Dt,Ei=new B,qt=new An,ls=new An,vt=new B,bt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jc(e)?yr:_r)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Sa.lookAt(e),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(qt.min,ls.min),qt.expandByPoint(vt),vt.addVectors(qt.max,ls.max),qt.expandByPoint(vt)):(qt.expandByPoint(ls.min),qt.expandByPoint(ls.max))}qt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vt.fromBufferAttribute(o,c),l&&(Ei.fromBufferAttribute(e,c),vt.add(Ei)),s=Math.max(s,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new B,l[R]=new B;let c=new B,h=new B,u=new B,d=new je,p=new je,g=new je,_=new B,m=new B;function f(R,M,y){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[R].add(_),o[M].add(_),o[y].add(_),l[R].add(m),l[M].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,M=b.length;R<M;++R){let y=b[R],L=y.start,F=y.count;for(let I=L,P=L+F;I<P;I+=3)f(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new B,v=new B,A=new B,T=new B;function E(R){A.fromBufferAttribute(s,R),T.copy(A);let M=o[R];x.copy(M),x.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(T,M);let L=v.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,L)}for(let R=0,M=b.length;R<M;++R){let y=b[R],L=y.start,F=y.count;for(let I=L,P=L+F;I<P;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ql=new rt,Jn=new Hi,Ws=new Cn,ec=new B,$s=new B,Xs=new B,Ys=new B,Ta=new B,Zs=new B,tc=new B,Js=new B,st=class extends Dt{constructor(e=new bt,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Zs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ta.fromBufferAttribute(u,e),a?Zs.addScaledVector(Ta,h):Zs.addScaledVector(Ta.sub(t),h))}t.add(Zs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),Jn.copy(e.ray).recast(e.near),!(Ws.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Ws,ec)===null||Jn.origin.distanceToSquared(ec)>(e.far-e.near)**2))&&(Ql.copy(r).invert(),Jn.copy(e.ray).applyMatrix4(Ql),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,A=x;v<A;v+=3){let T=o.getX(v),E=o.getX(v+1),R=o.getX(v+2);s=Ks(this,f,e,n,c,h,u,T,E,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let b=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=Ks(this,a,e,n,c,h,u,b,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,A=x;v<A;v+=3){let T=v,E=v+1,R=v+2;s=Ks(this,f,e,n,c,h,u,T,E,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let b=m,x=m+1,v=m+2;s=Ks(this,a,e,n,c,h,u,b,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Qu(i,e,t,n,s,r,a,o){let l;if(e.side===Ct?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Hn,o),l===null)return null;Js.copy(o),Js.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Js);return c<t.near||c>t.far?null:{distance:c,point:Js.clone(),object:i}}function Ks(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,$s),i.getVertexPosition(l,Xs),i.getVertexPosition(c,Ys);let h=Qu(i,e,t,n,$s,Xs,Ys,tc);if(h){let u=new B;ni.getBarycoord(tc,$s,Xs,Ys,u),s&&(h.uv=ni.getInterpolatedAttribute(s,o,l,c,u,new je)),r&&(h.uv1=ni.getInterpolatedAttribute(r,o,l,c,u,new je)),a&&(h.normal=ni.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};ni.getNormal($s,Xs,Ys,d.normal),h.face=d,h.barycoord=u}return h}var ys=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function g(_,m,f,b,x,v,A,T,E,R,M){let y=v/E,L=A/R,F=v/2,I=A/2,P=T/2,q=E+1,O=R+1,J=0,V=0,te=new B;for(let re=0;re<O;re++){let ae=re*L-I;for(let Ee=0;Ee<q;Ee++){let me=Ee*y-F;te[_]=me*b,te[m]=ae*x,te[f]=P,c.push(te.x,te.y,te.z),te[_]=0,te[m]=0,te[f]=T>0?1:-1,h.push(te.x,te.y,te.z),u.push(Ee/E),u.push(1-re/R),J+=1}}for(let re=0;re<R;re++)for(let ae=0;ae<E;ae++){let Ee=d+ae+q*re,me=d+ae+q*(re+1),$=d+(ae+1)+q*(re+1),ee=d+(ae+1)+q*re;l.push(Ee,me,ee),l.push(me,$,ee),V+=6}o.addGroup(p,V,M),p+=V,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function It(i){let e={};for(let t=0;t<i.length;t++){let n=Gi(i[t]);for(let s in n)e[s]=n[s]}return e}function ed(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}var td={clone:Gi,merge:It},nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends Wn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vr=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Sn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},On=new B,nc=new je,ic=new je,Pt=class extends vr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,nc,ic),t.subVectors(ic,nc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ai=-90,Ci=1,So=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Ai,Ci,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Ai,Ci,e,t);r.layers=this.layers,this.add(r);let a=new Pt(Ai,Ci,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Ai,Ci,e,t);o.layers=this.layers,this.add(o);let l=new Pt(Ai,Ci,e,t);l.layers=this.layers,this.add(l);let c=new Pt(Ai,Ci,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xr=class extends Nt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Bi,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},To=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ys(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ct,blending:zn});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===Mn&&(t.minFilter=zt),new So(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},wa=new B,sd=new B,rd=new ke,bn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wa.subVectors(n,t).cross(sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rd.getNormalMatrix(e),s=this.coplanarPoint(wa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kn=new Cn,js=new B,br=class{constructor(e=new bn,t=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],b=s[13],x=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-p,v-f).normalize(),n[1].setComponents(l+r,d+c,m+p,v+f).normalize(),n[2].setComponents(l+a,d+h,m+g,v+b).normalize(),n[3].setComponents(l-a,d-h,m-g,v-b).normalize(),n[4].setComponents(l-o,d-u,m-_,v-x).normalize(),t===Sn)n[5].setComponents(l+o,d+u,m+_,v+x).normalize();else if(t===fr)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){return Kn.center.set(0,0,0),Kn.radius=.7071067811865476,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(js.x=s.normal.x>0?e.max.x:e.min.x,js.y=s.normal.y>0?e.max.y:e.min.y,js.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(js)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function th(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ad(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var qi=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let b=f*d-a;for(let x=0;x<c;x++){let v=x*u-r;g.push(v,-b,0),_.push(0,0,1),m.push(x/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let x=b+c*f,v=b+c*(f+1),A=b+1+c*(f+1),T=b+1+c*f;p.push(x,v,T),p.push(v,A,T)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pd=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ld=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pd=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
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
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`struct PhysicalMaterial {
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
}`,ap=`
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ef=`#ifdef USE_TRANSMISSION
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
#endif`,tf=`#ifdef USE_TRANSMISSION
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
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,af=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,of=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lf=`uniform sampler2D t2D;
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
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,df=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pf=`#include <common>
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
}`,ff=`#if DEPTH_PACKING == 3200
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
}`,mf=`#define DISTANCE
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
}`,gf=`#define DISTANCE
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
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vf=`uniform float scale;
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
}`,xf=`uniform vec3 diffuse;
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
}`,bf=`#include <common>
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
}`,Mf=`uniform vec3 diffuse;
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
}`,Sf=`#define LAMBERT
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
}`,Tf=`#define LAMBERT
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
}`,wf=`#define MATCAP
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
}`,Ef=`#define MATCAP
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
}`,Af=`#define NORMAL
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
}`,Cf=`#define NORMAL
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
}`,Rf=`#define PHONG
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
}`,Lf=`#define PHONG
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
}`,If=`#define STANDARD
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
}`,Pf=`#define STANDARD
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
}`,Nf=`#define TOON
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
}`,Df=`#define TOON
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
}`,Uf=`uniform float size;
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
}`,kf=`uniform vec3 diffuse;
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
}`,Ff=`#include <common>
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
}`,Bf=`uniform vec3 color;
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
}`,Of=`uniform float rotation;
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
}`,zf=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:od,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:dd,aomap_fragment:pd,aomap_pars_fragment:fd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:_d,beginnormal_vertex:yd,bsdfs:vd,iridescence_fragment:xd,bumpmap_pars_fragment:bd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:Td,clipping_planes_vertex:wd,color_fragment:Ed,color_pars_fragment:Ad,color_pars_vertex:Cd,color_vertex:Rd,common:Ld,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Pd,displacementmap_pars_vertex:Nd,displacementmap_vertex:Dd,emissivemap_fragment:Ud,emissivemap_pars_fragment:kd,colorspace_fragment:Fd,colorspace_pars_fragment:Bd,envmap_fragment:Od,envmap_common_pars_fragment:zd,envmap_pars_fragment:Vd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:Qd,envmap_vertex:Gd,fog_vertex:qd,fog_pars_vertex:Wd,fog_fragment:$d,fog_pars_fragment:Xd,gradientmap_pars_fragment:Yd,lightmap_pars_fragment:Zd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Kd,lights_pars_begin:jd,lights_toon_fragment:ep,lights_toon_pars_fragment:tp,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:ap,lights_fragment_maps:op,lights_fragment_end:lp,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:dp,map_fragment:pp,map_pars_fragment:fp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:yp,morphinstance_vertex:vp,morphcolor_vertex:xp,morphnormal_vertex:bp,morphtarget_pars_vertex:Mp,morphtarget_vertex:Sp,normal_fragment_begin:Tp,normal_fragment_maps:wp,normal_pars_fragment:Ep,normal_pars_vertex:Ap,normal_vertex:Cp,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Lp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Pp,iridescence_pars_fragment:Np,opaque_fragment:Dp,packing:Up,premultiplied_alpha_fragment:kp,project_vertex:Fp,dithering_fragment:Bp,dithering_pars_fragment:Op,roughnessmap_fragment:zp,roughnessmap_pars_fragment:Vp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Gp,shadowmap_vertex:qp,shadowmask_pars_fragment:Wp,skinbase_vertex:$p,skinning_pars_vertex:Xp,skinning_vertex:Yp,skinnormal_vertex:Zp,specularmap_fragment:Jp,specularmap_pars_fragment:Kp,tonemapping_fragment:jp,tonemapping_pars_fragment:Qp,transmission_fragment:ef,transmission_pars_fragment:tf,uv_pars_fragment:nf,uv_pars_vertex:sf,uv_vertex:rf,worldpos_vertex:af,background_vert:of,background_frag:lf,backgroundCube_vert:cf,backgroundCube_frag:hf,cube_vert:uf,cube_frag:df,depth_vert:pf,depth_frag:ff,distanceRGBA_vert:mf,distanceRGBA_frag:gf,equirect_vert:_f,equirect_frag:yf,linedashed_vert:vf,linedashed_frag:xf,meshbasic_vert:bf,meshbasic_frag:Mf,meshlambert_vert:Sf,meshlambert_frag:Tf,meshmatcap_vert:wf,meshmatcap_frag:Ef,meshnormal_vert:Af,meshnormal_frag:Cf,meshphong_vert:Rf,meshphong_frag:Lf,meshphysical_vert:If,meshphysical_frag:Pf,meshtoon_vert:Nf,meshtoon_frag:Df,points_vert:Uf,points_frag:kf,shadow_vert:Ff,shadow_frag:Bf,sprite_vert:Of,sprite_frag:zf},le={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},un={basic:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:It([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:It([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:It([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:It([le.points,le.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:It([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:It([le.common,le.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:It([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:It([le.sprite,le.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:It([le.common,le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:It([le.lights,le.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};un.physical={uniforms:It([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Qs={r:0,b:0,g:0},jn=new an,Vf=new rt;function Hf(i,e,t,n,s,r,a){let o=new Fe(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function _(b){let x=!1,v=g(b);v===null?f(o,l):v&&v.isColor&&(f(v,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===Ur)?(h===void 0&&(h=new st(new ys(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Gi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),jn.copy(x.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vf.makeRotationFromEuler(jn)),h.material.toneMapped=Ge.getTransfer(v.colorSpace)!==Qe,(u!==v||d!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new st(new qi(2,2),new Mt({name:"BackgroundMaterial",uniforms:Gi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(v.colorSpace)!==Qe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,x){b.getRGB(Qs,eh(i)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:_,addToRenderList:m}}function Gf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(y,L,F,I,P){let q=!1,O=u(I,F,L);r!==O&&(r=O,c(r.object)),q=p(y,I,F,P),q&&g(y,I,F,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(y,L,F,I),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,L,F){let I=F.wireframe===!0,P=n[y.id];P===void 0&&(P={},n[y.id]=P);let q=P[L.id];q===void 0&&(q={},P[L.id]=q);let O=q[I];return O===void 0&&(O=d(l()),q[I]=O),O}function d(y){let L=[],F=[],I=[];for(let P=0;P<t;P++)L[P]=0,F[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:I,object:y,attributes:{},index:null}}function p(y,L,F,I){let P=r.attributes,q=L.attributes,O=0,J=F.getAttributes();for(let V in J)if(J[V].location>=0){let re=P[V],ae=q[V];if(ae===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),re===void 0||re.attribute!==ae||ae&&re.data!==ae.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function g(y,L,F,I){let P={},q=L.attributes,O=0,J=F.getAttributes();for(let V in J)if(J[V].location>=0){let re=q[V];re===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(re=y.instanceColor));let ae={};ae.attribute=re,re&&re.data&&(ae.data=re.data),P[V]=ae,O++}r.attributes=P,r.attributesNum=O,r.index=I}function _(){let y=r.newAttributes;for(let L=0,F=y.length;L<F;L++)y[L]=0}function m(y){f(y,0)}function f(y,L){let F=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;F[y]=1,I[y]===0&&(i.enableVertexAttribArray(y),I[y]=1),P[y]!==L&&(i.vertexAttribDivisor(y,L),P[y]=L)}function b(){let y=r.newAttributes,L=r.enabledAttributes;for(let F=0,I=L.length;F<I;F++)L[F]!==y[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function x(y,L,F,I,P,q,O){O===!0?i.vertexAttribIPointer(y,L,F,P,q):i.vertexAttribPointer(y,L,F,I,P,q)}function v(y,L,F,I){_();let P=I.attributes,q=F.getAttributes(),O=L.defaultAttributeValues;for(let J in q){let V=q[J];if(V.location>=0){let te=P[J];if(te===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),te!==void 0){let re=te.normalized,ae=te.itemSize,Ee=e.get(te);if(Ee===void 0)continue;let me=Ee.buffer,$=Ee.type,ee=Ee.bytesPerElement,he=$===i.INT||$===i.UNSIGNED_INT||te.gpuType===Ko;if(te.isInterleavedBufferAttribute){let ne=te.data,_e=ne.stride,Ae=te.offset;if(ne.isInstancedInterleavedBuffer){for(let Re=0;Re<V.locationSize;Re++)f(V.location+Re,ne.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Re=0;Re<V.locationSize;Re++)m(V.location+Re);i.bindBuffer(i.ARRAY_BUFFER,me);for(let Re=0;Re<V.locationSize;Re++)x(V.location+Re,ae/V.locationSize,$,re,_e*ee,(Ae+ae/V.locationSize*Re)*ee,he)}else{if(te.isInstancedBufferAttribute){for(let ne=0;ne<V.locationSize;ne++)f(V.location+ne,te.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ne=0;ne<V.locationSize;ne++)m(V.location+ne);i.bindBuffer(i.ARRAY_BUFFER,me);for(let ne=0;ne<V.locationSize;ne++)x(V.location+ne,ae/V.locationSize,$,re,ae*ee,ae/V.locationSize*ne*ee,he)}}else if(O!==void 0){let re=O[J];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(V.location,re);break;case 3:i.vertexAttrib3fv(V.location,re);break;case 4:i.vertexAttrib4fv(V.location,re);break;default:i.vertexAttrib1fv(V.location,re)}}}}b()}function A(){R();for(let y in n){let L=n[y];for(let F in L){let I=L[F];for(let P in I)h(I[P].object),delete I[P];delete L[F]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let L=n[y.id];for(let F in L){let I=L[F];for(let P in I)h(I[P].object),delete I[P];delete L[F]}delete n[y.id]}function E(y){for(let L in n){let F=n[L];if(F[y.id]===void 0)continue;let I=F[y.id];for(let P in I)h(I[P].object),delete I[P];delete F[y.id]}}function R(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function qf(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Wt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===Ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==wn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==dn&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function $f(i){let e=this,t=null,n=0,s=!1,r=!1,a=new bn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,x=b*4,v=f.clippingState||null;l.value=v,v=h(g,d,x,p);for(let A=0;A!==x;++A)v[A]=t[A];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,v=p;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Xf(i){let e=new WeakMap;function t(a,o){return o===Ha?a.mapping=Bi:o===Ga&&(a.mapping=Oi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ha||o===Ga)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new To(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var wo=class extends vr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ii=4,sc=[.125,.215,.35,.446,.526,.582],ii=20,Ea=new wo,rc=new Fe,Aa=null,Ca=0,Ra=0,La=!1,ei=(1+Math.sqrt(5))/2,Ri=1/ei,ac=[new B(-ei,Ri,0),new B(ei,Ri,0),new B(-Ri,0,ei),new B(Ri,0,ei),new B(0,ei,-Ri),new B(0,ei,Ri),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Mr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Aa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Aa,Ca,Ra),this._renderer.xr.enabled=La,e.scissorTest=!1,er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bi||e.mapping===Oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Aa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:Ss,format:Wt,colorSpace:$i,depthBuffer:!1},s=oc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yf(r)),this._blurMaterial=Zf(r,e,t)}return s}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,n,s){let o=new Pt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(rc),h.toneMapping=Vn,h.autoClear=!1;let p=new Jt({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),g=new st(new ys,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(rc),_=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):b===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let x=this._cubeSize;er(s,b*x,f>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Bi||e.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;er(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ea)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ac[(s-r-1)%ac.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new st(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ii-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ii;m>ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ii}`);let f=[],b=0;for(let E=0;E<ii;++E){let R=E/_,M=Math.exp(-R*R/2);f.push(M),E===0?b+=M:E<m&&(b+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let v=this._sizeLods[s],A=3*v*(s>x-Ii?s-x+Ii:0),T=4*(this._cubeSize-v);er(t,A,T,3*v,2*v),l.setRenderTarget(t),l.render(u,Ea)}};function Yf(i){let e=[],t=[],n=[],s=i,r=i-Ii+1+sc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ii?l=sc[a-i+Ii-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,b=new Float32Array(_*g*p),x=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let T=0;T<p;T++){let E=T%3*2/3-1,R=T>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];b.set(M,_*g*T),x.set(d,m*g*T);let y=[T,T,T,T,T,T];v.set(y,f*g*T)}let A=new bt;A.setAttribute("position",new ft(b,_)),A.setAttribute("uv",new ft(x,m)),A.setAttribute("faceIndex",new ft(v,f)),e.push(A),s>Ii&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function oc(i,e,t){let n=new En(i,e,t);return n.texture.mapping=Ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function er(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Zf(i,e,t){let n=new Float32Array(ii),s=new B(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sl(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function lc(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function cc(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function Jf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ha||l===Ga,h=l===Bi||l===Oi;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Mr(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Mr(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Kf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ds("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jf(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let b=p.array;_=p.version;for(let x=0,v=b.length;x<v;x+=3){let A=b[x+0],T=b[x+1],E=b[x+2];d.push(A,T,T,E,E,A)}}else if(g!==void 0){let b=g.array;_=g.version;for(let x=0,v=b.length/3-1;x<v;x+=3){let A=x+0,T=x+1,E=x+2;d.push(A,T,T,E,E,A)}}else return;let m=new(jc(d)?yr:_r)(d,1);m.version=_;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Qf(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*_[b];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function em(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function tm(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*A*4*u),E=new gr(T,v,A,u);E.type=dn,E.needsUpdate=!0;let R=x*4;for(let y=0;y<u;y++){let L=m[y],F=f[y],I=b[y],P=v*A*4*y;for(let q=0;q<L.count;q++){let O=q*R;p===!0&&(s.fromBufferAttribute(L,q),T[P+O+0]=s.x,T[P+O+1]=s.y,T[P+O+2]=s.z,T[P+O+3]=0),g===!0&&(s.fromBufferAttribute(F,q),T[P+O+4]=s.x,T[P+O+5]=s.y,T[P+O+6]=s.z,T[P+O+7]=0),_===!0&&(s.fromBufferAttribute(I,q),T[P+O+8]=s.x,T[P+O+9]=s.y,T[P+O+10]=s.z,T[P+O+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new je(v,A)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function nm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Sr=class extends Nt{constructor(e,t,n,s,r,a,o,l,c,h=Ni){if(h!==Ni&&h!==Vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ni&&(n=ri),n===void 0&&h===Vi&&(n=zi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=l!==void 0?l:Xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nh=new Nt,hc=new Sr(1,1),ih=new gr,sh=new Mo,rh=new xr,uc=[],dc=[],pc=new Float32Array(16),fc=new Float32Array(9),mc=new Float32Array(4);function Xi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=uc[s];if(r===void 0&&(r=new Float32Array(s),uc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fr(i,e){let t=dc[e];t===void 0&&(t=new Int32Array(e),dc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;mc.set(n),i.uniformMatrix2fv(this.addr,!1,mc),yt(t,n)}}function lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;fc.set(n),i.uniformMatrix3fv(this.addr,!1,fc),yt(t,n)}}function cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;pc.set(n),i.uniformMatrix4fv(this.addr,!1,pc),yt(t,n)}}function hm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hc.compareFunction=Kc,r=hc):r=nh,t.setTexture2D(e||r,s)}function vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sh,s)}function xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rh,s)}function bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ih,s)}function Mm(i){switch(i){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return am;case 35674:return om;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return hm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return pm;case 5125:return fm;case 36294:return mm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return bm}}function Sm(i,e){i.uniform1fv(this.addr,e)}function Tm(i,e){let t=Xi(e,this.size,2);i.uniform2fv(this.addr,t)}function wm(i,e){let t=Xi(e,this.size,3);i.uniform3fv(this.addr,t)}function Em(i,e){let t=Xi(e,this.size,4);i.uniform4fv(this.addr,t)}function Am(i,e){let t=Xi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cm(i,e){let t=Xi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Rm(i,e){let t=Xi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lm(i,e){i.uniform1iv(this.addr,e)}function Im(i,e){i.uniform2iv(this.addr,e)}function Pm(i,e){i.uniform3iv(this.addr,e)}function Nm(i,e){i.uniform4iv(this.addr,e)}function Dm(i,e){i.uniform1uiv(this.addr,e)}function Um(i,e){i.uniform2uiv(this.addr,e)}function km(i,e){i.uniform3uiv(this.addr,e)}function Fm(i,e){i.uniform4uiv(this.addr,e)}function Bm(i,e,t){let n=this.cache,s=e.length,r=Fr(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||nh,r[a])}function Om(i,e,t){let n=this.cache,s=e.length,r=Fr(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sh,r[a])}function zm(i,e,t){let n=this.cache,s=e.length,r=Fr(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||rh,r[a])}function Vm(i,e,t){let n=this.cache,s=e.length,r=Fr(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ih,r[a])}function Hm(i){switch(i){case 5126:return Sm;case 35664:return Tm;case 35665:return wm;case 35666:return Em;case 35674:return Am;case 35675:return Cm;case 35676:return Rm;case 5124:case 35670:return Lm;case 35667:case 35671:return Im;case 35668:case 35672:return Pm;case 35669:case 35673:return Nm;case 5125:return Dm;case 36294:return Um;case 36295:return km;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Vm}}var Eo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mm(t.type)}},Ao=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hm(t.type)}},Co=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ia=/(\w+)(\])?(\[|\.)?/g;function gc(i,e){i.seq.push(e),i.map[e.id]=e}function Gm(i,e,t){let n=i.name,s=n.length;for(Ia.lastIndex=0;;){let r=Ia.exec(n),a=Ia.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gc(t,c===void 0?new Eo(o,i,e):new Ao(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Co(o),gc(t,u)),t=u}}}var Ui=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Gm(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _c(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qm=37297,Wm=0;function $m(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yc=new ke;function Xm(i){Ge._getMatrix(yc,Ge.workingColorSpace,i);let e=`mat3( ${yc.elements.map(t=>t.toFixed(4))} )`;switch(Ge.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+$m(i.getShaderSource(e),a)}else return s}function Ym(i,e){let t=Xm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zm(i,e){let t;switch(e){case vu:t="Linear";break;case xu:t="Reinhard";break;case bu:t="Cineon";break;case Jo:t="ACESFilmic";break;case Su:t="AgX";break;case Tu:t="Neutral";break;case Mu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tr=new B;function Jm(){Ge.getLuminanceCoefficients(tr);let i=tr.x.toFixed(4),e=tr.y.toFixed(4),t=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function jm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ps(i){return i!==""}function xc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ro(i){return i.replace(e0,n0)}var t0=new Map;function n0(i,e){let t=Oe[e];if(t===void 0){let n=t0.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ro(t)}var i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mc(i){return i.replace(i0,s0)}function s0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function r0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===jh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(e="SHADOWMAP_TYPE_VSM"),e}function a0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bi:case Oi:e="ENVMAP_TYPE_CUBE";break;case Ur:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Oi:e="ENVMAP_MODE_REFRACTION";break}return e}function l0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zc:e="ENVMAP_BLENDING_MULTIPLY";break;case _u:e="ENVMAP_BLENDING_MIX";break;case yu:e="ENVMAP_BLENDING_ADD";break}return e}function c0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function h0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=r0(t),c=a0(t),h=o0(t),u=l0(t),d=c0(t),p=Km(t),g=jm(r),_=s.createProgram(),m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ps).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ps).join(`
`),f.length>0&&(f+=`
`)):(m=[Sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),f=[Sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Vn?Zm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Ym("linearToOutputTexel",t.outputColorSpace),Jm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ps).join(`
`)),a=Ro(a),a=xc(a,t),a=bc(a,t),o=Ro(o),o=xc(o,t),o=bc(o,t),a=Mc(a),o=Mc(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=b+m+a,v=b+f+o,A=_c(s,s.VERTEX_SHADER,x),T=_c(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(L){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_).trim(),I=s.getShaderInfoLog(A).trim(),P=s.getShaderInfoLog(T).trim(),q=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,T);else{let J=vc(s,A,"vertex"),V=vc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+J+`
`+V)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(I===""||P==="")&&(O=!1);O&&(L.diagnostics={runnable:q,programLog:F,vertexShader:{log:I,prefix:m},fragmentShader:{log:P,prefix:f}})}s.deleteShader(A),s.deleteShader(T),R=new Ui(s,_),M=Qm(s,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,qm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}var u0=0,Lo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Io(e),t.set(e,n)),n}},Io=class{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}};function d0(i,e,t,n,s,r,a){let o=new _s,l=new Lo,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,L,F,I){let P=F.fog,q=I.geometry,O=M.isMeshStandardMaterial?F.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),V=J&&J.mapping===Ur?J.image.height:null,te=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ae=re!==void 0?re.length:0,Ee=0;q.morphAttributes.position!==void 0&&(Ee=1),q.morphAttributes.normal!==void 0&&(Ee=2),q.morphAttributes.color!==void 0&&(Ee=3);let me,$,ee,he;if(te){let Ke=un[te];me=Ke.vertexShader,$=Ke.fragmentShader}else me=M.vertexShader,$=M.fragmentShader,l.update(M),ee=l.getVertexShaderID(M),he=l.getFragmentShaderID(M);let ne=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ae=I.isInstancedMesh===!0,Re=I.isBatchedMesh===!0,We=!!M.map,Le=!!M.matcap,Je=!!J,D=!!M.aoMap,Lt=!!M.lightMap,W=!!M.bumpMap,Q=!!M.normalMap,oe=!!M.displacementMap,$e=!!M.emissiveMap,Se=!!M.metalnessMap,C=!!M.roughnessMap,S=M.anisotropy>0,z=M.clearcoat>0,Y=M.dispersion>0,j=M.iridescence>0,Z=M.sheen>0,Te=M.transmission>0,ce=S&&!!M.anisotropyMap,ge=z&&!!M.clearcoatMap,He=z&&!!M.clearcoatNormalMap,ie=z&&!!M.clearcoatRoughnessMap,ye=j&&!!M.iridescenceMap,Ie=j&&!!M.iridescenceThicknessMap,Pe=Z&&!!M.sheenColorMap,ve=Z&&!!M.sheenRoughnessMap,Ve=!!M.specularMap,Be=!!M.specularColorMap,et=!!M.specularIntensityMap,N=Te&&!!M.transmissionMap,ue=Te&&!!M.thicknessMap,X=!!M.gradientMap,K=!!M.alphaMap,fe=M.alphaTest>0,de=!!M.alphaHash,De=!!M.extensions,ht=Vn;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Tt={shaderID:te,shaderType:M.type,shaderName:M.name,vertexShader:me,fragmentShader:$,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:he,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Re,batchingColor:Re&&I._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&I.instanceColor!==null,instancingMorph:Ae&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:$i,alphaToCoverage:!!M.alphaToCoverage,map:We,matcap:Le,envMap:Je,envMapMode:Je&&J.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:Lt,bumpMap:W,normalMap:Q,displacementMap:d&&oe,emissiveMap:$e,normalMapObjectSpace:Q&&M.normalMapType===Ru,normalMapTangentSpace:Q&&M.normalMapType===Cu,metalnessMap:Se,roughnessMap:C,anisotropy:S,anisotropyMap:ce,clearcoat:z,clearcoatMap:ge,clearcoatNormalMap:He,clearcoatRoughnessMap:ie,dispersion:Y,iridescence:j,iridescenceMap:ye,iridescenceThicknessMap:Ie,sheen:Z,sheenColorMap:Pe,sheenRoughnessMap:ve,specularMap:Ve,specularColorMap:Be,specularIntensityMap:et,transmission:Te,transmissionMap:N,thicknessMap:ue,gradientMap:X,opaque:M.transparent===!1&&M.blending===Pi&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:fe,alphaHash:de,combine:M.combine,mapUv:We&&_(M.map.channel),aoMapUv:D&&_(M.aoMap.channel),lightMapUv:Lt&&_(M.lightMap.channel),bumpMapUv:W&&_(M.bumpMap.channel),normalMapUv:Q&&_(M.normalMap.channel),displacementMapUv:oe&&_(M.displacementMap.channel),emissiveMapUv:$e&&_(M.emissiveMap.channel),metalnessMapUv:Se&&_(M.metalnessMap.channel),roughnessMapUv:C&&_(M.roughnessMap.channel),anisotropyMapUv:ce&&_(M.anisotropyMap.channel),clearcoatMapUv:ge&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:He&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(M.sheenRoughnessMap.channel),specularMapUv:Ve&&_(M.specularMap.channel),specularColorMapUv:Be&&_(M.specularColorMap.channel),specularIntensityMapUv:et&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:ue&&_(M.thicknessMap.channel),alphaMapUv:K&&_(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Q||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(We||K),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ee,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:We&&M.map.isVideoTexture===!0&&Ge.getTransfer(M.map.colorSpace)===Qe,decodeVideoTextureEmissive:$e&&M.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(M.emissiveMap.colorSpace)===Qe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ot,flipSided:M.side===Ct,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:De&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&M.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function f(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)y.push(L),y.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(b(y,M),x(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let y=g[M.type],L;if(y){let F=un[y];L=td.clone(F.uniforms)}else L=M.uniforms;return L}function A(M,y){let L;for(let F=0,I=h.length;F<I;F++){let P=h[F];if(P.cacheKey===y){L=P,++L.usedTimes;break}}return L===void 0&&(L=new h0(i,y,M,r),h.push(L)),L}function T(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:R}}function p0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Tc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,_,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),e++,f}function o(u,d,p,g,_,m){let f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,_,m){let f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||f0),n.length>1&&n.sort(d||Tc),s.length>1&&s.sort(d||Tc)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function m0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wc,i.set(n,[a])):s>=r.length?(a=new wc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function g0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Fe};break;case"SpotLight":t={position:new B,direction:new B,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function _0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var y0=0;function v0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function x0(i){let e=new g0,t=_0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new rt,a=new rt;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,b=0,x=0,v=0,A=0,T=0,E=0;c.sort(v0);for(let M=0,y=c.length;M<y;M++){let L=c[M],F=L.color,I=L.intensity,P=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*I,u+=F.g*I,d+=F.b*I;else if(L.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(L.sh.coefficients[O],I);E++}else if(L.isDirectionalLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,V=t.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=L.shadow.matrix,b++}n.directional[p]=O,p++}else if(L.isSpotLight){let O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(F).multiplyScalar(I),O.distance=P,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,n.spot[_]=O;let J=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,J.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=J.matrix,L.castShadow){let V=t.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=q,v++}_++}else if(L.isRectAreaLight){let O=e.get(L);O.color.copy(F).multiplyScalar(I),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=O,m++}else if(L.isPointLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){let J=L.shadow,V=t.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=O,g++}else if(L.isHemisphereLight){let O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(I),O.groundColor.copy(L.groundColor).multiplyScalar(I),n.hemi[f]=O,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==b||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==A||R.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=b,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=A,R.numLightProbes=E,n.version=y0++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let x=c[f];if(x.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Ec(i){let e=new x0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function b0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ec(i),e.set(s,[o])):r>=a.length?(o=new Ec(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Po=class extends Wn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},No=class extends Wn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S0=`uniform sampler2D shadow_pass;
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
}`;function T0(i,e,t){let n=new br,s=new je,r=new je,a=new ut,o=new Po({depthPacking:Au}),l=new No,c={},h=t.maxTextureSize,u={[Hn]:Ct,[Ct]:Hn,[Ot]:Ot},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:M0,fragmentShader:S0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new st(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let f=this.type;this.render=function(T,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(zn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=f!==xn&&this.type===xn,P=f===xn&&this.type!==xn;for(let q=0,O=T.length;q<O;q++){let J=T[q],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let te=V.getFrameExtents();if(s.multiply(te),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,V.mapSize.y=r.y)),V.map===null||I===!0||P===!0){let ae=this.type!==xn?{minFilter:Xt,magFilter:Xt}:{};V.map!==null&&V.map.dispose(),V.map=new En(s.x,s.y,ae),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let re=V.getViewportCount();for(let ae=0;ae<re;ae++){let Ee=V.getViewport(ae);a.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),F.viewport(a),V.updateMatrices(J,ae),n=V.getFrustum(),v(E,R,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===xn&&b(V,R),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,L)};function b(T,E){let R=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new En(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,R,p,_,null)}function x(T,E,R,M){let y=null,L=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)y=L;else if(y=R.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=y.uuid,I=E.uuid,P=c[F];P===void 0&&(P={},c[F]=P);let q=P[I];q===void 0&&(q=y.clone(),P[I]=q,E.addEventListener("dispose",A)),y=q}if(y.visible=E.visible,y.wireframe=E.wireframe,M===xn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=i.properties.get(y);F.light=R}return y}function v(T,E,R,M,y){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===xn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let I=e.update(T),P=T.material;if(Array.isArray(P)){let q=I.groups;for(let O=0,J=q.length;O<J;O++){let V=q[O],te=P[V.materialIndex];if(te&&te.visible){let re=x(T,te,M,y);T.onBeforeShadow(i,T,E,R,I,re,V),i.renderBufferDirect(R,null,I,re,T,V),T.onAfterShadow(i,T,E,R,I,re,V)}}}else if(P.visible){let q=x(T,P,M,y);T.onBeforeShadow(i,T,E,R,I,q,null),i.renderBufferDirect(R,null,I,q,T,null),T.onAfterShadow(i,T,E,R,I,q,null)}}let F=T.children;for(let I=0,P=F.length;I<P;I++)v(F[I],E,R,M,y)}function A(T){T.target.removeEventListener("dispose",A);for(let R in c){let M=c[R],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var w0={[Ua]:ka,[Fa]:za,[Ba]:Va,[Fi]:Oa,[ka]:Ua,[za]:Fa,[Va]:Ba,[Oa]:Fi};function E0(i,e){function t(){let N=!1,ue=new ut,X=null,K=new ut(0,0,0,0);return{setMask:function(fe){X!==fe&&!N&&(i.colorMask(fe,fe,fe,fe),X=fe)},setLocked:function(fe){N=fe},setClear:function(fe,de,De,ht,Tt){Tt===!0&&(fe*=ht,de*=ht,De*=ht),ue.set(fe,de,De,ht),K.equals(ue)===!1&&(i.clearColor(fe,de,De,ht),K.copy(ue))},reset:function(){N=!1,X=null,K.set(-1,0,0,0)}}}function n(){let N=!1,ue=!1,X=null,K=null,fe=null;return{setReversed:function(de){if(ue!==de){let De=e.get("EXT_clip_control");ue?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);let ht=fe;fe=null,this.setClear(ht)}ue=de},getReversed:function(){return ue},setTest:function(de){de?ne(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(de){X!==de&&!N&&(i.depthMask(de),X=de)},setFunc:function(de){if(ue&&(de=w0[de]),K!==de){switch(de){case Ua:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=de}},setLocked:function(de){N=de},setClear:function(de){fe!==de&&(ue&&(de=1-de),i.clearDepth(de),fe=de)},reset:function(){N=!1,X=null,K=null,fe=null,ue=!1}}}function s(){let N=!1,ue=null,X=null,K=null,fe=null,de=null,De=null,ht=null,Tt=null;return{setTest:function(Ke){N||(Ke?ne(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Ke){ue!==Ke&&!N&&(i.stencilMask(Ke),ue=Ke)},setFunc:function(Ke,jt,pn){(X!==Ke||K!==jt||fe!==pn)&&(i.stencilFunc(Ke,jt,pn),X=Ke,K=jt,fe=pn)},setOp:function(Ke,jt,pn){(de!==Ke||De!==jt||ht!==pn)&&(i.stencilOp(Ke,jt,pn),de=Ke,De=jt,ht=pn)},setLocked:function(Ke){N=Ke},setClear:function(Ke){Tt!==Ke&&(i.clearStencil(Ke),Tt=Ke)},reset:function(){N=!1,ue=null,X=null,K=null,fe=null,de=null,De=null,ht=null,Tt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,x=null,v=null,A=null,T=null,E=new Fe(0,0,0),R=0,M=!1,y=null,L=null,F=null,I=null,P=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=J>=2);let te=null,re={},ae=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),me=new ut().fromArray(ae),$=new ut().fromArray(Ee);function ee(N,ue,X,K){let fe=new Uint8Array(4),de=i.createTexture();i.bindTexture(N,de),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<X;De++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ue+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return de}let he={};he[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(Fi),W(!1),Q(Rl),ne(i.CULL_FACE),D(zn);function ne(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function _e(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ae(N,ue){return u[N]!==ue?(i.bindFramebuffer(N,ue),u[N]=ue,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Re(N,ue){let X=p,K=!1;if(N){X=d.get(ue),X===void 0&&(X=[],d.set(ue,X));let fe=N.textures;if(X.length!==fe.length||X[0]!==i.COLOR_ATTACHMENT0){for(let de=0,De=fe.length;de<De;de++)X[de]=i.COLOR_ATTACHMENT0+de;X.length=fe.length,K=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,K=!0);K&&i.drawBuffers(X)}function We(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Le={[ti]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};Le[nu]=i.MIN,Le[iu]=i.MAX;let Je={[su]:i.ZERO,[ru]:i.ONE,[au]:i.SRC_COLOR,[Na]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[hu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[ou]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[cu]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[fu]:i.ONE_MINUS_CONSTANT_COLOR,[mu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function D(N,ue,X,K,fe,de,De,ht,Tt,Ke){if(N===zn){_===!0&&(_e(i.BLEND),_=!1);return}if(_===!1&&(ne(i.BLEND),_=!0),N!==Qh){if(N!==m||Ke!==M){if((f!==ti||v!==ti)&&(i.blendEquation(i.FUNC_ADD),f=ti,v=ti),Ke)switch(N){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,x=null,A=null,T=null,E.set(0,0,0),R=0,m=N,M=Ke}return}fe=fe||ue,de=de||X,De=De||K,(ue!==f||fe!==v)&&(i.blendEquationSeparate(Le[ue],Le[fe]),f=ue,v=fe),(X!==b||K!==x||de!==A||De!==T)&&(i.blendFuncSeparate(Je[X],Je[K],Je[de],Je[De]),b=X,x=K,A=de,T=De),(ht.equals(E)===!1||Tt!==R)&&(i.blendColor(ht.r,ht.g,ht.b,Tt),E.copy(ht),R=Tt),m=N,M=!1}function Lt(N,ue){N.side===Ot?_e(i.CULL_FACE):ne(i.CULL_FACE);let X=N.side===Ct;ue&&(X=!X),W(X),N.blending===Pi&&N.transparent===!1?D(zn):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let K=N.stencilWrite;o.setTest(K),K&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),$e(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function Q(N){N!==Jh?(ne(i.CULL_FACE),N!==L&&(N===Rl?i.cullFace(i.BACK):N===Kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),L=N}function oe(N){N!==F&&(O&&i.lineWidth(N),F=N)}function $e(N,ue,X){N?(ne(i.POLYGON_OFFSET_FILL),(I!==ue||P!==X)&&(i.polygonOffset(ue,X),I=ue,P=X)):_e(i.POLYGON_OFFSET_FILL)}function Se(N){N?ne(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+q-1),te!==N&&(i.activeTexture(N),te=N)}function S(N,ue,X){X===void 0&&(te===null?X=i.TEXTURE0+q-1:X=te);let K=re[X];K===void 0&&(K={type:void 0,texture:void 0},re[X]=K),(K.type!==N||K.texture!==ue)&&(te!==X&&(i.activeTexture(X),te=X),i.bindTexture(N,ue||he[N]),K.type=N,K.texture=ue)}function z(){let N=re[te];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function He(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(N){me.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),me.copy(N))}function ve(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function Ve(N,ue){let X=c.get(ue);X===void 0&&(X=new WeakMap,c.set(ue,X));let K=X.get(N);K===void 0&&(K=i.getUniformBlockIndex(ue,N.name),X.set(N,K))}function Be(N,ue){let K=c.get(ue).get(N);l.get(ue)!==K&&(i.uniformBlockBinding(ue,K,N.__bindingPointIndex),l.set(ue,K))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,re={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,x=null,v=null,A=null,T=null,E=new Fe(0,0,0),R=0,M=!1,y=null,L=null,F=null,I=null,P=null,me.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:_e,bindFramebuffer:Ae,drawBuffers:Re,useProgram:We,setBlending:D,setMaterial:Lt,setFlipSided:W,setCullFace:Q,setLineWidth:oe,setPolygonOffset:$e,setScissorTest:Se,activeTexture:C,bindTexture:S,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:ye,texImage3D:Ie,updateUBOMapping:Ve,uniformBlockBinding:Be,texStorage2D:He,texStorage3D:ie,texSubImage2D:Z,texSubImage3D:Te,compressedTexSubImage2D:ce,compressedTexSubImage3D:ge,scissor:Pe,viewport:ve,reset:et}}function Ac(i,e,t,n){let s=A0(n);switch(t){case Wc:return i*e;case Xc:return i*e;case Yc:return i*e*2;case el:return i*e/s.components*s.byteLength;case tl:return i*e/s.components*s.byteLength;case Zc:return i*e*2/s.components*s.byteLength;case nl:return i*e*2/s.components*s.byteLength;case $c:return i*e*3/s.components*s.byteLength;case Wt:return i*e*4/s.components*s.byteLength;case il:return i*e*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:case Ya:return Math.max(i,16)*Math.max(e,8)/4;case Wa:case Xa:return Math.max(i,8)*Math.max(e,8)/2;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dr:case po:case fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jc:case mo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case go:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A0(i){switch(i){case wn:case Hc:return{byteLength:1,components:1};case ms:case Gc:case Ss:return{byteLength:2,components:1};case jo:case Qo:return{byteLength:2,components:4};case ri:case Ko:case dn:return{byteLength:4,components:1};case qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function C0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return p?new OffscreenCanvas(C,S):gs("canvas")}function _(C,S,z){let Y=1,j=Se(C);if((j.width>z||j.height>z)&&(Y=z/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(Y*j.width),Te=Math.floor(Y*j.height);u===void 0&&(u=g(Z,Te));let ce=S?g(Z,Te):u;return ce.width=Z,ce.height=Te,ce.getContext("2d").drawImage(C,0,0,Z,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+Te+")."),ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,S,z,Y,j=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=S;if(S===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),S===i.RGBA){let Te=j?kr:Ge.getTransfer(Y);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=Te===Qe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(C,S){let z;return C?S===null||S===ri||S===zi?z=i.DEPTH24_STENCIL8:S===dn?z=i.DEPTH32F_STENCIL8:S===ms&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ri||S===zi?z=i.DEPTH_COMPONENT24:S===dn?z=i.DEPTH_COMPONENT32F:S===ms&&(z=i.DEPTH_COMPONENT16),z}function A(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xt&&C.minFilter!==zt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){let S=C.target;S.removeEventListener("dispose",T),R(S),S.isVideoTexture&&h.delete(S)}function E(C){let S=C.target;S.removeEventListener("dispose",E),y(S)}function R(C){let S=n.get(C);if(S.__webglInit===void 0)return;let z=C.source,Y=d.get(z);if(Y){let j=Y[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(C),Object.keys(Y).length===0&&d.delete(z)}n.remove(C)}function M(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let z=C.source,Y=d.get(z);delete Y[S.__cacheKey],a.memory.textures--}function y(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let j=0;j<S.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(S.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=C.textures;for(let Y=0,j=z.length;Y<j;Y++){let Z=n.get(z[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(z[Y])}n.remove(C)}let L=0;function F(){L=0}function I(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function P(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function q(C,S){let z=n.get(C);if(C.isVideoTexture&&oe(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,C,S);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function O(C,S){let z=n.get(C);if(C.version>0&&z.__version!==C.version){$(z,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function J(C,S){let z=n.get(C);if(C.version>0&&z.__version!==C.version){$(z,C,S);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function V(C,S){let z=n.get(C);if(C.version>0&&z.__version!==C.version){ee(z,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let te={[si]:i.REPEAT,[rn]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},re={[Xt]:i.NEAREST,[wu]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[na]:i.LINEAR_MIPMAP_NEAREST,[Mn]:i.LINEAR_MIPMAP_LINEAR},ae={[Lu]:i.NEVER,[ku]:i.ALWAYS,[Iu]:i.LESS,[Kc]:i.LEQUAL,[Pu]:i.EQUAL,[Uu]:i.GEQUAL,[Nu]:i.GREATER,[Du]:i.NOTEQUAL};function Ee(C,S){if(S.type===dn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===zt||S.magFilter===na||S.magFilter===Us||S.magFilter===Mn||S.minFilter===zt||S.minFilter===na||S.minFilter===Us||S.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,te[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,te[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,te[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,re[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Xt||S.minFilter!==Us&&S.minFilter!==Mn||S.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function me(C,S){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));let Y=S.source,j=d.get(Y);j===void 0&&(j={},d.set(Y,j));let Z=P(S);if(Z!==C.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[Z].usedTimes++;let Te=j[C.__cacheKey];Te!==void 0&&(j[C.__cacheKey].usedTimes--,Te.usedTimes===0&&M(S)),C.__cacheKey=Z,C.__webglTexture=j[Z].texture}return z}function $(C,S,z){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);let j=me(C,S),Z=S.source;t.bindTexture(Y,C.__webglTexture,i.TEXTURE0+z);let Te=n.get(Z);if(Z.version!==Te.__version||j===!0){t.activeTexture(i.TEXTURE0+z);let ce=Ge.getPrimaries(Ge.workingColorSpace),ge=S.colorSpace===sn?null:Ge.getPrimaries(S.colorSpace),He=S.colorSpace===sn||ce===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let ie=_(S.image,!1,s.maxTextureSize);ie=$e(S,ie);let ye=r.convert(S.format,S.colorSpace),Ie=r.convert(S.type),Pe=x(S.internalFormat,ye,Ie,S.colorSpace,S.isVideoTexture);Ee(Y,S);let ve,Ve=S.mipmaps,Be=S.isVideoTexture!==!0,et=Te.__version===void 0||j===!0,N=Z.dataReady,ue=A(S,ie);if(S.isDepthTexture)Pe=v(S.format===Vi,S.type),et&&(Be?t.texStorage2D(i.TEXTURE_2D,1,Pe,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ie.width,ie.height,0,ye,Ie,null));else if(S.isDataTexture)if(Ve.length>0){Be&&et&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Ve[0].width,Ve[0].height);for(let X=0,K=Ve.length;X<K;X++)ve=Ve[X],Be?N&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ve.width,ve.height,ye,Ie,ve.data):t.texImage2D(i.TEXTURE_2D,X,Pe,ve.width,ve.height,0,ye,Ie,ve.data);S.generateMipmaps=!1}else Be?(et&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,ie.width,ie.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,ye,Ie,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,ie.width,ie.height,0,ye,Ie,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Be&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,Ve[0].width,Ve[0].height,ie.depth);for(let X=0,K=Ve.length;X<K;X++)if(ve=Ve[X],S.format!==Wt)if(ye!==null)if(Be){if(N)if(S.layerUpdates.size>0){let fe=Ac(ve.width,ve.height,S.format,S.type);for(let de of S.layerUpdates){let De=ve.data.subarray(de*fe/ve.data.BYTES_PER_ELEMENT,(de+1)*fe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,de,ve.width,ve.height,1,ye,De)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ve.width,ve.height,ie.depth,ye,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Pe,ve.width,ve.height,ie.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ve.width,ve.height,ie.depth,ye,Ie,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,Pe,ve.width,ve.height,ie.depth,0,ye,Ie,ve.data)}else{Be&&et&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Ve[0].width,Ve[0].height);for(let X=0,K=Ve.length;X<K;X++)ve=Ve[X],S.format!==Wt?ye!==null?Be?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,ve.width,ve.height,ye,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,X,Pe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?N&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ve.width,ve.height,ye,Ie,ve.data):t.texImage2D(i.TEXTURE_2D,X,Pe,ve.width,ve.height,0,ye,Ie,ve.data)}else if(S.isDataArrayTexture)if(Be){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,ie.width,ie.height,ie.depth),N)if(S.layerUpdates.size>0){let X=Ac(ie.width,ie.height,S.format,S.type);for(let K of S.layerUpdates){let fe=ie.data.subarray(K*X/ie.data.BYTES_PER_ELEMENT,(K+1)*X/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,ye,Ie,fe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ye,Ie,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ie.width,ie.height,ie.depth,0,ye,Ie,ie.data);else if(S.isData3DTexture)Be?(et&&t.texStorage3D(i.TEXTURE_3D,ue,Pe,ie.width,ie.height,ie.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ye,Ie,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ie.width,ie.height,ie.depth,0,ye,Ie,ie.data);else if(S.isFramebufferTexture){if(et)if(Be)t.texStorage2D(i.TEXTURE_2D,ue,Pe,ie.width,ie.height);else{let X=ie.width,K=ie.height;for(let fe=0;fe<ue;fe++)t.texImage2D(i.TEXTURE_2D,fe,Pe,X,K,0,ye,Ie,null),X>>=1,K>>=1}}else if(Ve.length>0){if(Be&&et){let X=Se(Ve[0]);t.texStorage2D(i.TEXTURE_2D,ue,Pe,X.width,X.height)}for(let X=0,K=Ve.length;X<K;X++)ve=Ve[X],Be?N&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ye,Ie,ve):t.texImage2D(i.TEXTURE_2D,X,Pe,ye,Ie,ve);S.generateMipmaps=!1}else if(Be){if(et){let X=Se(ie);t.texStorage2D(i.TEXTURE_2D,ue,Pe,X.width,X.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ie,ie)}else t.texImage2D(i.TEXTURE_2D,0,Pe,ye,Ie,ie);m(S)&&f(Y),Te.__version=Z.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ee(C,S,z){if(S.image.length!==6)return;let Y=me(C,S),j=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let Z=n.get(j);if(j.version!==Z.__version||Y===!0){t.activeTexture(i.TEXTURE0+z);let Te=Ge.getPrimaries(Ge.workingColorSpace),ce=S.colorSpace===sn?null:Ge.getPrimaries(S.colorSpace),ge=S.colorSpace===sn||Te===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let He=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let K=0;K<6;K++)!He&&!ie?ye[K]=_(S.image[K],!0,s.maxCubemapSize):ye[K]=ie?S.image[K].image:S.image[K],ye[K]=$e(S,ye[K]);let Ie=ye[0],Pe=r.convert(S.format,S.colorSpace),ve=r.convert(S.type),Ve=x(S.internalFormat,Pe,ve,S.colorSpace),Be=S.isVideoTexture!==!0,et=Z.__version===void 0||Y===!0,N=j.dataReady,ue=A(S,Ie);Ee(i.TEXTURE_CUBE_MAP,S);let X;if(He){Be&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ve,Ie.width,Ie.height);for(let K=0;K<6;K++){X=ye[K].mipmaps;for(let fe=0;fe<X.length;fe++){let de=X[fe];S.format!==Wt?Pe!==null?Be?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,de.width,de.height,Pe,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,Ve,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,de.width,de.height,Pe,ve,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,Ve,de.width,de.height,0,Pe,ve,de.data)}}}else{if(X=S.mipmaps,Be&&et){X.length>0&&ue++;let K=Se(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ve,K.width,K.height)}for(let K=0;K<6;K++)if(ie){Be?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ye[K].width,ye[K].height,Pe,ve,ye[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ve,ye[K].width,ye[K].height,0,Pe,ve,ye[K].data);for(let fe=0;fe<X.length;fe++){let De=X[fe].image[K].image;Be?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,De.width,De.height,Pe,ve,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,Ve,De.width,De.height,0,Pe,ve,De.data)}}else{Be?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Pe,ve,ye[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ve,Pe,ve,ye[K]);for(let fe=0;fe<X.length;fe++){let de=X[fe];Be?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,Pe,ve,de.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,Ve,Pe,ve,de.image[K])}}}m(S)&&f(i.TEXTURE_CUBE_MAP),Z.__version=j.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function he(C,S,z,Y,j,Z){let Te=r.convert(z.format,z.colorSpace),ce=r.convert(z.type),ge=x(z.internalFormat,Te,ce,z.colorSpace),He=n.get(S),ie=n.get(z);if(ie.__renderTarget=S,!He.__hasExternalTextures){let ye=Math.max(1,S.width>>Z),Ie=Math.max(1,S.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,Z,ge,ye,Ie,S.depth,0,Te,ce,null):t.texImage2D(j,Z,ge,ye,Ie,0,Te,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Q(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,ie.__webglTexture,0,W(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,ie.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(C,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let Y=S.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,Z=v(S.stencilBuffer,j),Te=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=W(S);Q(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,Z,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,C)}else{let Y=S.textures;for(let j=0;j<Y.length;j++){let Z=Y[j],Te=r.convert(Z.format,Z.colorSpace),ce=r.convert(Z.type),ge=x(Z.internalFormat,Te,ce,Z.colorSpace),He=W(S);z&&Q(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,He,ge,S.width,S.height):Q(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He,ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let j=Y.__webglTexture,Z=W(S);if(S.depthTexture.format===Ni)Q(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(S.depthTexture.format===Vi)Q(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ae(C){let S=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=Y}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");_e(S.__webglFramebuffer,C)}else if(z){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),ne(S.__webglDepthbuffer[Y],C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ne(S.__webglDepthbuffer,C,!1);else{let Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(C,S,z){let Y=n.get(C);S!==void 0&&he(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ae(C)}function We(C){let S=C.texture,z=n.get(C),Y=n.get(S);C.addEventListener("dispose",E);let j=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Te=j.length>1;if(Te||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,a.memory.textures++),Z){z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ce]=[];for(let ge=0;ge<S.mipmaps.length;ge++)z.__webglFramebuffer[ce][ge]=i.createFramebuffer()}else z.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ce=0;ce<S.mipmaps.length;ce++)z.__webglFramebuffer[ce]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ce=0,ge=j.length;ce<ge;ce++){let He=n.get(j[ce]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Q(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ce=0;ce<j.length;ce++){let ge=j[ce];z.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ce]);let He=r.convert(ge.format,ge.colorSpace),ie=r.convert(ge.type),ye=x(ge.internalFormat,He,ie,ge.colorSpace,C.isXRRenderTarget===!0),Ie=W(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,ye,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,z.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,S);for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)he(z.__webglFramebuffer[ce][ge],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ge);else he(z.__webglFramebuffer[ce],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(S)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ce=0,ge=j.length;ce<ge;ce++){let He=j[ce],ie=n.get(He);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),Ee(i.TEXTURE_2D,He),he(z.__webglFramebuffer,C,He,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,0),m(He)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Y.__webglTexture),Ee(ce,S),S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)he(z.__webglFramebuffer[ge],C,S,i.COLOR_ATTACHMENT0,ce,ge);else he(z.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,ce,0);m(S)&&f(ce),t.unbindTexture()}C.depthBuffer&&Ae(C)}function Le(C){let S=C.textures;for(let z=0,Y=S.length;z<Y;z++){let j=S[z];if(m(j)){let Z=b(C),Te=n.get(j).__webglTexture;t.bindTexture(Z,Te),f(Z),t.unbindTexture()}}}let Je=[],D=[];function Lt(C){if(C.samples>0){if(Q(C)===!1){let S=C.textures,z=C.width,Y=C.height,j=i.COLOR_BUFFER_BIT,Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(C),ce=S.length>1;if(ce)for(let ge=0;ge<S.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ge=0;ge<S.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ge]);let He=n.get(S[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,j,i.NEAREST),l===!0&&(Je.length=0,D.length=0,Je.push(i.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Je.push(Z),D.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let ge=0;ge<S.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ge]);let He=n.get(S[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function W(C){return Math.min(s.maxSamples,C.samples)}function Q(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function oe(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function $e(C,S){let z=C.colorSpace,Y=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==$i&&z!==sn&&(Ge.getTransfer(z)===Qe?(Y!==Wt||j!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Se(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=O,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Re,this.setupRenderTarget=We,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Q}function R0(i,e){function t(n,s=sn){let r,a=Ge.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Ss)return i.HALF_FLOAT;if(n===Wc)return i.ALPHA;if(n===$c)return i.RGB;if(n===Wt)return i.RGBA;if(n===Xc)return i.LUMINANCE;if(n===Yc)return i.LUMINANCE_ALPHA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===Zc)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(a===Qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===$a||n===Xa||n===Ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ja||n===Ka)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===Ja)return a===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===Qa||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===to)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===no)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===io)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ro)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ao)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dr||n===po||n===fo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dr)return a===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===mo||n===go||n===_o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Do=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},$t=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},L0={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P0=`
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

}`,Uo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Nt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:I0,fragmentShader:P0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ko=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,_=new Uo,m=t.getContextAttributes(),f=null,b=null,x=[],v=[],A=new je,T=null,E=new Pt;E.viewport=new ut;let R=new Pt;R.viewport=new ut;let M=[E,R],y=new Do,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ee=x[$];return ee===void 0&&(ee=new fs,x[$]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function($){let ee=x[$];return ee===void 0&&(ee=new fs,x[$]=ee),ee.getGripSpace()},this.getHand=function($){let ee=x[$];return ee===void 0&&(ee=new fs,x[$]=ee),ee.getHandSpace()};function I($){let ee=v.indexOf($.inputSource);if(ee===-1)return;let he=x[ee];he!==void 0&&(he.update($.inputSource,$.frame,c||a),he.dispatchEvent({type:$.type,data:$.inputSource}))}function P(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",q);for(let $=0;$<x.length;$++){let ee=v[$];ee!==null&&(v[$]=null,x[$].disconnect(ee))}L=null,F=null,_.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,b=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",P),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new En(p.framebufferWidth,p.framebufferHeight,{format:Wt,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,he=null,ne=null;m.depth&&(ne=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Vi:Ni,he=m.stencil?zi:ri);let _e={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new En(d.textureWidth,d.textureHeight,{format:Wt,type:wn,depthTexture:new Sr(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q($){for(let ee=0;ee<$.removed.length;ee++){let he=$.removed[ee],ne=v.indexOf(he);ne>=0&&(v[ne]=null,x[ne].disconnect(he))}for(let ee=0;ee<$.added.length;ee++){let he=$.added[ee],ne=v.indexOf(he);if(ne===-1){for(let Ae=0;Ae<x.length;Ae++)if(Ae>=v.length){v.push(he),ne=Ae;break}else if(v[Ae]===null){v[Ae]=he,ne=Ae;break}if(ne===-1)break}let _e=x[ne];_e&&_e.connect(he)}}let O=new B,J=new B;function V($,ee,he){O.setFromMatrixPosition(ee.matrixWorld),J.setFromMatrixPosition(he.matrixWorld);let ne=O.distanceTo(J),_e=ee.projectionMatrix.elements,Ae=he.projectionMatrix.elements,Re=_e[14]/(_e[10]-1),We=_e[14]/(_e[10]+1),Le=(_e[9]+1)/_e[5],Je=(_e[9]-1)/_e[5],D=(_e[8]-1)/_e[0],Lt=(Ae[8]+1)/Ae[0],W=Re*D,Q=Re*Lt,oe=ne/(-D+Lt),$e=oe*-D;if(ee.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX($e),$.translateZ(oe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),_e[10]===-1)$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Se=Re+oe,C=We+oe,S=W-$e,z=Q+(ne-$e),Y=Le*We/C*Se,j=Je*We/C*Se;$.projectionMatrix.makePerspective(S,z,Y,j,Se,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function te($,ee){ee===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ee.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ee=$.near,he=$.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(he=_.depthFar)),y.near=R.near=E.near=ee,y.far=R.far=E.far=he,(L!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,F=y.far),E.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,y.layers.mask=E.layers.mask|R.layers.mask;let ne=$.parent,_e=y.cameras;te(y,ne);for(let Ae=0;Ae<_e.length;Ae++)te(_e[Ae],ne);_e.length===2?V(y,E,R):y.projectionMatrix.copy(E.projectionMatrix),re($,y,ne)};function re($,ee,he){he===null?$.matrix.copy(ee.matrixWorld):($.matrix.copy(he.matrixWorld),$.matrix.invert(),$.matrix.multiply(ee.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=vo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ae=null;function Ee($,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){let he=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ne=!1;he.length!==y.cameras.length&&(y.cameras.length=0,ne=!0);for(let Ae=0;Ae<he.length;Ae++){let Re=he[Ae],We=null;if(p!==null)We=p.getViewport(Re);else{let Je=u.getViewSubImage(d,Re);We=Je.viewport,Ae===0&&(e.setRenderTargetTextures(b,Je.colorTexture,d.ignoreDepthValues?void 0:Je.depthStencilTexture),e.setRenderTarget(b))}let Le=M[Ae];Le===void 0&&(Le=new Pt,Le.layers.enable(Ae),Le.viewport=new ut,M[Ae]=Le),Le.matrix.fromArray(Re.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Re.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(We.x,We.y,We.width,We.height),Ae===0&&(y.matrix.copy(Le.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ne===!0&&y.cameras.push(Le)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let Ae=u.getDepthInformation(he[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(e,Ae,s.renderState)}}for(let he=0;he<x.length;he++){let ne=v[he],_e=x[he];ne!==null&&_e!==void 0&&_e.update(ne,ee,c||a)}ae&&ae($,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let me=new th;me.setAnimationLoop(Ee),this.setAnimationLoop=function($){ae=$},this.dispose=function(){}}},Qn=new an,N0=new rt;function D0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,eh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ct&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ct&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=e.get(f),x=b.envMap,v=b.envMapRotation;x&&(m.envMap.value=x,Qn.copy(v),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),m.envMapRotation.value.setFromMatrix4(N0.makeRotationFromEuler(Qn)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=x*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ct&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let v=x.program;n.uniformBlockBinding(b,v)}function c(b,x){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));let A=x.program;n.updateUBOMapping(b,A);let T=e.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function h(b){let x=u();b.__bindingPointIndex=x;let v=i.createBuffer(),A=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let x=s[b.id],v=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,E=v.length;T<E;T++){let R=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,y=R.length;M<y;M++){let L=R[M];if(p(L,T,M,A)===!0){let F=L.__offset,I=Array.isArray(L.value)?L.value:[L.value],P=0;for(let q=0;q<I.length;q++){let O=I[q],J=_(O);typeof O=="number"||typeof O=="boolean"?(L.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,F+P,L.__data)):O.isMatrix3?(L.__data[0]=O.elements[0],L.__data[1]=O.elements[1],L.__data[2]=O.elements[2],L.__data[3]=0,L.__data[4]=O.elements[3],L.__data[5]=O.elements[4],L.__data[6]=O.elements[5],L.__data[7]=0,L.__data[8]=O.elements[6],L.__data[9]=O.elements[7],L.__data[10]=O.elements[8],L.__data[11]=0):(O.toArray(L.__data,P),P+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,x,v,A){let T=b.value,E=x+"_"+v;if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:A[E]=T.clone(),!0;{let R=A[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return A[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(b){let x=b.uniforms,v=0,A=16;for(let E=0,R=x.length;E<R;E++){let M=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,L=M.length;y<L;y++){let F=M[y],I=Array.isArray(F.value)?F.value:[F.value];for(let P=0,q=I.length;P<q;P++){let O=I[P],J=_(O),V=v%A,te=V%J.boundary,re=V+te;v+=te,re!==0&&A-re<J.storage&&(v+=A-re),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=J.storage}}}let T=v%A;return T>0&&(v+=A-T),b.__size=v,b.__cache={},this}function _(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Tr=class{constructor(e={}){let{canvas:t=Bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=Vn,this.toneMappingExposure=1;let v=this,A=!1,T=0,E=0,R=null,M=-1,y=null,L=new ut,F=new ut,I=null,P=new Fe(0),q=0,O=t.width,J=t.height,V=1,te=null,re=null,ae=new ut(0,0,O,J),Ee=new ut(0,0,O,J),me=!1,$=new br,ee=!1,he=!1,ne=new rt,_e=new rt,Ae=new B,Re=new ut,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Je(){return R===null?V:1}let D=n;function Lt(w,U){return t.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){let U="webgl2";if(D=Lt(U,w),D===null)throw Lt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let W,Q,oe,$e,Se,C,S,z,Y,j,Z,Te,ce,ge,He,ie,ye,Ie,Pe,ve,Ve,Be,et,N;function ue(){W=new Kf(D),W.init(),Be=new R0(D,W),Q=new Wf(D,W,e,Be),oe=new E0(D,W),Q.reverseDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),$e=new em(D),Se=new p0,C=new C0(D,W,oe,Se,Q,Be,$e),S=new Xf(v),z=new Jf(v),Y=new ad(D),et=new Gf(D,Y),j=new jf(D,Y,$e,et),Z=new nm(D,j,Y,$e),Pe=new tm(D,Q,C),ie=new $f(Se),Te=new d0(v,S,z,W,Q,et,ie),ce=new D0(v,Se),ge=new m0,He=new b0(W),Ie=new Hf(v,S,z,oe,Z,p,l),ye=new T0(v,Z,Q),N=new U0(D,$e,Q,oe),ve=new qf(D,W,$e),Ve=new Qf(D,W,$e),$e.programs=Te.programs,v.capabilities=Q,v.extensions=W,v.properties=Se,v.renderLists=ge,v.shadowMap=ye,v.state=oe,v.info=$e}ue();let X=new ko(v,D);this.xr=X,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=W.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=W.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(O,J,!1))},this.getSize=function(w){return w.set(O,J)},this.setSize=function(w,U,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,J=U,t.width=Math.floor(w*V),t.height=Math.floor(U*V),H===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(O*V,J*V).floor()},this.setDrawingBufferSize=function(w,U,H){O=w,J=U,V=H,t.width=Math.floor(w*H),t.height=Math.floor(U*H),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(ae)},this.setViewport=function(w,U,H,G){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,U,H,G),oe.viewport(L.copy(ae).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(Ee)},this.setScissor=function(w,U,H,G){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,U,H,G),oe.scissor(F.copy(Ee).multiplyScalar(V).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(w){oe.setScissorTest(me=w)},this.setOpaqueSort=function(w){te=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(w=!0,U=!0,H=!0){let G=0;if(w){let k=!1;if(R!==null){let se=R.texture.format;k=se===il||se===nl||se===tl}if(k){let se=R.texture.type,pe=se===wn||se===ri||se===ms||se===zi||se===jo||se===Qo,xe=Ie.getClearColor(),be=Ie.getClearAlpha(),Ne=xe.r,Ue=xe.g,Me=xe.b;pe?(g[0]=Ne,g[1]=Ue,g[2]=Me,g[3]=be,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ne,_[1]=Ue,_[2]=Me,_[3]=be,D.clearBufferiv(D.COLOR,0,_))}else G|=D.COLOR_BUFFER_BIT}U&&(G|=D.DEPTH_BUFFER_BIT),H&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ge.dispose(),He.dispose(),Se.dispose(),S.dispose(),z.dispose(),Z.dispose(),et.dispose(),N.dispose(),Te.dispose(),X.dispose(),X.removeEventListener("sessionstart",bl),X.removeEventListener("sessionend",Ml),Xn.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=$e.autoReset,U=ye.enabled,H=ye.autoUpdate,G=ye.needsUpdate,k=ye.type;ue(),$e.autoReset=w,ye.enabled=U,ye.autoUpdate=H,ye.needsUpdate=G,ye.type=k}function de(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function De(w){let U=w.target;U.removeEventListener("dispose",De),ht(U)}function ht(w){Tt(w),Se.remove(w)}function Tt(w){let U=Se.get(w).programs;U!==void 0&&(U.forEach(function(H){Te.releaseProgram(H)}),w.isShaderMaterial&&Te.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,H,G,k,se){U===null&&(U=We);let pe=k.isMesh&&k.matrixWorld.determinant()<0,xe=Xh(w,U,H,G,k);oe.setMaterial(G,pe);let be=H.index,Ne=1;if(G.wireframe===!0){if(be=j.getWireframeAttribute(H),be===void 0)return;Ne=2}let Ue=H.drawRange,Me=H.attributes.position,Xe=Ue.start*Ne,tt=(Ue.start+Ue.count)*Ne;se!==null&&(Xe=Math.max(Xe,se.start*Ne),tt=Math.min(tt,(se.start+se.count)*Ne)),be!==null?(Xe=Math.max(Xe,0),tt=Math.min(tt,be.count)):Me!=null&&(Xe=Math.max(Xe,0),tt=Math.min(tt,Me.count));let nt=tt-Xe;if(nt<0||nt===1/0)return;et.setup(k,G,xe,H,be);let kt,Ye=ve;if(be!==null&&(kt=Y.get(be),Ye=Ve,Ye.setIndex(kt)),k.isMesh)G.wireframe===!0?(oe.setLineWidth(G.wireframeLinewidth*Je()),Ye.setMode(D.LINES)):Ye.setMode(D.TRIANGLES);else if(k.isLine){let we=G.linewidth;we===void 0&&(we=1),oe.setLineWidth(we*Je()),k.isLineSegments?Ye.setMode(D.LINES):k.isLineLoop?Ye.setMode(D.LINE_LOOP):Ye.setMode(D.LINE_STRIP)}else k.isPoints?Ye.setMode(D.POINTS):k.isSprite&&Ye.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ye.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))Ye.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let we=k._multiDrawStarts,fn=k._multiDrawCounts,Ze=k._multiDrawCount,Qt=be?Y.get(be).bytesPerElement:1,mi=Se.get(G).currentProgram.getUniforms();for(let Ht=0;Ht<Ze;Ht++)mi.setValue(D,"_gl_DrawID",Ht),Ye.render(we[Ht]/Qt,fn[Ht])}else if(k.isInstancedMesh)Ye.renderInstances(Xe,nt,k.count);else if(H.isInstancedBufferGeometry){let we=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,fn=Math.min(H.instanceCount,we);Ye.renderInstances(Xe,nt,fn)}else Ye.render(Xe,nt)};function Ke(w,U,H){w.transparent===!0&&w.side===Ot&&w.forceSinglePass===!1?(w.side=Ct,w.needsUpdate=!0,Ds(w,U,H),w.side=Hn,w.needsUpdate=!0,Ds(w,U,H),w.side=Ot):Ds(w,U,H)}this.compile=function(w,U,H=null){H===null&&(H=w),f=He.get(H),f.init(U),x.push(f),H.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),w!==H&&w.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();let G=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let se=k.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){let xe=se[pe];Ke(xe,H,k),G.add(xe)}else Ke(se,H,k),G.add(se)}),x.pop(),f=null,G},this.compileAsync=function(w,U,H=null){let G=this.compile(w,U,H);return new Promise(k=>{function se(){if(G.forEach(function(pe){Se.get(pe).currentProgram.isReady()&&G.delete(pe)}),G.size===0){k(w);return}setTimeout(se,10)}W.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let jt=null;function pn(w){jt&&jt(w)}function bl(){Xn.stop()}function Ml(){Xn.start()}let Xn=new th;Xn.setAnimationLoop(pn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(w){jt=w,X.setAnimationLoop(w),w===null?Xn.stop():Xn.start()},X.addEventListener("sessionstart",bl),X.addEventListener("sessionend",Ml),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,U,R),f=He.get(w,x.length),f.init(U),x.push(f),_e.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(_e),he=this.localClippingEnabled,ee=ie.init(this.clippingPlanes,he),m=ge.get(w,b.length),m.init(),b.push(m),X.enabled===!0&&X.isPresenting===!0){let se=v.xr.getDepthSensingMesh();se!==null&&ta(se,U,-1/0,v.sortObjects)}ta(w,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(te,re),Le=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Le&&Ie.addToRenderList(m,w),this.info.render.frame++,ee===!0&&ie.beginShadows();let H=f.state.shadowsArray;ye.render(H,w,U),ee===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,k=m.transmissive;if(f.setupLights(),U.isArrayCamera){let se=U.cameras;if(k.length>0)for(let pe=0,xe=se.length;pe<xe;pe++){let be=se[pe];Tl(G,k,w,be)}Le&&Ie.render(w);for(let pe=0,xe=se.length;pe<xe;pe++){let be=se[pe];Sl(m,w,be,be.viewport)}}else k.length>0&&Tl(G,k,w,U),Le&&Ie.render(w),Sl(m,w,U);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,U),et.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(f=x[x.length-1],ee===!0&&ie.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ta(w,U,H,G){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){G&&Re.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_e);let pe=Z.update(w),xe=w.material;xe.visible&&m.push(w,pe,xe,H,Re.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){let pe=Z.update(w),xe=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Re.copy(w.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Re.copy(pe.boundingSphere.center)),Re.applyMatrix4(w.matrixWorld).applyMatrix4(_e)),Array.isArray(xe)){let be=pe.groups;for(let Ne=0,Ue=be.length;Ne<Ue;Ne++){let Me=be[Ne],Xe=xe[Me.materialIndex];Xe&&Xe.visible&&m.push(w,pe,Xe,H,Re.z,Me)}}else xe.visible&&m.push(w,pe,xe,H,Re.z,null)}}let se=w.children;for(let pe=0,xe=se.length;pe<xe;pe++)ta(se[pe],U,H,G)}function Sl(w,U,H,G){let k=w.opaque,se=w.transmissive,pe=w.transparent;f.setupLightsView(H),ee===!0&&ie.setGlobalState(v.clippingPlanes,H),G&&oe.viewport(L.copy(G)),k.length>0&&Ns(k,U,H),se.length>0&&Ns(se,U,H),pe.length>0&&Ns(pe,U,H),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Tl(w,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new En(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?Ss:wn,minFilter:Mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let se=f.state.transmissionRenderTarget[G.id],pe=G.viewport||L;se.setSize(pe.z,pe.w);let xe=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor(P),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),Le&&Ie.render(H);let be=v.toneMapping;v.toneMapping=Vn;let Ne=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),ee===!0&&ie.setGlobalState(v.clippingPlanes,G),Ns(w,H,G),C.updateMultisampleRenderTarget(se),C.updateRenderTargetMipmap(se),W.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Me=0,Xe=U.length;Me<Xe;Me++){let tt=U[Me],nt=tt.object,kt=tt.geometry,Ye=tt.material,we=tt.group;if(Ye.side===Ot&&nt.layers.test(G.layers)){let fn=Ye.side;Ye.side=Ct,Ye.needsUpdate=!0,wl(nt,H,G,kt,Ye,we),Ye.side=fn,Ye.needsUpdate=!0,Ue=!0}}Ue===!0&&(C.updateMultisampleRenderTarget(se),C.updateRenderTargetMipmap(se))}v.setRenderTarget(xe),v.setClearColor(P,q),Ne!==void 0&&(G.viewport=Ne),v.toneMapping=be}function Ns(w,U,H){let G=U.isScene===!0?U.overrideMaterial:null;for(let k=0,se=w.length;k<se;k++){let pe=w[k],xe=pe.object,be=pe.geometry,Ne=G===null?pe.material:G,Ue=pe.group;xe.layers.test(H.layers)&&wl(xe,U,H,be,Ne,Ue)}}function wl(w,U,H,G,k,se){w.onBeforeRender(v,U,H,G,k,se),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(v,U,H,G,w,se),k.transparent===!0&&k.side===Ot&&k.forceSinglePass===!1?(k.side=Ct,k.needsUpdate=!0,v.renderBufferDirect(H,U,G,k,w,se),k.side=Hn,k.needsUpdate=!0,v.renderBufferDirect(H,U,G,k,w,se),k.side=Ot):v.renderBufferDirect(H,U,G,k,w,se),w.onAfterRender(v,U,H,G,k,se)}function Ds(w,U,H){U.isScene!==!0&&(U=We);let G=Se.get(w),k=f.state.lights,se=f.state.shadowsArray,pe=k.state.version,xe=Te.getParameters(w,k.state,se,U,H),be=Te.getProgramCacheKey(xe),Ne=G.programs;G.environment=w.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(w.isMeshStandardMaterial?z:S).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",De),Ne=new Map,G.programs=Ne);let Ue=Ne.get(be);if(Ue!==void 0){if(G.currentProgram===Ue&&G.lightsStateVersion===pe)return Al(w,xe),Ue}else xe.uniforms=Te.getUniforms(w),w.onBeforeCompile(xe,v),Ue=Te.acquireProgram(xe,be),Ne.set(be,Ue),G.uniforms=xe.uniforms;let Me=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Me.clippingPlanes=ie.uniform),Al(w,xe),G.needsLights=Zh(w),G.lightsStateVersion=pe,G.needsLights&&(Me.ambientLightColor.value=k.state.ambient,Me.lightProbe.value=k.state.probe,Me.directionalLights.value=k.state.directional,Me.directionalLightShadows.value=k.state.directionalShadow,Me.spotLights.value=k.state.spot,Me.spotLightShadows.value=k.state.spotShadow,Me.rectAreaLights.value=k.state.rectArea,Me.ltc_1.value=k.state.rectAreaLTC1,Me.ltc_2.value=k.state.rectAreaLTC2,Me.pointLights.value=k.state.point,Me.pointLightShadows.value=k.state.pointShadow,Me.hemisphereLights.value=k.state.hemi,Me.directionalShadowMap.value=k.state.directionalShadowMap,Me.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Me.spotShadowMap.value=k.state.spotShadowMap,Me.spotLightMatrix.value=k.state.spotLightMatrix,Me.spotLightMap.value=k.state.spotLightMap,Me.pointShadowMap.value=k.state.pointShadowMap,Me.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Ue,G.uniformsList=null,Ue}function El(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Ui.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Al(w,U){let H=Se.get(w);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Xh(w,U,H,G,k){U.isScene!==!0&&(U=We),C.resetTextureUnits();let se=U.fog,pe=G.isMeshStandardMaterial?U.environment:null,xe=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:$i,be=(G.isMeshStandardMaterial?z:S).get(G.envMap||pe),Ne=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ue=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Me=!!H.morphAttributes.position,Xe=!!H.morphAttributes.normal,tt=!!H.morphAttributes.color,nt=Vn;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(nt=v.toneMapping);let kt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ye=kt!==void 0?kt.length:0,we=Se.get(G),fn=f.state.lights;if(ee===!0&&(he===!0||w!==y)){let Yt=w===y&&G.id===M;ie.setState(G,w,Yt)}let Ze=!1;G.version===we.__version?(we.needsLights&&we.lightsStateVersion!==fn.state.version||we.outputColorSpace!==xe||k.isBatchedMesh&&we.batching===!1||!k.isBatchedMesh&&we.batching===!0||k.isBatchedMesh&&we.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&we.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&we.instancing===!1||!k.isInstancedMesh&&we.instancing===!0||k.isSkinnedMesh&&we.skinning===!1||!k.isSkinnedMesh&&we.skinning===!0||k.isInstancedMesh&&we.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&we.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&we.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&we.instancingMorph===!1&&k.morphTexture!==null||we.envMap!==be||G.fog===!0&&we.fog!==se||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ie.numPlanes||we.numIntersection!==ie.numIntersection)||we.vertexAlphas!==Ne||we.vertexTangents!==Ue||we.morphTargets!==Me||we.morphNormals!==Xe||we.morphColors!==tt||we.toneMapping!==nt||we.morphTargetsCount!==Ye)&&(Ze=!0):(Ze=!0,we.__version=G.version);let Qt=we.currentProgram;Ze===!0&&(Qt=Ds(G,U,k));let mi=!1,Ht=!1,ns=!1,it=Qt.getUniforms(),hn=we.uniforms;if(oe.useProgram(Qt.program)&&(mi=!0,Ht=!0,ns=!0),G.id!==M&&(M=G.id,Ht=!0),mi||y!==w){oe.buffers.depth.getReversed()?(ne.copy(w.projectionMatrix),zu(ne),Vu(ne),it.setValue(D,"projectionMatrix",ne)):it.setValue(D,"projectionMatrix",w.projectionMatrix),it.setValue(D,"viewMatrix",w.matrixWorldInverse);let Pn=it.map.cameraPosition;Pn!==void 0&&Pn.setValue(D,Ae.setFromMatrixPosition(w.matrixWorld)),Q.logarithmicDepthBuffer&&it.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&it.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Ht=!0,ns=!0)}if(k.isSkinnedMesh){it.setOptional(D,k,"bindMatrix"),it.setOptional(D,k,"bindMatrixInverse");let Yt=k.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),it.setValue(D,"boneTexture",Yt.boneTexture,C))}k.isBatchedMesh&&(it.setOptional(D,k,"batchingTexture"),it.setValue(D,"batchingTexture",k._matricesTexture,C),it.setOptional(D,k,"batchingIdTexture"),it.setValue(D,"batchingIdTexture",k._indirectTexture,C),it.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&it.setValue(D,"batchingColorTexture",k._colorsTexture,C));let is=H.morphAttributes;if((is.position!==void 0||is.normal!==void 0||is.color!==void 0)&&Pe.update(k,H,Qt),(Ht||we.receiveShadow!==k.receiveShadow)&&(we.receiveShadow=k.receiveShadow,it.setValue(D,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(hn.envMap.value=be,hn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(hn.envMapIntensity.value=U.environmentIntensity),Ht&&(it.setValue(D,"toneMappingExposure",v.toneMappingExposure),we.needsLights&&Yh(hn,ns),se&&G.fog===!0&&ce.refreshFogUniforms(hn,se),ce.refreshMaterialUniforms(hn,G,V,J,f.state.transmissionRenderTarget[w.id]),Ui.upload(D,El(we),hn,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ui.upload(D,El(we),hn,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&it.setValue(D,"center",k.center),it.setValue(D,"modelViewMatrix",k.modelViewMatrix),it.setValue(D,"normalMatrix",k.normalMatrix),it.setValue(D,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Yt=G.uniformsGroups;for(let Pn=0,Nn=Yt.length;Pn<Nn;Pn++){let Cl=Yt[Pn];N.update(Cl,Qt),N.bind(Cl,Qt)}}return Qt}function Yh(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Zh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,U,H){Se.get(w.texture).__webglTexture=U,Se.get(w.depthTexture).__webglTexture=H;let G=Se.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let H=Se.get(w);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,H=0){R=w,T=U,E=H;let G=!0,k=null,se=!1,pe=!1;if(w){let be=Se.get(w);if(be.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(D.FRAMEBUFFER,null),G=!1;else if(be.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(be.__hasExternalTextures)C.rebindTextures(w,Se.get(w.texture).__webglTexture,Se.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Me=w.depthTexture;if(be.__boundDepthTexture!==Me){if(Me!==null&&Se.has(Me)&&(w.width!==Me.image.width||w.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let Ne=w.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(pe=!0);let Ue=Se.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?k=Ue[U][H]:k=Ue[U],se=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?k=Se.get(w).__webglMultisampledFramebuffer:Array.isArray(Ue)?k=Ue[H]:k=Ue,L.copy(w.viewport),F.copy(w.scissor),I=w.scissorTest}else L.copy(ae).multiplyScalar(V).floor(),F.copy(Ee).multiplyScalar(V).floor(),I=me;if(oe.bindFramebuffer(D.FRAMEBUFFER,k)&&G&&oe.drawBuffers(w,k),oe.viewport(L),oe.scissor(F),oe.setScissorTest(I),se){let be=Se.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,H)}else if(pe){let be=Se.get(w.texture),Ne=U||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.__webglTexture,H||0,Ne)}M=-1},this.readRenderTargetPixels=function(w,U,H,G,k,se,pe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe){oe.bindFramebuffer(D.FRAMEBUFFER,xe);try{let be=w.texture,Ne=be.format,Ue=be.type;if(!Q.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-G&&H>=0&&H<=w.height-k&&D.readPixels(U,H,G,k,Be.convert(Ne),Be.convert(Ue),se)}finally{let be=R!==null?Se.get(R).__webglFramebuffer:null;oe.bindFramebuffer(D.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(w,U,H,G,k,se,pe){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe){let be=w.texture,Ne=be.format,Ue=be.type;if(!Q.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-G&&H>=0&&H<=w.height-k){oe.bindFramebuffer(D.FRAMEBUFFER,xe);let Me=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Me),D.bufferData(D.PIXEL_PACK_BUFFER,se.byteLength,D.STREAM_READ),D.readPixels(U,H,G,k,Be.convert(Ne),Be.convert(Ue),0);let Xe=R!==null?Se.get(R).__webglFramebuffer:null;oe.bindFramebuffer(D.FRAMEBUFFER,Xe);let tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ou(D,tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Me),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,se),D.deleteBuffer(Me),D.deleteSync(tt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,H=0){w.isTexture!==!0&&(ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let G=Math.pow(2,-H),k=Math.floor(w.image.width*G),se=Math.floor(w.image.height*G),pe=U!==null?U.x:0,xe=U!==null?U.y:0;C.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,pe,xe,k,se),oe.unbindTexture()},this.copyTextureToTexture=function(w,U,H=null,G=null,k=0){w.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],U=arguments[2],k=arguments[3]||0,H=null);let se,pe,xe,be,Ne,Ue,Me,Xe,tt,nt=w.isCompressedTexture?w.mipmaps[k]:w.image;H!==null?(se=H.max.x-H.min.x,pe=H.max.y-H.min.y,xe=H.isBox3?H.max.z-H.min.z:1,be=H.min.x,Ne=H.min.y,Ue=H.isBox3?H.min.z:0):(se=nt.width,pe=nt.height,xe=nt.depth||1,be=0,Ne=0,Ue=0),G!==null?(Me=G.x,Xe=G.y,tt=G.z):(Me=0,Xe=0,tt=0);let kt=Be.convert(U.format),Ye=Be.convert(U.type),we;U.isData3DTexture?(C.setTexture3D(U,0),we=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),we=D.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),we=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let fn=D.getParameter(D.UNPACK_ROW_LENGTH),Ze=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Qt=D.getParameter(D.UNPACK_SKIP_PIXELS),mi=D.getParameter(D.UNPACK_SKIP_ROWS),Ht=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,nt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,be),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ne),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ue);let ns=w.isDataArrayTexture||w.isData3DTexture,it=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let hn=Se.get(w),is=Se.get(U),Yt=Se.get(hn.__renderTarget),Pn=Se.get(is.__renderTarget);oe.bindFramebuffer(D.READ_FRAMEBUFFER,Yt.__webglFramebuffer),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer);for(let Nn=0;Nn<xe;Nn++)ns&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(w).__webglTexture,k,Ue+Nn),w.isDepthTexture?(it&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(U).__webglTexture,k,tt+Nn),D.blitFramebuffer(be,Ne,se,pe,Me,Xe,se,pe,D.DEPTH_BUFFER_BIT,D.NEAREST)):it?D.copyTexSubImage3D(we,k,Me,Xe,tt+Nn,be,Ne,se,pe):D.copyTexSubImage2D(we,k,Me,Xe,tt+Nn,be,Ne,se,pe);oe.bindFramebuffer(D.READ_FRAMEBUFFER,null),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else it?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(we,k,Me,Xe,tt,se,pe,xe,kt,Ye,nt.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(we,k,Me,Xe,tt,se,pe,xe,kt,nt.data):D.texSubImage3D(we,k,Me,Xe,tt,se,pe,xe,kt,Ye,nt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,k,Me,Xe,se,pe,kt,Ye,nt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,k,Me,Xe,nt.width,nt.height,kt,nt.data):D.texSubImage2D(D.TEXTURE_2D,k,Me,Xe,se,pe,kt,Ye,nt);D.pixelStorei(D.UNPACK_ROW_LENGTH,fn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ze),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Qt),D.pixelStorei(D.UNPACK_SKIP_ROWS,mi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ht),k===0&&U.generateMipmaps&&D.generateMipmap(we),oe.unbindTexture()},this.copyTextureToTexture3D=function(w,U,H=null,G=null,k=0){return w.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,w=arguments[2],U=arguments[3],k=arguments[4]||0),ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,H,G,k)},this.initRenderTarget=function(w){Se.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),oe.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,oe.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}};var wr=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var vs=class extends Nt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Xt,h=Xt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Li=new rt,Cc=new rt,nr=[],Rc=new An,k0=new rt,cs=new st,hs=new Cn,Ar=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,k0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Li),Rc.copy(e.boundingBox).applyMatrix4(Li),this.boundingBox.union(Rc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Li),hs.copy(e.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),e.ray.intersectsSphere(hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Li),Cc.multiplyMatrices(n,Li),cs.matrixWorld=Cc,cs.raycast(e,nr);for(let a=0,o=nr.length;a<o;a++){let l=nr[a];l.instanceId=r,l.object=this,t.push(l)}nr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(s*this.count),s,this.count,el,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var on=class extends Wn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cr=new B,Rr=new B,Lc=new rt,us=new Hi,ir=new Cn,Pa=new B,Ic=new B,ai=class extends Dt{constructor(e=new bt,t=new on){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Cr.fromBufferAttribute(t,s-1),Rr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Cr.distanceTo(Rr);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(s),ir.radius+=r,e.ray.intersectsSphere(ir)===!1)return;Lc.copy(s).invert(),us.copy(e.ray).applyMatrix4(Lc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){let f=h.getX(_),b=h.getX(_+1),x=sr(this,e,us,l,f,b);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),f=sr(this,e,us,l,_,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){let f=sr(this,e,us,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){let _=sr(this,e,us,l,g-1,p);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sr(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Cr.fromBufferAttribute(a,s),Rr.fromBufferAttribute(a,r),t.distanceSqToSegment(Cr,Rr,Pa,Ic)>n)return;Pa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pa);if(!(l<e.near||l>e.far))return{distance:l,point:Ic.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Pc=new B,Nc=new B,oi=class extends ai{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pc.fromBufferAttribute(t,s),Nc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pc.distanceTo(Nc);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fo=class extends Wn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dc=new rt,Bo=new Hi,rr=new Cn,ar=new B,Lr=class extends Dt{constructor(e=new bt,t=new Fo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(s),rr.radius+=r,e.ray.intersectsSphere(rr)===!1)return;Dc.copy(s).invert(),Bo.copy(e.ray).applyMatrix4(Dc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){let m=c.getX(g);ar.fromBufferAttribute(u,m),Uc(ar,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p;g<_;g++)ar.fromBufferAttribute(u,g),Uc(ar,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uc(i,e,t,n,s,r,a){let o=Bo.distanceSqToPoint(i);if(o<t){let l=new B;Bo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xs=class extends Nt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ir=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,_=[],m=n/2,f=0;b(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2));function b(){let v=new B,A=new B,T=0,E=(t-e)/n;for(let R=0;R<=r;R++){let M=[],y=R/r,L=y*(t-e)+e;for(let F=0;F<=s;F++){let I=F/s,P=I*l+o,q=Math.sin(P),O=Math.cos(P);A.x=L*q,A.y=-y*n+m,A.z=L*O,u.push(A.x,A.y,A.z),v.set(q,E,O).normalize(),d.push(v.x,v.y,v.z),p.push(I,1-y),M.push(g++)}_.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let y=_[M][R],L=_[M+1][R],F=_[M+1][R+1],I=_[M][R+1];(e>0||M!==0)&&(h.push(y,L,I),T+=3),(t>0||M!==r-1)&&(h.push(L,F,I),T+=3)}c.addGroup(f,T,0),f+=T}function x(v){let A=g,T=new je,E=new B,R=0,M=v===!0?e:t,y=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let P=F/s*l+o,q=Math.cos(P),O=Math.sin(P);E.x=M*O,E.y=m*y,E.z=M*q,u.push(E.x,E.y,E.z),d.push(0,y,0),T.x=q*.5+.5,T.y=O*.5*y+.5,p.push(T.x,T.y),g++}for(let F=0;F<s;F++){let I=A+F,P=L+F;v===!0?h.push(P,P+1,I):h.push(P+1,P,I),R+=3}c.addGroup(f,R,v===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bs=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new B,g=new je;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let f=0;f<n;f++){let b=f+m,x=b,v=b+n+1,A=b+n+2,T=b+1;o.push(x,v,T),o.push(v,A,T)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ln=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,d=new B,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let b=[],x=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let T=A/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+v,1-x),b.push(c++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){let x=h[f][b+1],v=h[f][b],A=h[f+1][b],T=h[f+1][b+1];(f!==0||a>0)&&p.push(x,v,T),(f!==n-1||l<Math.PI)&&p.push(v,A,T)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function or(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function F0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oo=class extends Wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nl:r=e,o=2*t-n;break;case Dl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nl:a=e,l=2*n-t;break;case Dl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+b*a[c+A]+x*a[l+A]+v*a[u+A];return r}},zo=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Vo=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case yo:t=this.InterpolantFactoryMethodLinear;break;case ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&F0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ia,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=yo;var li=class extends cn{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=pr;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends cn{};Ho.prototype.ValueTypeName="color";var Go=class extends cn{};Go.prototype.ValueTypeName="number";var qo=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pr=class extends cn{InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends cn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=pr;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends cn{};Wo.prototype.ValueTypeName="vector";var kc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$o=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},B0=new $o,Ms=class{constructor(e){this.manager=e!==void 0?e:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xo=class extends Ms{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=kc.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=gs("img");function l(){h(),kc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Nr=class extends Ms{constructor(e){super(e)}load(e,t,n,s){let r=new Nt,a=new Xo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var rl="\\[\\]\\.:\\/",O0=new RegExp("["+rl+"]","g"),al="[^"+rl+"]",z0="[^"+rl.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",al),H0=/(WCOD+)?/.source.replace("WCOD",z0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",al),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",al),W0=new RegExp("^"+V0+H0+G0+q0+"$"),$0=["material","materials","bones","map"],Yo=class{constructor(e,t,n){let s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){let t=W0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=Yo;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u_=new Float32Array(1);var Fc=new rt,Dr=class{constructor(e,t,n=0,s=1/0){this.ray=new Hi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fc),this}intersectObject(e,t=!0,n=[]){return Zo(e,this,n,t),n.sort(Bc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zo(e[s],this,n,t);return n.sort(Bc),n}};function Bc(i,e){return i.distance-e.distance}function Zo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Zo(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function ol(i=new Date,e="daylight",t=0){let n=i instanceof Date&&!Number.isNaN(i.getTime())?i:new Date,s=Date.UTC(n.getUTCFullYear(),0,0),r=n.getTime(),a=Math.floor((r-s)/864e5),o=-23.44*Math.cos(2*Math.PI/365*(a+10)),c=(12-(n.getUTCHours()+n.getUTCMinutes()/60+n.getUTCSeconds()/3600+(Number.isFinite(t)?t:0)))*15;c=((c+180)%360+360)%360-180;let h=o,u=c;e==="daylight"?(h=22,u=28+(Number.isFinite(t)?t*15:0)):e==="night"&&(h=-o*.65,u=((c+180+180)%360+360)%360-180);let d=(180+u)*(Math.PI/180),p=(90-h)*(Math.PI/180),g=Math.sin(p);return new B(-g*Math.cos(d),Math.cos(p),g*Math.sin(d)).normalize()}var oh=`
  varying vec3 vObj;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vObj = position;
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,lh=`
  uniform sampler2D uDayMap;
  uniform sampler2D uNightMap;
  uniform sampler2D uSpecMap;
  uniform sampler2D uNormalMap;
  uniform sampler2D uLensMap;
  uniform sampler2D uFogMap;

  uniform vec3 uSunDir;
  uniform float uLensOpacity;
  uniform float uFogStrength;
  uniform float uDaylightBoost;
  uniform float uHasTextures;

  varying vec3 vObj;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  const float PI = 3.14159265359;
  const float TWO_PI = 6.28318530718;

  // Lightweight procedural fallback globe while high-res NASA textures stream in
  float hash31(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
          mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
          mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.04 + vec3(13.1, 7.7, 5.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 p = normalize(vObj);
    float lon = atan(-p.z, p.x); // -PI..+PI
    float lat = asin(clamp(p.y, -1.0, 1.0)); // -PI/2..+PI/2
    vec2 eqUv = vec2(lon / TWO_PI + 0.5, lat / PI + 0.5);

    // Prevent hardware mipmap derivative seam right along \xB1180\xB0 antimeridian:
    // SphereGeometry's split-seam vUv matches eqUv to ~1e-7 everywhere away from poles.
    float nearAntimeridian = step(0.475, abs(vUv.x - 0.5)) * step(abs(p.y), 0.985);
    vec2 uv = mix(eqUv, vUv, nearAntimeridian);

    // Sample Earth maps
    vec3 dayTex = texture2D(uDayMap, uv).rgb;
    vec3 nightTex = texture2D(uNightMap, uv).rgb;
    float specTex = texture2D(uSpecMap, uv).r;
    vec3 normTex = texture2D(uNormalMap, uv).rgb;
    vec4 lensTex = texture2D(uLensMap, uv);
    float fogDiscovered = texture2D(uFogMap, uv).r;

    // Procedural fallback while textures decode
    float procH = fbm3(p * 3.1 + vec3(1.2, 0.4, 2.1));
    float procLand = smoothstep(0.51, 0.56, procH);
    float polarIce = smoothstep(0.82, 0.93, abs(p.y) + (procH - 0.5) * 0.14);
    vec3 procOcean = mix(vec3(0.015, 0.055, 0.15), vec3(0.028, 0.105, 0.24), smoothstep(0.32, 0.51, procH));
    vec3 procTerrain = mix(vec3(0.09, 0.18, 0.08), vec3(0.34, 0.27, 0.16), smoothstep(0.55, 0.78, procH));
    vec3 procDay = mix(mix(procOcean, procTerrain, procLand), vec3(0.74, 0.80, 0.86), polarIce);
    float procSpec = (1.0 - procLand) * (1.0 - polarIce);

    // Blend procedural fallback -> NASA Blue Marble smoothly
    float texMix = clamp(uHasTextures, 0.0, 1.0);
    float specMask = mix(procSpec, specTex, texMix);

    // Refine Blue Marble linear tones: lift deep ocean sapphire slightly and keep landmasses crisp
    vec3 refinedDay = pow(max(dayTex, vec3(0.0)), vec3(0.93)) * 1.12;
    refinedDay += vec3(0.011, 0.036, 0.092) * specMask;
    vec3 dayAlbedo = mix(procDay, refinedDay, texMix);

    // Tangent-space normal basis on unit sphere:
    // T = East (+lon), B = North (+lat), N0 = outward radial p
    vec3 eastRaw = vec3(p.z, 0.0, -p.x);
    float eastLen = length(eastRaw);
    vec3 T = eastLen > 1e-4 ? (eastRaw / eastLen) : vec3(0.0, 0.0, -1.0);
    vec3 B = normalize(cross(p, T));

    // Verified on earth_normal.jpg: +R = East, +G = South (image down) -> invert G for +North B
    vec3 tn = vec3(
      normTex.r * 2.0 - 1.0,
      -(normTex.g * 2.0 - 1.0),
      max(normTex.b * 2.0 - 1.0, 0.12)
    );
    float polarDamp = smoothstep(0.995, 0.935, abs(p.y));
    float reliefStrength = mix(1.55, 0.80, uLensOpacity) * texMix * polarDamp;
    vec3 N = normalize(p * max(tn.z, 0.25) + (T * tn.x + B * tn.y) * reliefStrength);

    // View & Sun vectors
    vec3 L = normalize(uSunDir);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndlGeom = dot(p, L);
    float ndlRelief = dot(N, L);

    // Sculptural topographic hillshade accent (makes Himalayas, Andes, Alps, Rockies read crisply)
    float hillSlope = clamp(ndlRelief - ndlGeom, -0.45, 0.45);

    // Data Lens choropleth blending (preserves subtle relief luminance underneath pigments!)
    if (uLensOpacity > 0.001) {
      float dayLuma = dot(dayAlbedo, vec3(0.299, 0.587, 0.114));
      // Calm slate-sapphire ocean backdrop in thematic lenses so continents pop crisply
      vec3 cartoOcean = mix(
        vec3(0.022, 0.056, 0.118),
        vec3(0.042, 0.095, 0.185),
        clamp(dayLuma * 2.8, 0.0, 1.0)
      );
      vec3 baseForLens = mix(dayAlbedo, cartoOcean, specMask * 0.78);

      // Modulate lens pigment subtly with natural topography & hillshade
      float topoGrain = mix(0.84, 1.16, clamp(dayLuma * 1.35 + 0.15, 0.0, 1.0));
      vec3 lensPigment = lensTex.rgb * topoGrain;
      float lensMask = clamp(lensTex.a, 0.0, 1.0);
      vec3 lensedAlbedo = mix(baseForLens, lensPigment, lensMask * 0.88);
      dayAlbedo = mix(dayAlbedo, lensedAlbedo, uLensOpacity);
    }

    // --- Physically inspired Real-Time / Night lighting ---
    float dayTerm = smoothstep(-0.14, 0.22, ndlGeom);
    float diffuseRT = max(ndlRelief, 0.0);
    // Warm sunlit diffuse + gentle sky-scattered bounce
    vec3 sunTint = mix(vec3(1.0, 0.88, 0.76), vec3(1.02, 1.0, 0.97), smoothstep(0.0, 0.45, ndlGeom));
    vec3 litRealtime = dayAlbedo * sunTint * (0.045 + diffuseRT * 1.18);

    // Rose-gold twilight atmospheric scatter along the solar terminator
    float twilightBand = exp(-pow((ndlGeom - 0.015) / 0.135, 2.0));
    vec3 twilightTint = vec3(0.95, 0.38, 0.17) * twilightBand * (0.28 + 0.42 * dayAlbedo);
    litRealtime += twilightTint * (1.0 - uLensOpacity * 0.45);

    // NASA Black Marble night hemisphere + glowing golden city lights
    float nightMask = 1.0 - smoothstep(-0.18, 0.14, ndlGeom);
    float cityWarmth = max(nightTex.r - nightTex.b * 0.72, 0.0);
    float cityBright = max(nightTex.r - 0.16, 0.0);
    float cityIntensity = smoothstep(0.015, 0.42, cityWarmth * 1.45 + cityBright * 0.85) * texMix;
    vec3 moonlitTerrain = mix(
      nightTex * 0.55 + vec3(0.008, 0.018, 0.042),
      dayAlbedo * 0.24 + vec3(0.012, 0.022, 0.048),
      uLensOpacity
    );
    vec3 cityLights = vec3(1.0, 0.74, 0.34) * pow(cityIntensity, 1.12) * 2.55;
    // Slight subtle cool-amber warmth variation on bright urban cores
    cityLights += vec3(1.0, 0.92, 0.74) * pow(cityIntensity, 2.6) * 1.4;
    vec3 nightSide = moonlitTerrain + cityLights * mix(1.0, 0.40, uLensOpacity);

    vec3 realtimeColor = mix(nightSide, litRealtime, dayTerm) + nightSide * (1.0 - dayTerm) * 0.12;

    // --- Museum Daylight Exploration Mode (uniformly legible + rich directional relief) ---
    float daylightShade = 0.58 + 0.54 * smoothstep(-0.45, 0.92, ndlRelief);
    float reliefBoost = 1.0 + hillSlope * mix(0.95, 0.55, uLensOpacity);
    vec3 daylightColor = dayAlbedo * daylightShade * reliefBoost;

    vec3 surfaceColor = mix(realtimeColor, daylightColor, clamp(uDaylightBoost, 0.0, 1.0));

    // --- Crisp Ocean Specular Sun-Glint (masked strictly to water via uSpecMap) ---
    vec3 H = normalize(L + V);
    float ndh = max(dot(N, H), 0.0);
    float specBroad = pow(ndh, 20.0) * 0.16;
    float specCore = pow(ndh, 96.0) * 0.62;
    float sunVisForSpec = mix(
      smoothstep(-0.04, 0.25, ndlGeom),
      smoothstep(-0.25, 0.35, ndlGeom) * 0.85,
      uDaylightBoost
    );
    vec3 glintColor = mix(vec3(1.0, 0.84, 0.66), vec3(0.95, 0.98, 1.0), smoothstep(0.0, 0.5, ndlGeom));
    surfaceColor += glintColor * (specBroad + specCore) * specMask * sunVisForSpec * mix(1.0, 0.35, uLensOpacity);

    // --- Soft Fresnel Atmospheric Horizon Sheen ---
    float ndv = max(dot(p, V), 0.0);
    float fresnel = pow(1.0 - ndv, 3.2);
    float limbSun = mix(smoothstep(-0.22, 0.38, ndlGeom), 0.92, uDaylightBoost);
    vec3 dayRim = vec3(0.24, 0.62, 1.0);
    vec3 nightRim = vec3(0.06, 0.14, 0.36);
    vec3 twilightRim = vec3(0.92, 0.45, 0.24) * twilightBand * (1.0 - uDaylightBoost);
    vec3 atmoRim = mix(nightRim, dayRim, limbSun) + twilightRim * 0.6;
    surfaceColor += atmoRim * fresnel * mix(0.55, 0.34, uLensOpacity);

    // --- Fog-of-War Discovery Illumination Veil ---
    if (uFogStrength > 0.001) {
      float luma = dot(surfaceColor, vec3(0.299, 0.587, 0.114));
      // Antique twilight indigo-parchment cartographic mist over unvisited realms
      float gridWave = 0.96 + 0.04 * sin(lon * 24.0) * cos(lat * 24.0);
      vec3 unvisitedLand = mix(vec3(luma * 0.38), vec3(0.048, 0.072, 0.132), 0.62) * gridWave;
      vec3 unvisitedOcean = mix(surfaceColor * 0.34, vec3(0.018, 0.036, 0.078), 0.58);
      vec3 veiled = mix(unvisitedLand, unvisitedOcean, specMask);

      // Subtle warm golden frontier shimmer right along newly discovered coastlines/borders
      float discoveryEdge = smoothstep(0.12, 0.48, fogDiscovered) * (1.0 - smoothstep(0.52, 0.92, fogDiscovered));
      vec3 litDiscovered = surfaceColor * 1.06 + vec3(0.95, 0.76, 0.34) * discoveryEdge * 0.35;

      vec3 fogged = mix(veiled, litDiscovered, smoothstep(0.15, 0.78, fogDiscovered));
      surfaceColor = mix(surfaceColor, fogged, clamp(uFogStrength, 0.0, 1.0));
    }

    gl_FragColor = vec4(surfaceColor, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,ch=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,hh=`
  uniform vec3 uSunDir;
  uniform float uDaylightBoost;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    // BackSide outer shell (R_atmo = 10.65 around R_earth = 10.0):
    // At the outer silhouette rim, dot(N, V) == 0.0 (feathers cleanly to 0).
    // At Earth's horizon tangent, -dot(N, V) == sqrt(1 - (10/10.65)^2) ~= 0.344 at ALL zoom distances!
    float rim = clamp(-dot(N, V), 0.0, 1.0);
    float radial = clamp(rim / 0.365, 0.0, 1.0);
    float halo = pow(radial, 2.55);

    float sunDot = dot(N, L);
    float sunLit = mix(smoothstep(-0.28, 0.40, sunDot), 0.90, clamp(uDaylightBoost, 0.0, 1.0));
    float twilight = exp(-pow((sunDot + 0.02) / 0.22, 2.0)) * (1.0 - clamp(uDaylightBoost, 0.0, 1.0));

    vec3 daySky = mix(vec3(0.16, 0.50, 0.98), vec3(0.56, 0.84, 1.0), pow(radial, 1.8));
    vec3 nightSky = vec3(0.06, 0.12, 0.34);
    vec3 sunsetGlow = vec3(0.98, 0.45, 0.22);

    vec3 color = mix(nightSky, daySky, sunLit) + sunsetGlow * twilight * 0.65;
    float alpha = halo * mix(0.42, 0.92, sunLit + twilight * 0.4);

    gl_FragColor = vec4(color * alpha, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,uh=`
  varying vec3 vObj;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vObj = position;
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,dh=`
  uniform sampler2D uCloudMap;
  uniform vec3 uSunDir;
  uniform float uDaylightBoost;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uHasClouds;

  varying vec3 vObj;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  const float PI = 3.14159265359;
  const float TWO_PI = 6.28318530718;

  void main() {
    if (uHasClouds < 0.01 || uOpacity < 0.005) discard;

    vec3 p = normalize(vObj);
    float lon = atan(-p.z, p.x);
    float lat = asin(clamp(p.y, -1.0, 1.0));
    vec2 eqUv = vec2(lon / TWO_PI + 0.5, lat / PI + 0.5);
    float nearSeam = step(0.475, abs(vUv.x - 0.5)) * step(abs(p.y), 0.985);
    vec2 uv = mix(eqUv, vUv, nearSeam);

    // Gentle eastward atmospheric drift
    vec2 driftUv = vec2(uv.x - uTime * 0.0018, uv.y);
    vec4 cSample = texture2D(uCloudMap, driftUv);
    // earth_clouds.png stores cloud opacity in alpha while transparent pixels may hold RGB quantization blocks
    float density = cSample.a * max(cSample.r, max(cSample.g, cSample.b));
    density = smoothstep(0.06, 0.85, density);

    if (density < 0.01) discard;

    vec3 L = normalize(uSunDir);
    float ndl = dot(p, L);
    float dayFactor = mix(smoothstep(-0.18, 0.26, ndl), 0.92, clamp(uDaylightBoost, 0.0, 1.0));
    float twilight = exp(-pow((ndl - 0.01) / 0.14, 2.0)) * (1.0 - clamp(uDaylightBoost, 0.0, 1.0));

    vec3 dayCloud = vec3(0.95, 0.97, 1.0) * (0.68 + 0.36 * max(ndl, 0.0));
    vec3 nightCloud = vec3(0.06, 0.09, 0.18);
    vec3 sunsetCloud = vec3(1.0, 0.56, 0.34);

    vec3 cloudColor = mix(nightCloud, dayCloud, dayFactor) + sunsetCloud * twilight * 0.45;
    // Fade clouds delicately on the deep night side so Black Marble city lights shine through
    float nightFade = mix(0.28, 1.0, dayFactor);
    float finalAlpha = density * uOpacity * uHasClouds * nightFade;

    gl_FragColor = vec4(cloudColor, finalAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;var at=10,Vt=Math.PI/180,ll=180/Math.PI,X0=6371,Yi=12.4,Zi=34,ph=20,fh=18,mh=24.2,Y0=at+.016,gh=at+.032,Z0=at+.036,_h=at+.058,J0=at+.034,K0=at+.08,j0=at+.65,yh=new B(0,1,0);function mt(i,e,t=at){let n=(180+e)*Vt,s=(90-i)*Vt,r=Math.sin(s);return new B(-t*r*Math.cos(n),t*Math.cos(s),t*r*Math.sin(n))}function vh(i){let e=i.length()||1,t=Math.asin(Math.max(-1,Math.min(1,i.y/e)))*ll,n=Math.atan2(-i.z,i.x)*ll;return{lat:t,lon:n}}function wh(i,e,t,n){let s=(t-i)*Vt,r=(n-e)*Vt,a=Math.sin(s*.5)**2+Math.cos(i*Vt)*Math.cos(t*Vt)*Math.sin(r*.5)**2,o=2*Math.atan2(Math.sqrt(a),Math.sqrt(Math.max(0,1-a)));return X0*o}var Ji=["#d7b278","#7ea88f","#c9898d","#7b9fc4","#bfa0c5","#d79b6c","#78b4af","#b5b473"],Kt={tropical:"#2e9c65",desert:"#d7a258",savanna:"#ca8a3f",alpine:"#7f99b8",temperate:"#609a68",boreal:"#3d6f65",mediterranean:"#ba7e5c",island:"#3aa8af",steppe:"#b39a5d",arctic:"#bcd4e8"},Ut=[{id:"indo-european",label:"Indo-European",color:"#6b97c7"},{id:"sino-tibetan",label:"Sino-Tibetan",color:"#d2796a"},{id:"afro-asiatic",label:"Afro-Asiatic",color:"#d5aa58"},{id:"niger-congo",label:"Niger-Congo",color:"#58a374"},{id:"austronesian",label:"Austronesian",color:"#43a8a8"},{id:"turkic",label:"Turkic",color:"#c88753"},{id:"japonic",label:"Japonic",color:"#cd7da5"},{id:"koreanic",label:"Koreanic",color:"#9683c8"},{id:"dravidian",label:"Dravidian",color:"#d68e67"},{id:"austroasiatic",label:"Austroasiatic",color:"#8ab35c"},{id:"kra-dai",label:"Kra-Dai",color:"#65b48c"},{id:"uralic",label:"Uralic",color:"#6f85c4"},{id:"indigenous-americas",label:"Indigenous Americas",color:"#be7558"},{id:"other",label:"Mongolic, Kartvelian & Creole",color:"#939fae"}],St={south_asian_raga:{label:"South Asian Raga",color:"#d68a4c"},middle_east_maqam:{label:"Middle Eastern & Maghreb Maqam",color:"#cfa953"},east_asian_pentatonic:{label:"East Asian Pentatonic",color:"#cb6f72"},southeast_asian_gamelan:{label:"SE Asian Gamelan & Gong",color:"#45a59e"},west_african_polyrhythm:{label:"West African Polyrhythm",color:"#4fa36b"},east_south_african:{label:"East & Southern African",color:"#89af56"},celtic_western_europe:{label:"Celtic & Western European",color:"#6492c2"},mediterranean_iberian:{label:"Mediterranean & Iberian",color:"#c57e64"},nordic_alpine:{label:"Nordic & Alpine Folk",color:"#7ea5bf"},slavic_balkan:{label:"Slavic & Balkan Aksak",color:"#9580c2"},andean_south_america:{label:"Andean & South American",color:"#b7749c"},latin_caribbean:{label:"Latin & Caribbean Rhythm",color:"#d4955e"},north_american_roots:{label:"North American Roots",color:"#6e8db5"},oceanic_polynesian:{label:"Oceanic & Polynesian",color:"#4da9c2"}},Or={satellite:{id:"satellite",name:"Satellite",label:"Satellite",shortLabel:"Satellite",icon:"\u{1F30D}",description:"NASA Blue Marble terrain, topographic relief, ocean glint & night-side city lights.",legend:[]},political:{id:"political",name:"Political",label:"Political",shortLabel:"Political",icon:"\u{1F5FA}",description:"Sovereign nations shaded in harmonious National Geographic cartographic tones.",legend:[{id:"sovereign",label:"Sovereign Nations",name:"Sovereign Nations",color:"#d7b278"},{id:"neighbors",label:"Adjacent Territories",name:"Adjacent Territories",color:"#7ea88f"},{id:"maritime",label:"Island & Microstate Pins",name:"Island & Microstate Pins",color:"#78b4af"}]},biomes:{id:"biomes",name:"Biomes",label:"Biomes",shortLabel:"Biomes",icon:"\u{1F33F}",description:"Primary ecological biomes shaping wildlife, flora, and human cultures.",legend:[{id:"tropical",label:"Tropical Rainforest",name:"Tropical Rainforest",color:Kt.tropical},{id:"temperate",label:"Temperate Forest",name:"Temperate Forest",color:Kt.temperate},{id:"boreal",label:"Boreal Taiga",name:"Boreal Taiga",color:Kt.boreal},{id:"mediterranean",label:"Mediterranean",name:"Mediterranean",color:Kt.mediterranean},{id:"savanna",label:"Savanna",name:"Savanna",color:Kt.savanna},{id:"desert",label:"Arid Desert",name:"Arid Desert",color:Kt.desert},{id:"steppe",label:"Continental Steppe",name:"Continental Steppe",color:Kt.steppe},{id:"alpine",label:"Alpine Highland",name:"Alpine Highland",color:Kt.alpine},{id:"island",label:"Oceanic Island",name:"Oceanic Island",color:Kt.island},{id:"arctic",label:"Arctic & Subarctic",name:"Arctic & Subarctic",color:Kt.arctic}]},languages:{id:"languages",name:"Languages",label:"Languages",shortLabel:"Languages",icon:"\u{1F4AC}",description:"Major linguistic families spanning continents and ancient migrations.",legend:Ut.map(i=>({id:i.id,label:i.label,name:i.label,color:i.color}))},music:{id:"music",name:"Music",label:"Music",shortLabel:"Music",icon:"\u{1F3B5}",description:"Fourteen ethnomusicological traditions, modal scales, and instrument realms.",legend:Object.entries(St).map(([i,e])=>({id:i,label:e.label,name:e.label,color:e.color}))},timezones:{id:"timezones",name:"Time Zones",label:"Time Zones",shortLabel:"Time Zones",icon:"\u{1F552}",description:"Twenty-four 15\xB0 longitudinal UTC bands with Prime Meridian & International Date Line.",legend:[{id:"utc-west",label:"Western Hemisphere (UTC\u221212 to \u22121)",name:"Western Hemisphere (UTC\u221212 to \u22121)",color:"#5c8fb8"},{id:"utc-zero",label:"Prime Meridian (UTC 0)",name:"Prime Meridian (UTC 0)",color:"#e0b354"},{id:"utc-east",label:"Eastern Hemisphere (UTC+1 to +12)",name:"Eastern Hemisphere (UTC+1 to +12)",color:"#5ba89e"},{id:"idl",label:"International Date Line (\xB1180\xB0)",name:"International Date Line (\xB1180\xB0)",color:"#d47c6a"}]}};function ct(i,e,t){return i<e?e:i>t?t:i}function Rn(i){let e=((i+180)%360+360)%360-180;return e===-180&&i>0&&(e=180),e}function Es(i,e){let t=i-e;return t>180?t-=360:t<-180&&(t+=360),t}function hi(i,e,t,n){let s=i*Vt,r=t*Vt,a=r-s,o=Es(n,e)*Vt,l=Math.sin(a*.5)**2+Math.cos(s)*Math.cos(r)*Math.sin(o*.5)**2;return 2*Math.atan2(Math.sqrt(l),Math.sqrt(Math.max(0,1-l)))*ll}function xh(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function bh(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function Q0(i){let e=String(i||"").toLowerCase();return e.includes("indo-european")?Ut[0].color:e.includes("sino-tibetan")?Ut[1].color:e.includes("afro-asiatic")||e.includes("afroasiatic")?Ut[2].color:e.includes("niger-congo")?Ut[3].color:e.includes("austronesian")?Ut[4].color:e.includes("turkic")?Ut[5].color:e.includes("japonic")?Ut[6].color:e.includes("koreanic")?Ut[7].color:e.includes("dravidian")?Ut[8].color:e.includes("austroasiatic")?Ut[9].color:e.includes("kra-dai")||e.includes("tai-kadai")?Ut[10].color:e.includes("uralic")?Ut[11].color:e.includes("indigenous")||e.includes("quechua")||e.includes("aymara")||e.includes("tupi")||e.includes("mayan")||e.includes("nahuatl")?Ut[12].color:Ut[13].color}function eg(i){let e=String(i||"temperate").toLowerCase().trim();return Kt[e]||Kt.temperate}function tg(i){let e=String(i||"").toLowerCase().trim();return St[e]?St[e].color:e.includes("south_asian")||e.includes("raga")?St.south_asian_raga.color:e.includes("middle_east")||e.includes("maqam")||e.includes("north_african")?St.middle_east_maqam.color:e.includes("east_asian")||e.includes("pentatonic")?St.east_asian_pentatonic.color:e.includes("gamelan")||e.includes("southeast_asian")?St.southeast_asian_gamelan.color:e.includes("west_african")?St.west_african_polyrhythm.color:e.includes("african")?St.east_south_african.color:e.includes("celtic")||e.includes("western_europe")?St.celtic_western_europe.color:e.includes("mediterranean")||e.includes("iberian")?St.mediterranean_iberian.color:e.includes("nordic")||e.includes("alpine")?St.nordic_alpine.color:e.includes("slavic")||e.includes("balkan")?St.slavic_balkan.color:e.includes("andean")||e.includes("south_america")?St.andean_south_america.color:e.includes("latin")||e.includes("caribbean")?St.latin_caribbean.color:e.includes("north_american")?St.north_american_roots.color:e.includes("oceanic")||e.includes("polynesian")?St.oceanic_polynesian.color:"#7b9fc4"}function ws(i,e,t,n=255){let s=new Uint8Array([i,e,t,n]),r=new vs(s,1,1,Wt);return r.needsUpdate=!0,r}function ng(i,e=1){let t=[],n=90,s=-90,r=1/0,a=-1/0;for(let p of i){if(!Array.isArray(p)||p.length<3)continue;let g;if(typeof p[0]=="number"){g=[];for(let A=0;A+1<p.length;A+=2)g.push([p[A]/e,p[A+1]/e])}else g=p.map(A=>[A[0]/e,A[1]/e]);if(g.length<3)continue;let _=new Array(g.length),m=g[0][0],f=90,b=-90,x=1/0,v=-1/0;for(let A=0;A<g.length;A++){let T=g[A][0],E=g[A][1];if(A>0){for(;T-m>180;)T-=360;for(;T-m<-180;)T+=360}_[A]=[T,E],m=T,E<f&&(f=E),E>b&&(b=E),T<x&&(x=T),T>v&&(v=T)}t.length===0&&(n=f,s=b,r=x,a=v),t.push({pts:g,unwrapped:_,minUnwrappedLon:x,maxUnwrappedLon:v,minLat:f,maxLat:b})}if(t.length===0)return null;let o=Math.min(360,a-r),l=s-n,c=Rn((r+a)*.5),h=(n+s)*.5,u=r<-180||a>180,d=o>320&&(n<-75||s>75);return{rings:t,minLat:n,maxLat:s,minUnwrappedLon:r,maxUnwrappedLon:a,lonSpan:o,latSpan:l,centerLon:c,centerLat:h,crossesAntimeridian:u,isPolarCap:d,approxAreaDeg2:o*l*Math.max(.15,Math.cos(h*Vt))}}function Mh(i,e,t){let n=!1,s=t.length;for(let r=0,a=s-1;r<s;a=r++){let o=t[r][1],l=t[a][1];if(o>i==l>i)continue;let c=Es(t[r][0],e),h=Es(t[a][0],e);if(Math.abs(h-c)>180)continue;let u=(i-o)/(l-o);c+u*(h-c)>0&&(n=!n)}return n}function ig(i,e,t){if(i<t.minLat-.001||i>t.maxLat+.001||!t.isPolarCap&&t.lonSpan<340&&Math.abs(Es(e,t.centerLon))>t.lonSpan*.5+.5||!Mh(i,e,t.rings[0].pts))return!1;for(let n=1;n<t.rings.length;n++)if(Mh(i,e,t.rings[n].pts))return!1;return!0}function Sh(i,e,t){for(let s of i)for(let r of s.rings){let a=r.pts,o=a.length;if(!(o<2))for(let l=0;l<o;l++){let c=a[l],h=a[(l+1)%o],u=c[0],d=c[1],p=h[0],g=h[1],_=p-u;Math.abs(_)>180&&(_>180?_-=360:_<-180&&(_+=360));let m=g-d,f=Math.hypot(_,m);if(f<1e-5)continue;let b=f>1.6?Math.min(48,Math.ceil(f/1.6)):1,x=mt(d,u,e);for(let v=1;v<=b;v++){let A=v/b,T=d+m*A,E=Rn(u+_*A),R=mt(T,E,e);t.push(x.x,x.y,x.z,R.x,R.y,R.z),x=R}}}}function Th(i,e,t,n,s,r=null,a=0){let o=[0];e.minUnwrappedLon<-180&&o.push(360),e.maxUnwrappedLon>180&&o.push(-360);for(let l of o){i.beginPath();for(let c of e.rings){let h=c.unwrapped;if(!h||h.length<3)continue;let u=(h[0][0]+l+180)/360*t,d=(90-h[0][1])/180*n;i.moveTo(u,d);for(let p=1;p<h.length;p++){let g=(h[p][0]+l+180)/360*t,_=(90-h[p][1])/180*n;i.lineTo(g,_)}if(e.isPolarCap&&Math.abs(h[h.length-1][0]-h[0][0])>300){let p=e.centerLat<0?n:0,g=(h[h.length-1][0]+l+180)/360*t;i.lineTo(g,p),i.lineTo(u,p)}i.closePath()}s&&(i.fillStyle=s,i.fill("evenodd")),r&&a>0&&(i.strokeStyle=r,i.lineWidth=a,i.stroke())}}var sg=`
  attribute float aSize;
  attribute float aPhase;
  varying vec3 vColor;
  varying float vTwinkle;
  uniform float uTime;
  uniform float uPixelRatio;

  void main() {
    vColor = color;
    vTwinkle = 0.78 + 0.22 * sin(uTime * 1.4 + aPhase);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp(aSize * uPixelRatio * (210.0 / max(-mvPos.z, 1.0)), 1.2, 6.5);
  }
`,rg=`
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float core = exp(-d * d * 26.0);
    float halo = smoothstep(0.5, 0.05, d) * 0.42;
    float alpha = (core + halo) * vTwinkle;
    gl_FragColor = vec4(vColor * (1.0 + core * 0.45), alpha);
  }
`,ag=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * instanceMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,og=`
  varying vec2 vUv;
  uniform float uTime;
  uniform float uOpacity;

  void main() {
    vec2 c = vUv - 0.5;
    float d = length(c);
    if (d > 0.5) discard;

    float pulse = 0.86 + 0.14 * sin(uTime * 2.6);
    float core = smoothstep(0.24, 0.04, d);
    float ring = smoothstep(0.46, 0.34, d) * smoothstep(0.20, 0.32, d) * 0.72;
    float halo = smoothstep(0.50, 0.10, d) * 0.45;

    vec3 pearlCore = vec3(1.0, 0.96, 0.84);
    vec3 pearlGlow = vec3(0.48, 0.88, 1.0);
    vec3 col = mix(pearlGlow, pearlCore, core);
    float alpha = (core * 0.95 + ring * pulse + halo * 0.55) * uOpacity;

    gl_FragColor = vec4(col, alpha);
  }
`,lg=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,cg=`
  varying vec2 vUv;
  uniform float uTime;

  void main() {
    float verticalFade = pow(1.0 - vUv.y, 1.65);
    float pulse = 0.82 + 0.18 * sin(uTime * 3.8 - vUv.y * 5.0);
    vec3 col = mix(vec3(1.0, 0.84, 0.42), vec3(0.44, 0.88, 1.0), vUv.y);
    gl_FragColor = vec4(col * 1.15, verticalFade * 0.88 * pulse);
  }
`,Br=class{constructor(e,t={}){this.containerEl=e,this.onSelectCountry=t.onSelectCountry||null,this.onHoverCountry=t.onHoverCountry||null,this.onReticleCountry=t.onReticleCountry||null,this.onCameraChange=t.onCameraChange||null;let n=Array.isArray(t.countries)?t.countries:Object.values(t.countries||{});this.countries=[],this.countryByIso=new Map,this.microstates=[];for(let s of n){if(!s)continue;let r=String(s.iso2||s.code||s.cca2||s.id||"").toUpperCase();if(!r)continue;let a=Number(s.lat??s.centroidLat??s.labelLat??0),o=Number(s.lon??s.lng??s.centroidLon??s.labelLon??0),l=Number(s.area??s.areaKm2??1e4),c=!!(s.isMicrostate||l>0&&l<4500),h={...s,iso2:r,name:s.name||s.commonName||r,lat:Number.isFinite(a)?a:0,lon:Number.isFinite(o)?o:0,capital:s.capital||"",capitalLat:Number.isFinite(Number(s.capitalLat))?Number(s.capitalLat):a,capitalLon:Number.isFinite(Number(s.capitalLon))?Number(s.capitalLon):o,area:Number.isFinite(l)?l:1e4,isMicrostate:c,colorIndex:Number.isFinite(Number(s.colorIndex))?Math.abs(Math.floor(Number(s.colorIndex)))%Ji.length:xh(r)%Ji.length,biome:String(s.biome||s.primaryBiome||"temperate").toLowerCase(),languageFamily:s.languageFamily||s.langFamily||s.language?.family||"Other",musicRegion:s.musicRegion||s.music?.region||"celtic_western_europe"};this.countries.push(h),this.countryByIso.set(r,h),c&&this.microstates.push(h)}this.geoByIso=new Map,this.geoList=[],this._normalizeGeoData(t.geoData),this.camLat=ph,this.camLon=fh,this.camDist=mh,this.velLat=0,this.velLon=0,this._viewOffsetX=0,this._viewOffsetY=0,this._targetViewOffsetX=0,this._targetViewOffsetY=0,this._flyAnim=null,this.lens="satellite",this._lensOpacityCurrent=0,this._lensOpacityTarget=0,this.sunMode="daylight",this._daylightBoostCurrent=1,this._daylightBoostTarget=1,this._sunDirCurrent=ol(new Date,"daylight"),this._sunDirTarget=this._sunDirCurrent.clone(),this.fogOfWar=!1,this._fogStrengthCurrent=0,this._fogStrengthTarget=0,this.visitedSet=new Set,this.selectedIso2=null,this.hoveredIso2=null,this._countryBorderGeoCache=new Map,this.radioSpinEnabled=!1,this._lastReticleIso2=null,this._lastReticleCheckMs=0,this._travelArcState=null,this._texturesLoadedCount=0,this._hasTexturesCurrent=0,this._hasTexturesTarget=0,this._hasCloudsTarget=0,this._hasCloudsCurrent=0,this._frameListeners=new Set,this._frameCount=0,this.fps=60,this._fpsAccum=0,this._fpsFrames=0,this._lastFrameMs=0,this._elapsedSec=0,this.renderer=null,this.scene=null,this.camera=null,this.raycaster=new Dr,this._pickSphere=null,this._earthMesh=null,this._earthUniforms=null,this._cloudMesh=null,this._cloudUniforms=null,this._atmoMesh=null,this._atmoUniforms=null,this._starPoints=null,this._starUniforms=null,this._bordersMesh=null,this._microstatePinsMesh=null,this._pearlUniforms=null,this._hoverGroup=null,this._selectGroup=null,this._beaconGroup=null,this._beaconRings=[],this._spireUniforms=null,this._travelArcGroup=null,this._borderHopGroup=null,this._constellationGroup=null,this._lensCanvas=null,this._lensCtx=null,this._lensTexture=null,this._fogCanvas=null,this._fogCtx=null,this._fogTexture=null,this._rafId=null,this._resizeObserver=null,this._onWindowResize=null,this._disposed=!1,this._initialized=!1,this._width=1,this._height=1,this._placeholderTextures=[],this._loadedTextures=[],this._tempVec=new B,this._tempCamDir=new B}_normalizeGeoData(e){if(!e)return;let t=Number.isFinite(Number(e.scale))&&Number(e.scale)>1?Number(e.scale):Number.isFinite(Number(e.coordScale))&&Number(e.coordScale)>1?Number(e.coordScale):1,n=[];if(Array.isArray(e.countries))for(let r of e.countries)r&&n.push([r.iso2||r.id||r.code,r]);else if(e.countries&&typeof e.countries=="object")for(let[r,a]of Object.entries(e.countries))a&&n.push([a.iso2||r,a]);else if(Array.isArray(e.features))for(let r of e.features){if(!r)continue;let a=r.properties?.iso2||r.properties?.ISO_A2||r.id;n.push([a,r])}let s=e.microstates||e.pins;if(Array.isArray(s))for(let r of s){let a=String(r?.iso2||r?.code||r||"").toUpperCase(),o=this.countryByIso.get(a);o&&!o.isMicrostate&&(o.isMicrostate=!0,this.microstates.push(o))}for(let[r,a]of n){let o=String(r||"").toUpperCase();if(!o)continue;let l=this._extractPolygonRingSets(a);if(l.length===0)continue;let c=t;if(c===1){let _=l[0]?.[0]?.[0],m=Array.isArray(_)?_[0]:_;typeof m=="number"&&Math.abs(m)>360&&(c=Math.abs(m)>36e3?1e4:100)}let h=[];for(let _ of l){let m=ng(_,c);m&&h.push(m)}if(h.length===0)continue;let u=this.countryByIso.get(o),d=h[0];if(h.length>1){let _=-1/0;for(let m of h){let f=u?1+hi(u.lat,u.lon,m.centerLat,m.centerLon)*.12:1,b=m.approxAreaDeg2/f;b>_&&(_=b,d=m)}}let p={iso2:o,polygons:h,primaryPoly:d,area:u?.area??d.approxAreaDeg2*1e4},g=this.geoByIso.get(o);g?g.polygons.push(...h):(this.geoByIso.set(o,p),this.geoList.push(p))}}_extractPolygonRingSets(e){let t=e.geometry||(e.type==="Polygon"||e.type==="MultiPolygon"?e:null);if(t&&Array.isArray(t.coordinates)){if(t.type==="Polygon")return[t.coordinates];if(t.type==="MultiPolygon")return t.coordinates}let n=e.polygons||e.rings||e.coords||e.coordinates;if(!Array.isArray(n)||n.length===0)return[];let s=n[0];if(!Array.isArray(s))return[[n]];if(typeof s[0]=="number")return s.length===2&&n.length>=3&&Array.isArray(n[1])&&n[1].length===2?[[n]]:n.map(r=>[r]);if(Array.isArray(s[0])){if(typeof s[0][0]=="number")return n.map(r=>[r]);if(Array.isArray(s[0][0]))return n}return[]}async init(){if(this._initialized||this._disposed)return;this._initialized=!0;let e=this.containerEl?.getBoundingClientRect?.()||{width:1280,height:800};this._width=Math.max(1,Math.round(e.width||window.innerWidth||1280)),this._height=Math.max(1,Math.round(e.height||window.innerHeight||800)),this.renderer=new Tr({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(this._width,this._height,!1),this.renderer.toneMapping=Jo,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=At,this.renderer.setClearColor(198418,1);let t=this.renderer.domElement;t.style.width="100%",t.style.height="100%",t.style.display="block",t.style.touchAction="none",this.containerEl&&(this.containerEl.innerHTML="",this.containerEl.appendChild(t)),this.scene=new wr,this.camera=new Pt(42,this._width/this._height,.25,420),this._applyCameraTransform(),this._initDynamicCanvases(),this._buildStarfield(),this._buildEarthAndAtmosphere(),this._buildCountryBorders(),this._buildMicrostatePins(),this._buildDynamicOverlayGroups(),this._buildCapitalBeacon();let n=new ln(at,48,32),s=new Jt({visible:!1});this._pickSphere=new st(n,s),this.scene.add(this._pickSphere),this._loadEarthTextures(),this._onWindowResize=()=>this.resize(),window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver<"u"&&this.containerEl&&(this._resizeObserver=new ResizeObserver(()=>this.resize()),this._resizeObserver.observe(this.containerEl)),this._lastFrameMs=performance.now(),this._renderFrame(this._lastFrameMs),this._scheduleNextFrame()}_initDynamicCanvases(){this._lensCanvas=document.createElement("canvas"),this._lensCanvas.width=2048,this._lensCanvas.height=1024,this._lensCtx=this._lensCanvas.getContext("2d"),this._lensTexture=new xs(this._lensCanvas),this._lensTexture.colorSpace=At,this._lensTexture.wrapS=si,this._lensTexture.wrapT=rn,this._lensTexture.minFilter=Mn,this._lensTexture.magFilter=zt,this._lensTexture.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this._fogCanvas=document.createElement("canvas"),this._fogCanvas.width=1024,this._fogCanvas.height=512,this._fogCtx=this._fogCanvas.getContext("2d"),this._fogCtx.fillStyle="#000000",this._fogCtx.fillRect(0,0,1024,512),this._fogTexture=new xs(this._fogCanvas),this._fogTexture.colorSpace=sn,this._fogTexture.wrapS=si,this._fogTexture.wrapT=rn,this._fogTexture.minFilter=zt,this._fogTexture.magFilter=zt,this._fogTexture.generateMipmaps=!1,this._fogTexture.needsUpdate=!0}_buildStarfield(){let n=new Float32Array(7800),s=new Float32Array(2600*3),r=new Float32Array(2600),a=new Float32Array(2600),o=133742,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296),c=[new Fe("#cadcff"),new Fe("#eef4ff"),new Fe("#fff9ed"),new Fe("#ffe5be"),new Fe("#ffd0a6")],h=new an(.62,.35,-.48),u=new B;for(let g=0;g<2600;g++){let _=125+l()*58;if(g<720){let b=l()*Math.PI*2,x=(l()+l()+l()-1.5)*.24,v=Math.cos(x);u.set(Math.cos(b)*v*_,Math.sin(x)*_,Math.sin(b)*v*_),u.applyEuler(h),r[g]=.8+Math.pow(l(),2.2)*1.9}else{let b=l()*2-1,x=l()*Math.PI*2,v=Math.sqrt(Math.max(0,1-b*b));u.set(v*Math.cos(x)*_,b*_,v*Math.sin(x)*_),r[g]=1+Math.pow(l(),2.8)*3.1}n[g*3]=u.x,n[g*3+1]=u.y,n[g*3+2]=u.z;let m=c[Math.floor(l()*c.length)],f=g<720?.35+l()*.45:.48+l()*.52;s[g*3]=m.r*f,s[g*3+1]=m.g*f,s[g*3+2]=m.b*f,a[g]=l()*Math.PI*2}let d=new bt;d.setAttribute("position",new ft(n,3)),d.setAttribute("color",new ft(s,3)),d.setAttribute("aSize",new ft(r,1)),d.setAttribute("aPhase",new ft(a,1)),this._starUniforms={uTime:{value:0},uPixelRatio:{value:this.renderer.getPixelRatio()}};let p=new Mt({vertexShader:sg,fragmentShader:rg,uniforms:this._starUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ki});this._starPoints=new Lr(d,p),this._starPoints.frustumCulled=!1,this.scene.add(this._starPoints)}_buildEarthAndAtmosphere(){let e=ws(18,42,86,255),t=ws(4,8,18,255),n=ws(128,128,128,255),s=ws(128,128,255,255),r=ws(0,0,0,255);this._placeholderTextures.push(e,t,n,s,r);let a=new ln(at,128,64);this._earthUniforms={uDayMap:{value:e},uNightMap:{value:t},uSpecMap:{value:n},uNormalMap:{value:s},uLensMap:{value:this._lensTexture},uFogMap:{value:this._fogTexture},uSunDir:{value:this._sunDirCurrent.clone()},uLensOpacity:{value:0},uFogStrength:{value:0},uDaylightBoost:{value:this._daylightBoostCurrent},uHasTextures:{value:0}};let o=new Mt({vertexShader:oh,fragmentShader:lh,uniforms:this._earthUniforms});this._earthMesh=new st(a,o),this._earthMesh.renderOrder=1,this.scene.add(this._earthMesh);let l=new ln(K0,96,48);this._cloudUniforms={uCloudMap:{value:r},uSunDir:{value:this._sunDirCurrent.clone()},uDaylightBoost:{value:this._daylightBoostCurrent},uOpacity:{value:.34},uTime:{value:0},uHasClouds:{value:0}};let c=new Mt({vertexShader:uh,fragmentShader:dh,uniforms:this._cloudUniforms,transparent:!0,depthWrite:!1});this._cloudMesh=new st(l,c),this._cloudMesh.renderOrder=3,this.scene.add(this._cloudMesh);let h=new ln(j0,72,48);this._atmoUniforms={uSunDir:{value:this._sunDirCurrent.clone()},uDaylightBoost:{value:this._daylightBoostCurrent}};let u=new Mt({vertexShader:ch,fragmentShader:hh,uniforms:this._atmoUniforms,side:Ct,transparent:!0,blending:ki,depthWrite:!1});this._atmoMesh=new st(h,u),this._atmoMesh.renderOrder=5,this.scene.add(this._atmoMesh)}_loadEarthTextures(){let e=new Nr,t=Math.min(8,this.renderer?.capabilities?.getMaxAnisotropy?.()||4),n=(r,a)=>(r.colorSpace=a?At:sn,r.wrapS=si,r.wrapT=rn,r.anisotropy=t,r.needsUpdate=!0,this._loadedTextures.push(r),r),s=(r,a,o)=>{e.load(r,l=>{if(this._disposed){l.dispose();return}o(n(l,a))},void 0,()=>{})};s("assets/textures/earth_day.jpg",!0,r=>{this._earthUniforms.uDayMap.value=r,this._hasTexturesTarget=1}),s("assets/textures/earth_night.jpg",!0,r=>{this._earthUniforms.uNightMap.value=r}),s("assets/textures/earth_specular.jpg",!1,r=>{this._earthUniforms.uSpecMap.value=r}),s("assets/textures/earth_normal.jpg",!1,r=>{this._earthUniforms.uNormalMap.value=r}),s("assets/textures/earth_clouds.png",!1,r=>{this._cloudUniforms.uCloudMap.value=r,this._hasCloudsTarget=1})}_buildCountryBorders(){let e=[];for(let s of this.geoList)Sh(s.polygons,Y0,e);let t=new bt;t.setAttribute("position",new lt(e,3));let n=new on({color:14412542,transparent:!0,opacity:.36,depthWrite:!1});this._bordersMesh=new oi(t,n),this._bordersMesh.renderOrder=2,this.scene.add(this._bordersMesh)}_buildMicrostatePins(){if(this.microstates.length===0)return;let e=new qi(.24,.24);this._pearlUniforms={uTime:{value:0},uOpacity:{value:.92}};let t=new Mt({vertexShader:ag,fragmentShader:og,uniforms:this._pearlUniforms,transparent:!0,depthWrite:!1,side:Ot}),n=new Ar(e,t,this.microstates.length),s=new Dt,r=new B,a=new B;for(let o=0;o<this.microstates.length;o++){let l=this.microstates[o];r.copy(mt(l.lat,l.lon,J0)),a.copy(r).multiplyScalar(2),s.position.copy(r),s.lookAt(a),s.scale.setScalar(1),s.updateMatrix(),n.setMatrixAt(o,s.matrix)}n.instanceMatrix.needsUpdate=!0,n.renderOrder=4,this._microstatePinsMesh=n,this.scene.add(n)}_buildDynamicOverlayGroups(){this._hoverGroup=new $t,this._hoverGroup.renderOrder=4,this.scene.add(this._hoverGroup),this._selectGroup=new $t,this._selectGroup.renderOrder=4,this.scene.add(this._selectGroup),this._travelArcGroup=new $t,this._travelArcGroup.renderOrder=5,this.scene.add(this._travelArcGroup),this._borderHopGroup=new $t,this._borderHopGroup.renderOrder=5,this.scene.add(this._borderHopGroup),this._constellationGroup=new $t,this._constellationGroup.renderOrder=5,this.scene.add(this._constellationGroup)}_buildCapitalBeacon(){let e=new $t;e.visible=!1,e.renderOrder=6;let t=new ln(.068,16,12),n=new Jt({color:16708551,transparent:!0,opacity:.96}),s=new st(t,n);e.add(s),this._beaconRings=[];for(let c=0;c<2;c++){let h=new bs(.11,.145,32);h.rotateX(-Math.PI/2);let u=new Jt({color:c===0?16498468:3718648,transparent:!0,opacity:.78,side:Ot,depthWrite:!1}),d=new st(h,u);d.position.y=.015,e.add(d),this._beaconRings.push({mesh:d,phaseOffset:c*.5})}let r=.95,a=new Ir(.008,.048,r,12,1,!0);a.translate(0,r*.5,0),this._spireUniforms={uTime:{value:0}};let o=new Mt({vertexShader:lg,fragmentShader:cg,uniforms:this._spireUniforms,transparent:!0,depthWrite:!1,side:Ot,blending:ki}),l=new st(a,o);e.add(l),this._beaconGroup=e,this.scene.add(e)}_getCountryBorderGeo(e,t){let n=`${e}:${t.toFixed(3)}`;if(this._countryBorderGeoCache.has(n))return this._countryBorderGeoCache.get(n);let s=this.geoByIso.get(e);if(!s)return null;let r=[];if(Sh(s.polygons,t,r),r.length===0)return null;let a=new bt;return a.setAttribute("position",new lt(r,3)),this._countryBorderGeoCache.set(n,a),a}_createSurfaceRing(e,t,n,s,r,a,o){let l=new bs(n,s,36),c=new Jt({color:r,transparent:!0,opacity:a,side:Ot,depthWrite:!1}),h=new st(l,c),u=mt(e,t,o);return h.position.copy(u),h.lookAt(u.clone().multiplyScalar(2)),h}_clearGroup(e,t=!1){if(e)for(;e.children.length>0;){let n=e.children[0];e.remove(n),n.geometry&&!t&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material.forEach(s=>s.dispose()):n.material.dispose())}}_updateHoverVisual(e){if(!this._hoverGroup||(this._clearGroup(this._hoverGroup,!0),!e||e===this.selectedIso2))return;let t=this._getCountryBorderGeo(e,gh);if(t){let s=new on({color:12248829,transparent:!0,opacity:.9,depthWrite:!1});this._hoverGroup.add(new oi(t,s))}let n=this.countryByIso.get(e);if(n&&(n.isMicrostate||!t)){let s=this._createSurfaceRing(n.lat,n.lon,.13,.18,16639626,.92,gh+.01);s.userData.ownGeo=!0,this._hoverGroup.add(s)}}_updateSelectVisual(e){if(!this._selectGroup)return;for(let r of this._selectGroup.children)r.userData?.ownGeo&&r.geometry&&r.geometry.dispose();if(this._clearGroup(this._selectGroup,!0),!e){this._beaconGroup&&(this._beaconGroup.visible=!1);return}let t=this._getCountryBorderGeo(e,Z0);if(t){let r=new on({color:16707722,transparent:!0,opacity:1,depthWrite:!1});this._selectGroup.add(new oi(t,r))}let n=this._getCountryBorderGeo(e,_h);if(n){let r=new on({color:3718648,transparent:!0,opacity:.72,depthWrite:!1});this._selectGroup.add(new oi(n,r))}let s=this.countryByIso.get(e);if(s){if(s.isMicrostate||!t){let r=this._createSurfaceRing(s.lat,s.lon,.16,.23,16707722,.98,_h+.006);r.userData.ownGeo=!0,this._selectGroup.add(r)}if(this._beaconGroup){let r=Number.isFinite(s.capitalLat)?s.capitalLat:s.lat,a=Number.isFinite(s.capitalLon)?s.capitalLon:s.lon,o=mt(r,a,at+.025),l=o.clone().normalize();this._beaconGroup.position.copy(o),this._beaconGroup.quaternion.setFromUnitVectors(yh,l),this._beaconGroup.visible=!0}}}_buildGeodesicArcGeometry(e,t,n,s,r,a=68,o=null,l=null){let c=mt(e,t,1).normalize(),h=mt(n,s,1).normalize(),u=ct(c.dot(h),-1,1),d=Math.acos(u),p=new Float32Array((a+1)*3),g=o&&l?new Float32Array((a+1)*3):null,_=o?new Fe(o):null,m=l?new Fe(l):null,f=new Fe,b=new B,x=null;d>Math.PI-.005&&(x=new B(0,1,0).cross(c),x.lengthSq()<1e-4&&x.set(1,0,0).cross(c),x.normalize());for(let A=0;A<=a;A++){let T=A/a;if(d<1e-4)b.copy(c);else if(x)b.copy(c).applyAxisAngle(x,d*T);else{let R=Math.sin(d),M=Math.sin((1-T)*d)/R,y=Math.sin(T*d)/R;b.set(c.x*M+h.x*y,c.y*M+h.y*y,c.z*M+h.z*y).normalize()}let E=at+.045+Math.sin(T*Math.PI)*r;p[A*3]=b.x*E,p[A*3+1]=b.y*E,p[A*3+2]=b.z*E,g&&_&&m&&(f.copy(_).lerp(m,T),g[A*3]=f.r,g[A*3+1]=f.g,g[A*3+2]=f.b)}let v=new bt;return v.setAttribute("position",new ft(p,3)),g&&v.setAttribute("color",new ft(g,3)),{geo:v,positions:p,count:a+1}}_spawnTravelArc(e,t){if(this._clearGroup(this._travelArcGroup),this._travelArcState=null,!e||!t||e===t)return;let n=this.countryByIso.get(e),s=this.countryByIso.get(t);if(!n||!s)return;let r=hi(n.lat,n.lon,s.lat,s.lon)*Vt,a=Math.min(3.5,.35+r*1.45),{geo:o,positions:l,count:c}=this._buildGeodesicArcGeometry(n.lat,n.lon,s.lat,s.lon,a,72,"#38bdf8","#fde047");o.setDrawRange(0,2);let h=new on({vertexColors:!0,transparent:!0,opacity:.92,depthWrite:!1}),u=new ai(o,h);this._travelArcGroup.add(u);let d=new ln(.085,12,10),p=new Jt({color:16710083,transparent:!0,opacity:.95}),g=new st(d,p);g.position.set(l[0],l[1],l[2]),this._travelArcGroup.add(g),this._travelArcState={geo:o,mat:h,positions:l,count:c,comet:g,cometMat:p,startMs:performance.now(),durationMs:950}}pickAtScreen(e,t){if(!this.camera||!this._pickSphere||!this.containerEl||!Number.isFinite(e)||!Number.isFinite(t))return null;let n=this.containerEl.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;let s=(e-n.left)/n.width*2-1,r=-((t-n.top)/n.height)*2+1;if(s<-1.02||s>1.02||r<-1.02||r>1.02)return null;this.camera.updateMatrixWorld(),this.raycaster.setFromCamera({x:s,y:r},this.camera);let a=this.raycaster.intersectObject(this._pickSphere,!1);if(!a||a.length===0)return null;let{lat:o,lon:l}=vh(a[0].point);return this._pickCountryAtLatLon(o,l)}_pickCountryAtLatLon(e,t){let n=Math.max(1.2,(this.camDist-at)*.14),s=Math.min(.65,Math.max(.38,(this.camDist-at)*.045)),r=null,a=1/0;for(let d of this.microstates){let p=hi(e,t,d.lat,d.lon);p<a&&(a=p,r=d)}if(r&&a<=s)return r.iso2;let o=null,l=1/0;for(let d of this.geoList)for(let p of d.polygons)if(ig(e,t,p)){d.area<l&&(l=d.area,o=d.iso2);break}if(o)return o;if(r&&a<=n)return r.iso2;let c=1.6,h=null,u=c;for(let d of this.geoList){let p=!1;for(let g of d.polygons){if(e<g.minLat-c||e>g.maxLat+c||!g.isPolarCap&&g.lonSpan<340&&Math.abs(Es(t,g.centerLon))>g.lonSpan*.5+c+1)continue;p=!0;let _=g.rings[0].pts,m=_.length>180?2:1;for(let f=0;f<_.length;f+=m){let b=hi(e,t,_[f][1],_[f][0]);b<u&&(u=b,h=d.iso2)}}if(p){let g=this.countryByIso.get(d.iso2);if(g){let _=hi(e,t,g.lat,g.lon);_<u&&(u=_,h=d.iso2)}}}return h}hoverAtScreen(e,t){if(e==null||t==null)return this.hoveredIso2!==null&&(this.hoveredIso2=null,this._updateHoverVisual(null)),this.onHoverCountry?.(null,null,null),null;let n=this.pickAtScreen(e,t);n!==this.hoveredIso2&&(this.hoveredIso2=n,this._updateHoverVisual(n));let s=n&&this.countryByIso.get(n)||null;return this.onHoverCountry?.(s,e,t),s}selectCountry(e,{fly:t=!0,prevIso2:n=null}={}){let s=e?String(e).toUpperCase():null;if(!s||!this.countryByIso.has(s)){this.clearSelection();return}let r=n?String(n).toUpperCase():this.selectedIso2;if(this.selectedIso2=s,this.hoveredIso2===s&&this._updateHoverVisual(null),this._updateSelectVisual(s),r&&r!==s&&this._spawnTravelArc(r,s),t){let a=this.countryByIso.get(s),o=this._computeSmartFramingDist(s,a);this.flyToLatLon(a.lat,a.lon,o,{durationMs:1150})}}clearSelection(){this.selectedIso2=null,this._updateSelectVisual(null),this._clearGroup(this._travelArcGroup),this._travelArcState=null}_computeSmartFramingDist(e,t){let n=this.geoByIso.get(e);if(t?.isMicrostate||t?.area&&t.area<4500)return 14.3;if(n?.primaryPoly){let r=n.primaryPoly,a=Math.max(.25,Math.cos(r.centerLat*Vt)),o=Math.max(r.latSpan,Math.min(90,r.lonSpan*a));return ct(13.8+Math.pow(o,.72)*.62,14.2,25.2)}let s=t?.area||1e5;return ct(13.6+Math.log10(Math.max(100,s))*1.65,14.4,24.5)}flyToLatLon(e,t,n=19,{durationMs:s=1150}={}){let r=ct(Number(e)||0,-82,82),a=Rn(Number(t)||0),o=ct(Number(n)||this.camDist,Yi,Zi),l=mt(this.camLat,this.camLon,1).normalize(),c=mt(r,a,1).normalize(),h=ct(l.dot(c),-1,1),u=Math.acos(h),d=null;u>Math.PI-.01&&(d=new B(0,1,0).cross(l),d.lengthSq()<1e-4&&d.set(1,0,0).cross(l),d.normalize()),this.velLat=0,this.velLon=0,this._flyAnim={startVec:l,endVec:c,omega:u,fallbackAxis:d,startDist:this.camDist,targetDist:o,targetLat:r,targetLon:a,startMs:performance.now(),durationMs:Math.max(180,s)}}flyToCountry(e,t={}){let n=String(e||"").toUpperCase(),s=this.countryByIso.get(n);if(!s)return;let r=t.distance??t.targetDist??this._computeSmartFramingDist(n,s);this.flyToLatLon(s.lat,s.lon,r,{durationMs:t.durationMs??1150})}flyTo(e,t,n={}){let s=typeof n=="number"?n:n.distance??n.targetDist??19,r=typeof n=="object"?n.durationMs??1150:1150;this.flyToLatLon(e,t,s,{durationMs:r})}focusLatLonImmediate(e,t,n=22){this._flyAnim=null,this.velLat=0,this.velLon=0,this.camLat=ct(Number(e)||0,-82,82),this.camLon=Rn(Number(t)||0),this.camDist=ct(Number(n)||22,Yi,Zi),this._viewOffsetX=this._targetViewOffsetX,this._viewOffsetY=this._targetViewOffsetY,this._applyViewOffset(),this._applyCameraTransform(),this.renderer&&this.scene&&this.camera&&(this._updateSunUniforms(1),this.renderer.render(this.scene,this.camera),this._notifyFrameListeners())}projectLatLon(e,t){if(!this.camera)return{x:0,y:0,visible:!1};let n=mt(e,t,at),s=this._tempVec.copy(n).normalize(),r=this._tempCamDir.copy(this.camera.position).sub(n).normalize(),a=s.dot(r)>.05,o=n.project(this.camera),l=(o.x*.5+.5)*this._width,c=(-o.y*.5+.5)*this._height;return{x:l,y:c,visible:a&&o.z<=1}}setViewportOffset(e,t){this._targetViewOffsetX=Number.isFinite(e)?e:0,this._targetViewOffsetY=Number.isFinite(t)?t:0}_applyViewOffset(){this.camera&&(Math.abs(this._viewOffsetX)<.2&&Math.abs(this._viewOffsetY)<.2?this.camera.clearViewOffset():this.camera.setViewOffset(this._width,this._height,this._viewOffsetX,this._viewOffsetY,this._width,this._height))}_applyCameraTransform(){if(!this.camera)return;let e=mt(this.camLat,this.camLon,this.camDist);this.camera.position.copy(e),this.camera.up.copy(yh),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld(!0)}applyDragDelta(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return;this._flyAnim=null;let s=.24*Math.max(.16,(this.camDist-at)/14),r=-e*s,a=t*s;this.camLon=Rn(this.camLon+r),this.camLat=ct(this.camLat+a,-82,82),this.velLon=this.velLon*.45+r*34,this.velLat=this.velLat*.45+a*34}applyPinchScale(e){!Number.isFinite(e)||e<=0||(this._flyAnim=null,this.camDist=ct(this.camDist*e,Yi,Zi))}applyWheelDelta(e){if(!Number.isFinite(e)||e===0)return;this._flyAnim=null;let t=ct(e,-180,180),n=Math.exp(t*.00145);this.camDist=ct(this.camDist*n,Yi,Zi)}zoomBy(e){if(!Number.isFinite(e)||e<=0)return;let t=ct(this.camDist*e,Yi,Zi);this.flyToLatLon(this.camLat,this.camLon,t,{durationMs:360})}resetNorth(){this.flyToLatLon(ph,fh,mh,{durationMs:900})}setLens(e){let t=Or[e]?e:"satellite";this.lens=t,t==="satellite"?this._lensOpacityTarget=0:(this._redrawLensCanvas(t),this._lensOpacityTarget=1),this._bordersMesh?.material&&(t==="satellite"?(this._bordersMesh.material.color.setHex(14412542),this._bordersMesh.material.opacity=.36):t==="timezones"?(this._bordersMesh.material.color.setHex(14870768),this._bordersMesh.material.opacity=.48):(this._bordersMesh.material.color.setHex(988970),this._bordersMesh.material.opacity=.56))}_redrawLensCanvas(e){if(!this._lensCtx||!this._lensTexture)return;let t=this._lensCtx,n=this._lensCanvas.width,s=this._lensCanvas.height;if(t.clearRect(0,0,n,s),e==="timezones"){this._drawTimeZoneLens(t,n,s),this._lensTexture.needsUpdate=!0;return}for(let r of this.geoList){let a=this.countryByIso.get(r.iso2),o=this._getCountryLensColor(a,r.iso2,e);for(let l of r.polygons)Th(t,l,n,s,o,"rgba(10, 18, 34, 0.24)",.75)}this._lensTexture.needsUpdate=!0}_getCountryLensColor(e,t,n){if(n==="political"){let s=e?e.colorIndex%Ji.length:xh(t)%Ji.length;return Ji[s]}return n==="biomes"?eg(e?.biome):n==="languages"?Q0(e?.languageFamily):n==="music"?tg(e?.musicRegion):Ji[0]}_drawTimeZoneLens(e,t,n){let s=t/24,r=s*.5;for(let a=-12;a<=12;a++){let l=(a*15+180)/360*t,c=l-r,h;if(a===0?h="rgba(224, 179, 84, 0.42)":a===-12||a===12?h="rgba(212, 124, 106, 0.36)":a<0?h=Math.abs(a)%2===0?"rgba(72, 128, 178, 0.38)":"rgba(102, 152, 198, 0.24)":h=a%2===0?"rgba(68, 154, 146, 0.38)":"rgba(104, 180, 168, 0.24)",e.fillStyle=h,e.fillRect(c,0,s,n),e.strokeStyle=a===0?"rgba(254, 240, 138, 0.65)":"rgba(226, 232, 240, 0.24)",e.lineWidth=a===0?2:1,e.beginPath(),e.moveTo(c,0),e.lineTo(c,n),e.stroke(),a>-12&&a<=12){let u=a===0?"UTC 0":a>0?`UTC+${a}`:`UTC${a}`;e.font="600 13px -apple-system, BlinkMacSystemFont, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillStyle=a===0?"rgba(254, 243, 199, 0.92)":"rgba(241, 245, 249, 0.78)";let d=[.28*n,.5*n,.72*n];for(let p of d)e.fillText(u,l,p)}}e.save(),e.strokeStyle="rgba(248, 250, 252, 0.26)",e.setLineDash([6,8]),e.lineWidth=1.2,e.beginPath(),e.moveTo(0,n*.5),e.lineTo(t,n*.5),e.stroke(),e.restore()}setSunMode(e){let t=String(e||"daylight").toLowerCase(),n="daylight";t==="realtime"||t==="live"||t==="terminator"?n="realtime":t==="night"?n="night":(t==="daylight"||t==="day")&&(n="daylight"),this.sunMode=n,this._daylightBoostTarget=n==="daylight"?1:0,this._recomputeTargetSunDir()}_recomputeTargetSunDir(){if(this.sunMode==="daylight"){let e=Rn(this.camLon+34),t=ct(this.camLat*.55+22,-45,58);this._sunDirTarget.copy(mt(t,e,1)).normalize()}else if(this.sunMode==="night"){let e=Rn(this.camLon+148),t=ct(-this.camLat*.4,-35,35);this._sunDirTarget.copy(mt(t,e,1)).normalize()}else this._sunDirTarget.copy(ol(new Date,"realtime",0))}setFogOfWar(e,t=null){this.fogOfWar=!!e,this._fogStrengthTarget=this.fogOfWar?1:0,t?this.updateVisitedSet(t):this.fogOfWar&&this._redrawFogCanvas()}updateVisitedSet(e){if(this.visitedSet=new Set,e)for(let t of e)t&&this.visitedSet.add(String(t).toUpperCase());this._redrawFogCanvas()}_redrawFogCanvas(){if(!this._fogCtx||!this._fogTexture)return;let e=this._fogCtx,t=this._fogCanvas.width,n=this._fogCanvas.height;e.fillStyle="#000000",e.fillRect(0,0,t,n),e.save(),e.shadowColor="#ffffff",e.shadowBlur=5;for(let s of this.visitedSet){let r=this.geoByIso.get(s);if(r)for(let o of r.polygons)Th(e,o,t,n,"#ffffff","#ffffff",1.2);let a=this.countryByIso.get(s);if(a&&(a.isMicrostate||!r)){let o=(a.lon+180)/360*t,l=(90-a.lat)/180*n,c=e.createRadialGradient(o,l,1,o,l,8);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.beginPath(),e.arc(o,l,8,0,Math.PI*2),e.fill()}}e.restore(),this._fogTexture.needsUpdate=!0}setBorderHopPath(e){if(this._clearGroup(this._borderHopGroup),!Array.isArray(e)||e.length===0)return;let t=e.map(n=>this.countryByIso.get(String(n).toUpperCase())).filter(Boolean);if(t.length!==0){for(let n=0;n<t.length;n++){let s=t[n],r=n===0||n===t.length-1,a=new ln(r?.11:.075,14,10),o=new Jt({color:r?16707722:16498468,transparent:!0,opacity:.96}),l=new st(a,o);l.position.copy(mt(s.lat,s.lon,at+.065)),this._borderHopGroup.add(l);let c=this._createSurfaceRing(s.lat,s.lon,r?.16:.11,r?.22:.15,16639626,.85,at+.055);this._borderHopGroup.add(c)}for(let n=0;n<t.length-1;n++){let s=t[n],r=t[n+1],a=hi(s.lat,s.lon,r.lat,r.lon)*Vt,o=ct(.18+a*.72,.18,1.35),{geo:l}=this._buildGeodesicArcGeometry(s.lat,s.lon,r.lat,r.lon,o,44,"#f59e0b","#fef08a"),c=new on({vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1});this._borderHopGroup.add(new ai(l,c))}}}setConstellationArcs(e){if(this._clearGroup(this._constellationGroup),!Array.isArray(e)||e.length===0)return;let t=e.map(n=>this.countryByIso.get(String(n).toUpperCase())).filter(Boolean);if(t.length!==0){for(let n of t){let s=new ln(.088,14,10),r=new Jt({color:8246268,transparent:!0,opacity:.96}),a=new st(s,r);a.position.copy(mt(n.lat,n.lon,at+.07)),this._constellationGroup.add(a);let o=this._createSurfaceRing(n.lat,n.lon,.13,.19,3718648,.82,at+.055);this._constellationGroup.add(o)}for(let n=0;n<t.length-1;n++){let s=t[n],r=t[n+1],a=hi(s.lat,s.lon,r.lat,r.lon)*Vt,o=ct(.35+a*1.35,.35,3.1),{geo:l}=this._buildGeodesicArcGeometry(s.lat,s.lon,r.lat,r.lon,o,56,"#38bdf8","#fbbf24"),c=new on({vertexColors:!0,transparent:!0,opacity:.88,depthWrite:!1});this._constellationGroup.add(new ai(l,c))}}}clearQuestArcs(){this._clearGroup(this._borderHopGroup),this._clearGroup(this._constellationGroup)}setRadioSpinEnabled(e){this.radioSpinEnabled=!!e,this.radioSpinEnabled?(this._lastReticleCheckMs=0,this._sampleReticleCountry(performance.now())):this._lastReticleIso2=null}_sampleReticleCountry(e){if(!this.radioSpinEnabled||!this.containerEl||e-this._lastReticleCheckMs<180)return;this._lastReticleCheckMs=e;let t=this.containerEl.getBoundingClientRect(),n=t.left+t.width*.5-this._viewOffsetX*.5,s=t.top+t.height*.5-this._viewOffsetY*.5,r=this.pickAtScreen(n,s);if(r!==this._lastReticleIso2){this._lastReticleIso2=r;let a=r&&this.countryByIso.get(r)||null;this.onReticleCountry?.(a)}}getCameraState(){return{lat:Math.round(this.camLat*1e3)/1e3,lon:Math.round(this.camLon*1e3)/1e3,distance:Math.round(this.camDist*1e3)/1e3,lens:this.lens,sunMode:this.sunMode,fogOfWar:this.fogOfWar,fps:this.fps}}addFrameListener(e){typeof e=="function"&&this._frameListeners.add(e)}removeFrameListener(e){this._frameListeners.delete(e)}_notifyFrameListeners(){this._frameCount+=1;for(let e of this._frameListeners)try{e(this._frameCount)}catch{}}_scheduleNextFrame(){this._disposed||(this._rafId=requestAnimationFrame(e=>{this._disposed||(this._renderFrame(e),this._scheduleNextFrame())}))}_updateSunUniforms(e){this._recomputeTargetSunDir(),e>=1?(this._sunDirCurrent.copy(this._sunDirTarget),this._daylightBoostCurrent=this._daylightBoostTarget):(this._sunDirCurrent.lerp(this._sunDirTarget,e).normalize(),this._daylightBoostCurrent+=(this._daylightBoostTarget-this._daylightBoostCurrent)*e),this._earthUniforms&&(this._earthUniforms.uSunDir.value.copy(this._sunDirCurrent),this._earthUniforms.uDaylightBoost.value=this._daylightBoostCurrent),this._atmoUniforms&&(this._atmoUniforms.uSunDir.value.copy(this._sunDirCurrent),this._atmoUniforms.uDaylightBoost.value=this._daylightBoostCurrent),this._cloudUniforms&&(this._cloudUniforms.uSunDir.value.copy(this._sunDirCurrent),this._cloudUniforms.uDaylightBoost.value=this._daylightBoostCurrent)}_renderFrame(e){let t=Math.min(.05,Math.max(.001,(e-this._lastFrameMs)/1e3));this._lastFrameMs=e,this._elapsedSec+=t,this._fpsAccum+=t,this._fpsFrames+=1,this._fpsAccum>=.5&&(this.fps=Math.round(this._fpsFrames/this._fpsAccum),this._fpsAccum=0,this._fpsFrames=0);let n=!1;if(this._flyAnim){let a=this._flyAnim,o=ct((e-a.startMs)/a.durationMs,0,1),l=bh(o),c=this._tempVec;if(a.omega<1e-4)c.copy(a.endVec);else if(a.fallbackAxis)c.copy(a.startVec).applyAxisAngle(a.fallbackAxis,a.omega*l).normalize();else{let p=Math.sin(a.omega),g=Math.sin((1-l)*a.omega)/p,_=Math.sin(l*a.omega)/p;c.set(a.startVec.x*g+a.endVec.x*_,a.startVec.y*g+a.endVec.y*_,a.startVec.z*g+a.endVec.z*_).normalize()}let h=vh(c);this.camLat=ct(h.lat,-82,82),this.camLon=Rn(h.lon);let u=a.startDist+(a.targetDist-a.startDist)*l,d=Math.min(8.5,a.omega*3.8)*Math.sin(o*Math.PI);this.camDist=ct(u+d,Yi,Zi+4),n=!0,o>=1&&(this.camLat=a.targetLat,this.camLon=a.targetLon,this.camDist=a.targetDist,this._flyAnim=null)}else if(Math.abs(this.velLon)>.02||Math.abs(this.velLat)>.02){this.camLon=Rn(this.camLon+this.velLon*t),this.camLat=ct(this.camLat+this.velLat*t,-82,82);let a=Math.pow(.015,t);this.velLon*=a,this.velLat*=a,Math.abs(this.velLon)<.02&&(this.velLon=0),Math.abs(this.velLat)<.02&&(this.velLat=0),n=!0}let s=1-Math.exp(-10*t);Math.abs(this._targetViewOffsetX-this._viewOffsetX)>.25||Math.abs(this._targetViewOffsetY-this._viewOffsetY)>.25?(this._viewOffsetX+=(this._targetViewOffsetX-this._viewOffsetX)*s,this._viewOffsetY+=(this._targetViewOffsetY-this._viewOffsetY)*s,this._applyViewOffset(),n=!0):(this._viewOffsetX!==this._targetViewOffsetX||this._viewOffsetY!==this._targetViewOffsetY)&&(this._viewOffsetX=this._targetViewOffsetX,this._viewOffsetY=this._targetViewOffsetY,this._applyViewOffset(),n=!0),this._applyCameraTransform();let r=1-Math.exp(-6.5*t);if(this._hasTexturesCurrent+=(this._hasTexturesTarget-this._hasTexturesCurrent)*r,this._hasCloudsCurrent+=(this._hasCloudsTarget-this._hasCloudsCurrent)*r,this._lensOpacityCurrent+=(this._lensOpacityTarget-this._lensOpacityCurrent)*r,this._fogStrengthCurrent+=(this._fogStrengthTarget-this._fogStrengthCurrent)*r,this._earthUniforms&&(this._earthUniforms.uHasTextures.value=this._hasTexturesCurrent,this._earthUniforms.uLensOpacity.value=this._lensOpacityCurrent,this._earthUniforms.uFogStrength.value=this._fogStrengthCurrent),this._cloudUniforms){this._cloudUniforms.uTime.value=this._elapsedSec,this._cloudUniforms.uHasClouds.value=this._hasCloudsCurrent;let a=.34*(1-this._lensOpacityCurrent)+.1*this._lensOpacityCurrent;this._cloudUniforms.uOpacity.value=a*(1-this._fogStrengthCurrent*.45)}if(this._starUniforms&&(this._starUniforms.uTime.value=this._elapsedSec),this._pearlUniforms&&(this._pearlUniforms.uTime.value=this._elapsedSec),this._updateSunUniforms(1-Math.exp(-4.5*t)),this._beaconGroup&&this._beaconGroup.visible){let a=ct((this.camDist-at)/11.5,.42,1.35);this._beaconGroup.scale.setScalar(a),this._spireUniforms&&(this._spireUniforms.uTime.value=this._elapsedSec);for(let o of this._beaconRings){let l=(this._elapsedSec*.65+o.phaseOffset)%1,c=.55+l*2.15;o.mesh.scale.set(c,c,c),o.mesh.material.opacity=(1-l)*.85}}if(this._travelArcState){let a=this._travelArcState,o=ct((e-a.startMs)/a.durationMs,0,1),l=bh(o),c=Math.max(2,Math.round(l*a.count));a.geo.setDrawRange(0,c);let h=Math.min(a.count-1,c-1)*3;a.comet.position.set(a.positions[h],a.positions[h+1],a.positions[h+2]),a.cometMat.opacity=o<.85?.95:(1-(o-.85)/.15)*.95,a.comet.visible=o<1}this.radioSpinEnabled&&this._sampleReticleCountry(e),this.renderer&&this.scene&&this.camera&&this.renderer.render(this.scene,this.camera),this._notifyFrameListeners(),n&&this.onCameraChange&&this.onCameraChange(this.getCameraState())}resize(){if(this._disposed||!this.renderer||!this.camera)return;let e=this.containerEl?.getBoundingClientRect?.(),t=Math.max(1,Math.round(e?.width||window.innerWidth||1280)),n=Math.max(1,Math.round(e?.height||window.innerHeight||800));if(t===this._width&&n===this._height)return;this._width=t,this._height=n;let s=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(s),this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this._applyViewOffset(),this.camera.updateProjectionMatrix(),this._starUniforms&&(this._starUniforms.uPixelRatio.value=s)}dispose(){if(!this._disposed){this._disposed=!0,this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._onWindowResize&&(window.removeEventListener("resize",this._onWindowResize),this._onWindowResize=null),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null),this._frameListeners.clear();for(let e of this._countryBorderGeoCache.values())e.dispose();this._countryBorderGeoCache.clear(),this.scene&&(this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}),this.scene.clear());for(let e of this._placeholderTextures)e.dispose();for(let e of this._loadedTextures)e.dispose();if(this._placeholderTextures=[],this._loadedTextures=[],this._lensTexture?.dispose(),this._fogTexture?.dispose(),this.renderer){this.renderer.dispose();let e=this.renderer.domElement;e&&e.parentNode&&e.parentNode.removeChild(e),this.renderer=null}}}};var hg=[{id:"pacific_w",name:"PACIFIC OCEAN",lat:12,lon:-148},{id:"pacific_s",name:"SOUTH PACIFIC",lat:-28,lon:-124},{id:"atlantic",name:"ATLANTIC OCEAN",lat:20,lon:-39},{id:"indian",name:"INDIAN OCEAN",lat:-19,lon:78},{id:"arctic",name:"ARCTIC OCEAN",lat:80,lon:15},{id:"southern",name:"SOUTHERN OCEAN",lat:-62,lon:22}],ug=[{id:"na",name:"NORTH AMERICA",lat:46,lon:-101},{id:"sa",name:"SOUTH AMERICA",lat:-14,lon:-58},{id:"eu",name:"EUROPE",lat:52,lon:17},{id:"af",name:"AFRICA",lat:7,lon:21},{id:"as",name:"ASIA",lat:46,lon:91},{id:"oc",name:"OCEANIA",lat:-25,lon:134}],Eh=new Set(["JP","GB","IS","NZ","PH","ID","CU","GR","IT","ES","FR","DE","EG","IN","CN","BR","US","CA","AU","RU","ZA","MX","PE","AR","TR","KR","TH","VN","KE","MA","NO","SE","FI","CH","SG","MV","MT","FJ","IE","PT","NL","NP","BT","LK","MG","ET","NG","CO","CL","CL","JM","CR","JO","IR","SA","AE","UA","PL"]),As='-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", sans-serif',dg='Georgia, "Iowan Old Style", "Palatino Linotype", "Times New Roman", serif';function pg(i,e,t){return i<e?e:i>t?t:i}function ui(i,e,t){let n=pg((t-i)/(e-i),0,1);return n*n*(3-2*n)}function zr(i,e){if(!e)return 1;let t=e.position.x-i.x*at,n=e.position.y-i.y*at,s=e.position.z-i.z*at,r=Math.hypot(t,n,s)||1;return(i.x*t+i.y*n+i.z*s)/r}var Vr=class{constructor(e,t,n){this.canvas=e,this.ctx=e?e.getContext("2d"):null,this.globe=t,this._width=1,this._height=1,this._dpr=1,this._visible=!0,this._disposed=!1,this._explicitSelectedIso2=void 0,this._explicitHoveredIso2=void 0,this._lastRenderedFrameId=-1,this._measureCache=new Map,this._oceans=hg.map(r=>({...r,unit:mt(r.lat,r.lon,1)})),this._continents=ug.map(r=>({...r,unit:mt(r.lat,r.lon,1)}));let s=Array.isArray(n)?n:Object.values(n||{});this._countryByIso=new Map,this._countries=[];for(let r of s){if(!r)continue;let a=String(r.iso2||r.code||r.cca2||r.id||"").toUpperCase();if(!a)continue;let o=Number(r.lat??r.centroidLat??0),l=Number(r.lon??r.lng??r.centroidLon??0),c=Number.isFinite(Number(r.capitalLat))?Number(r.capitalLat):o,h=Number.isFinite(Number(r.capitalLon))?Number(r.capitalLon):l,u=Number(r.area??r.areaKm2??1e4),d=!!(r.isMicrostate||u>0&&u<4500),p=Eh.has(a)?1.85:1,g=Math.pow(Math.max(100,u),.52)*p,_={iso2:a,name:r.name||r.commonName||a,capital:r.capital||"",lat:Number.isFinite(o)?o:0,lon:Number.isFinite(l)?l:0,capitalLat:Number.isFinite(c)?c:o,capitalLon:Number.isFinite(h)?h:l,area:Number.isFinite(u)?u:1e4,isMicrostate:d,importance:g,unit:mt(o,l,1),capUnit:mt(c,h,1)};this._countries.push(_),this._countryByIso.set(a,_)}this._countries.sort((r,a)=>a.importance-r.importance),this.canvas&&this.canvas.style&&(this.canvas.style.pointerEvents="none"),this._boundFrameHook=r=>{this._disposed||r!==this._lastRenderedFrameId&&(this._lastRenderedFrameId=r,this.render())},this.globe?.addFrameListener?.(this._boundFrameHook),this._onWindowResize=()=>this.resize(),window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver<"u"&&this.canvas?.parentElement&&(this._resizeObserver=new ResizeObserver(()=>this.resize()),this._resizeObserver.observe(this.canvas.parentElement)),this.resize()}setSelected(e){this._explicitSelectedIso2=e?String(e).toUpperCase():null}setHovered(e){this._explicitHoveredIso2=e?String(e).toUpperCase():null}setVisible(e){this._visible=!!e,!this._visible&&this.ctx&&this.ctx.clearRect(0,0,this._width,this._height)}resize(){if(!this.canvas||!this.ctx||this._disposed)return;let t=(this.canvas.parentElement||this.canvas).getBoundingClientRect(),n=Math.max(1,Math.round(t.width||window.innerWidth||1280)),s=Math.max(1,Math.round(t.height||window.innerHeight||800)),r=Math.min(window.devicePixelRatio||1,2);(n!==this._width||s!==this._height||r!==this._dpr)&&(this._width=n,this._height=s,this._dpr=r,this.canvas.width=Math.round(n*r),this.canvas.height=Math.round(s*r),this.canvas.style.width=`${n}px`,this.canvas.style.height=`${s}px`,this.ctx.setTransform(r,0,0,r,0,0))}update(){this.render()}_measureTracked(e,t,n){let s=`${e}|${n}|${t}`,r=this._measureCache.get(s);if(r!==void 0)return r;if(this.ctx.font=e,n<=0||t.length<=1)r=this.ctx.measureText(t).width;else{let a=0;for(let o=0;o<t.length;o++)a+=this.ctx.measureText(t[o]).width,o<t.length-1&&(a+=n);r=a}return this._measureCache.size>1600&&this._measureCache.clear(),this._measureCache.set(s,r),r}_drawTrackedText(e,t,n,s,r,a,o,l){let c=this.ctx;if(c.font=s,c.textBaseline="middle",c.lineJoin="round",c.miterLimit=2,r<=0||e.length<=1){c.textAlign="center",o&&l>0&&(c.strokeStyle=o,c.lineWidth=l,c.strokeText(e,t,n)),c.fillStyle=a,c.fillText(e,t,n);return}let h=this._measureTracked(s,e,r),u=t-h*.5;c.textAlign="left";for(let d=0;d<e.length;d++){let p=e[d],g=c.measureText(p).width;o&&l>0&&(c.strokeStyle=o,c.lineWidth=l,c.strokeText(p,u,n)),c.fillStyle=a,c.fillText(p,u,n),u+=g+r}}_drawCapitalDiamond(e,t,n,s,r){let a=this.ctx;a.save(),a.beginPath(),a.moveTo(e,t-n),a.lineTo(e+n*.85,t),a.lineTo(e,t+n),a.lineTo(e-n*.85,t),a.closePath(),a.lineWidth=2,a.strokeStyle=r,a.stroke(),a.fillStyle=s,a.fill(),a.restore()}_tryReserveBox(e,t,n,s,r,a=4,o=12){if(t<o||n<o||s>this._width-o||r>this._height-o)return!1;let l=t-a,c=n-a,h=s+a,u=r+a;for(let d=0;d<e.length;d++){let p=e[d];if(l<p.x2&&h>p.x1&&c<p.y2&&u>p.y1)return!1}return e.push({x1:t,y1:n,x2:s,y2:r}),!0}render(){if(this._disposed||!this.ctx||!this.globe)return;let t=(this.canvas.parentElement||this.canvas).getBoundingClientRect();if((Math.abs(t.width-this._width)>1||Math.abs(t.height-this._height)>1)&&this.resize(),this.ctx.clearRect(0,0,this._width,this._height),!this._visible)return;let r=this.globe.getCameraState().distance||24,a=this.globe.camera,o=!!this.globe.fogOfWar,l=this.globe.visitedSet,c=this._explicitSelectedIso2!==void 0?this._explicitSelectedIso2:this.globe.selectedIso2,h=this._explicitHoveredIso2!==void 0?this._explicitHoveredIso2:this.globe.hoveredIso2,u=[];if(c){let b=this._countryByIso.get(c);b&&this._renderCountryLabel(b,{priority:"selected",dist:r,camera:a,boxes:u,showCapital:!0,dimmed:!1})}if(h&&h!==c){let b=this._countryByIso.get(h);b&&this._renderCountryLabel(b,{priority:"hovered",dist:r,camera:a,boxes:u,showCapital:r<21,dimmed:!1})}let d=ui(13.2,17.5,r);if(d>.04){let b=r>25?12.5:11.5,x=`italic 500 ${b}px ${dg}`,v=r>25?3.8:2.8;for(let A of this._oceans){let T=this.globe.projectLatLon(A.lat,A.lon);if(!T.visible)continue;let E=zr(A.unit,a),R=d*ui(.12,.42,E)*.56;if(R<.05)continue;let M=this._measureTracked(x,A.name,v),y=b+4;this._tryReserveBox(u,T.x-M*.5,T.y-y*.5,T.x+M*.5,T.y+y*.5,8,18)&&this._drawTrackedText(A.name,T.x,T.y,x,v,`rgba(165, 212, 255, ${R.toFixed(3)})`,`rgba(4, 10, 24, ${(R*.9).toFixed(3)})`,3.2)}}let p=ui(24,26.5,r);if(p>.04){let b=`600 11.5px ${As}`,x=3.2;for(let v of this._continents){let A=this.globe.projectLatLon(v.lat,v.lon);if(!A.visible)continue;let T=zr(v.unit,a),E=p*ui(.15,.45,T)*.8;if(E<.05)continue;let R=this._measureTracked(b,v.name,x),M=15;this._tryReserveBox(u,A.x-R*.5,A.y-M*.5,A.x+R*.5,A.y+M*.5,10,18)&&this._drawTrackedText(v.name,A.x,A.y,b,x,`rgba(247, 228, 180, ${E.toFixed(3)})`,`rgba(6, 12, 26, ${(E*1.05).toFixed(3)})`,3.6)}}let g=0,_=95;r>27.5?(g=52e4,_=24):r>23.5?(g=14e4,_=44):r>19.5?(g=28e3,_=68):(g=0,_=120);let m=r<19,f=0;for(let b=0;b<this._countries.length&&f<_;b++){let x=this._countries[b];if(x.iso2===c||x.iso2===h||g>0&&x.area<g&&!(r<=26&&Eh.has(x.iso2)&&x.area>=g*.25))continue;let v=!o||l?.has(x.iso2);if(o&&!v&&r>18.5&&x.area<45e4)continue;this._renderCountryLabel(x,{priority:"normal",dist:r,camera:a,boxes:u,showCapital:m&&v,dimmed:o&&!v})&&(f+=1)}}_renderCountryLabel(e,{priority:t,dist:n,camera:s,boxes:r,showCapital:a,dimmed:o}){let l=this.globe.projectLatLon(e.lat,e.lon);if(!l.visible)return!1;let c=zr(e.unit,s),h=t==="selected"?ui(.04,.2,c):ui(.08,.3,c);if(h<.05)return!1;let u=e.area>15e5,d,p,g,_,m,f;if(t==="selected")d=13.5,p=`600 ${d}px ${As}`,g=`rgba(254, 243, 199, ${h.toFixed(3)})`,_=`rgba(5, 11, 24, ${(h*.96).toFixed(3)})`,m=4.2,f=6;else if(t==="hovered")d=12.5,p=`600 ${d}px ${As}`,g=`rgba(224, 242, 254, ${h.toFixed(3)})`,_=`rgba(5, 11, 24, ${(h*.94).toFixed(3)})`,m=3.8,f=5;else{d=u&&n>20?11.8:10.8,p=`500 ${d}px ${As}`;let y=(o?.36:u?.92:.84)*h;g=`rgba(241, 245, 249, ${y.toFixed(3)})`,_=`rgba(5, 10, 22, ${(y*.95).toFixed(3)})`,m=3.2,f=n>23?8:5}let b=e.name,x=this._measureTracked(p,b,0),v=d+3,A=l.x-x*.5,T=l.y-v*.5,E=l.x+x*.5,R=l.y+v*.5;if(!this._tryReserveBox(r,A,T,E,R,f,10))return!1;if(this._drawTrackedText(b,l.x,l.y,p,0,g,_,m),t==="selected"){let M=this.ctx,y=Math.min(x*.42,42);M.save(),M.strokeStyle=`rgba(251, 191, 36, ${(h*.82).toFixed(3)})`,M.lineWidth=1.6,M.beginPath(),M.moveTo(l.x-y,R+1.5),M.lineTo(l.x+y,R+1.5),M.stroke(),M.restore()}return a&&e.capital&&this._renderCapitalLabel(e,l,R,{priority:t,camera:s,boxes:r,horizonAlpha:h}),!0}_renderCapitalLabel(e,t,n,{priority:s,camera:r,boxes:a,horizonAlpha:o}){let l=this.globe.projectLatLon(e.capitalLat,e.capitalLon);if(!l.visible)return;let c=zr(e.capUnit,r),h=(s==="selected"?.94:.78)*Math.min(o,ui(.06,.28,c));if(h<.08)return;let u=s==="selected"?10.5:9.8,d=`500 ${u}px ${As}`,p=e.capital,g=this._measureTracked(d,p,0),_=Math.hypot(l.x-t.x,l.y-t.y)<18,m=s==="selected"?3.8:3,f=s==="selected"?`rgba(253, 224, 71, ${h.toFixed(3)})`:`rgba(226, 232, 240, ${h.toFixed(3)})`,b=s==="selected"?`rgba(251, 191, 36, ${h.toFixed(3)})`:`rgba(253, 224, 71, ${(h*.88).toFixed(3)})`,x=`rgba(5, 11, 24, ${(h*.96).toFixed(3)})`;if(_){let v=m*2+5+g,A=n+(s==="selected"?10.5:8.5),T=t.x-v*.5,E=T,R=A-u*.55,M=T+v,y=A+u*.55;if(!this._tryReserveBox(a,E,R,M,y,3,10))return;this._drawCapitalDiamond(T+m,A,m,b,x),this._drawTrackedText(p,T+m*2+5+g*.5,A,d,0,f,x,3)}else{let v=l.x+m+5+g*.5,A=l.y,T=l.x-m-1,E=A-u*.55,R=l.x+m+5+g,M=A+u*.55;if(!this._tryReserveBox(a,T,E,R,M,3,10))return;this._drawCapitalDiamond(l.x,A,m,b,x),this._drawTrackedText(p,v,A,d,0,f,x,3)}}dispose(){this._disposed||(this._disposed=!0,this.globe?.removeFrameListener?.(this._boundFrameHook),this._onWindowResize&&(window.removeEventListener("resize",this._onWindowResize),this._onWindowResize=null),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null),this.ctx&&this.ctx.clearRect(0,0,this._width,this._height),this._measureCache.clear())}};var __=Math.PI*2;function qe(i,e,t){return i<e?e:i>t?t:i}function fg(i,e){return Math.round(i*Math.pow(2,e/1200)*100)/100}function cl(i){let e=i>>>0;return function(){e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var xt={raga_yaman:{id:"raga_yaman",name:"Raga Yaman (Kalyan Thaat)",origin:"Hindustani Classical \u2014 India & South Asia",rootHz:261.63,cents:[0,200,400,600,700,900,1100,1200],labels:["Sa","Re","Ga","Ma\u266F","Pa","Dha","Ni","Sa'"],degrees:["1","2","3","\u266F4","5","6","7","8"],description:"One of the foundational evening ragas of Hindustani classical music, anchored by the luminous tivra Madhyam (raised fourth, Ma\u266F) and serene resolution onto Ga and Sa over a continuous tanpura fifth drone.",tempoBpm:92,percussionVoice:"tabla",defaultVoice:"sitar",phrase:[{pad:6,beats:.75,vel:.72,dur:1.2,perc:"bass"},{pad:1,beats:.75,vel:.78,dur:1.2,perc:null},{pad:2,beats:1,vel:.86,dur:1.5,perc:"tone"},{pad:3,beats:.75,vel:.82,dur:1.2,perc:null},{pad:4,beats:1.25,vel:.9,dur:1.7,perc:"bass"},{pad:3,beats:.5,vel:.76,dur:.9,perc:"tone"},{pad:2,beats:.75,vel:.82,dur:1.2,perc:null},{pad:5,beats:.75,vel:.84,dur:1.3,perc:"tone"},{pad:6,beats:.75,vel:.88,dur:1.4,perc:null},{pad:7,beats:1,vel:.92,dur:1.7,perc:"bass"},{pad:2,beats:.75,vel:.78,dur:1.2,perc:"tone"},{pad:0,beats:1.75,vel:.86,dur:2.3,perc:"bass"}]},raga_bhairav:{id:"raga_bhairav",name:"Raga Bhairav (Dawn Raga)",origin:"Hindustani Classical \u2014 India & South Asia",rootHz:261.63,cents:[0,100,400,500,700,800,1100,1200],labels:["Sa","re","Ga","Ma","Pa","dha","Ni","Sa'"],degrees:["1","\u266D2","3","4","5","\u266D6","7","8"],description:"A solemn, majestic early-morning raga characterized by its double harmonic symmetry \u2014 flattened komal Re and komal Dha oscillating with devotional gravity (andolan) against natural Ga and Ni.",tempoBpm:84,percussionVoice:"tabla",defaultVoice:"sitar",phrase:[{pad:0,beats:1,vel:.82,dur:1.6,perc:"bass"},{pad:2,beats:.75,vel:.78,dur:1.3,perc:null},{pad:3,beats:1,vel:.86,dur:1.5,perc:"tone"},{pad:5,beats:1.25,vel:.9,dur:1.8,perc:"bass"},{pad:4,beats:.75,vel:.8,dur:1.3,perc:null},{pad:3,beats:.75,vel:.76,dur:1.2,perc:"tone"},{pad:2,beats:1,vel:.82,dur:1.5,perc:null},{pad:1,beats:1,vel:.84,dur:1.6,perc:"tone"},{pad:0,beats:1.75,vel:.88,dur:2.4,perc:"bass"}]},maqam_hijaz:{id:"maqam_hijaz",name:"Maqam Hijaz",origin:"Arab, Turkish & Levantine Classical Tradition",rootHz:293.66,cents:[0,110,390,500,700,810,1e3,1200],labels:["Re","Mi\u266D+","Fa\u266F-","Sol","La","Si\u266D+","Do","Re'"],degrees:["1","\u266D2+","3-","4","5","\u266D6+","\u266D7","8"],description:"Iconic Middle Eastern maqam built on the Hijaz jins (tetrachord), where the narrow 280-cent augmented second between a slightly raised second (110\xA2) and lowered major third (390\xA2) gives Arabic and Turkish melodies their unmistakable yearning color.",tempoBpm:104,percussionVoice:"darbuka",defaultVoice:"oud",phrase:[{pad:0,beats:.75,vel:.84,dur:1.1,perc:"bass"},{pad:1,beats:.5,vel:.76,dur:.8,perc:"slap"},{pad:2,beats:1,vel:.88,dur:1.4,perc:"bass"},{pad:3,beats:.75,vel:.84,dur:1.1,perc:"slap"},{pad:4,beats:1,vel:.9,dur:1.5,perc:"bass"},{pad:5,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:3,beats:.75,vel:.8,dur:1.1,perc:"bass"},{pad:2,beats:.75,vel:.86,dur:1.2,perc:"slap"},{pad:1,beats:.75,vel:.78,dur:1.1,perc:null},{pad:0,beats:1.5,vel:.88,dur:2,perc:"bass"}]},maqam_bayati:{id:"maqam_bayati",name:"Maqam Bayati",origin:"Middle East, Egypt, Levant & Maghreb",rootHz:293.66,cents:[0,150,300,500,700,850,1e3,1200],labels:["Re","Mi\u2193","Fa","Sol","La","Si\u2193","Do","Re'"],degrees:["1","\u266D2\xBD","\u266D3","4","5","\u266D6\xBD","\u266D7","8"],description:"The most beloved and intimate maqam in Arab folk and classical music, defined by its neutral three-quarter-tone second (150 cents) that sits gracefully between Western minor and major seconds.",tempoBpm:98,percussionVoice:"darbuka",defaultVoice:"oud",phrase:[{pad:0,beats:.75,vel:.8,dur:1.1,perc:"bass"},{pad:1,beats:.75,vel:.84,dur:1.1,perc:"slap"},{pad:2,beats:.75,vel:.82,dur:1.1,perc:null},{pad:3,beats:1.25,vel:.9,dur:1.6,perc:"bass"},{pad:4,beats:.75,vel:.84,dur:1.2,perc:"slap"},{pad:5,beats:.5,vel:.78,dur:.9,perc:null},{pad:3,beats:.75,vel:.84,dur:1.2,perc:"bass"},{pad:2,beats:.75,vel:.8,dur:1.1,perc:"slap"},{pad:1,beats:.75,vel:.82,dur:1.2,perc:null},{pad:0,beats:1.5,vel:.86,dur:2,perc:"bass"}]},yo_pentatonic:{id:"yo_pentatonic",name:"Yo Pentatonic (Min'y\u014D)",origin:"Japanese Folk, Festival & Shinto Music",rootHz:293.66,cents:[0,200,500,700,900,1200,1400,1700],labels:["Do","Re","Fa","Sol","La","Do'","Re'","Fa'"],degrees:["1","2","4","5","6","8","9","11"],description:"Bright, open anhemitonic Japanese pentatonic scale without semitones, central to celebratory matsuri festival drumming, min\u2019y\u014D folk songs, and gagaku court melodies.",tempoBpm:102,percussionVoice:"taiko",defaultVoice:"koto",phrase:[{pad:0,beats:.75,vel:.82,dur:1.3,perc:"bass"},{pad:1,beats:.5,vel:.74,dur:1,perc:null},{pad:2,beats:1,vel:.86,dur:1.5,perc:"tone"},{pad:3,beats:.75,vel:.84,dur:1.3,perc:null},{pad:5,beats:1,vel:.9,dur:1.7,perc:"bass"},{pad:4,beats:.75,vel:.8,dur:1.2,perc:null},{pad:3,beats:.75,vel:.82,dur:1.3,perc:"slap"},{pad:2,beats:.75,vel:.78,dur:1.2,perc:null},{pad:1,beats:.5,vel:.74,dur:1,perc:null},{pad:0,beats:1.5,vel:.86,dur:2.2,perc:"bass"}]},in_pentatonic:{id:"in_pentatonic",name:"In / Hiraj\u014Dshi Pentatonic",origin:"Japanese Koto & Shakuhachi Tradition",rootHz:293.66,cents:[0,100,500,700,800,1200,1300,1700],labels:["Do","Re\u266D","Fa","Sol","La\u266D","Do'","Re\u266D'","Fa'"],degrees:["1","\u266D2","4","5","\u266D6","8","\u266D9","11"],description:"Contemplative Japanese hemitonic scale (Miyako-bushi / Hiraj\u014Dshi koto tuning) built around dramatic half-step tensions and spacious silences (ma) evocative of temple bells and cherry blossoms.",tempoBpm:76,percussionVoice:null,defaultVoice:"koto",phrase:[{pad:2,beats:1,vel:.8,dur:1.8,perc:null},{pad:2,beats:1,vel:.78,dur:1.7,perc:null},{pad:3,beats:1.5,vel:.88,dur:2.2,perc:null},{pad:4,beats:.75,vel:.82,dur:1.5,perc:null},{pad:3,beats:.75,vel:.76,dur:1.4,perc:null},{pad:2,beats:1.25,vel:.84,dur:2,perc:null},{pad:1,beats:.75,vel:.8,dur:1.5,perc:null},{pad:0,beats:1,vel:.86,dur:2,perc:null},{pad:5,beats:.75,vel:.74,dur:1.8,perc:null},{pad:0,beats:1.75,vel:.84,dur:2.5,perc:null}]},chinese_pentatonic:{id:"chinese_pentatonic",name:"Gong / Shang Pentatonic (W\u01D4sh\u0113ng)",origin:"Chinese Classical & Silk-and-Bamboo Tradition",rootHz:261.63,cents:[0,200,400,700,900,1200,1400,1600],labels:["G\u014Dng","Sh\u0101ng","Ju\xE9","Zh\u01D0","Y\u01D4","G\u014Dng'","Sh\u0101ng'","Ju\xE9'"],degrees:["1","2","3","5","6","8","9","10"],description:"The classical five-tone W\u01D4sh\u0113ng system derived from the ancient circle of pure fifths (S\u0101nf\u0113n S\u01D4ny\xEC), traditionally associated with cosmic harmony and performed on guzheng, erhu, pipa, and bamboo dizi.",tempoBpm:88,percussionVoice:null,defaultVoice:"guzheng",phrase:[{pad:3,beats:.75,vel:.82,dur:1.5,perc:null},{pad:4,beats:.5,vel:.78,dur:1.2,perc:null},{pad:5,beats:1,vel:.88,dur:1.9,perc:null},{pad:6,beats:.75,vel:.84,dur:1.5,perc:null},{pad:5,beats:.75,vel:.8,dur:1.5,perc:null},{pad:3,beats:1,vel:.84,dur:1.8,perc:null},{pad:2,beats:.75,vel:.78,dur:1.4,perc:null},{pad:1,beats:.75,vel:.76,dur:1.4,perc:null},{pad:2,beats:.5,vel:.78,dur:1.2,perc:null},{pad:0,beats:1.75,vel:.88,dur:2.4,perc:null}]},pelog:{id:"pelog",name:"Pelog (Microtonal Gamelan)",origin:"Java & Bali, Indonesia",rootHz:277.18,cents:[0,120,270,540,680,800,960,1200],labels:["Ji","Ro","Lu","Pat","Ma","Nem","Pi","Ji'"],degrees:["1","2","3","4","5","6","7","1'"],description:'Asymmetrical seven-tone Indonesian gamelan tuning with non-Western microtonal intervals (120\xA2, 270\xA2, 540\xA2, 680\xA2), paired across bronze metallophones slightly detuned to produce a shimmering acoustic beat called ombak ("waves").',tempoBpm:96,percussionVoice:null,defaultVoice:"gamelan",phrase:[{pad:0,beats:.75,vel:.84,dur:2,perc:null},{pad:1,beats:.5,vel:.76,dur:1.5,perc:null},{pad:2,beats:.75,vel:.82,dur:1.8,perc:null},{pad:4,beats:1,vel:.88,dur:2.2,perc:null},{pad:5,beats:.5,vel:.8,dur:1.6,perc:null},{pad:4,beats:.75,vel:.82,dur:1.8,perc:null},{pad:2,beats:.75,vel:.8,dur:1.7,perc:null},{pad:3,beats:.5,vel:.76,dur:1.5,perc:null},{pad:1,beats:.75,vel:.78,dur:1.7,perc:null},{pad:0,beats:1.75,vel:.9,dur:2.8,perc:null}]},slendro:{id:"slendro",name:"Slendro (Equidistant Pentatonic)",origin:"Java & Bali, Indonesia",rootHz:293.66,cents:[0,240,480,720,960,1200,1440,1680],labels:["Ji","Ro","Lu","Ma","Nem","Ji'","Ro'","Lu'"],degrees:["1","2","3","5","6","1'","2'","3'"],description:"Ancient Indonesian five-tone gamelan system dividing the octave into nearly equal ~240-cent steps, creating floating, sunlit melodic symmetry treasured in Wayang Kulit shadow puppetry.",tempoBpm:100,percussionVoice:null,defaultVoice:"gamelan",phrase:[{pad:0,beats:.75,vel:.82,dur:1.9,perc:null},{pad:2,beats:.75,vel:.8,dur:1.8,perc:null},{pad:3,beats:.5,vel:.78,dur:1.5,perc:null},{pad:4,beats:1,vel:.86,dur:2.1,perc:null},{pad:5,beats:.75,vel:.88,dur:2,perc:null},{pad:4,beats:.5,vel:.76,dur:1.6,perc:null},{pad:3,beats:.75,vel:.82,dur:1.8,perc:null},{pad:2,beats:.5,vel:.78,dur:1.6,perc:null},{pad:1,beats:.75,vel:.8,dur:1.8,perc:null},{pad:0,beats:1.5,vel:.88,dur:2.6,perc:null}]},west_african_penta:{id:"west_african_penta",name:"Mand\xE9 / Kora Pentatonic",origin:"West Africa (Mali, Senegal, Guinea & Ghana)",rootHz:261.63,cents:[0,200,400,700,900,1200,1400,1600],labels:["Do","Re","Mi","Sol","La","Do'","Re'","Mi'"],degrees:["1","2","3","5","6","8","9","10"],description:"Radiant West African griot (jali) tuning used in kora kumbengo ostinatos and balafon polyrhythms, weaving cascading 12/8 melodic cycles over interlocking djembe and talking-drum pulses.",tempoBpm:118,percussionVoice:"djembe",defaultVoice:"kora",phrase:[{pad:0,beats:.5,vel:.86,dur:1.3,perc:"bass"},{pad:2,beats:.5,vel:.78,dur:1.1,perc:null},{pad:3,beats:.5,vel:.82,dur:1.2,perc:"tone"},{pad:5,beats:.75,vel:.9,dur:1.5,perc:"slap"},{pad:4,beats:.5,vel:.8,dur:1.1,perc:null},{pad:3,beats:.5,vel:.82,dur:1.2,perc:"bass"},{pad:4,beats:.5,vel:.78,dur:1.1,perc:"tone"},{pad:2,beats:.75,vel:.84,dur:1.3,perc:"slap"},{pad:1,beats:.5,vel:.76,dur:1,perc:null},{pad:3,beats:.5,vel:.82,dur:1.2,perc:"tone"},{pad:2,beats:.5,vel:.78,dur:1.1,perc:null},{pad:0,beats:1.25,vel:.9,dur:1.9,perc:"bass"}]},mbira_hexatonic:{id:"mbira_hexatonic",name:"Shona Mbira Nyamaropa",origin:"Southern & East Africa (Zimbabwe, Mozambique & Tanzania)",rootHz:293.66,cents:[0,200,350,500,700,900,1050,1200],labels:["1","2","3\u2193","4","5","6","7\u2193","1'"],degrees:["1","2","\u266D3+","4","5","6","\u266D7+","8"],description:"Traditional Shona Nyamaropa tuning featuring warm neutral thirds (350\xA2) and sevenths (1050\xA2) that give interlocking kushaura and kutsinhira mbira cycles their hypnotic acoustic shimmer.",tempoBpm:116,percussionVoice:"djembe",defaultVoice:"mbira",phrase:[{pad:0,beats:.5,vel:.86,dur:1.4,perc:"bass"},{pad:4,beats:.5,vel:.8,dur:1.3,perc:null},{pad:2,beats:.5,vel:.82,dur:1.3,perc:"tone"},{pad:5,beats:.5,vel:.84,dur:1.4,perc:null},{pad:7,beats:.75,vel:.88,dur:1.6,perc:"slap"},{pad:6,beats:.5,vel:.8,dur:1.3,perc:null},{pad:4,beats:.5,vel:.82,dur:1.4,perc:"bass"},{pad:3,beats:.5,vel:.78,dur:1.3,perc:null},{pad:2,beats:.5,vel:.82,dur:1.3,perc:"tone"},{pad:1,beats:.5,vel:.76,dur:1.2,perc:null},{pad:0,beats:1.25,vel:.88,dur:1.9,perc:"bass"}]},celtic_dorian:{id:"celtic_dorian",name:"Celtic Dorian Mode",origin:"Ireland, Scotland, Wales & Atlantic Europe",rootHz:293.66,cents:[0,200,300,500,700,900,1e3,1200],labels:["D","E","F","G","A","B","C","D'"],degrees:["1","2","\u266D3","4","5","6","\u266D7","8"],description:"Bittersweet yet buoyant modal backbone of Irish jigs, Scottish airs, and Breton ballads \u2014 combining a wistful minor third with a lifted natural sixth over a lilting 6/8 bodhr\xE1n pulse.",tempoBpm:116,percussionVoice:"bodhran",defaultVoice:"harp",phrase:[{pad:0,beats:.67,vel:.84,dur:1.2,perc:"bass"},{pad:2,beats:.33,vel:.74,dur:.8,perc:null},{pad:3,beats:.67,vel:.82,dur:1.1,perc:"tone"},{pad:4,beats:.67,vel:.88,dur:1.3,perc:"bass"},{pad:5,beats:.33,vel:.8,dur:.9,perc:null},{pad:6,beats:.67,vel:.84,dur:1.2,perc:"tone"},{pad:7,beats:.67,vel:.9,dur:1.4,perc:"bass"},{pad:5,beats:.33,vel:.78,dur:.9,perc:null},{pad:4,beats:.67,vel:.82,dur:1.2,perc:"tone"},{pad:2,beats:.67,vel:.78,dur:1.1,perc:null},{pad:0,beats:1.34,vel:.88,dur:2,perc:"bass"}]},iberian_phrygian:{id:"iberian_phrygian",name:"Andalusian Phrygian Dominant",origin:"Iberia & Mediterranean Basin",rootHz:329.63,cents:[0,100,400,500,700,800,1e3,1200],labels:["E","F","G\u266F","A","B","C","D","E'"],degrees:["1","\u266D2","3","4","5","\u266D6","\u266D7","8"],description:"Passionate flamenco and Mediterranean mode (modo flamenco) whose signature descending Andalusian cadence (A\u2013G\u2013F\u2013E) bridges North African, Romani, Sephardic, and Iberian musical heritage.",tempoBpm:110,percussionVoice:"darbuka",defaultVoice:"guitar",phrase:[{pad:4,beats:.75,vel:.86,dur:1.2,perc:"bass"},{pad:5,beats:.5,vel:.8,dur:.9,perc:"slap"},{pad:4,beats:.5,vel:.84,dur:1,perc:null},{pad:3,beats:.75,vel:.86,dur:1.2,perc:"bass"},{pad:2,beats:.75,vel:.9,dur:1.3,perc:"slap"},{pad:3,beats:.5,vel:.8,dur:.9,perc:null},{pad:2,beats:.5,vel:.84,dur:1,perc:"slap"},{pad:1,beats:.75,vel:.88,dur:1.3,perc:"bass"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:1,beats:.5,vel:.82,dur:1,perc:"slap"},{pad:0,beats:1.5,vel:.92,dur:2.1,perc:"bass"}]},nordic_lydian:{id:"nordic_lydian",name:"Nordic Folk Lydian (Kulning)",origin:"Scandinavia, Finland & Baltic Region",rootHz:349.23,cents:[0,200,400,600,700,900,1100,1200],labels:["F","G","A","B","C","D","E","F'"],degrees:["1","2","3","\u266F4","5","6","7","8"],description:"Luminous high-latitude modal palette inspired by ancient Scandinavian herding calls (kulning), Finnish kantele rune melodies, and Swedish nyckelharpa polskas with a shimmering raised fourth.",tempoBpm:88,percussionVoice:null,defaultVoice:"kantele",phrase:[{pad:0,beats:1,vel:.8,dur:1.8,perc:null},{pad:2,beats:.75,vel:.82,dur:1.5,perc:null},{pad:3,beats:.75,vel:.86,dur:1.6,perc:null},{pad:4,beats:1.25,vel:.9,dur:2,perc:null},{pad:6,beats:.75,vel:.82,dur:1.5,perc:null},{pad:7,beats:1,vel:.88,dur:1.9,perc:null},{pad:4,beats:.75,vel:.8,dur:1.6,perc:null},{pad:3,beats:.75,vel:.78,dur:1.5,perc:null},{pad:2,beats:.75,vel:.8,dur:1.6,perc:null},{pad:0,beats:1.5,vel:.86,dur:2.4,perc:null}]},balkan_aksak:{id:"balkan_aksak",name:"Balkan / Slavic Aksak Minor",origin:"Balkans, Eastern Europe & Caucasus",rootHz:293.66,cents:[0,200,300,600,700,800,1100,1200],labels:["D","E","F","G\u266F","A","B\u266D","C\u266F","D'"],degrees:["1","2","\u266D3","\u266F4","5","\u266D6","7","8"],description:'Dramatic Southeastern European scale featuring twin augmented seconds (\u266D3\u2013\u266F4 and \u266D6\u20137), traditionally propelled by asymmetrical "limping" aksak dance meters such as 7/8 (2+2+3).',tempoBpm:128,percussionVoice:"darbuka",defaultVoice:"bouzouki",phrase:[{pad:0,beats:.5,vel:.86,dur:1,perc:"bass"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:3,beats:.5,vel:.86,dur:1,perc:"slap"},{pad:4,beats:.75,vel:.9,dur:1.3,perc:"bass"},{pad:5,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:6,beats:.5,vel:.88,dur:1,perc:null},{pad:7,beats:.75,vel:.92,dur:1.3,perc:"bass"},{pad:5,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:4,beats:.5,vel:.84,dur:1,perc:null},{pad:3,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:0,beats:1.25,vel:.9,dur:1.8,perc:"bass"}]},andean_minor:{id:"andean_minor",name:"Andean Pentatonic Minor (Huayno)",origin:"Central Andes (Peru, Bolivia & Ecuador)",rootHz:220,cents:[0,300,500,700,1e3,1200,1500,1700],labels:["La","Do","Re","Mi","Sol","La'","Do'","Re'"],degrees:["1","\u266D3","4","5","\u266D7","8","\u266D10","11"],description:"Soaring highland pentatonic mode shared by Quechua and Aymara zampo\xF1a panpipes, quena flutes, and charango lutes \u2014 rising in sweeping mountain arcs over steady bombo leg\xFCero heartbeats.",tempoBpm:96,percussionVoice:"djembe",defaultVoice:"zampona",phrase:[{pad:0,beats:.75,vel:.82,dur:1.3,perc:"bass"},{pad:1,beats:.5,vel:.78,dur:1,perc:null},{pad:2,beats:.75,vel:.84,dur:1.3,perc:"tone"},{pad:3,beats:1.25,vel:.9,dur:1.8,perc:"bass"},{pad:4,beats:.75,vel:.84,dur:1.3,perc:null},{pad:5,beats:1.25,vel:.92,dur:1.9,perc:"bass"},{pad:4,beats:.5,vel:.8,dur:1,perc:"tone"},{pad:3,beats:.75,vel:.84,dur:1.3,perc:null},{pad:2,beats:.5,vel:.78,dur:1.1,perc:"tone"},{pad:1,beats:.75,vel:.8,dur:1.2,perc:null},{pad:0,beats:1.5,vel:.88,dur:2.1,perc:"bass"}]},tango_harmonic:{id:"tango_harmonic",name:"Rioplatense Tango Harmonic Minor",origin:"Argentina, Uruguay & Southern Cone",rootHz:220,cents:[0,200,300,500,700,800,1100,1200],labels:["A","B","C","D","E","F","G\u266F","A'"],degrees:["1","2","\u266D3","4","5","\u266D6","7","8"],description:"Smoldering harmonic minor scale of Buenos Aires and Montevideo salons, driven by dramatic bandone\xF3n bellows swells, syncopated 3-3-2 habanera phrasing, and crisp leading-tone resolutions.",tempoBpm:112,percussionVoice:null,defaultVoice:"bandoneon",phrase:[{pad:0,beats:.75,vel:.88,dur:1.1,perc:null},{pad:2,beats:.75,vel:.84,dur:1,perc:null},{pad:4,beats:.5,vel:.9,dur:.9,perc:null},{pad:5,beats:1,vel:.92,dur:1.4,perc:null},{pad:4,beats:.75,vel:.82,dur:1.1,perc:null},{pad:6,beats:.75,vel:.9,dur:1.2,perc:null},{pad:7,beats:1,vel:.94,dur:1.5,perc:null},{pad:5,beats:.5,vel:.82,dur:.9,perc:null},{pad:4,beats:.75,vel:.84,dur:1.1,perc:null},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:0,beats:1.5,vel:.9,dur:1.9,perc:null}]},caribbean_major:{id:"caribbean_major",name:"Caribbean Calypso / Steelpan Major",origin:"Caribbean, Central America & Tropical Americas",rootHz:261.63,cents:[0,200,400,500,700,900,1100,1200],labels:["C","D","E","F","G","A","B","C'"],degrees:["1","2","3","4","5","6","7","8"],description:"Sun-drenched Ionian major palette animated by syncopated calypso, soca, and Afro-Caribbean clave phrasing \u2014 sparkling on Trinidadian steelpans and Central American wooden marimbas.",tempoBpm:122,percussionVoice:"djembe",defaultVoice:"steelpan",phrase:[{pad:0,beats:.5,vel:.84,dur:1,perc:"bass"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.75,vel:.88,dur:1.2,perc:"slap"},{pad:5,beats:.5,vel:.84,dur:1,perc:null},{pad:4,beats:.5,vel:.82,dur:1,perc:"tone"},{pad:2,beats:.75,vel:.86,dur:1.2,perc:"bass"},{pad:3,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.5,vel:.84,dur:1,perc:"slap"},{pad:7,beats:.75,vel:.92,dur:1.4,perc:"bass"},{pad:5,beats:.5,vel:.82,dur:1,perc:"tone"},{pad:4,beats:.5,vel:.8,dur:1,perc:null},{pad:0,beats:1.25,vel:.9,dur:1.8,perc:"bass"}]},appalachian_mixolydian:{id:"appalachian_mixolydian",name:"Appalachian Mixolydian",origin:"North America (Appalachia, Roots & Folk)",rootHz:293.66,cents:[0,200,400,500,700,900,1e3,1200],labels:["D","E","F\u266F","G","A","B","C","D'"],degrees:["1","2","3","4","5","6","\u266D7","8"],description:"Earthy North American roots mode fusing Scots-Irish balladry with African-American banjo rhythms \u2014 distinguished by its soulful lowered seventh degree.",tempoBpm:118,percussionVoice:null,defaultVoice:"banjo",phrase:[{pad:0,beats:.5,vel:.84,dur:1,perc:null},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.5,vel:.86,dur:1,perc:null},{pad:5,beats:.5,vel:.82,dur:.9,perc:null},{pad:6,beats:.75,vel:.88,dur:1.2,perc:null},{pad:4,beats:.5,vel:.82,dur:1,perc:null},{pad:3,beats:.5,vel:.8,dur:.9,perc:null},{pad:2,beats:.5,vel:.82,dur:1,perc:null},{pad:1,beats:.5,vel:.76,dur:.9,perc:null},{pad:6,beats:.5,vel:.82,dur:1,perc:null},{pad:0,beats:1.25,vel:.88,dur:1.7,perc:null}]},polynesian_major:{id:"polynesian_major",name:"Oceanic & Polynesian Major",origin:"Polynesia, Melanesia, Micronesia & Oceania",rootHz:261.63,cents:[0,200,400,700,900,1100,1200,1400],labels:["C","D","E","G","A","B","C'","D'"],degrees:["1","2","3","5","6","7","8","9"],description:"Open, sunlit Pacific modal palette pairing airy pentatonic melodies with warm major-seventh ocean horizons, resonant island pahu drums, and plucked island lutes.",tempoBpm:98,percussionVoice:"djembe",defaultVoice:"guitar",phrase:[{pad:0,beats:.75,vel:.82,dur:1.4,perc:"bass"},{pad:2,beats:.75,vel:.8,dur:1.3,perc:null},{pad:3,beats:1,vel:.86,dur:1.6,perc:"tone"},{pad:4,beats:.75,vel:.84,dur:1.4,perc:null},{pad:6,beats:1,vel:.9,dur:1.8,perc:"bass"},{pad:5,beats:.75,vel:.82,dur:1.4,perc:null},{pad:4,beats:.75,vel:.8,dur:1.3,perc:"tone"},{pad:3,beats:.75,vel:.82,dur:1.4,perc:null},{pad:2,beats:.5,vel:.78,dur:1.2,perc:null},{pad:0,beats:1.5,vel:.88,dur:2.2,perc:"bass"}]}},mg=["sitar","koto","guzheng","harp","kantele","oud","kora","charango","balalaika","bouzouki","guitar","banjo","berimbau","gamelan","steelpan","mbira","marimba","shakuhachi","zampona","flute","didgeridoo","bagpipes","duduk","alphorn","erhu","nyckelharpa","morin_khuur","kamancheh","bandoneon","accordion","tabla","djembe","darbuka","taiko","bodhran"],Gr=new Set(["tabla","djembe","darbuka","taiko","bodhran"]),Ah={veena:"sitar",sarod:"oud",rubab:"oud",saz:"bouzouki",baglama:"bouzouki",dombra:"balalaika",komuz:"balalaika",pipa:"koto",shamisen:"banjo",gayageum:"koto",dan_tranh:"guzheng",guqin:"guzheng",santoor:"kantele",qanun:"harp",cimbalom:"kantele",dulcimer:"kantele",zither:"kantele",mandolin:"bouzouki",ukulele:"charango",cuatro:"charango",tres:"guitar",cavaquinho:"charango",lute:"oud",acoustic_guitar:"guitar",flamenco_guitar:"guitar",kalimba:"mbira",likembe:"mbira",sanza:"mbira",balafon:"marimba",xylophone:"marimba",angklung:"gamelan",gong:"gamelan",bonang:"gamelan",saron:"gamelan",handpan:"steelpan",steel_drum:"steelpan",panpipe:"zampona",pan_flute:"zampona",siku:"zampona",quena:"flute",bansuri:"flute",dizi:"flute",ney:"shakuhachi",kaval:"flute",tin_whistle:"flute",ocarina:"flute",didjeridu:"didgeridoo",uilleann_pipes:"bagpipes",gaida:"bagpipes",zurna:"bagpipes",shehnai:"duduk",oboe:"duduk",clarinet:"duduk",horn:"alphorn",vuvuzela:"alphorn",shofar:"alphorn",violin:"nyckelharpa",fiddle:"nyckelharpa",hardanger_fiddle:"nyckelharpa",sarangi:"kamancheh",rebab:"kamancheh",masenqo:"kamancheh",gadulka:"kamancheh",cello:"morin_khuur",gusle:"morin_khuur",concertina:"bandoneon",harmonium:"accordion",khaen:"accordion",sheng:"accordion",talking_drum:"djembe",conga:"djembe",bongo:"djembe",pahu:"taiko",bombo:"taiko",davul:"taiko",dhol:"tabla",mridangam:"tabla",doumbek:"darbuka",bendir:"bodhran",frame_drum:"bodhran",riq:"darbuka",cajon:"djembe",pandeiro:"bodhran",maracas:"darbuka"},hl={sitar:{pluckPos:.14,brightness:.72,decaySec:2.3,excLowpass:.72,combDepth:.78,jawari:.24,bodyFormants:[{freq:340,q:2.2,gain:3.5},{freq:1950,q:2.8,gain:6},{freq:3300,q:2,gain:3}],lowpassHz:6800,bendCents:-24,bendSec:.065,droneFifth:!0,gain:.68},koto:{pluckPos:.15,brightness:.68,decaySec:2.1,excLowpass:.66,combDepth:.75,jawari:0,bodyFormants:[{freq:420,q:1.8,gain:2.5},{freq:1650,q:2,gain:4}],lowpassHz:6400,bendCents:28,bendSec:.075,gain:.74},guzheng:{pluckPos:.18,brightness:.74,decaySec:2.4,excLowpass:.7,combDepth:.72,jawari:0,bodyFormants:[{freq:380,q:1.6,gain:2.5},{freq:2100,q:1.8,gain:3.5}],lowpassHz:7200,chorusCents:2.4,bendCents:-18,bendSec:.06,gain:.7},harp:{pluckPos:.38,brightness:.44,decaySec:2.6,excLowpass:.38,combDepth:.55,jawari:0,bodyFormants:[{freq:240,q:1.2,gain:4},{freq:880,q:1.5,gain:2}],lowpassHz:4600,gain:.8},kantele:{pluckPos:.22,brightness:.76,decaySec:2.5,excLowpass:.72,combDepth:.68,jawari:0,bodyFormants:[{freq:620,q:1.5,gain:2.5},{freq:2550,q:1.8,gain:4}],lowpassHz:7600,chorusCents:1.8,gain:.72},oud:{pluckPos:.27,brightness:.42,decaySec:1.65,excLowpass:.44,combDepth:.64,jawari:0,bodyFormants:[{freq:190,q:1.8,gain:5},{freq:540,q:2,gain:3.5},{freq:1280,q:1.6,gain:1.5}],lowpassHz:3400,chorusCents:-3.2,gain:.78},kora:{pluckPos:.33,brightness:.56,decaySec:1.85,excLowpass:.52,combDepth:.62,jawari:0,bodyFormants:[{freq:340,q:2.2,gain:5.5},{freq:1120,q:1.9,gain:3}],lowpassHz:5200,gain:.78},charango:{pluckPos:.14,brightness:.78,decaySec:1.25,excLowpass:.75,combDepth:.76,jawari:0,minOctaveShiftHz:320,bodyFormants:[{freq:720,q:2,gain:3},{freq:1850,q:2.2,gain:4.5}],lowpassHz:7400,tremoloGhostSec:.048,chorusCents:3.5,gain:.68},balalaika:{pluckPos:.12,brightness:.8,decaySec:1.05,excLowpass:.78,combDepth:.8,jawari:0,bodyFormants:[{freq:560,q:2.2,gain:2.5},{freq:1450,q:2.4,gain:5}],lowpassHz:6800,tremoloGhostSec:.042,gain:.72},bouzouki:{pluckPos:.16,brightness:.74,decaySec:1.55,excLowpass:.72,combDepth:.74,jawari:0,bodyFormants:[{freq:440,q:1.8,gain:3},{freq:1380,q:2,gain:4.5},{freq:2700,q:1.6,gain:3}],lowpassHz:6800,chorusCents:5.2,gain:.7},guitar:{pluckPos:.25,brightness:.5,decaySec:1.9,excLowpass:.5,combDepth:.62,jawari:0,bodyFormants:[{freq:115,q:1.8,gain:4},{freq:260,q:1.6,gain:3.5},{freq:680,q:1.5,gain:2}],lowpassHz:4600,gain:.78},banjo:{pluckPos:.11,brightness:.84,decaySec:.92,excLowpass:.82,combDepth:.84,jawari:.06,bodyFormants:[{freq:310,q:2.4,gain:3},{freq:1750,q:2.6,gain:6.5},{freq:2950,q:2.2,gain:4}],lowpassHz:7200,skinClick:!0,gain:.7},berimbau:{pluckPos:.13,brightness:.7,decaySec:1.45,excLowpass:.76,combDepth:.74,jawari:.28,maxHz:240,gourdSweep:!0,bodyFormants:[{freq:520,q:3.2,gain:5.5},{freq:1320,q:2.8,gain:4}],lowpassHz:5200,gain:.72}};function ji(i,e="harp"){if(!i||typeof i!="string")return e;let t=i.trim().toLowerCase().replace(/[\s-]+/g,"_");return mg.includes(t)?t:Ah[t]?Ah[t]:t.includes("drum")||t.includes("perc")||t.includes("tamb")?"djembe":t.includes("flut")||t.includes("pipe")||t.includes("whist")?"flute":t.includes("horn")||t.includes("trump")||t.includes("brass")?"alphorn":t.includes("fiddl")||t.includes("viol")||t.includes("bow")?"erhu":t.includes("bell")||t.includes("gong")||t.includes("metal")?"gamelan":t.includes("xylo")||t.includes("marim")||t.includes("wood")?"marimba":t.includes("accord")||t.includes("reed")||t.includes("organ")?"accordion":t.includes("guit")||t.includes("lute")||t.includes("string")?"guitar":t.includes("harp")||t.includes("zith")||t.includes("lyre")?"harp":e}function Ki(i){if(!i)return"chinese_pentatonic";if(typeof i=="string")return xt[i]?i:"chinese_pentatonic";let e=i.scaleId||i.scale||i.music?.scaleId||i.music?.scale;if(e&&xt[e])return e;let t=String(i.subregion||i.region||"").toLowerCase();return t.includes("south asia")||t.includes("india")?"raga_yaman":t.includes("middle east")||t.includes("west asia")||t.includes("north africa")?"maqam_hijaz":t.includes("east asia")?"chinese_pentatonic":t.includes("south-eastern asia")||t.includes("southeast asia")?"pelog":t.includes("west africa")?"west_african_penta":t.includes("africa")?"mbira_hexatonic":t.includes("northern europe")?"nordic_lydian":t.includes("eastern europe")||t.includes("balkan")?"balkan_aksak":t.includes("southern europe")?"iberian_phrygian":t.includes("europe")?"celtic_dorian":t.includes("caribbean")||t.includes("central america")?"caribbean_major":t.includes("south america")?"andean_minor":t.includes("north america")?"appalachian_mixolydian":t.includes("oceania")||t.includes("pacific")?"polynesian_major":"chinese_pentatonic"}function Hr(i,e=0,t="chinese_pentatonic"){let s=(xt[t]||xt.chinese_pentatonic).defaultVoice||"harp",r=i&&typeof i=="object"?i.instruments||i.music?.instruments||[]:[];if(typeof e=="string"&&e.trim()){let h=e.trim().toLowerCase();if(Array.isArray(r)){let u=r.find(d=>typeof d=="string"?d.toLowerCase()===h:String(d?.id||"").toLowerCase()===h||String(d?.voiceType||"").toLowerCase()===h||String(d?.name||"").toLowerCase()===h);if(u){let d=typeof u=="string"?u:u.voiceType||u.voice||u.id||u.name;return ji(d,s)}}return ji(h,s)}if(!Array.isArray(r)||r.length===0)return s;let o=((Number.isFinite(e)?Math.floor(e):0)%r.length+r.length)%r.length,l=r[o];if(typeof l=="string")return ji(l,s);let c=l?.voiceType||l?.voice||l?.type||l?.id||l?.name;return ji(c,s)}function gg(i,e){let t=i?.instruments||i?.music?.instruments||[];if(Array.isArray(t))for(let n of t){let s=typeof n=="string"?n:n?.voiceType||n?.voice||n?.type||n?.name,r=ji(s,"");if(Gr.has(r))return r}return xt[e]?.percussionVoice||null}var qr=class{constructor(){this.ctx=null,this.melodicBus=null,this.percBus=null,this.reverbNode=null,this.compressor=null,this.analyser=null,this.masterGain=null,this._whiteNoiseBuf=null,this._pinkNoiseBuf=null,this._jawariCurve=null,this._ksCache=new Map,this._unlocked=!1,this._muted=!1,this._notesPlayed=0,this._lastVoice=null,this._lastScale=null,this._lastActivityUntil=0,this._lastFreqHz=330,this._activeEnergy=0,this._melodyToken=0,this._melodyTimers=[],this._melodyPlaying=!1,this._melodyOnEnd=null,this._activeDroneStop=null,this._lastRadioTime=0,this._lastRadioIso=null,this._radioTimers=[],this._analyserBuf=new Uint8Array(64)}unlock(){if(typeof window>"u")return!1;let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;try{if(this.ctx||(this.ctx=new e,this._buildMasterChain()),this.ctx.state==="suspended"){let t=this.ctx.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}if(!this._unlocked&&this.ctx){let t=this.ctx.createBuffer(1,1,this.ctx.sampleRate),n=this.ctx.createBufferSource();n.buffer=t,n.connect(this.ctx.destination),n.start(0),this._unlocked=!0}return!0}catch{return!1}}_buildMasterChain(){let e=this.ctx;this.melodicBus=e.createGain(),this.melodicBus.gain.value=.92,this.percBus=e.createGain(),this.percBus.gain.value=.88;let t=e.createGain();t.gain.value=.28;let n=e.createGain();n.gain.value=.13,this.reverbNode=e.createConvolver(),this.reverbNode.buffer=this._createWarmHallImpulse(e);let s=e.createBiquadFilter();s.type="highpass",s.frequency.value=120;let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=4400,this.compressor=e.createDynamicsCompressor(),this.compressor.threshold.value=-14,this.compressor.knee.value=18,this.compressor.ratio.value=4.2,this.compressor.attack.value=.004,this.compressor.release.value=.16,this.analyser=e.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.analyser.minDecibels=-86,this.analyser.maxDecibels=-12,this.masterGain=e.createGain(),this.masterGain.gain.value=this._muted?0:.86,this.melodicBus.connect(this.compressor),this.percBus.connect(this.compressor),this.melodicBus.connect(t),this.percBus.connect(n),t.connect(this.reverbNode),n.connect(this.reverbNode),this.reverbNode.connect(s),s.connect(r),r.connect(this.compressor),this.compressor.connect(this.analyser),this.analyser.connect(this.masterGain),this.masterGain.connect(e.destination),this._whiteNoiseBuf=this._createNoiseBuffer(e,1.8,!1),this._pinkNoiseBuf=this._createNoiseBuffer(e,1.8,!0),this._jawariCurve=this._createJawariCurve()}_createWarmHallImpulse(e){let t=e.sampleRate,s=Math.floor(t*1.75),r=e.createBuffer(2,s,t),a=cl(421987),o=[{ms:13,gainL:.42,gainR:.24},{ms:21,gainL:.22,gainR:.38},{ms:33,gainL:.3,gainR:.2},{ms:46,gainL:.18,gainR:.28},{ms:61,gainL:.2,gainR:.16}];for(let l=0;l<2;l++){let c=r.getChannelData(l),h=Math.floor(t*(.011+l*.0018));for(let p of o){let g=Math.floor(p.ms/1e3*t);g<s&&(c[g]+=(l===0?p.gainL:p.gainR)*.55)}let u=0,d=0;for(let p=h;p<s;p++){let g=(p-h)/(s-h),_=Math.pow(1-g,2.75)*(1-Math.exp(-g*28)),m=a()*2-1,f=.24+.58*g;u=u+(1-f)*(m-u),d=d+(1-f*.85)*(u-d),c[p]+=d*_*.65}}return r}_createNoiseBuffer(e,t,n){let s=Math.floor(e.sampleRate*t),r=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0),o=cl(n?99123:55117);if(!n){for(let _=0;_<s;_++)a[_]=o()*2-1;return r}let l=0,c=0,h=0,u=0,d=0,p=0,g=0;for(let _=0;_<s;_++){let m=o()*2-1;l=.99886*l+m*.0555179,c=.99332*c+m*.0750759,h=.969*h+m*.153852,u=.8665*u+m*.3104856,d=.55*d+m*.5329522,p=-.7616*p-m*.016898,a[_]=(l+c+h+u+d+p+g+m*.5362)*.11,g=m*.115926}return r}_createJawariCurve(){let t=new Float32Array(512);for(let n=0;n<512;n++){let s=n*2/511-1,r=s>0?Math.tanh(s*2.4):Math.tanh(s*1.45);t[n]=qe(s*.72+r*.32,-1,1)}return t}getContext(){return this.unlock(),this.ctx}getMelodicBus(){return this.unlock(),this.melodicBus||this.masterGain||null}notifyExternalAudioActivity(e=600,t=240){let n=performance.now();this._lastActivityUntil=Math.max(this._lastActivityUntil,n+e),this._lastFreqHz=qe(t||240,80,2400),this._activeEnergy=Math.max(this._activeEnergy,.75)}getScaleNotes(e){let t=Ki(e),n=xt[t]||xt.chinese_pentatonic;return n.cents.slice(0,8).map((s,r)=>({index:r,label:n.labels[r]||String(r+1),degree:n.degrees[r]||String(r+1),freqHz:fg(n.rootHz,s),cents:s}))}getScaleInfo(e){let t=Ki(e),n=xt[t]||xt.chinese_pentatonic,s=this.getScaleNotes(t);return{id:n.id,name:n.name,origin:n.origin,rootHz:n.rootHz,cents:[...n.cents],intervals:n.cents.map(r=>`${r}\xA2`).join(" \xB7 "),labels:[...n.labels],degrees:[...n.degrees],description:n.description,scholarNote:`${n.description} (${n.origin}; intervals: ${n.cents.map(r=>`${r}\xA2`).join(", ")})`,notes:s}}playNote(e,t,{velocity:n=.78,duration:s=1.4}={}){this.unlock();let r=ji(e,"harp"),a=Number.isFinite(t)?qe(t,28,12e3):261.63,o=qe(Number.isFinite(n)?n:.78,.03,1),l=qe(Number.isFinite(s)?s:1.4,.08,7);if(this._notesPlayed+=1,this._lastVoice=r,this._lastFreqHz=a,this._activeEnergy=Math.max(this._activeEnergy,o),this._lastActivityUntil=Math.max(this._lastActivityUntil,performance.now()+Math.min(l*1e3,2400)),!this.ctx||!this.melodicBus)return;let c=this.ctx.currentTime+.004;hl[r]?this._playKarplusString(r,a,o,l,c):r==="gamelan"||r==="steelpan"||r==="mbira"||r==="marimba"?this._playIdiophone(r,a,o,l,c):r==="shakuhachi"||r==="zampona"||r==="flute"||r==="didgeridoo"||r==="bagpipes"||r==="duduk"||r==="alphorn"?this._playAerophone(r,a,o,l,c):r==="erhu"||r==="nyckelharpa"||r==="morin_khuur"||r==="kamancheh"||r==="bandoneon"||r==="accordion"?this._playBowedOrReed(r,a,o,l,c):this._playMembranophone(r,a,o,l,c)}_getKarplusBuffer(e,t,n){let s=hl[e],r=this.ctx.sampleRate,a=`${e}:${Math.round(t*10)}:${Math.round(n*10)}`;if(this._ksCache.has(a))return this._ksCache.get(a);let o=qe(n,.6,3),l=Math.floor(r*o),c=this.ctx.createBuffer(1,l,r),h=c.getChannelData(0),d=.5*(1-s.brightness*.65),p=r/t,g=Math.max(2.1,p-d),_=Math.floor(g),m=g-_,f=(1-m)/(1+m),b=Math.max(8,o*t),x=qe(Math.pow(.001,1/b),.94,.99965),v=cl(Math.round(t*131)^e.charCodeAt(0)*997),A=new Float32Array(_),T=0,E=0;for(let me=0;me<_;me++){let $=v()*2-1;T=T+s.excLowpass*($-T),A[me]=T,E+=T}let R=E/_;for(let me=0;me<_;me++)A[me]-=R;let M=Math.max(1,Math.min(_-1,Math.round(_*s.pluckPos))),y=s.combDepth||.65,L=new Float32Array(A);for(let me=0;me<_;me++){let $=me>=M?L[me-M]:0;A[me]=L[me]-y*$}let F=0,I=A[_-1],P=0,q=0,O=0,J=0,V=1e-4,te=s.jawari||0;for(let me=0;me<l;me++){let $=A[F],ee=(1-d)*$+d*I;I=$;let he=f*ee+P-f*q;P=ee,q=he;let ne=he*x;if(te>0&&me<l*.55){let Re=Math.tanh(ne*2.8)-ne;ne=ne+te*.14*Re}A[F]=ne,F+=1,F>=_&&(F=0);let _e=$-O+.996*J;O=$,J=_e,h[me]=_e;let Ae=_e<0?-_e:_e;Ae>V&&(V=Ae)}let re=.88/V,ae=Math.min(Math.floor(r*5e-4),l),Ee=Math.min(Math.floor(r*.032),l);for(let me=0;me<l;me++){let $=h[me]*re;me<ae&&($*=me/ae);let ee=l-1-me;ee<Ee&&($*=.5-.5*Math.cos(Math.PI*ee/Ee)),h[me]=$}if(this._ksCache.size>=120){let me=this._ksCache.keys().next().value;this._ksCache.delete(me)}return this._ksCache.set(a,c),c}_playKarplusString(e,t,n,s,r){let a=this.ctx,o=hl[e],l=t;if(o.minOctaveShiftHz&&l<o.minOctaveShiftHz&&(l*=2),o.maxHz&&l>o.maxHz)for(;l>o.maxHz;)l*=.5;let c=Math.max(s,o.decaySec*.85),h=this._getKarplusBuffer(e,l,o.decaySec),u=(d,p,g=0)=>{let _=a.createBufferSource();_.buffer=h;let m=(Math.random()-.5)*2.8+g;if(o.bendCents&&p>.5){let E=Math.pow(2,(o.bendCents+m)/1200),R=Math.pow(2,m/1200);_.playbackRate.setValueAtTime(E,d),_.playbackRate.exponentialRampToValueAtTime(R,d+(o.bendSec||.065))}else _.playbackRate.setValueAtTime(Math.pow(2,m/1200),d);let f=_;if(o.jawari>.1&&this._jawariCurve){let E=a.createWaveShaper();E.curve=this._jawariCurve,E.oversample="2x",f.connect(E),f=E}if(o.gourdSweep){let E=a.createBiquadFilter();E.type="bandpass",E.Q.value=3.2,E.frequency.setValueAtTime(420,d),E.frequency.exponentialRampToValueAtTime(1420,d+.16),E.frequency.exponentialRampToValueAtTime(620,d+Math.min(c,.9)),f.connect(E),f=E}if(o.bodyFormants)for(let E of o.bodyFormants){let R=a.createBiquadFilter();R.type="peaking",R.frequency.value=E.freq,R.Q.value=E.q,R.gain.value=E.gain,f.connect(R),f=R}let b=a.createBiquadFilter();b.type="lowpass";let x=qe(o.lowpassHz*(.58+.52*n),900,12e3);b.frequency.setValueAtTime(x,d),f.connect(b);let v=a.createGain(),A=o.gain*n*p;v.gain.setValueAtTime(A,d);let T=d+Math.min(h.duration,c+.35);v.gain.setValueAtTime(A,Math.max(d+.04,T-.18)),v.gain.linearRampToValueAtTime(1e-4,T),b.connect(v),v.connect(this.melodicBus),_.start(d),_.stop(T+.02)};if(u(r,1,0),o.chorusCents&&u(r+.008,.42,o.chorusCents),o.tremoloGhostSec&&u(r+o.tremoloGhostSec,.34,2),o.skinClick){let d=a.createOscillator(),p=a.createGain();d.type="triangle",d.frequency.setValueAtTime(290,r),d.frequency.exponentialRampToValueAtTime(145,r+.045),p.gain.setValueAtTime(.11*n,r),p.gain.exponentialRampToValueAtTime(1e-4,r+.055),d.connect(p),p.connect(this.melodicBus),d.start(r),d.stop(r+.06)}if(o.droneFifth){let d=l>360?l*.5:l,p=[d*.5,d*.75];for(let g of p){let _=a.createOscillator(),m=a.createBiquadFilter(),f=a.createGain();_.type="sawtooth",_.frequency.setValueAtTime(g,r),m.type="bandpass",m.frequency.setValueAtTime(g*3.1,r),m.Q.value=2.8,f.gain.setValueAtTime(1e-4,r),f.gain.linearRampToValueAtTime(.045*n,r+.14),f.gain.exponentialRampToValueAtTime(1e-4,r+c*.95),_.connect(m),m.connect(f),f.connect(this.melodicBus),_.start(r),_.stop(r+c)}}}_playIdiophone(e,t,n,s,r){let a=this.ctx;if(e==="gamelan"){let c=Math.max(s,2.2),h=[{ratio:.5,amp:.16,decay:c*1.05,beatHz:.6},{ratio:1,amp:.54,decay:c,beatHz:2.1},{ratio:2.756,amp:.24,decay:c*.48,beatHz:2.8},{ratio:5.404,amp:.1,decay:c*.22,beatHz:0}];for(let u of h){let d=qe(t*u.ratio,40,11e3),p=u.beatHz>0?[-u.beatHz,u.beatHz]:[0];for(let g of p){let _=a.createOscillator(),m=a.createGain();_.type="sine",_.frequency.setValueAtTime(qe(d+g,40,11500),r);let f=u.amp/p.length*n*.72;m.gain.setValueAtTime(1e-4,r),m.gain.linearRampToValueAtTime(f,r+.006),m.gain.exponentialRampToValueAtTime(1e-4,r+u.decay),_.connect(m),m.connect(this.melodicBus),_.start(r),_.stop(r+u.decay+.03)}}this._playNoiseBurst(r,.022,1450,2.2,.14*n,this.melodicBus);return}if(e==="steelpan"){let c=Math.max(s*.9,1.35),h=[{ratio:1,amp:.55,decay:c},{ratio:2,amp:.34,decay:c*.68},{ratio:3.01,amp:.16,decay:c*.36},{ratio:4.04,amp:.07,decay:c*.18}];for(let u of h){let d=a.createOscillator(),p=a.createGain();d.type="sine";let g=qe(t*u.ratio,60,12e3);d.frequency.setValueAtTime(g*1.008,r),d.frequency.exponentialRampToValueAtTime(g,r+.032),p.gain.setValueAtTime(1e-4,r),p.gain.linearRampToValueAtTime(u.amp*n*.68,r+.004),p.gain.exponentialRampToValueAtTime(1e-4,r+u.decay),d.connect(p),p.connect(this.melodicBus),d.start(r),d.stop(r+u.decay+.03)}this._playNoiseBurst(r,.016,2600,2.5,.13*n,this.melodicBus);return}if(e==="mbira"){let c=Math.max(s,1.65),h=[{ratio:1,amp:.58,decay:c},{ratio:2.92,amp:.22,decay:c*.42},{ratio:6.18,amp:.09,decay:c*.16}];for(let u of h){let d=a.createOscillator(),p=a.createGain();d.type="sine",d.frequency.setValueAtTime(qe(t*u.ratio,60,12e3),r),p.gain.setValueAtTime(1e-4,r),p.gain.linearRampToValueAtTime(u.amp*n*.72,r+.003),p.gain.exponentialRampToValueAtTime(1e-4,r+u.decay),d.connect(p),p.connect(this.melodicBus),d.start(r),d.stop(r+u.decay+.03)}this._playNoiseBurst(r,Math.min(c*.45,.42),4600,1.4,.055*n,this.melodicBus);return}let o=Math.max(s*.78,.95),l=[{ratio:1,amp:.72,decay:o},{ratio:3.98,amp:.24,decay:o*.22},{ratio:9.6,amp:.05,decay:.055}];for(let c of l){let h=a.createOscillator(),u=a.createGain();h.type="sine",h.frequency.setValueAtTime(qe(t*c.ratio,50,11e3),r),u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(c.amp*n*.74,r+.004),u.gain.exponentialRampToValueAtTime(1e-4,r+c.decay),h.connect(u),u.connect(this.melodicBus),h.start(r),h.stop(r+c.decay+.03)}this._playNoiseBurst(r,.018,720,1.8,.12*n,this.melodicBus)}_playAerophone(e,t,n,s,r){let a=this.ctx,o=Math.max(s,1.05);if(e==="didgeridoo"){let v=t;for(;v>110;)v*=.5;for(;v<62;)v*=2;let A=Math.max(o,1.55),T=a.createOscillator(),E=a.createOscillator();T.type="sawtooth",E.type="triangle",T.frequency.setValueAtTime(v,r),E.frequency.setValueAtTime(v*2,r);let R=a.createGain();R.gain.value=.7;let M=a.createGain();M.gain.value=.45,T.connect(R),E.connect(M),M.connect(R);let y=a.createBiquadFilter();y.type="bandpass",y.Q.value=4.2,y.frequency.setValueAtTime(360,r),y.frequency.exponentialRampToValueAtTime(640,r+A*.45),y.frequency.exponentialRampToValueAtTime(410,r+A);let L=a.createBiquadFilter();L.type="bandpass",L.Q.value=5,L.frequency.setValueAtTime(980,r),L.frequency.exponentialRampToValueAtTime(1750,r+A*.55),L.frequency.exponentialRampToValueAtTime(1120,r+A);let F=a.createOscillator(),I=a.createGain();F.frequency.value=5.2,I.gain.value=260,F.connect(I),I.connect(L.frequency);let P=a.createBiquadFilter();P.type="lowpass",P.frequency.value=2600;let q=a.createGain();q.gain.setValueAtTime(1e-4,r),q.gain.linearRampToValueAtTime(.68*n,r+.09),q.gain.setValueAtTime(.62*n,Math.max(r+.12,r+A-.22)),q.gain.exponentialRampToValueAtTime(1e-4,r+A),R.connect(y),R.connect(L);let O=a.createBiquadFilter();O.type="lowpass",O.frequency.value=210;let J=a.createGain();J.gain.value=.55,R.connect(O),O.connect(J),y.connect(P),L.connect(P),J.connect(P),P.connect(q),q.connect(this.melodicBus),T.start(r),E.start(r),F.start(r),T.stop(r+A+.04),E.stop(r+A+.04),F.stop(r+A+.04);return}if(e==="shakuhachi"||e==="zampona"||e==="flute"){let v=e==="shakuhachi",A=e==="zampona",T=a.createOscillator(),E=a.createOscillator();T.type="sine",E.type=A?"triangle":"sine",v?(T.frequency.setValueAtTime(t*.985,r),T.frequency.exponentialRampToValueAtTime(t,r+.11)):T.frequency.setValueAtTime(t,r),E.frequency.setValueAtTime(t*(A?3:2),r);let R=a.createOscillator(),M=a.createGain();R.frequency.value=v?5.1:5.5,M.gain.setValueAtTime(1e-4,r),M.gain.linearRampToValueAtTime(t*(v?.011:.008),r+.25),R.connect(M),M.connect(T.frequency);let y=a.createGain();y.gain.value=A?.16:v?.22:.14;let L=a.createGain();L.gain.value=1,T.connect(L),E.connect(y),y.connect(L);let F=a.createBiquadFilter();F.type="lowpass",F.frequency.value=v?3200:A?3800:4400;let I=a.createGain(),P=v?.095:A?.038:.055,q=(v?.56:A?.52:.54)*n;if(I.gain.setValueAtTime(1e-4,r),I.gain.linearRampToValueAtTime(q,r+P),I.gain.setValueAtTime(q*.85,Math.max(r+P+.05,r+o*.72)),I.gain.exponentialRampToValueAtTime(1e-4,r+o),L.connect(F),F.connect(I),I.connect(this.melodicBus),this._pinkNoiseBuf){let O=a.createBufferSource();O.buffer=this._pinkNoiseBuf,O.loop=!0;let J=a.createBiquadFilter();J.type="bandpass",J.frequency.value=qe(t*(v?2.4:2),600,5200),J.Q.value=A?2.6:1.9;let V=a.createGain(),te=(v?.26:A?.24:.14)*n;V.gain.setValueAtTime(1e-4,r),V.gain.linearRampToValueAtTime(te,r+.025),V.gain.exponentialRampToValueAtTime(te*.26,r+.15),V.gain.exponentialRampToValueAtTime(1e-4,r+o*.92),O.connect(J),J.connect(V),V.connect(this.melodicBus),O.start(r,Math.random()*.5),O.stop(r+o)}T.start(r),E.start(r),R.start(r),T.stop(r+o+.04),E.stop(r+o+.04),R.stop(r+o+.04);return}let l=e==="bagpipes",c=e==="duduk",h=t;e==="alphorn"&&h>330&&(h*=.5);let u=a.createOscillator();u.type="sawtooth",l?(u.frequency.setValueAtTime(h*1.122,r),u.frequency.setValueAtTime(h,r+.026)):c?(u.frequency.setValueAtTime(h*.985,r),u.frequency.exponentialRampToValueAtTime(h,r+.09)):u.frequency.setValueAtTime(h,r);let d=a.createOscillator(),p=a.createGain();d.frequency.value=c?4.8:4.2,p.gain.setValueAtTime(1e-4,r),p.gain.linearRampToValueAtTime(l?1e-4:h*(c?.014:.005),r+.22),d.connect(p),p.connect(u.frequency);let g=a.createBiquadFilter();g.type="peaking",g.frequency.value=l?980:c?540:420,g.Q.value=l?3:c?2.6:2,g.gain.value=l?7.5:c?6.5:5;let _=a.createBiquadFilter();_.type="peaking",_.frequency.value=l?2150:c?1180:940,_.Q.value=2.6,_.gain.value=l?6:c?3.5:3;let m=a.createBiquadFilter();m.type="lowpass",e==="alphorn"?(m.frequency.setValueAtTime(380,r),m.frequency.exponentialRampToValueAtTime(2100,r+.14),m.frequency.exponentialRampToValueAtTime(1200,r+o)):m.frequency.value=l?3600:1850;let f=a.createGain(),b=l?.018:c?.11:.085,x=(l?.34:c?.44:.48)*n;if(f.gain.setValueAtTime(1e-4,r),f.gain.linearRampToValueAtTime(x,r+b),f.gain.setValueAtTime(x*.9,Math.max(r+b+.04,r+o*.78)),f.gain.exponentialRampToValueAtTime(1e-4,r+o),u.connect(g),g.connect(_),_.connect(m),m.connect(f),f.connect(this.melodicBus),u.start(r),d.start(r),u.stop(r+o+.04),d.stop(r+o+.04),l){let v=h>340?h*.25:h*.5;for(let A of[1,1.5]){let T=a.createOscillator(),E=a.createBiquadFilter(),R=a.createGain();T.type="sawtooth",T.frequency.value=qe(v*A,70,500),E.type="lowpass",E.frequency.value=950,R.gain.setValueAtTime(1e-4,r),R.gain.linearRampToValueAtTime(.085*n,r+.08),R.gain.exponentialRampToValueAtTime(1e-4,r+o*1.05),T.connect(E),E.connect(R),R.connect(this.melodicBus),T.start(r),T.stop(r+o*1.08)}}}_playBowedOrReed(e,t,n,s,r){let a=this.ctx,o=Math.max(s,1.05);if(e==="bandoneon"||e==="accordion"){let x=e==="bandoneon",v=x?[0,4.8]:[-7.2,0,7.2],A=a.createBiquadFilter();A.type="peaking",A.frequency.value=x?1150:1450,A.Q.value=1.6,A.gain.value=4.5;let T=a.createBiquadFilter();T.type="lowpass",T.frequency.setValueAtTime(x?1200:1900,r),T.frequency.exponentialRampToValueAtTime(x?2900:3400,r+o*.42),T.frequency.exponentialRampToValueAtTime(x?1500:2100,r+o);let E=a.createGain(),R=(x?.36:.34)*n;E.gain.setValueAtTime(1e-4,r),E.gain.linearRampToValueAtTime(R*.72,r+.032),E.gain.linearRampToValueAtTime(R,r+o*.42),E.gain.exponentialRampToValueAtTime(1e-4,r+o),A.connect(T),T.connect(E),E.connect(this.melodicBus);for(let M of v){let y=a.createOscillator();y.type=x&&M!==0?"square":"sawtooth",y.frequency.setValueAtTime(t*Math.pow(2,M/1200),r);let L=a.createGain();L.gain.value=(x&&M!==0?.45:1)/v.length,y.connect(L),L.connect(A),y.start(r),y.stop(r+o+.04)}return}let l=t;e==="morin_khuur"&&l>360&&(l*=.5);let c={erhu:{f1:840,f2:1950,lp:4200,vibHz:5.8,vibDepth:.017,slide:.963,slideSec:.095,attack:.085},nyckelharpa:{f1:470,f2:1380,lp:4600,vibHz:5.2,vibDepth:.009,slide:.992,slideSec:.045,attack:.055},morin_khuur:{f1:290,f2:820,lp:2800,vibHz:4.6,vibDepth:.014,slide:.975,slideSec:.085,attack:.095},kamancheh:{f1:680,f2:1760,lp:4500,vibHz:6,vibDepth:.016,slide:.972,slideSec:.075,attack:.07}},h=c[e]||c.erhu,u=a.createOscillator();u.type="sawtooth",u.frequency.setValueAtTime(l*h.slide,r),u.frequency.exponentialRampToValueAtTime(l,r+h.slideSec);let d=a.createOscillator(),p=a.createGain();d.frequency.value=h.vibHz,p.gain.setValueAtTime(1e-4,r),p.gain.linearRampToValueAtTime(l*h.vibDepth,r+.24),d.connect(p),p.connect(u.frequency);let g=a.createBiquadFilter();g.type="peaking",g.frequency.value=h.f1,g.Q.value=2.6,g.gain.value=6.5;let _=a.createBiquadFilter();_.type="peaking",_.frequency.value=h.f2,_.Q.value=2.4,_.gain.value=4.5;let m=a.createBiquadFilter();m.type="lowpass",m.frequency.value=h.lp;let f=a.createGain(),b=.4*n;if(f.gain.setValueAtTime(1e-4,r),f.gain.linearRampToValueAtTime(b,r+h.attack),f.gain.setValueAtTime(b*.88,Math.max(r+h.attack+.05,r+o*.72)),f.gain.exponentialRampToValueAtTime(1e-4,r+o),u.connect(g),g.connect(_),_.connect(m),m.connect(f),f.connect(this.melodicBus),u.start(r),d.start(r),u.stop(r+o+.04),d.stop(r+o+.04),this._playNoiseBurst(r,Math.min(o*.75,.7),h.f2*1.1,2.5,.038*n,this.melodicBus),e==="nyckelharpa"){let x=a.createOscillator(),v=a.createGain();x.type="triangle",x.frequency.setValueAtTime(qe(l*2,120,6e3),r),v.gain.setValueAtTime(1e-4,r),v.gain.linearRampToValueAtTime(.065*n,r+.14),v.gain.exponentialRampToValueAtTime(1e-4,r+o*1.35),x.connect(v),v.connect(this.melodicBus),x.start(r),x.stop(r+o*1.38)}}_playMembranophone(e,t,n,s,r){let a=this.ctx,o=this.percBus||this.melodicBus;if(e==="tabla"){let _=qe(t,180,620),m=t<340,f=[{ratio:1,amp:.62,decay:.52},{ratio:1.5,amp:.24,decay:.28},{ratio:2,amp:.28,decay:.34}];for(let b of f){let x=a.createOscillator(),v=a.createGain();x.type="sine",x.frequency.setValueAtTime(_*b.ratio*1.04,r),x.frequency.exponentialRampToValueAtTime(_*b.ratio,r+.04),v.gain.setValueAtTime(1e-4,r),v.gain.linearRampToValueAtTime(b.amp*n*.72,r+.003),v.gain.exponentialRampToValueAtTime(1e-4,r+b.decay),x.connect(v),v.connect(o),x.start(r),x.stop(r+b.decay+.02)}if(m){let b=qe(t*.34,72,132),x=a.createOscillator(),v=a.createGain();x.type="sine",x.frequency.setValueAtTime(b,r),x.frequency.exponentialRampToValueAtTime(b*1.38,r+.14),x.frequency.exponentialRampToValueAtTime(b*1.12,r+.38),v.gain.setValueAtTime(1e-4,r),v.gain.linearRampToValueAtTime(.62*n,r+.007),v.gain.exponentialRampToValueAtTime(1e-4,r+.45),x.connect(v),v.connect(o),x.start(r),x.stop(r+.48)}this._playNoiseBurst(r,.02,3200,2.5,.16*n,o);return}if(e==="taiko"){let _=qe(t*.27,54,128),m=a.createOscillator(),f=a.createOscillator(),b=a.createGain();m.type="triangle",f.type="sine",m.frequency.setValueAtTime(_*1.6,r),m.frequency.exponentialRampToValueAtTime(_,r+.11),f.frequency.setValueAtTime(_*1.25,r),f.frequency.exponentialRampToValueAtTime(_*.72,r+.16);let x=a.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(620,r),x.frequency.exponentialRampToValueAtTime(180,r+.55),b.gain.setValueAtTime(1e-4,r),b.gain.linearRampToValueAtTime(.92*n,r+.005),b.gain.exponentialRampToValueAtTime(1e-4,r+.76),m.connect(x),f.connect(x),x.connect(b),b.connect(o),m.start(r),f.start(r),m.stop(r+.8),f.stop(r+.8);let v=t>480;this._playNoiseBurst(r,v?.032:.048,v?2600:580,v?3.5:1.4,(v?.34:.28)*n,o);return}if(e==="darbuka"){let _=t>=380,m=_?qe(t*.78,260,560):qe(t*.42,90,175),f=_?.14:.38,b=a.createOscillator(),x=a.createGain();b.type=_?"triangle":"sine",b.frequency.setValueAtTime(m*(_?1.35:1.55),r),b.frequency.exponentialRampToValueAtTime(m,r+(_?.032:.075)),x.gain.setValueAtTime(1e-4,r),x.gain.linearRampToValueAtTime((_?.58:.78)*n,r+.003),x.gain.exponentialRampToValueAtTime(1e-4,r+f),b.connect(x),x.connect(o),b.start(r),b.stop(r+f+.02),this._playNoiseBurst(r,_?.042:.024,_?3500:1200,_?2.4:1.6,(_?.36:.14)*n,o);return}if(e==="bodhran"){let _=qe(t*.34,78,170),m=a.createOscillator(),f=a.createGain();m.type="sine",m.frequency.setValueAtTime(_*1.25,r),m.frequency.exponentialRampToValueAtTime(_,r+.07),m.frequency.exponentialRampToValueAtTime(_*1.14,r+.24);let b=a.createBiquadFilter();b.type="peaking",b.frequency.value=320,b.Q.value=1.8,b.gain.value=4.5,f.gain.setValueAtTime(1e-4,r),f.gain.linearRampToValueAtTime(.76*n,r+.008),f.gain.exponentialRampToValueAtTime(1e-4,r+.42),m.connect(b),b.connect(f),f.connect(o),m.start(r),m.stop(r+.45),this._playNoiseBurst(r,.035,950,1.5,.18*n,o);return}let l=t>=430,c=t<290,h=c?qe(t*.38,76,130):l?qe(t*.65,240,420):qe(t*.54,155,250),u=c?.44:l?.18:.32,d=a.createOscillator(),p=a.createGain();d.type=l?"triangle":"sine",d.frequency.setValueAtTime(h*1.52,r),d.frequency.exponentialRampToValueAtTime(h,r+.068);let g=a.createBiquadFilter();g.type="peaking",g.frequency.value=250,g.Q.value=1.8,g.gain.value=c?5:2.5,p.gain.setValueAtTime(1e-4,r),p.gain.linearRampToValueAtTime((l?.6:.8)*n,r+.004),p.gain.exponentialRampToValueAtTime(1e-4,r+u),d.connect(g),g.connect(p),p.connect(o),d.start(r),d.stop(r+u+.02),this._playNoiseBurst(r,l?.045:.025,l?2100:1050,l?2:1.5,(l?.38:.16)*n,o)}_playNoiseBurst(e,t,n,s,r,a){if(!this.ctx||!this._whiteNoiseBuf)return;let o=this.ctx,l=o.createBufferSource();l.buffer=this._whiteNoiseBuf;let c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=qe(n,120,1e4),c.Q.value=s;let h=o.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(r,e+Math.min(.004,t*.2)),h.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(c),c.connect(h),h.connect(a),l.start(e,Math.random()*.4),l.stop(e+t+.02)}playScalePad(e,t,n=0){this.unlock();let s=Ki(e),r=this.getScaleNotes(s),a=(Math.floor(t||0)%r.length+r.length)%r.length,o=r[a],l=Hr(e,n,s);return this._lastScale=s,this.playNote(l,o.freqHz,{velocity:.82,duration:1.5}),{index:o.index,label:o.label,degree:o.degree,freqHz:o.freqHz,cents:o.cents,voiceType:l,scaleId:s}}playScaleNote(e,t,n=0){return this.playScalePad(e,t,n)}playTraditionalMelody(e,t={}){this.unlock(),this.stopMelody();let n=0,s=null,r=null,a=1;typeof t=="string"||typeof t=="number"?n=t:t&&typeof t=="object"&&(n=t.voiceType??t.instrumentId??t.instrumentIndex??0,s=t.onNote||null,r=t.onEnd||null,typeof t.volume=="number"&&Number.isFinite(t.volume)?a=qe(t.volume,.15,1):t.soft&&(a=.52));let o=Ki(e),l=xt[o]||xt.chinese_pentatonic,c=this.getScaleNotes(o),h=Hr(e,n,o),u=Gr.has(h)?null:gg(e,o);this._lastScale=o,this._melodyToken+=1;let d=this._melodyToken;this._melodyPlaying=!0,this._melodyOnEnd=typeof r=="function"?r:null;let p=6e4/(l.tempoBpm||100),g=l.phrase||[],_=20;g.forEach((f,b)=>{let x=qe(f.pad,0,c.length-1),v=c[x],A=b===0?0:Math.round((Math.random()-.5)*10),T=Math.max(0,Math.round(_+A)),E=setTimeout(()=>{if(d===this._melodyToken){if(this.playNote(h,v.freqHz,{velocity:qe((f.vel??.82)*a,.08,1),duration:f.dur??1.35}),u&&f.perc){let R=f.perc==="bass"?l.rootHz*.85:f.perc==="slap"?l.rootHz*1.75:l.rootHz*1.25;this.playNote(u,R,{velocity:qe((f.perc==="bass"?.34:.28)*a,.06,.75),duration:.45})}if(typeof s=="function")try{s(x,{...v,voiceType:h,scaleId:o,stepIndex:b,totalSteps:g.length})}catch{}}},T);this._melodyTimers.push(E),_+=(f.beats||.75)*p});let m=setTimeout(()=>{if(d!==this._melodyToken)return;this._melodyPlaying=!1,this._melodyTimers=[];let f=this._melodyOnEnd;if(this._melodyOnEnd=null,typeof f=="function")try{f()}catch{}},Math.round(_+420));this._melodyTimers.push(m)}stop(){this.stopMelody()}isPlaying(){return this._melodyPlaying||performance.now()<this._lastActivityUntil}stopMelody(){this._melodyToken+=1;for(let n of this._melodyTimers)clearTimeout(n);if(this._melodyTimers=[],this._activeDroneStop){try{this._activeDroneStop()}catch{}this._activeDroneStop=null}let e=this._melodyPlaying;this._melodyPlaying=!1;let t=this._melodyOnEnd;if(this._melodyOnEnd=null,e&&typeof t=="function")try{t()}catch{}}playSelectionChime(e){this.unlock();let t=Ki(e),n=this.getScaleNotes(t),s=Hr(e,0,t),r=Gr.has(s)?"harp":s;this._lastScale=t,this.playNote(r,n[0].freqHz,{velocity:.36,duration:1.05});let a=n[4]||n[2]||n[1];setTimeout(()=>{this.playNote(r,a.freqHz,{velocity:.32,duration:1.25})},85)}playStampSound(){if(this.unlock(),!this.ctx||!this.percBus)return;let e=this.ctx,t=e.currentTime+.004,n=e.createOscillator(),s=e.createGain();n.type="sine",n.frequency.setValueAtTime(165,t),n.frequency.exponentialRampToValueAtTime(58,t+.085),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.65,t+.004),s.gain.exponentialRampToValueAtTime(1e-4,t+.13),n.connect(s),s.connect(this.percBus),n.start(t),n.stop(t+.15),this._playNoiseBurst(t,.032,1350,1.5,.22,this.percBus),setTimeout(()=>{this.playNote("kantele",523.25,{velocity:.42,duration:.9})},60),setTimeout(()=>{this.playNote("kantele",783.99,{velocity:.46,duration:1.3})},145)}playQuestSuccess(){this.unlock();let e=[261.63,329.63,392,523.25,659.25];e.forEach((t,n)=>{setTimeout(()=>{this.playNote(n===e.length-1?"kantele":"harp",t,{velocity:.56+n*.05,duration:n===e.length-1?1.9:1.15})},n*85)})}playQuestHint(){if(this.unlock(),!this.ctx||!this.melodicBus)return;let e=this.ctx,t=e.currentTime+.004,n=(s,r,a)=>{let o=t+s,l=e.createOscillator(),c=e.createGain();l.type="sine",l.frequency.setValueAtTime(r,o),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(a,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+.65),l.connect(c),c.connect(this.melodicBus),l.start(o),l.stop(o+.68)};n(0,698.46,.34),n(.14,1046.5,.24),this._notesPlayed+=1,this._lastVoice="harp",this.notifyExternalAudioActivity(750,880)}playRadioWhisper(e){if(this._muted||!e)return;let t=performance.now(),n=e.iso2||e.cca2||e.code||e.name||"";if(t-this._lastRadioTime<950||n&&n===this._lastRadioIso&&t-this._lastRadioTime<2600)return;this._lastRadioTime=t,this._lastRadioIso=n,this.unlock();for(let c of this._radioTimers)clearTimeout(c);this._radioTimers=[];let s=Ki(e),r=this.getScaleNotes(s),a=Hr(e,0,s),o=Gr.has(a)?xt[s]?.defaultVoice||"harp":a,l=[0,2,4];this._lastScale=s,l.forEach((c,h)=>{let u=r[c]||r[0],d=setTimeout(()=>{this._muted||this.playNote(o,u.freqHz,{velocity:.24+(h===1?.04:0),duration:1.05})},h*165);this._radioTimers.push(d)})}setMuted(e){if(this._muted=!!e,this.ctx&&this.masterGain){let t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this._muted?0:.86,t,.02)}}isMuted(){return this._muted}getAnalyserData(){let e=this._analyserBuf;if(this._muted)return e.fill(0),e;let t=0;if(this.analyser){this.analyser.getByteFrequencyData(e);for(let r=0;r<e.length;r++)e[r]>t&&(t=e[r])}let n=performance.now(),s=this._melodyPlaying||n<this._lastActivityUntil;if(t<4&&s){let r=n*.008,a=this._melodyPlaying?.85:qe((this._lastActivityUntil-n)/1100,.08,1),o=qe(Math.round(this._lastFreqHz/2200*28)+4,3,40);for(let l=0;l<e.length;l++){let c=(l-o)/4.2,h=(l-Math.min(58,o*2))/6.5,u=Math.exp(-.5*c*c),d=.45*Math.exp(-.5*h*h),p=.72+.28*Math.sin(r+l*.55),g=(u+d)*p*a*this._activeEnergy*215;e[l]=qe(Math.round(g),0,255)}this._activeEnergy=Math.max(.25,this._activeEnergy*.985)}else!s&&t<4&&e.fill(0);return e}getFrequencyData(e=null){let t=this.getAnalyserData();if(e&&typeof e.length=="number"){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++)e[s]=t[s];return e}return t}getStatus(){let e=this._melodyPlaying||performance.now()<this._lastActivityUntil;return{unlocked:this._unlocked,contextState:this.ctx?this.ctx.state:"uninitialized",muted:this._muted,isPlaying:e,notesPlayed:this._notesPlayed,lastVoice:this._lastVoice,lastScale:this._lastScale}}};function di(i,e,t){return i<e?e:i>t?t:i}var Wr={a:[730,1120,2480],e:[530,1840,2500],i:[310,2260,2980],o:[490,860,2400],u:[350,880,2260],schwa:[510,1480,2480]};function Ch(i){try{return i.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}catch{return i}}function Qi(i){return!i||typeof i!="string"?"en-US":i.trim().replace(/_/g,"-")}function _g(i){if(!i)return{nativeText:"Hello",romanizedText:"Hello",langTag:"en-US",scaleId:"appalachian_mixolydian",words:["Hello"]};if(typeof i=="string"){let u=i.trim()||"Hello";return{nativeText:u,romanizedText:u,langTag:"en-US",scaleId:"chinese_pentatonic",words:u.split(/\s+/).filter(Boolean)}}let e=i.greeting,t=e&&typeof e=="object"?e:null,n=String(t?.native||t?.text||t?.script||t?.phrase||(typeof e=="string"?e:"")||i.greetingNative||i.nativeGreeting||"").trim(),s=String(t?.romanized||t?.romanization||t?.phonetic||t?.pronunciation||t?.latin||i.greetingRomanized||i.greetingPhonetic||i.romanizedGreeting||"").trim(),r=String(t?.english||t?.meaning||t?.translation||i.greetingMeaning||"Hello").trim(),a=Qi(t?.langTag||t?.bcp47||t?.locale||t?.lang||i.langTag||i.bcp47||i.languageTag||i.locale||"en-US"),o=i.scaleId||i.scale||i.music?.scaleId||i.music?.scale||"chinese_pentatonic",l=s||n||r||"Hello",c=l.split(/\s+/).filter(Boolean),h=(n||l).split(/\s+/).filter(Boolean);return{nativeText:n||s||r,romanizedText:s||n||r,langTag:a,scaleId:o,words:c.length>0?c:["Hello"],displayWordCount:Math.max(1,h.length)}}function ul(i){if(!i)return"none";let e=i.toLowerCase();return/^(sh|ch|zh|ts|dz|[szxj])/.test(e)?"sibilant":/^[ptkbdgq]/.test(e)?"plosive":/^[hfv]/.test(e)?"aspirate":"sonorant"}function yg(i){let e=Ch(String(i||"")).replace(/[^a-zA-Z]/g,""),t=e.length>=2&&e===e.toUpperCase(),n=e.toLowerCase(),s=n.match(/[aeiouy]/),r=s?s[0]:"a",a=r==="y"?"i":Wr[r]?r:"schwa",o=s?n.slice(0,s.index):"";return{vowel:a,consonant:ul(o),stressed:t}}function vg(i){let e=String(i||"").trim();if(!e)return[{vowel:"a",consonant:"sonorant",stressed:!1}];if(e.includes("-")){let s=e.split(/-+/).map(r=>r.replace(/[^a-zA-Z\u00C0-\u024F]/g,"")).filter(Boolean);if(s.length>0)return s.slice(0,6).map(yg)}let t=Ch(e).toLowerCase().replace(/[^a-z']/g,"");if(!t)return[{vowel:"a",consonant:"sonorant",stressed:!1}];let n=t.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?![aeiouy]))?/g);return!n||n.length===0?[{vowel:"schwa",consonant:ul(t),stressed:!1}]:n.slice(0,6).map(s=>{let r=s.match(/[aeiouy]/),a=r?r[0]:"a",o=a==="y"?"i":Wr[a]?a:"schwa",l=r?s.slice(0,r.index):"";return{vowel:o,consonant:ul(l),stressed:!1}})}function xg(i,e,t){if(t<=1||!i||e<=0)return 0;let n=i.slice(0,Math.min(e,i.length)).trim();if(!n)return 0;let s=n.split(/\s+/).length-(/\s$/.test(i.slice(0,e))?0:1);return di(s,0,t-1)}var $r=class{constructor(e=null){this.ethnoAudio=e||null,this._fallbackCtx=null,this._fallbackNoiseBuf=null,this._muted=!1,this._speechCalls=0,this._lastLang=null,this._lastMode="idle",this._isSpeaking=!1,this._voices=[],this._sessionId=0,this._timers=[],this._activeOnEnd=null,this._activeUtterance=null,this._initVoices()}_initVoices(){if(!(typeof window>"u"||!window.speechSynthesis))try{let e=()=>{try{let t=window.speechSynthesis.getVoices();Array.isArray(t)&&(this._voices=t)}catch{}};e(),typeof window.speechSynthesis.addEventListener=="function"?window.speechSynthesis.addEventListener("voiceschanged",e):window.speechSynthesis.onvoiceschanged=e}catch{}}_getVoices(){if(typeof window<"u"&&window.speechSynthesis)try{let e=window.speechSynthesis.getVoices();Array.isArray(e)&&e.length>0&&(this._voices=e)}catch{}return this._voices}_selectVoice(e){let t=this._getVoices();if(!t||t.length===0)return{voice:null,matchType:"none"};let n=Qi(e).toLowerCase(),s=n.split("-")[0],r=t.filter(l=>Qi(l.lang).toLowerCase()===n);if(r.length>0)return{voice:r.find(c=>c.localService)||r[0],matchType:"exact"};let a=t.filter(l=>Qi(l.lang).toLowerCase().split("-")[0]===s);if(a.length>0)return{voice:a.find(c=>c.localService)||a[0],matchType:"prefix"};let o=t.filter(l=>Qi(l.lang).toLowerCase().startsWith("en"));return o.length>0?{voice:o.find(c=>Qi(c.lang).toLowerCase()==="en-us"&&c.localService)||o.find(c=>c.localService)||o[0],matchType:"romanized-english"}:{voice:null,matchType:"none"}}speak(e,t={}){return this.speakGreeting(e,t)}speakGreeting(e,{slow:t=!1,onWord:n=null,onEnd:s=null}={}){this.stop();let r=_g(e);this._sessionId+=1;let a=this._sessionId;if(this._speechCalls+=1,this._lastLang=r.langTag,this._muted||!!(this.ethnoAudio&&typeof this.ethnoAudio.isMuted=="function"&&this.ethnoAudio.isMuted())){if(this._lastMode="muted",this._isSpeaking=!1,typeof s=="function"){let g=setTimeout(()=>{try{s()}catch{}},0);this._timers.push(g)}return}this._ensureAudioReady(),this._isSpeaking=!0,this._activeOnEnd=typeof s=="function"?s:null;let l=typeof window<"u"&&typeof window.speechSynthesis<"u"&&typeof SpeechSynthesisUtterance<"u",{voice:c,matchType:h}=l?this._selectVoice(r.langTag):{voice:null,matchType:"none"};if(!l||!c||h==="none"){this._playFormantProsody(a,{...r,slow:t,onWord:n});return}let u=h==="romanized-english",d=u?r.romanizedText:r.nativeText,p=u?"speech-synthesis-romanized":"speech-synthesis";this._lastMode=p;try{let g=new SpeechSynthesisUtterance(d);g.voice=c,g.lang=c.lang||r.langTag,g.rate=t?.66:.94,g.pitch=1,g.volume=1,this._activeUtterance=g;let _=!1,m=!1,f=-1,b=!1,x=[],v=y=>{if(a!==this._sessionId)return;let L=di(y,0,r.words.length-1);if(L!==f&&(f=L,typeof n=="function"))try{n(L)}catch{}},A=()=>{for(let y of x)clearTimeout(y);x.length=0},T=()=>{if(!(b||a!==this._sessionId)){b=!0,A(),this._activeUtterance=null;try{window.speechSynthesis.cancel()}catch{}this._playFormantProsody(a,{...r,slow:t,onWord:n})}},E=setTimeout(()=>{!_&&a===this._sessionId&&T()},180);this._timers.push(E);let R=Math.max(4800,r.words.length*(t?1350:850)+2200),M=setTimeout(()=>{a===this._sessionId&&!b&&(A(),this._finishSession(a))},R);this._timers.push(M),g.onstart=()=>{if(a!==this._sessionId||b)return;_=!0,clearTimeout(E),v(0);let y=t?540:350,L=Math.max(650,r.words.length*y+300);this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(L,240),r.words.forEach((F,I)=>{if(I===0)return;let P=setTimeout(()=>{a!==this._sessionId||m||b||(v(I),this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(y+150,220+I%3*45))},I*y);x.push(P),this._timers.push(P)})},g.onboundary=y=>{if(!(a!==this._sessionId||b)&&y&&(y.name==="word"||typeof y.charIndex=="number")){m=!0,A();let L=xg(d,y.charIndex||0,r.words.length);v(L),this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(420,230+L%4*35)}},g.onerror=y=>{if(a!==this._sessionId||b)return;clearTimeout(E),clearTimeout(M),A();let L=y?.error||"";L==="canceled"||L==="interrupted"?this._finishSession(a):T()},g.onend=()=>{a!==this._sessionId||b||(clearTimeout(E),clearTimeout(M),A(),this._finishSession(a))},window.speechSynthesis.cancel(),window.speechSynthesis.speak(g)}catch{this._playFormantProsody(a,{...r,slow:t,onWord:n})}}_ensureAudioReady(){if(this.ethnoAudio&&typeof this.ethnoAudio.getContext=="function"){let t=this.ethnoAudio.getContext();if(t)return t}if(typeof window>"u")return null;let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;try{if(this._fallbackCtx||(this._fallbackCtx=new e),this._fallbackCtx.state==="suspended"){let t=this._fallbackCtx.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}return this._fallbackCtx}catch{return null}}_getOutputDestination(e){if(this.ethnoAudio&&typeof this.ethnoAudio.getMelodicBus=="function"){let t=this.ethnoAudio.getMelodicBus();if(t)return t}return e?e.destination:null}_getNoiseBuffer(e){if(this.ethnoAudio&&this.ethnoAudio._whiteNoiseBuf)return this.ethnoAudio._whiteNoiseBuf;if(!this._fallbackNoiseBuf&&e){let t=Math.floor(e.sampleRate*.6),n=e.createBuffer(1,t,e.sampleRate),s=n.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;this._fallbackNoiseBuf=n}return this._fallbackNoiseBuf}_buildVocalPitchScale(e){let t=xt[e]||xt.chinese_pentatonic,n=t.rootHz||261.63;for(;n>230;)n*=.5;for(;n<155;)n*=2;return t.cents.slice(0,6).map(s=>n*Math.pow(2,s/1200))}_playFormantProsody(e,{words:t,displayWordCount:n,scaleId:s,slow:r,onWord:a}){if(e!==this._sessionId)return;this._lastMode="formant-prosody";let o=this._ensureAudioReady(),l=this._getOutputDestination(o),c=this._buildVocalPitchScale(s),h=Math.max(1,n||t.length),u=t.map(x=>vg(x)),d=u.reduce((x,v)=>x+v.length,0),p=r?265:168,g=r?55:30,_=r?170:95,m=15,f=0;u.forEach((x,v)=>{let A=m,T=t.length>1?di(Math.round(v/(t.length-1)*(h-1)),0,h-1):0,E=setTimeout(()=>{if(e===this._sessionId&&typeof a=="function")try{a(T)}catch{}},A);this._timers.push(E),x.forEach((R,M)=>{let y=f===d-1,L=!!R.stressed||M===0||x.length>=3&&M===x.length-2,F=Math.round(p*(y?1.45:L?1.12:.92)),I=d>1?f/(d-1):.5,P=0;y?P=0:I<.45?P=L?2:1:I<.78?P=L?3:2:P=1;let q=c[di(P,0,c.length-1)]||200,O=y?.89:L?1.04:.98,V=setTimeout(()=>{e===this._sessionId&&(o&&l&&this._synthFormantSyllable(o,l,{vowel:R.vowel,consonant:R.consonant,pitchHz:q,pitchEndHz:q*O,durationSec:F/1e3,gain:L?.56:.46}),this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(F+140,q*1.4))},m);this._timers.push(V),m+=F+g,f+=1}),m+=_});let b=setTimeout(()=>{this._finishSession(e)},m+120);this._timers.push(b)}_synthFormantSyllable(e,t,{vowel:n,consonant:s,pitchHz:r,pitchEndHz:a,durationSec:o,gain:l}){let c=e.currentTime+.004,h=di(o,.09,.85),u=Wr[n]||Wr.a,d=e.createOscillator(),p=e.createOscillator();d.type="sawtooth",p.type="triangle",d.frequency.setValueAtTime(r*.98,c),d.frequency.exponentialRampToValueAtTime(r,c+Math.min(.04,h*.25)),d.frequency.exponentialRampToValueAtTime(di(a,95,450),c+h),p.frequency.setValueAtTime(r,c),p.frequency.exponentialRampToValueAtTime(di(a,95,450),c+h);let g=e.createOscillator(),_=e.createGain();g.frequency.value=5.1,_.gain.value=r*.007,g.connect(_),_.connect(d.frequency);let m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=2550;let f=e.createGain();f.gain.value=.28,d.connect(m),p.connect(f),f.connect(m);let b=e.createGain(),x=s==="sonorant"?.032:.018;b.gain.setValueAtTime(1e-4,c),b.gain.linearRampToValueAtTime(l,c+x),b.gain.setValueAtTime(l*.86,Math.max(c+x+.02,c+h*.7)),b.gain.exponentialRampToValueAtTime(1e-4,c+h);let v=[4.6,6.2,8],A=[1,.56,.22];u.forEach((E,R)=>{let M=e.createBiquadFilter();M.type="bandpass",M.frequency.setValueAtTime(E*.97,c),M.frequency.exponentialRampToValueAtTime(E,c+Math.min(.05,h*.3)),M.Q.value=v[R];let y=e.createGain();y.gain.value=A[R],m.connect(M),M.connect(y),y.connect(b)}),b.connect(t);let T=this._getNoiseBuffer(e);if(T&&s!=="none"&&s!=="sonorant"){let E=e.createBufferSource();E.buffer=T;let R=e.createBiquadFilter();R.type="bandpass",R.frequency.value=s==="sibilant"?4200:s==="aspirate"?2100:1450,R.Q.value=s==="sibilant"?2.4:1.6;let M=s==="plosive"?.018:.034,y=e.createGain();y.gain.setValueAtTime(1e-4,c),y.gain.linearRampToValueAtTime(l*.16,c+.005),y.gain.exponentialRampToValueAtTime(1e-4,c+M),E.connect(R),R.connect(y),y.connect(t),E.start(c,Math.random()*.2),E.stop(c+M+.015)}d.start(c),p.start(c),g.start(c),d.stop(c+h+.03),p.stop(c+h+.03),g.stop(c+h+.03)}_finishSession(e){if(e!==this._sessionId)return;for(let n of this._timers)clearTimeout(n);this._timers=[],this._activeUtterance=null,this._isSpeaking=!1;let t=this._activeOnEnd;if(this._activeOnEnd=null,typeof t=="function")try{t()}catch{}}stop(){this._sessionId+=1;for(let n of this._timers)clearTimeout(n);if(this._timers=[],this._activeUtterance=null,typeof window<"u"&&window.speechSynthesis)try{window.speechSynthesis.cancel()}catch{}let e=this._isSpeaking;this._isSpeaking=!1;let t=this._activeOnEnd;if(this._activeOnEnd=null,e&&typeof t=="function")try{t()}catch{}}setMuted(e){this._muted=!!e,this._muted&&this.stop()}getStatus(){let e=this._getVoices();return{speechCalls:this._speechCalls,lastLang:this._lastLang,lastMode:this._lastMode,isSpeaking:this._isSpeaking,availableVoices:Array.isArray(e)?e.length:0}}};var pi={tropical:{label:"Tropical Rainforest",skyTop:"#082032",skyMid:"#145a5e",skyBot:"#f0b86e",sun:"#ffe39f",hillBack:"#0f3d3e",hillMid:"#185449",hillFront:"#0b2926",accent:"#38d9c0",motif:"tropical",photo:"assets/photos/biome_tropical.jpg",caption:"Emerald rainforest canopy and misty tropical river valleys"},desert:{label:"Arid Desert & Oasis",skyTop:"#161b33",skyMid:"#6e3b46",skyBot:"#e8a25d",sun:"#ffdfa0",hillBack:"#8f4c36",hillMid:"#b56a3c",hillFront:"#5c2d20",accent:"#e5b869",motif:"desert",photo:"assets/photos/biome_desert.jpg",caption:"Sculpted wind-swept dunes and ancient desert horizons"},alpine:{label:"High Alpine Peaks",skyTop:"#0a162b",skyMid:"#234268",skyBot:"#9dc5df",sun:"#f7f1de",hillBack:"#2f4b6e",hillMid:"#1d324d",hillFront:"#101d30",accent:"#8ecae6",motif:"alpine",photo:"assets/photos/biome_alpine.jpg",caption:"Glaciated granite summits and crisp high-altitude valleys"},savanna:{label:"Golden Savanna",skyTop:"#191930",skyMid:"#7d4438",skyBot:"#f3b75c",sun:"#ffe08a",hillBack:"#663c28",hillMid:"#4c2d1e",hillFront:"#291711",accent:"#f2b863",motif:"savanna",photo:"assets/photos/biome_savanna.jpg",caption:"Sun-warmed acacia grasslands and sweeping horizon plains"},mediterranean:{label:"Mediterranean Coast",skyTop:"#0c2340",skyMid:"#28668a",skyBot:"#f2c17d",sun:"#fff0b8",hillBack:"#214e6b",hillMid:"#1c3e52",hillFront:"#122634",accent:"#56cfe1",motif:"coastal",photo:"assets/photos/biome_mediterranean.jpg",caption:"Sunlit limestone cliffs overlooking azure coastal waters"},temperate:{label:"Temperate Highlands & Forests",skyTop:"#0b1c30",skyMid:"#285270",skyBot:"#d9b584",sun:"#ffebb7",hillBack:"#1f4552",hillMid:"#17363d",hillFront:"#0d2026",accent:"#5ad1b6",motif:"temperate",photo:"assets/photos/biome_temperate.jpg",caption:"Lush emerald lakes, seasonal forests, and fertile valleys"},boreal:{label:"Boreal Taiga",skyTop:"#071424",skyMid:"#16384d",skyBot:"#5aa69d",sun:"#d9f7ee",hillBack:"#133140",hillMid:"#0e2633",hillFront:"#081822",accent:"#4de1c1",motif:"boreal",photo:"assets/photos/biome_boreal.jpg",caption:"Northern evergreen taiga forests and glacial rivers"},arctic:{label:"Polar & Sub-Arctic",skyTop:"#050e1d",skyMid:"#143354",skyBot:"#52b8b8",sun:"#e3f9ff",hillBack:"#234c6b",hillMid:"#16354d",hillFront:"#0c2033",accent:"#64dfdf",motif:"arctic",photo:"assets/photos/biome_arctic.jpg",caption:"Sculpted polar icefjords beneath luminous northern skies"},steppe:{label:"Continental Steppe",skyTop:"#101d34",skyMid:"#485d7a",skyBot:"#dfb57b",sun:"#ffebba",hillBack:"#565548",hillMid:"#3d3e34",hillFront:"#22241f",accent:"#e5b869",motif:"steppe",photo:"assets/photos/biome_steppe.jpg",caption:"Vast rolling grasslands stretching beneath endless skies"},island:{label:"Oceanic Island & Reef",skyTop:"#061c33",skyMid:"#106680",skyBot:"#74d6c4",sun:"#fff1b5",hillBack:"#0d4f63",hillMid:"#123e52",hillFront:"#072736",accent:"#38d9c0",motif:"island",photo:"assets/photos/biome_island.jpg",caption:"Turquoise coral lagoons and volcanic island silhouettes"}};function Ln(i){return String(i??"").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function es(i,e){let t=String(i??"").trim();return t.length<=e?t:t.slice(0,Math.max(1,e-1)).trimEnd()+"\u2026"}function dl(i){let e=String(i?.biome||i?.biomeKey||"").toLowerCase();if(pi[e])return e;for(let n of Object.keys(pi))if(e.includes(n))return n;let t=Math.abs(Number(i?.lat??0));return t>=62?"arctic":t>=52?"boreal":i?.isIsland||Array.isArray(i?.borders)&&i.borders.length===0&&Number(i?.area||0)<25e4?"island":t<=20?"tropical":"temperate"}function bg(i,e){let t=Number(i),n=Number(e);if(!Number.isFinite(t)||!Number.isFinite(n))return"GLOBAL ATLAS EDITION";let s=t>=0?"N":"S",r=n>=0?"E":"W";return`${Math.abs(t).toFixed(1)}\xB0 ${s}  \xB7  ${Math.abs(n).toFixed(1)}\xB0 ${r}`}function Mg(i){let e=i?.polygons||i?.rings||i?.geometry?.coordinates;if(!Array.isArray(e)||e.length===0)return[];let t=[];for(let n of e){if(!Array.isArray(n)||n.length===0)continue;let s=n[0];if(Array.isArray(s)&&typeof s[0]=="number"&&typeof s[1]=="number")n.length>=3&&t.push(n);else if(Array.isArray(s)&&Array.isArray(s[0])&&typeof s[0][0]=="number")for(let r of n)Array.isArray(r)&&r.length>=3&&Array.isArray(r[0])&&typeof r[0][0]=="number"&&t.push(r)}return t}function Sg(i,e,t){let c=Number.isFinite(Number(e?.centroid?.[0]))?Number(e.centroid[0]):Number.isFinite(Number(i?.lon??i?.lng))?Number(i.lon??i.lng):0,h=Number.isFinite(Number(e?.centroid?.[1]))?Number(e.centroid[1]):Number.isFinite(Number(i?.lat))?Number(i.lat):0,u=Number.isFinite(Number(i?.capitalLat))?Number(i.capitalLat):h,d=Number.isFinite(Number(i?.capitalLon))?Number(i.capitalLon):c,p=Mg(e),g=Math.max(.28,Math.cos(h*Math.PI/180)),_=q=>{let O=q-c;for(;O>180;)O-=360;for(;O<-180;)O+=360;return c+O},m=1/0,f=-1/0,b=1/0,x=-1/0,v=[];for(let q of p){let O=[],J=q.length>260?Math.ceil(q.length/220):1;for(let V=0;V<q.length;V+=J){let te=q[V];if(!Array.isArray(te)||te.length<2)continue;let re=(_(Number(te[0]))-c)*g,ae=Number(te[1]);!Number.isFinite(re)||!Number.isFinite(ae)||(re<m&&(m=re),re>f&&(f=re),ae<b&&(b=ae),ae>x&&(x=ae),O.push([re,ae]))}O.length>=3&&v.push(O)}let A=(_(d)-c)*g,T=u,E=v.length>0&&Number.isFinite(m)&&(f-m>1e-4||x-b>1e-4),R="",M=604,y=206;if(E){let q=Math.max(f-m,.25),O=Math.max(x-b,.25),J=28,V=Math.min((292-J*2)/q,(264-J*2)/O),te=(m+f)/2,re=(b+x)/2,ae=(he,ne)=>[604+(he-te)*V,206-(ne-re)*V],Ee=[];for(let he of v){let ne="";for(let _e=0;_e<he.length;_e++){let[Ae,Re]=ae(he[_e][0],he[_e][1]);ne+=(_e===0?"M":"L")+Ae.toFixed(1)+","+Re.toFixed(1)}ne+="Z",Ee.push(ne)}let me=Ee.join(" ");R=`
      <path d="${me}" fill="url(#landGold)" fill-opacity="0.28" stroke="${t.accent}" stroke-width="4.5" stroke-opacity="0.22" stroke-linejoin="round" />
      <path d="${me}" fill="url(#landGold)" fill-opacity="0.86" stroke="#fff3d1" stroke-width="1.5" stroke-linejoin="round" />
    `;let[$,ee]=ae(A,T);$>=470&&$<=738&&ee>=86&&ee<=326&&(M=$,y=ee)}else R=`
      <circle cx="604" cy="206" r="66" fill="url(#landGold)" fill-opacity="0.16" stroke="#e5b869" stroke-width="1.2" stroke-dasharray="4 4" />
      <circle cx="604" cy="206" r="36" fill="url(#landGold)" fill-opacity="0.32" stroke="#fff3d1" stroke-width="1.4" />
      <circle cx="604" cy="206" r="14" fill="#e5b869" fill-opacity="0.85" />
    `;let L=es(Array.isArray(i?.capital)?i.capital[0]:i?.capital||"",18),F=[];for(let q=0;q<10;q++){let O=-Math.PI/2+q*Math.PI/5,J=q%2===0?7.2:3.2;F.push(`${(M+Math.cos(O)*J).toFixed(1)},${(y+Math.sin(O)*J).toFixed(1)}`)}let P=y<302?y+21:y-14;return`
    <g>
      <rect x="458" y="74" width="292" height="264" rx="18" fill="rgba(6, 14, 28, 0.56)" stroke="rgba(229, 184, 105, 0.36)" stroke-width="1.2" />
      <line x1="458" y1="206" x2="750" y2="206" stroke="rgba(244, 239, 230, 0.08)" stroke-dasharray="3 5" />
      <line x1="604" y1="74" x2="604" y2="338" stroke="rgba(244, 239, 230, 0.08)" stroke-dasharray="3 5" />
      <circle cx="604" cy="206" r="110" fill="none" stroke="rgba(229, 184, 105, 0.1)" stroke-width="1" />
      ${R}
      <circle cx="${M.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="rgba(240, 109, 91, 0.25)" stroke="#f06d5b" stroke-width="1" stroke-opacity="0.7" />
      <polygon points="${F.join(" ")}" fill="#f06d5b" stroke="#fff7e2" stroke-width="1" />
      ${L?`<text x="${M.toFixed(1)}" y="${P.toFixed(1)}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" letter-spacing="0.8" fill="#fff3d1">${Ln(L.toUpperCase())}</text>`:""}
    </g>
  `}function Tg(i){switch(i.motif){case"desert":return`
        <path d="M0,360 Q140,315 290,348 T600,330 T800,352 L800,520 L0,520 Z" fill="${i.hillBack}" opacity="0.82" />
        <path d="M0,392 Q210,340 410,388 T800,374 L800,520 L0,520 Z" fill="${i.hillMid}" opacity="0.9" />
        <path d="M0,432 Q180,398 380,430 T800,418 L800,520 L0,520 Z" fill="${i.hillFront}" />
      `;case"alpine":case"arctic":return`
        <path d="M0,375 L95,280 L178,342 L265,250 L360,335 L468,268 L575,340 L675,272 L800,350 L800,520 L0,520 Z" fill="${i.hillBack}" opacity="0.85" />
        <path d="M0,405 L125,328 L215,382 L322,302 L432,386 L552,320 L665,378 L800,334 L800,520 L0,520 Z" fill="${i.hillMid}" opacity="0.92" />
        <path d="M0,438 Q220,412 430,436 T800,425 L800,520 L0,520 Z" fill="${i.hillFront}" />
      `;case"island":case"coastal":return`
        <path d="M0,368 Q160,330 300,364 Q440,382 590,352 Q705,332 800,360 L800,520 L0,520 Z" fill="${i.hillBack}" opacity="0.8" />
        <path d="M0,398 Q200,384 400,398 T800,395 L800,520 L0,520 Z" fill="${i.hillMid}" opacity="0.9" />
        <path d="M0,426 Q140,416 280,426 T560,426 T800,424 L800,520 L0,520 Z" fill="${i.hillFront}" />
        <path d="M60,412 Q180,405 310,412" stroke="${i.accent}" stroke-width="1.4" stroke-opacity="0.45" fill="none" />
        <path d="M460,422 Q610,414 750,421" stroke="${i.accent}" stroke-width="1.2" stroke-opacity="0.35" fill="none" />
      `;default:return`
        <path d="M0,365 Q125,310 260,348 Q390,380 520,322 Q660,285 800,345 L800,520 L0,520 Z" fill="${i.hillBack}" opacity="0.82" />
        <path d="M0,398 Q170,352 340,386 Q510,412 680,362 L800,380 L800,520 L0,520 Z" fill="${i.hillMid}" opacity="0.92" />
        <path d="M0,434 Q240,410 490,432 T800,422 L800,520 L0,520 Z" fill="${i.hillFront}" />
      `}}function $n(i,e,t=""){if(!i)return t;for(let n of e){let s=n.split("."),r=i;for(let a of s)r=r?.[a];if(typeof r=="string"&&r.trim())return r.trim();if(r&&typeof r=="object"&&typeof r.name=="string"&&r.name.trim())return r.name.trim();if(Array.isArray(r)&&r.length>0&&typeof r[0]=="string"&&r[0].trim())return r[0].trim()}return t}function wg(i,e){let t=dl(i),n=pi[t]||pi.temperate,s=i?.name||"World Atlas",r=i?.nativeName||i?.endonym||"",a=i?.subregion||i?.continent||i?.region||"World Heritage",o=$n(i,["capital"],"Capital"),l=$n(i,["wildlife.name","wildlife","nationalAnimal","animal","wonders.wildlife","explorer.wildlife","navigator.wildlife"],n.label),c=$n(i,["media.photoTitle","landmark.name","landmark","wonders.landmark","unesco.name","unesco","navigator.landmark"],a),h=s.length>22?30:s.length>15?36:44,u=bg(i?.lat,i?.lon??i?.lng),d=Sg(i,e,n),p=Tg(n),g=es(o,20),_=es(l,22),m=es(c,24),f=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="800" height="520" role="img" aria-label="${Ln(s)} Cartographic Travel Postcard">
  <defs>
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${n.skyTop}" />
      <stop offset="56%" stop-color="${n.skyMid}" />
      <stop offset="100%" stop-color="${n.skyBot}" />
    </linearGradient>
    <radialGradient id="sunGlow" cx="28%" cy="56%" r="36%">
      <stop offset="0%" stop-color="${n.sun}" stop-opacity="0.88" />
      <stop offset="42%" stop-color="${n.sun}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="${n.sun}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="landGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f7dca1" />
      <stop offset="55%" stop-color="#e5b869" />
      <stop offset="100%" stop-color="#b88435" />
    </linearGradient>
    <linearGradient id="bottomScrim" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#050b16" stop-opacity="0" />
      <stop offset="100%" stop-color="#050b16" stop-opacity="0.86" />
    </linearGradient>
  </defs>

  <!-- Sky & Celestial Glow -->
  <rect width="800" height="520" fill="url(#skyGrad)" />
  <rect width="800" height="520" fill="url(#sunGlow)" />
  <circle cx="222" cy="285" r="46" fill="${n.sun}" opacity="0.84" />

  <!-- Cartographic Graticule -->
  <g stroke="rgba(244, 239, 230, 0.1)" stroke-width="1" fill="none">
    <path d="M0,130 Q400,98 800,130" />
    <path d="M0,255 Q400,235 800,255" />
    <path d="M0,380 Q400,368 800,380" />
    <path d="M160,0 Q190,260 160,520" />
    <path d="M400,0 L400,520" />
    <path d="M640,0 Q610,260 640,520" />
  </g>

  <!-- Layered Biome Horizon -->
  ${p}
  <rect x="0" y="340" width="800" height="180" fill="url(#bottomScrim)" />

  <!-- Decorative Atlas Border Frame -->
  <rect x="18" y="18" width="764" height="484" rx="14" fill="none" stroke="rgba(229, 184, 105, 0.55)" stroke-width="1.5" />
  <rect x="26" y="26" width="748" height="468" rx="10" fill="none" stroke="rgba(244, 239, 230, 0.16)" stroke-width="1" />

  <!-- Editorial Header (Left) -->
  <text x="50" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="700" letter-spacing="2.6" fill="#e5b869">${Ln(a.toUpperCase())}</text>
  <line x1="50" y1="88" x2="178" y2="88" stroke="#e5b869" stroke-width="1.5" stroke-opacity="0.7" />
  <text x="50" y="144" font-family="Georgia, 'Times New Roman', serif" font-size="${h}" font-weight="700" fill="#f9f5ec">${Ln(es(s,26))}</text>
  ${r&&r!==s?`<text x="50" y="178" font-family="Georgia, system-ui, serif" font-size="21" fill="rgba(244, 239, 230, 0.86)">${Ln(es(r,28))}</text>`:""}
  <text x="50" y="${r&&r!==s?212:182}" font-family="ui-monospace, Menlo, monospace" font-size="11.5" letter-spacing="1.4" fill="rgba(244, 239, 230, 0.68)">${Ln(u)}</text>

  <!-- Subtle Compass Rose Watermark -->
  <g transform="translate(88, 294)" opacity="0.45" stroke="#e5b869" fill="none">
    <circle r="24" stroke-width="1" />
    <circle r="16" stroke-width="0.7" stroke-dasharray="2 3" />
    <polygon points="0,-24 4,-4 0,-8 -4,-4" fill="#e5b869" />
    <polygon points="0,24 4,4 0,8 -4,4" fill="rgba(244, 239, 230, 0.6)" />
    <polygon points="24,0 4,4 8,0 4,-4" fill="rgba(244, 239, 230, 0.6)" />
    <polygon points="-24,0 -4,4 -8,0 -4,-4" fill="rgba(244, 239, 230, 0.6)" />
  </g>

  <!-- Natural Earth Country Polygon Silhouette -->
  ${d}

  <!-- Bottom Vintage Callout Badges -->
  <g transform="translate(48, 418)">
    <rect x="0" y="0" width="218" height="54" rx="10" fill="rgba(8, 16, 30, 0.78)" stroke="rgba(229, 184, 105, 0.34)" stroke-width="1" />
    <text x="14" y="20" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#e5b869">CAPITAL</text>
    <text x="14" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${Ln(g)}</text>

    <rect x="234" y="0" width="228" height="54" rx="10" fill="rgba(8, 16, 30, 0.78)" stroke="rgba(56, 217, 192, 0.32)" stroke-width="1" />
    <text x="248" y="20" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#38d9c0">WILDLIFE &amp; BIOME</text>
    <text x="248" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${Ln(_)}</text>

    <rect x="478" y="0" width="226" height="54" rx="10" fill="rgba(8, 16, 30, 0.78)" stroke="rgba(229, 184, 105, 0.34)" stroke-width="1" />
    <text x="492" y="20" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#e5b869">ICONIC WONDER</text>
    <text x="492" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${Ln(m)}</text>
  </g>
</svg>`;return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(f)}function Eg(i,e,t){let n=i?.name||"this nation",s=$n(i,["capital"],"its capital"),r=i?.subregion||i?.continent||"this region",a=dl(i),o=pi[a]?.label||"distinctive landscapes",l=$n(i,["wildlife.name","wildlife","nationalAnimal","animal"],"native wildlife"),c=$n(i,["cuisine.name","cuisine","dish","food"],"regional cuisine"),h=e[0]?.title||$n(i,["landmark.name","landmark"],n),u=i?.music?.scaleName||i?.scaleName||"traditional melodies",d=Array.isArray(i?.music?.instruments)?i.music.instruments:Array.isArray(i?.instruments)?i.instruments:[],p=typeof d[0]=="string"?d[0]:d[0]?.name||"regional instruments";if(t==="explorer")return[{label:"I. Wonder",caption:`Welcome to ${n}! Look closely at ${h} \u2014 one of the most unforgettable sights in ${r}.`},{label:"II. Nature",caption:`Across ${n}'s ${o.toLowerCase()}, keep watch for ${l} and savor flavors like ${c}!`},{label:"III. Atlas Map",caption:`From the capital of ${s}, listen as ${p} brings ${n}'s story to life.`}];if(t==="scholar"){let g=Number(i?.area||0),_=Number(i?.population||0),m=g>0&&_>0?Math.round(_/g):null,f=m?` with a population density of ~${m.toLocaleString()} people/km\xB2`:"";return[{label:"I. Heritage",caption:`${h} anchors the architectural and cultural landscape of ${n} within ${r}.`},{label:"II. Ecology",caption:`Biogeographically characterized by ${o.toLowerCase()}, ${n} sustains ${l} alongside enduring traditions such as ${c}.`},{label:"III. Cartography",caption:`Administered from ${s}${f}, its musical heritage centers on ${u} performed on ${p}.`}]}return[{label:"I. Landmark",caption:`Journey into ${n}: ${e[0]?.caption||`${h} stands as a defining emblem of ${r}.`}`},{label:"II. Landscape",caption:`Shaped by ${o.toLowerCase()}, the nation is home to ${l} and celebrated culinary traditions like ${c}.`},{label:"III. Cartography",caption:`Centered on ${s}, ${n}'s musical spirit resonates through ${p} and ${u}.`}]}var Xr=class{constructor({ethnoAudio:e=null}={}){this.ethnoAudio=e,this._timerId=null,this._rafId=null,this._playing=!1,this._elapsedMs=0,this._durationMs=18e3,this._lastTick=0,this._activeSlideIndex=0,this._slides=[],this._chapters=[],this._country=null,this._postcardUrl="",this._container=null,this._lightboxEl=null,this._keyHandler=null}stop(){this._playing=!1,this._timerId&&(clearInterval(this._timerId),this._timerId=null),this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._closeLightbox()}renderInto(e,t,n,s="navigator"){if(this.stop(),!e||!t)return;this._container=e,this._country=t,this._elapsedMs=0,this._activeSlideIndex=0;let r=dl(t),a=pi[r]||pi.temperate,o=wg(t,n);this._postcardUrl=o;let l=t.media?.photoFile||t.media?.photo?.file||a.photo||o,c=t.media?.photoTitle||t.media?.photo?.title||$n(t,["landmark.name","landmark"],t.name),h=t.media?.photoCaption||t.media?.photo?.caption||`Iconic cultural and natural landmark of ${t.name}`,u=t.media?.photoArtist||t.media?.photoCredit||t.media?.photo?.artist||"Wikimedia Commons / NASA",d=t.media?.photoLicense||t.media?.photo?.license||"Open License",p=t.media?.secondaryBiomePhoto||t.media?.biome?.file||a.photo||o,g=t.media?.biomeTitle||a.label,_=t.media?.biomeCaption||a.caption,m=t.media?.biomeCredit||t.media?.biomeArtist||"Wikimedia Commons \xB7 CC BY-SA";this._slides=[{id:"hero",shortLabel:"Landmark",badge:"LANDMARK PHOTO",src:l,title:c,caption:h,credit:`${u} \xB7 ${d}`,kbClass:"kb-pan-right"},{id:"biome",shortLabel:"Biome",badge:"REGIONAL BIOME",src:p,title:g,caption:_,credit:m,kbClass:"kb-zoom-in"},{id:"postcard",shortLabel:"Postcard",badge:"CARTOGRAPHIC POSTCARD",src:o,title:`${t.name} \u2014 Atlas Edition`,caption:`Vintage cartographic silhouette of ${t.name} featuring its Natural Earth border and capital locator.`,credit:"Living World Atlas \xB7 Natural Earth Vector Edition",kbClass:"kb-pan-left"}],this._chapters=Eg(t,this._slides,s),e.innerHTML="";let f=document.createElement("div");f.className="media-theater";let b=document.createElement("div");b.className="media-stage";let x=document.createElement("img");x.className="media-stage-img",x.alt=this._slides[0].title,x.decoding="async",x.src=this._slides[0].src,this._attachSafeFallback(x);let v=document.createElement("div");v.className="media-stage-badge",v.textContent=`1 / 3 \xB7 ${this._slides[0].badge}`;let A=document.createElement("button");A.type="button",A.className="media-zoom-btn",A.title="Expand photograph",A.setAttribute("aria-label","Expand photograph"),A.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',A.addEventListener("click",()=>this._openLightbox(this._activeSlideIndex));let T=document.createElement("div");T.className="filmstrip-subtitle-overlay",T.hidden=!0;let E=document.createElement("span");E.className="filmstrip-chapter-tag";let R=document.createElement("p");R.className="filmstrip-subtitle-text",T.append(E,R),b.append(x,v,A,T);let M=document.createElement("div");M.className="media-caption-bar";let y=document.createElement("div");y.className="media-caption-title";let L=document.createElement("div");L.className="media-caption-desc";let F=document.createElement("div");F.className="media-caption-credit",M.append(y,L,F);let I=document.createElement("div");I.className="media-thumbs-row";let P=this._slides.map((Re,We)=>{let Le=document.createElement("button");Le.type="button",Le.className="media-thumb-btn"+(We===0?" is-active":""),Le.dataset.slideIndex=String(We);let Je=document.createElement("img");Je.className="media-thumb-img",Je.alt=Re.shortLabel,Je.src=Re.src,this._attachSafeFallback(Je);let D=document.createElement("span");return D.className="media-thumb-label",D.textContent=Re.shortLabel,Le.append(Je,D),Le.addEventListener("click",()=>{this._playing&&(this._elapsedMs=We*(this._durationMs/this._slides.length),this._lastTick=performance.now()),this._selectSlide(We)}),I.appendChild(Le),Le}),q=document.createElement("div");q.className="filmstrip-card";let O=document.createElement("div");O.className="filmstrip-header";let J=document.createElement("div");J.className="filmstrip-meta";let V=document.createElement("span");V.className="filmstrip-eyebrow",V.textContent="ATLAS FILMSTRIP \xB7 18S SHOWCASE";let te=document.createElement("div");te.className="filmstrip-title",te.textContent=`Cultural Documentary: ${t.name}`,J.append(V,te);let re=document.createElement("div");re.className="filmstrip-controls";let ae=document.createElement("button");ae.type="button",ae.className="filmstrip-play-btn",ae.dataset.action="watch-showcase",ae.innerHTML='<span class="btn-icon">\u25B6</span><span>Watch Showcase</span>';let Ee=document.createElement("button");Ee.type="button",Ee.className="filmstrip-icon-btn",Ee.title="Replay Showcase",Ee.setAttribute("aria-label","Replay Showcase"),Ee.innerHTML="\u21BA",re.append(ae,Ee),O.append(J,re);let me=document.createElement("div");me.className="filmstrip-progress-wrap";let $=document.createElement("div");$.className="filmstrip-progress-track";let ee=document.createElement("div");ee.className="filmstrip-progress-fill",$.appendChild(ee);let he=document.createElement("div");he.className="filmstrip-footer";let ne=document.createElement("div");ne.className="filmstrip-chapters";let _e=this._chapters.map((Re,We)=>{let Le=document.createElement("span");return Le.className="filmstrip-chapter-pill"+(We===0?" is-current":""),Le.textContent=Re.label,ne.appendChild(Le),Le}),Ae=document.createElement("span");Ae.className="filmstrip-time",Ae.textContent="0:00 / 0:18",he.append(ne,Ae),me.append($,he),q.append(O,me),f.append(b,M,I,q),e.appendChild(f),this._els={img:x,badge:v,capTitle:y,capDesc:L,capCredit:F,thumbBtns:P,subtitleOverlay:T,chapterTag:E,subtitleText:R,playBtn:ae,progressFill:ee,chapterDots:_e,timeEl:Ae,stage:b},this._selectSlide(0),ae.addEventListener("click",()=>{this._playing?this._pauseFilmstrip():this._startFilmstrip(this._elapsedMs>=this._durationMs)}),Ee.addEventListener("click",()=>{this._startFilmstrip(!0)})}_attachSafeFallback(e){e.addEventListener("error",()=>{e.dataset.fallbackApplied!=="1"&&(e.dataset.fallbackApplied="1",this._postcardUrl&&(e.src=this._postcardUrl))})}_selectSlide(e){if(!this._els||!this._slides[e])return;this._activeSlideIndex=e;let t=this._slides[e],{img:n,badge:s,capTitle:r,capDesc:a,capCredit:o,thumbBtns:l,chapterDots:c,chapterTag:h,subtitleText:u}=this._els;n.dataset.fallbackApplied=t.id==="postcard"?"1":"0",n.src=t.src,n.alt=t.title,s.textContent=`${e+1} / ${this._slides.length} \xB7 ${t.badge}`,r.textContent=t.title,a.textContent=t.caption,o.textContent=t.credit,l.forEach((p,g)=>p.classList.toggle("is-active",g===e)),c.forEach((p,g)=>p.classList.toggle("is-current",g===e));let d=this._chapters[e];d&&(h.textContent=d.label,u.textContent=d.caption),n.classList.remove("kb-pan-right","kb-zoom-in","kb-pan-left"),this._playing&&(n.offsetWidth,n.classList.add(t.kbClass))}_startFilmstrip(e=!1){if(!this._els)return;e&&(this._elapsedMs=0),this._playing=!0,this._lastTick=performance.now();let{playBtn:t,subtitleOverlay:n,stage:s,img:r}=this._els;t.innerHTML='<span class="btn-icon">\u275A\u275A</span><span>Pause</span>',t.classList.add("is-playing"),s.classList.add("is-filmstrip-active"),n.hidden=!1;let a=Math.min(this._slides.length-1,Math.floor(this._elapsedMs/this._durationMs*this._slides.length));r.style.animationPlayState="",this._selectSlide(a),r.classList.add(this._slides[a].kbClass);try{this.ethnoAudio?.playTraditionalMelody?.(this._country)}catch{}let o=l=>{if(!this._playing)return;let c=Math.min(250,Math.max(0,l-this._lastTick));this._lastTick=l,this._elapsedMs=Math.min(this._durationMs,this._elapsedMs+c);let h=this._elapsedMs/this._durationMs*100;this._els.progressFill.style.width=`${h.toFixed(2)}%`;let u=Math.floor(this._elapsedMs/1e3);this._els.timeEl.textContent=`0:${String(u).padStart(2,"0")} / 0:18`;let d=Math.min(this._slides.length-1,Math.floor(this._elapsedMs/this._durationMs*this._slides.length));if(d!==this._activeSlideIndex&&this._selectSlide(d),this._elapsedMs>=this._durationMs){this._finishFilmstrip();return}this._rafId=requestAnimationFrame(o)};this._rafId=requestAnimationFrame(o)}_pauseFilmstrip(){this._playing=!1,this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._els&&(this._els.playBtn.innerHTML='<span class="btn-icon">\u25B6</span><span>Resume</span>',this._els.playBtn.classList.remove("is-playing"),this._els.img.style.animationPlayState="paused")}_finishFilmstrip(){this._playing=!1,this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._els&&(this._els.playBtn.innerHTML='<span class="btn-icon">\u21BA</span><span>Replay Showcase</span>',this._els.playBtn.classList.remove("is-playing"),this._els.stage.classList.remove("is-filmstrip-active"),this._els.img.classList.remove("kb-pan-right","kb-zoom-in","kb-pan-left"),this._els.img.style.animationPlayState="")}_openLightbox(e){this._closeLightbox();let t=e,n=document.createElement("div");n.className="atlas-lightbox-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true");let s=document.createElement("div");s.className="atlas-lightbox-card";let r=document.createElement("button");r.type="button",r.className="atlas-lightbox-close",r.setAttribute("aria-label","Close lightbox"),r.textContent="\xD7";let a=document.createElement("div");a.className="atlas-lightbox-img-wrap";let o=document.createElement("img");o.className="atlas-lightbox-img",this._attachSafeFallback(o),a.appendChild(o);let l=document.createElement("div");l.className="atlas-lightbox-footer";let c=document.createElement("div");c.className="atlas-lightbox-info";let h=document.createElement("div");h.className="atlas-lightbox-title";let u=document.createElement("div");u.className="atlas-lightbox-desc";let d=document.createElement("div");d.className="atlas-lightbox-credit",c.append(h,u,d);let p=document.createElement("div");p.className="atlas-lightbox-nav";let g=document.createElement("button");g.type="button",g.className="atlas-lightbox-nav-btn",g.setAttribute("aria-label","Previous slide"),g.textContent="\u2039";let _=document.createElement("button");_.type="button",_.className="atlas-lightbox-nav-btn",_.setAttribute("aria-label","Next slide"),_.textContent="\u203A",p.append(g,_),l.append(c,p),s.append(r,a,l),n.appendChild(s);let m=()=>{let f=this._slides[t];o.dataset.fallbackApplied=f.id==="postcard"?"1":"0",o.src=f.src,o.alt=f.title,h.textContent=`${f.title} (${t+1}/${this._slides.length})`,u.textContent=f.caption,d.textContent=f.credit};m(),g.addEventListener("click",()=>{t=(t-1+this._slides.length)%this._slides.length,m()}),_.addEventListener("click",()=>{t=(t+1)%this._slides.length,m()}),r.addEventListener("click",()=>this._closeLightbox()),n.addEventListener("click",f=>{f.target===n&&this._closeLightbox()}),this._keyHandler=f=>{f.key==="Escape"?this._closeLightbox():f.key==="ArrowLeft"?g.click():f.key==="ArrowRight"&&_.click()},window.addEventListener("keydown",this._keyHandler),document.body.appendChild(n),this._lightboxEl=n}_closeLightbox(){this._keyHandler&&(window.removeEventListener("keydown",this._keyHandler),this._keyHandler=null),this._lightboxEl&&(this._lightboxEl.remove(),this._lightboxEl=null)}};var Ag=typeof Intl<"u"&&typeof Intl.DisplayNames=="function"?new Intl.DisplayNames(["en"],{type:"region"}):null,Rh=typeof Intl<"u"?new Intl.NumberFormat("en-US"):null,Lh=["C4","D4","E4","G4","A4","C5","D5","E5"];function Rs(i){let e=Number(i);return Number.isFinite(e)?Rh?Rh.format(Math.round(e)):String(Math.round(e)):"\u2014"}function Nh(i){let e=Number(i);return!Number.isFinite(e)||e<=0?"\u2014":e>=1e9?`${(e/1e9).toFixed(2)}B`:e>=1e6?`${(e/1e6).toFixed(e>=1e8?1:2)}M`:e>=1e4?`${Math.round(e/1e3).toLocaleString("en-US")}K`:Rs(e)}function fl(i){let e=Number(i);return!Number.isFinite(e)||e<=0?"\u2014":e>=1e6?`${(e/1e6).toFixed(2)}M km\xB2`:`${Rs(e)} km\xB2`}function Ih(i,e=0){if(typeof i=="number"&&Number.isFinite(i))return i;if(typeof i=="string"){let t=i.trim(),n=Number(t);if(Number.isFinite(n))return n;let s=t.match(/([+-])(\d{1,2})(?::?(\d{2}))?/);if(s){let r=s[1]==="-"?-1:1,a=parseInt(s[2],10),o=s[3]?parseInt(s[3],10):0;return r*(a+o/60)}}return Number.isFinite(Number(e))?Math.round(Number(e)/15):0}function Dh(i){let e=i>=0?"+":"\u2212",t=Math.abs(i),n=Math.floor(t),s=Math.round((t-n)*60);return s>0?`UTC${e}${n}:${String(s).padStart(2,"0")}`:`UTC${e}${n}`}function Ph(i){let e=new Date,t=e.getTime()+e.getTimezoneOffset()*6e4,n=new Date(t+i*36e5),s=n.getHours(),r=n.getMinutes(),a=n.getSeconds(),o=s>=6&&s<19;return{timeStr:`${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}:${String(a).padStart(2,"0")}`,shortStr:`${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}`,isDay:o,utcLabel:Dh(i)}}function Uh(i){if(!i)return"\u2014";if(typeof i=="string")return i;if(Array.isArray(i))return i.map(Uh).filter(Boolean).slice(0,2).join(", ")||"\u2014";if(typeof i=="object"){let e=i.symbol?` (${i.symbol})`:"",t=i.code?` ${i.code}`:"";return`${i.name||i.code||"Local Currency"}${e||t}`.trim()}return String(i)}function Cs(i){return i?Array.isArray(i.capital)?i.capital[0]||"\u2014":i.capital||"\u2014":"\u2014"}function kh(i){let e=i?.biomeLabel||i?.biome||"Temperate";return String(e).replace(/[_-]+/g," ").replace(/\b\w/g,t=>t.toUpperCase())}function Cg(i,e){if(!i||!e)return null;let t=String(e).toUpperCase();return i[t]?i[t]:i.countries?.[t]?i.countries[t]:i.byIso2?.[t]?i.byIso2[t]:Array.isArray(i)?i.find(n=>String(n.iso2||"").toUpperCase()===t)||null:Array.isArray(i.countries)&&i.countries.find(n=>String(n.iso2||"").toUpperCase()===t)||null}function pl(i,e,t=""){let n=String(e||"").toUpperCase(),s=i?.[n]||i?.[n.toLowerCase()],r=typeof s=="string"?s:s?.svg||s?.dataUrl||"";if(r.trim().startsWith("<svg"))return r;if(r.startsWith("data:image/")){let o=String(t||n).replace(/"/g,"&quot;");return`<img src="${r}" alt="${o} flag" class="flag-img-inner" />`}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" rx="3" fill="#132540"/><rect x="2" y="2" width="56" height="36" rx="2" fill="none" stroke="#e5b869" stroke-opacity="0.55"/><text x="30" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#e5b869">${n||"\u2022\u2022"}</text></svg>`}function Rg(i){let e=i?.greeting||{},t=e.native||e.phrase||e.text||e.phraseNative||i?.greetingNative||`Hello from ${i?.name||""}`,n=e.phraseNative||"",s=e.romanized||e.pronunciation||e.phonetic||i?.greetingRomanized||"",r=e.english||e.translation||e.meaning||i?.greetingEnglish||"Hello / Welcome",a=e.languageName||e.language||(Array.isArray(i?.languages)?typeof i.languages[0]=="string"?i.languages[0]:i.languages[0]?.name:i?.language)||"Local Language",o=e.languageFamily||i?.languageFamily||e.family||"World Languages",l=e.langTag||e.bcp47||e.lang||i?.langCode||"en-US";return{native:t,phraseNative:n,romanized:s,english:r,language:a,family:o,bcp47:l}}function Lg(i,e){let t=typeof e?.getCountryInstruments=="function"?e.getCountryInstruments(i):typeof e?.getInstrumentsForCountry=="function"?e.getInstrumentsForCountry(i):null;return(Array.isArray(i?.instruments)&&i.instruments.length?i.instruments:Array.isArray(i?.music?.instruments)&&i.music.instruments.length?i.music.instruments:Array.isArray(t)&&t.length?t:["Acoustic Lute","Bamboo Flute","Frame Drum"]).slice(0,4).map((s,r)=>{if(typeof s=="string"){let l=typeof e?.getInstrumentMeta=="function"?e.getInstrumentMeta(s):null;return{index:r,id:l?.id||s.toLowerCase().replace(/[^a-z0-9]+/g,"_"),name:l?.name||s,family:l?.family||(r===0?"Chordophone":r===1?"Aerophone":"Percussion"),description:l?.shortDesc||l?.description||`Traditional ${i?.music?.region||i?.subregion||"regional"} instrument.`,scholarNote:l?.scholarNote||l?.acoustics||`Integral voice in the ${i?.music?.scaleName||"regional modal"} ensemble tradition.`}}let a=s.id||s.voiceType||s.voice||s.key||String(s.name||`inst_${r}`).toLowerCase().replace(/[^a-z0-9]+/g,"_"),o=typeof e?.getInstrumentMeta=="function"?e.getInstrumentMeta(a):null;return{index:r,id:a,name:s.name||o?.name||a,family:s.family||s.category||o?.family||"Traditional",description:s.shortDesc||s.description||s.summary||o?.shortDesc||o?.description||`Characteristic sound of ${i?.name||"the region"}.`,scholarNote:s.scholarNote||s.ethnomusicology||s.acoustics||o?.scholarNote||""}})}function Ig(i){let e=i?.scaleId||i?.scale||i?.music?.scaleId||i?.music?.scale;if(e&&xt?.[e])return e;let t=String(i?.subregion||i?.region||i?.continent||"").toLowerCase();return t.includes("south asia")||t.includes("india")?"raga_yaman":t.includes("middle east")||t.includes("west asia")||t.includes("north africa")?"maqam_hijaz":t.includes("east asia")?"chinese_pentatonic":t.includes("south-eastern asia")||t.includes("southeast asia")?"pelog":t.includes("west africa")?"west_african_penta":t.includes("africa")?"mbira_hexatonic":t.includes("northern europe")?"nordic_lydian":t.includes("eastern europe")||t.includes("balkan")?"balkan_aksak":t.includes("southern europe")?"iberian_phrygian":t.includes("europe")?"celtic_dorian":t.includes("caribbean")||t.includes("central america")?"caribbean_major":t.includes("south america")?"andean_minor":t.includes("north america")?"appalachian_mixolydian":t.includes("oceania")||t.includes("pacific")?"polynesian_major":"chinese_pentatonic"}function Pg(i,e){let t=Ig(i),n=xt?.[t]||null,s=typeof e?.getScaleNotes=="function"?e.getScaleNotes(t):null,r=i?.music?.scaleName||i?.scaleName||n?.name||`${i?.music?.region||i?.subregion||"Regional"} Modal Scale`,a=Array.isArray(s)&&s.length?s:Array.isArray(n?.labels)&&n.labels.length?n.labels.map((p,g)=>({label:p,degree:n.degrees?.[g]||String(g+1),cents:n.cents?.[g]??0})):Lh.map((p,g)=>({label:p,degree:String(g+1),cents:0})),o=[];for(let p=0;p<8;p++){let g=a[p%a.length];typeof g=="string"?o.push({label:g,degree:String(p+1),cents:0}):o.push({label:g?.label||g?.note||Lh[p],degree:g?.degree||String(p+1),cents:g?.cents??0})}let l=Array.isArray(n?.cents)?n.cents.slice(0,8).map(p=>`${p}\xA2`).join(" \xB7 "):"",c=i?.music?.intervals||l,h=i?.music?.description||i?.music?.ethnomusicology||n?.description||`Explore the signature melodic intervals and rhythmic phrasing of ${i?.name||"this region"}.`,u=i?.music?.scholarNote||i?.scholar?.music||(c?`Tuning intervals: ${c}${n?.origin?` (${n.origin})`:""}.`:`Modal organization draws from historic ${i?.music?.region||i?.continent||"regional"} tonal systems.`),d=i?.music?.region||i?.musicRegion||n?.origin||i?.subregion||i?.continent||"World Music";return{scaleId:t,name:r,notes:o,intervals:c,description:h,scholarNote:u,region:d}}function dt(i){return i?typeof i=="string"?i.trim():Array.isArray(i)?i.map(dt).filter(Boolean).join(" \xB7 "):typeof i=="object"?[i.name||i.title,i.description||i.summary||i.detail].filter(Boolean).join(" \u2014 "):String(i):""}function Ng(i,e){let t=i?.name||"This nation",n=Cs(i),s=i?.subregion||i?.continent||"the world",r=Number(i?.area||0),a=Number(i?.population||0),o=r>0&&a>0?Math.round(a/r):null,l=i?.wonder||i?.wonders||{},c=i?.[e]||i?.tiers?.[e]||i?.content?.[e]||{},h=typeof c=="string"?c:c.summary||c.narrative||c.overview||c.intro||"",u=dt(l.explorerFact||i?.didYouKnow||i?.funFact||l.didYouKnow||i?.explorer?.funFact||c?.funFact),d=dt(l.navigatorSummary||h||i?.summary),p=dt(l.scholarNote||i?.scholar?.summary||h),g=dt(l.flagStory||i?.flagStory||i?.explorer?.flagStory||c?.flagStory),_=u,m=dt(l.landmark||i?.landmark||i?.media?.photoCaption),f=dt(l.contribution||i?.history||i?.navigator?.history||i?.scholar?.history||c?.history),b=dt(i?.biomeLabel?`${i.biomeLabel} across ${s}`:i?.geography||i?.tectonics||c?.geography),x=dt(i?.geopolitics||i?.scholar?.geopolitics||i?.scholar?.demographics||c?.geopolitics),v=dt(l.unesco||i?.unesco||i?.scholar?.unesco);if(e==="explorer")return{editionLabel:"Explorer Edition",lead:u||h||i?.summary||`Welcome to ${t} in ${s}! Its capital city is ${n}, and it is full of amazing music, wildlife, and stories waiting to be discovered.`,highlights:[g?{label:"Flag Story",text:g}:null,l.animal?{label:"Amazing Wildlife",text:dt(l.animal)}:null,l.dish?{label:"Signature Dish",text:dt(l.dish)}:null,m?{label:"Must-See Sight",text:m}:null].filter(Boolean)};if(e==="scholar"){let A=`${Math.abs(Number(i?.lat||0)).toFixed(2)}\xB0${Number(i?.lat||0)>=0?"N":"S"}, ${Math.abs(Number(i?.lon??i?.lng??0)).toFixed(2)}\xB0${Number(i?.lon??i?.lng??0)>=0?"E":"W"}`,T=o?`Population of ${Nh(a)} distributed across ${fl(r)} (~${Rs(o)} inhabitants/km\xB2), centered on ${A}.`:`Situated in ${s} at ${A}, administered from ${n}.`;return{editionLabel:"Scholar Monograph",lead:p||d||`${t} (${i?.officialName||t}) occupies a distinctive physical and cultural position within ${s}.`,highlights:[{label:"Demographics & Spatial Profile",text:x||T},f?{label:"Cultural Legacy & Innovations",text:f}:null,v?{label:"UNESCO Heritage & Recognition",text:v}:null].filter(Boolean)}}return{editionLabel:"Navigator Edition",lead:d||`${t} is a vibrant nation in ${s}, with ${n} as its capital and a rich tapestry of geography, language, and living cultural traditions.`,highlights:[m?{label:"Iconic Landmark",text:m}:null,l.festival?{label:"Signature Festival",text:dt(l.festival)}:null,g?{label:"Flag Symbolism",text:g}:null].filter(Boolean)}}function Dg(i,e){let t=i?.wonder||i?.wonders||{},n=dt(t.animal||t.wildlife||i?.wildlife||i?.nationalAnimal||i?.animal),s=dt(t.dish||t.cuisine||i?.cuisine||i?.dish||i?.food),r=dt(t.landmark||i?.landmark||i?.media?.photoTitle),a=dt(t.festival||i?.festival||i?.celebration),o=dt(t.contribution||i?.contribution||i?.invention||i?.culturalContribution),l=dt(t.unesco||i?.unesco),c=dt(t.flagStory||i?.flagStory),h=dt(t.explorerFact||t.didYouKnow||i?.didYouKnow||i?.funFact);return[{icon:"\u{1F43E}",accent:"teal",label:e==="explorer"?"Amazing Animal":"National Wildlife",value:n||`Native fauna adapted to ${kh(i).toLowerCase()} habitats.`},{icon:"\u{1F372}",accent:"gold",label:e==="explorer"?"Yummy Dish":"Signature Cuisine",value:s||`Beloved regional culinary traditions of ${i?.name||"the nation"}.`},{icon:"\u{1F3DB}",accent:"gold",label:"Iconic Landmark",value:r||`Historic architecture and natural landscapes of ${i?.name||"the nation"}.`},{icon:"\u{1F389}",accent:"coral",label:"Living Festival",value:a||`Seasonal music, dance, and community celebrations across ${i?.subregion||"the region"}.`},{icon:"\u2726",accent:"teal",label:"Cultural Gift",value:o||"Enduring contributions to art, craftsmanship, storytelling, and world heritage."},{icon:"\u{1F310}",accent:"gold",label:"UNESCO Heritage",value:l||`Celebrated sites of universal cultural and natural value in ${i?.name||"the nation"}.`},{icon:"\u2691",accent:"coral",label:"Flag Story",value:c||`Colors and emblems representing the history, land, and aspirations of ${i?.name||"the nation"}.`},{icon:"\u{1F4A1}",accent:"teal",label:e==="scholar"?"Notable Distinction":"Did You Know?",value:h||`${i?.name||"This nation"} spans ${fl(i?.area)} in ${i?.subregion||i?.continent||"its region"}.`}]}var Yr=class{constructor(e,{flagsMap:t={},geoData:n=null,ethnoAudio:s=null,speechEngine:r=null,countries:a=null,onSelectNeighbor:o=null,onClose:l=null,onStampClick:c=null,onExpandedChange:h=null}={}){this.rootEl=e,this.flagsMap=t||{},this.geoData=n,this.ethnoAudio=s,this.speechEngine=r,this.onSelectNeighbor=o,this.onClose=l,this.onStampClick=c,this.onExpandedChange=h,this.mediaTheater=new Xr({ethnoAudio:s}),this._country=null,this._depthTier="navigator",this._activeTab="overview",this._prevCountry=null,this._distanceKm=null,this._isVisited=!1,this._open=!1,this._expanded=!1,this._melodyPlaying=!1,this._speechActive=!1,this._selectedInstrumentId=null,this._instruments=[],this._scaleInfo=null,this._padEnergy=0,this._clockTimer=null,this._speechTimer=null,this._vizRaf=null,this._vizCanvas=null,this._vizCtx=null,this._freqBuf=new Uint8Array(64),this._melodyStopTimeout=null,this._byIso2=new Map,this._byIso3=new Map,this._allCountries=[],this._indexCountries(a,n),this._onKeyDown=this._handleKeyDown.bind(this),window.addEventListener("keydown",this._onKeyDown),this._initShell()}_indexCountries(e,t){if(Array.isArray(e)){this._allCountries=e;for(let n of e)n?.iso2&&this._byIso2.set(String(n.iso2).toUpperCase(),n),n?.iso3&&this._byIso3.set(String(n.iso3).toUpperCase(),n)}else if(e&&typeof e=="object")for(let[n,s]of Object.entries(e)){if(!s)continue;let r=String(s.iso2||n).toUpperCase();this._byIso2.set(r,s),s.iso3&&this._byIso3.set(String(s.iso3).toUpperCase(),s),this._allCountries.push(s)}if(t&&typeof t=="object"){let n=Array.isArray(t)?t:Array.isArray(t.countries)?t.countries:Object.values(t.countries||t.byIso2||t);for(let s of n){if(!s||typeof s!="object")continue;let r=s.iso2?String(s.iso2).toUpperCase():"",a=s.iso3?String(s.iso3).toUpperCase():"";r&&!this._byIso2.has(r)&&this._byIso2.set(r,s),a&&r&&!this._byIso3.has(a)&&this._byIso3.set(a,{...s,iso2:r})}}}_resolveNeighbor(e){let t=String(e||"").toUpperCase().trim();if(!t)return null;if(this._byIso2.has(t)){let n=this._byIso2.get(t);return{iso2:t,name:n.name||this._displayRegionName(t)}}if(this._byIso3.has(t)){let n=this._byIso3.get(t),s=String(n.iso2||"").toUpperCase();if(s)return{iso2:s,name:n.name||this._displayRegionName(s)}}return t.length===2?{iso2:t,name:this._displayRegionName(t)}:null}_displayRegionName(e){try{return Ag?.of(e)||e}catch{return e}}_findRegionalOceanHops(e){if(!e||!this._allCountries.length)return[];let t=Number(e.lat),n=Number(e.lon??e.lng);if(!Number.isFinite(t)||!Number.isFinite(n))return[];let s=String(e.iso2||"").toUpperCase();return this._allCountries.filter(r=>r&&String(r.iso2||"").toUpperCase()!==s&&Number.isFinite(Number(r.lat))).map(r=>{let a=Number(r.lat)-t,o=Number(r.lon??r.lng??0)-n;return o>180&&(o-=360),o<-180&&(o+=360),{c:r,d2:a*a+o*o}}).sort((r,a)=>r.d2-a.d2).slice(0,4).map(r=>({iso2:String(r.c.iso2).toUpperCase(),name:r.c.name||r.c.iso2}))}_initShell(){this.rootEl&&(this.rootEl.classList.add("dossier-drawer"),this.rootEl.setAttribute("aria-hidden","true"))}isOpen(){return this._open}getLayoutOffsets(){if(!this._open)return{dxPx:0,dyPx:0};let e=typeof window<"u"?window.innerWidth:1440,t=typeof window<"u"?window.innerHeight:900;if(e<=860){let n=this._expanded?.72:.47;return{dxPx:0,dyPx:Math.round(t*n*.45)}}return e<=1100?{dxPx:186,dyPx:-14}:{dxPx:212,dyPx:-14}}open(e,{depthTier:t="navigator",prevCountry:n=null,distanceKm:s=null,isVisited:r=!1}={}){if(!e||!this.rootEl)return;let a=this._country?.iso2!==e.iso2;this._stopTimersAndAudio(a),this._country=e,this._depthTier=t||this._depthTier||"navigator",this._prevCountry=n,this._distanceKm=s,this._isVisited=!!r,this._open=!0,a&&(this._selectedInstrumentId=null),this._renderAll(),this.rootEl.classList.add("is-open"),this.rootEl.classList.toggle("is-expanded",this._expanded),this.rootEl.setAttribute("aria-hidden","false"),document.body.classList.add("dossier-open"),document.body.classList.toggle("dossier-expanded",this._expanded)}setVisited(e){this._isVisited=!!e;let t=this.rootEl?.querySelector('[data-action="open-stamp"]');t&&(t.classList.toggle("is-stamped",this._isVisited),t.innerHTML=this._isVisited?'<span class="stamp-dot">\u2713</span><span>Stamped</span>':'<span class="stamp-dot">\u2726</span><span>Passport</span>')}setDepthTier(e){if(!(!e||e===this._depthTier)&&(this._depthTier=e,this._open&&this._country)){let t=this._activeTab;this._renderAll(),this.setActiveTab(t)}}setActiveTab(e){if(!["overview","music","media","wonders"].includes(e)||(this._activeTab=e,!this.rootEl))return;this.rootEl.querySelectorAll("[data-dossier-tab]").forEach(r=>{let a=r.dataset.dossierTab===e;r.classList.toggle("is-active",a),r.setAttribute("aria-selected",a?"true":"false")}),this.rootEl.querySelectorAll("[data-dossier-panel]").forEach(r=>{let a=r.dataset.dossierPanel===e;r.hidden=!a}),e!=="media"&&this.mediaTheater.stop(),e==="music"?this._startVisualizerLoop():this._stopVisualizerLoop()}close(){this._closeInternal(!1)}_closeInternal(e){this._stopTimersAndAudio(!0),this._open=!1,this._expanded=!1,this.rootEl&&(this.rootEl.classList.remove("is-open","is-expanded"),this.rootEl.setAttribute("aria-hidden","true")),document.body.classList.remove("dossier-open","dossier-expanded"),e&&this.onClose?.()}_stopTimersAndAudio(e=!0){if(this._clockTimer&&(clearInterval(this._clockTimer),this._clockTimer=null),this._speechTimer&&(clearInterval(this._speechTimer),this._speechTimer=null),this._melodyStopTimeout&&(clearTimeout(this._melodyStopTimeout),this._melodyStopTimeout=null),this._stopVisualizerLoop(),this.mediaTheater.stop(),e){this._melodyPlaying=!1,this._speechActive=!1;try{this.ethnoAudio?.stop?.(),this.ethnoAudio?.stopMelody?.()}catch{}try{this.speechEngine?.stop?.()}catch{}}}_renderAll(){let e=this._country;if(!e||!this.rootEl)return;let t=Cg(this.geoData,e.iso2),n=Rg(e),s=Lg(e,this.ethnoAudio),r=Pg(e,this.ethnoAudio);this._instruments=s,this._scaleInfo=r,(!this._selectedInstrumentId||!s.some(f=>f.id===this._selectedInstrumentId))&&(this._selectedInstrumentId=s[0]?.id||null);let a=Ih(e.utcOffset,e.lon??e.lng),o=Ph(a),l=e.nativeName||e.endonym||"",c=Cs(e),h=e.subregion||e.continent||e.region||"World",u=e.continent||e.region||"",d=u&&h!==u?`${u} \xB7 ${h}`:h,p=this._prevCountry&&this._prevCountry.iso2!==e.iso2&&Number.isFinite(Number(this._distanceKm)),g=this._prevCountry?Cs(this._prevCountry)!=="\u2014"?Cs(this._prevCountry):this._prevCountry.name:"",_=p?`<span class="dossier-distance-pill">\u2708 ${Rs(this._distanceKm)} km from ${this._escapeHtml(g)}</span>`:"",m=pl(this.flagsMap,e.iso2,e.name);this.rootEl.innerHTML=`
      <div class="dossier-sheet-handle" aria-hidden="true"><span></span></div>

      <header class="dossier-header">
        <div class="dossier-hero-top">
          <div class="dossier-flag-crest" title="${this._escapeHtml(e.name)} Flag">
            ${m}
            <div class="dossier-flag-sheen" aria-hidden="true"></div>
          </div>

          <div class="dossier-title-block">
            <div class="dossier-region-eyebrow">${this._escapeHtml(d)}</div>
            <h2 class="dossier-title">${this._escapeHtml(e.name)}</h2>
            ${l&&l!==e.name?`<div class="dossier-endonym">${this._escapeHtml(l)}</div>`:""}
          </div>

          <div class="dossier-header-controls">
            <button type="button" class="dossier-icon-btn dossier-expand-btn" data-action="toggle-expand" aria-label="${this._expanded?"Compact panel":"Expand panel"}" title="${this._expanded?"Compact":"Expand"}">
              ${this._expanded?"\u2304":"\u2303"}
            </button>
            <button type="button" class="dossier-icon-btn dossier-close-btn" data-action="close-dossier" aria-label="Close country dossier" title="Close">
              \xD7
            </button>
          </div>
        </div>

        <div class="dossier-hero-meta">
          <span class="dossier-meta-chip">
            <span class="meta-icon">\u2605</span>
            <span>${this._escapeHtml(c)}</span>
          </span>
          <span class="dossier-meta-chip dossier-live-clock" data-role="live-clock">
            <span class="clock-sky-icon">${o.isDay?"\u2600":"\u263E"}</span>
            <span class="clock-digits">${o.timeStr}</span>
            <span class="clock-utc">${o.utcLabel}</span>
          </span>
          ${_}
          <button type="button" class="dossier-stamp-pill ${this._isVisited?"is-stamped":""}" data-action="open-stamp" title="Open World Passport">
            <span class="stamp-dot">${this._isVisited?"\u2713":"\u2726"}</span>
            <span>${this._isVisited?"Stamped":"Passport"}</span>
          </button>
        </div>

        <div class="dossier-quick-actions">
          <button type="button" class="dossier-action-btn is-language" data-action="hear-language">
            <span class="action-icon" aria-hidden="true">\u{1F50A}</span>
            <span class="action-text">
              <span class="action-title">Hear Language</span>
              <span class="action-sub">${this._escapeHtml(n.romanized||n.native)}</span>
            </span>
            <span class="mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
          <button type="button" class="dossier-action-btn is-music" data-action="play-melody">
            <span class="action-icon" aria-hidden="true">\u{1F3B5}</span>
            <span class="action-text">
              <span class="action-title" data-role="melody-btn-label">Play Music</span>
              <span class="action-sub">${this._escapeHtml(s[0]?.name||r.name)}</span>
            </span>
            <span class="mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
        </div>

        <nav class="dossier-tabs" role="tablist" aria-label="Dossier sections">
          <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="overview">Overview</button>
          <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="music">Music</button>
          <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="media">Gallery</button>
          <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="wonders">Wonders</button>
        </nav>
      </header>

      <div class="dossier-scroll-body">
        <section class="dossier-panel" data-dossier-panel="overview"></section>
        <section class="dossier-panel" data-dossier-panel="music" hidden></section>
        <section class="dossier-panel" data-dossier-panel="media" hidden></section>
        <section class="dossier-panel" data-dossier-panel="wonders" hidden></section>
      </div>
    `,this._renderOverviewPanel(this.rootEl.querySelector('[data-dossier-panel="overview"]'),e,n,o),this._renderMusicPanel(this.rootEl.querySelector('[data-dossier-panel="music"]'),e,s,r),this.mediaTheater.renderInto(this.rootEl.querySelector('[data-dossier-panel="media"]'),e,t,this._depthTier),this._renderWondersPanel(this.rootEl.querySelector('[data-dossier-panel="wonders"]'),e,n),this._bindHeaderEvents(e),this._startClock(a),this.setActiveTab(this._activeTab)}_renderOverviewPanel(e,t,n,s){if(!e)return;let r=String(n.native||"").split(/\s+/).filter(Boolean),a=r.length>0?r.map((p,g)=>`<span class="karaoke-word" data-word-idx="${g}">${this._escapeHtml(p)}</span>`).join(" "):`<span class="karaoke-word" data-word-idx="0">${this._escapeHtml(n.native)}</span>`,o=Ng(t,this._depthTier),c=(Array.isArray(t.borders)?t.borders:[]).map(p=>this._resolveNeighbor(p)).filter(p=>p&&p.iso2!==String(t.iso2||"").toUpperCase()),h=c.length===0,u=h?this._findRegionalOceanHops(t):[],d=h?`
        <div class="island-badge">
          <span class="island-icon">\u{1F30A}</span>
          <span>Island Nation \u2014 Surrounded by Ocean</span>
        </div>
        ${u.length?`
          <div class="ocean-hops-label">Nearby Regional Hops</div>
          <div class="neighbor-chips">
            ${u.map(p=>`
              <button type="button" class="neighbor-chip is-ocean-hop" data-neighbor-iso2="${this._escapeHtml(p.iso2)}">
                <span class="neighbor-flag">${pl(this.flagsMap,p.iso2,p.name)}</span>
                <span class="neighbor-name">${this._escapeHtml(p.name)}</span>
              </button>
            `).join("")}
          </div>
        `:""}
      `:`
        <div class="neighbor-chips">
          ${c.map(p=>`
            <button type="button" class="neighbor-chip" data-neighbor-iso2="${this._escapeHtml(p.iso2)}">
              <span class="neighbor-flag">${pl(this.flagsMap,p.iso2,p.name)}</span>
              <span class="neighbor-name">${this._escapeHtml(p.name)}</span>
            </button>
          `).join("")}
        </div>
      `;e.innerHTML=`
      <!-- Spoken Greeting Card -->
      <article class="dossier-card greeting-card">
        <div class="card-header-row">
          <span class="card-eyebrow">SPOKEN GREETING \xB7 ${this._escapeHtml(n.language.toUpperCase())}</span>
          <span class="family-pill">${this._escapeHtml(n.family)}</span>
        </div>
        <div class="greeting-native" data-role="greeting-karaoke">${a}</div>
        ${n.romanized?`<div class="greeting-romanized">${this._escapeHtml(n.romanized)}</div>`:""}
        <div class="greeting-english">\u201C${this._escapeHtml(n.english)}\u201D</div>

        <div class="speech-wave" data-role="speech-wave" aria-hidden="true">
          ${Array.from({length:14},(p,g)=>`<span style="--bar-i:${g}"></span>`).join("")}
        </div>

        <div class="greeting-controls">
          <button type="button" class="card-pill-btn is-primary" data-action="hear-language-card">
            <span>\u{1F50A}</span><span>Hear Native</span>
          </button>
          <button type="button" class="card-pill-btn" data-action="hear-language-slow">
            <span>\u{1F422}</span><span>Slow Pronunciation</span>
          </button>
        </div>
      </article>

      <!-- Key Atlas Stats Grid -->
      <div class="atlas-stats-grid">
        <div class="atlas-stat-tile">
          <span class="stat-label">Capital</span>
          <span class="stat-value">${this._escapeHtml(Cs(t))}</span>
        </div>
        <div class="atlas-stat-tile">
          <span class="stat-label">Population</span>
          <span class="stat-value">${this._escapeHtml(Nh(t.population))}</span>
        </div>
        <div class="atlas-stat-tile">
          <span class="stat-label">Area</span>
          <span class="stat-value">${this._escapeHtml(fl(t.area))}</span>
        </div>
        <div class="atlas-stat-tile">
          <span class="stat-label">Currency</span>
          <span class="stat-value">${this._escapeHtml(Uh(t.currency||t.currencies))}</span>
        </div>
        <div class="atlas-stat-tile">
          <span class="stat-label">Biome</span>
          <span class="stat-value">${this._escapeHtml(kh(t))}</span>
        </div>
        <div class="atlas-stat-tile">
          <span class="stat-label">Local Time</span>
          <span class="stat-value" data-role="stat-local-time">${s.shortStr} ${s.utcLabel}</span>
        </div>
      </div>

      <!-- Depth-Adapted Narrative Card -->
      <article class="dossier-card narrative-card">
        <div class="card-header-row">
          <span class="card-eyebrow">ATLAS FIELD NOTES</span>
          <span class="tier-badge tier-${this._escapeHtml(this._depthTier)}">${this._escapeHtml(o.editionLabel)}</span>
        </div>
        <p class="narrative-lead">${this._escapeHtml(o.lead)}</p>
        ${o.highlights.length?`
          <div class="narrative-highlights">
            ${o.highlights.map(p=>`
              <div class="narrative-highlight-item">
                <div class="highlight-label">${this._escapeHtml(p.label)}</div>
                <p class="highlight-text">${this._escapeHtml(p.text)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      </article>

      <!-- Bordering Neighbors -->
      <article class="dossier-card neighbors-card">
        <div class="card-header-row">
          <span class="card-eyebrow">HOP ACROSS BORDERS</span>
          <span class="card-count-badge">${h?"Island":`${c.length} border${c.length===1?"":"s"}`}</span>
        </div>
        ${d}
      </article>
    `,e.querySelector('[data-action="hear-language-card"]')?.addEventListener("click",()=>{this._triggerSpeech(!1)}),e.querySelector('[data-action="hear-language-slow"]')?.addEventListener("click",()=>{this._triggerSpeech(!0)}),e.querySelectorAll("[data-neighbor-iso2]").forEach(p=>{p.addEventListener("click",()=>{let g=p.dataset.neighborIso2;g&&this.onSelectNeighbor?.(g)})})}_renderMusicPanel(e,t,n,s){if(!e)return;let r=n.find(a=>a.id===this._selectedInstrumentId)||n[0];e.innerHTML=`
      <!-- Scale & Ethnomusicology Card -->
      <article class="dossier-card music-scale-card">
        <div class="card-header-row">
          <span class="card-eyebrow">ETHNOMUSICOLOGY \xB7 ${this._escapeHtml(s.region.toUpperCase())}</span>
          <span class="family-pill is-gold">${this._escapeHtml(s.name)}</span>
        </div>
        <p class="music-desc">${this._escapeHtml(s.description)}</p>
        ${this._depthTier==="scholar"||s.intervals?`
          <div class="scholar-music-note">
            <span class="scholar-note-tag">Tuning &amp; Form</span>
            <span>${this._escapeHtml(s.scholarNote)}</span>
          </div>
        `:""}
      </article>

      <!-- Traditional Instruments Selector -->
      <article class="dossier-card instruments-card">
        <div class="card-header-row">
          <span class="card-eyebrow">TRADITIONAL INSTRUMENTS</span>
          <span class="card-hint-text">Tap to switch voice</span>
        </div>
        <div class="instrument-grid">
          ${n.map(a=>`
            <button type="button" class="instrument-card ${a.id===r?.id?"is-selected":""}" data-instrument-id="${this._escapeHtml(a.id)}">
              <div class="instrument-card-top">
                <span class="instrument-name">${this._escapeHtml(a.name)}</span>
                <span class="instrument-family">${this._escapeHtml(a.family)}</span>
              </div>
              <p class="instrument-desc">${this._escapeHtml(a.description)}</p>
              ${this._depthTier==="scholar"&&a.scholarNote?`<p class="instrument-scholar">${this._escapeHtml(a.scholarNote)}</p>`:""}
            </button>
          `).join("")}
        </div>
      </article>

      <!-- Live Visualizer & Playable 8-Pad Scale Studio -->
      <article class="dossier-card studio-card">
        <div class="card-header-row">
          <span class="card-eyebrow">PLAYABLE INSTRUMENT STUDIO</span>
          <span class="studio-voice-label" data-role="active-voice-label">${this._escapeHtml(r?.name||"Ensemble")}</span>
        </div>

        <div class="audio-viz-wrap">
          <canvas class="audio-viz" width="360" height="84" aria-label="Live audio spectrum visualizer"></canvas>
        </div>

        <div class="studio-transport">
          <button type="button" class="studio-melody-btn ${this._melodyPlaying?"is-playing":""}" data-action="studio-play-melody">
            <span class="transport-icon">${this._melodyPlaying?"\u23F9":"\u25B6"}</span>
            <span data-role="studio-melody-label">${this._melodyPlaying?"Stop Traditional Melody":"Play Traditional Melody"}</span>
          </button>
        </div>

        <div class="scale-pads-header">
          <span>Tap pads or press keys <strong>1\u20138</strong></span>
          <span>${this._escapeHtml(s.name)}</span>
        </div>

        <div class="scale-pads-grid">
          ${s.notes.map((a,o)=>`
            <button type="button" class="scale-pad-btn" data-pad-index="${o}" aria-label="Play note ${o+1}: ${this._escapeHtml(a.label)}">
              <span class="pad-key">${o+1}</span>
              <span class="pad-note">${this._escapeHtml(a.label)}</span>
              <span class="pad-degree">${this._escapeHtml(a.degree)}</span>
            </button>
          `).join("")}
        </div>
      </article>
    `,this._vizCanvas=e.querySelector(".audio-viz"),this._vizCtx=this._vizCanvas?this._vizCanvas.getContext("2d"):null,e.querySelectorAll(".instrument-card").forEach(a=>{a.addEventListener("click",()=>{let o=a.dataset.instrumentId;this._selectedInstrumentId=o,e.querySelectorAll(".instrument-card").forEach(h=>{h.classList.toggle("is-selected",h.dataset.instrumentId===o)});let l=n.find(h=>h.id===o),c=e.querySelector('[data-role="active-voice-label"]');c&&l&&(c.textContent=l.name);try{this.ethnoAudio?.setInstrument?.(o)}catch{}this._playPad(0)})}),e.querySelector('[data-action="studio-play-melody"]')?.addEventListener("click",()=>{this._toggleMelody()}),e.querySelectorAll(".scale-pad-btn").forEach(a=>{let o=Number(a.dataset.padIndex||0);a.addEventListener("click",()=>{this._playPad(o,a)})}),this._activeTab==="music"&&this._startVisualizerLoop()}_renderWondersPanel(e,t,n){if(!e)return;let s=Dg(t,this._depthTier),r=Number(t.area||0),a=Number(t.population||0),o=r>0&&a>0?`${Rs(a/r)} / km\xB2`:"\u2014",l=Number(t.lat),c=Number(t.lon??t.lng),h=Number.isFinite(l)&&Number.isFinite(c)?`${Math.abs(l).toFixed(3)}\xB0 ${l>=0?"N":"S"}, ${Math.abs(c).toFixed(3)}\xB0 ${c>=0?"E":"W"}`:"\u2014";e.innerHTML=`
      <div class="wonders-grid tier-${this._escapeHtml(this._depthTier)}">
        ${s.map(u=>`
          <article class="wonder-card accent-${u.accent}">
            <div class="wonder-card-head">
              <span class="wonder-icon" aria-hidden="true">${u.icon}</span>
              <span class="wonder-label">${this._escapeHtml(u.label)}</span>
            </div>
            <p class="wonder-value">${this._escapeHtml(u.value)}</p>
          </article>
        `).join("")}
      </div>

      ${this._depthTier==="scholar"?`
        <article class="dossier-card scholar-datasheet">
          <div class="card-header-row">
            <span class="card-eyebrow">SCHOLAR CARTOGRAPHIC DATA SHEET</span>
            <span class="family-pill is-gold">ISO ${this._escapeHtml(t.iso2||"\u2014")} / ${this._escapeHtml(t.iso3||"\u2014")}</span>
          </div>
          <dl class="datasheet-grid">
            <div><dt>Official Name</dt><dd>${this._escapeHtml(t.officialName||t.name)}</dd></div>
            <div><dt>Coordinates</dt><dd>${this._escapeHtml(h)}</dd></div>
            <div><dt>Population Density</dt><dd>${this._escapeHtml(o)}</dd></div>
            <div><dt>Language Family</dt><dd>${this._escapeHtml(n.family)}</dd></div>
            <div><dt>Subregion</dt><dd>${this._escapeHtml(t.subregion||t.continent||"\u2014")}</dd></div>
            <div><dt>Time Zone</dt><dd>${this._escapeHtml(Dh(Ih(t.utcOffset,c)))}</dd></div>
          </dl>
        </article>
      `:""}
    `}_bindHeaderEvents(e){this.rootEl&&(this.rootEl.querySelector('[data-action="close-dossier"]')?.addEventListener("click",()=>{this._closeInternal(!0)}),this.rootEl.querySelector('[data-action="toggle-expand"]')?.addEventListener("click",()=>{this._expanded=!this._expanded,this.rootEl.classList.toggle("is-expanded",this._expanded),document.body.classList.toggle("dossier-expanded",this._expanded);let t=this.rootEl.querySelector('[data-action="toggle-expand"]');t&&(t.textContent=this._expanded?"\u2304":"\u2303",t.setAttribute("aria-label",this._expanded?"Compact panel":"Expand panel")),this.onExpandedChange?.(this._expanded)}),this.rootEl.querySelector('[data-action="open-stamp"]')?.addEventListener("click",()=>{this.onStampClick?.(e)}),this.rootEl.querySelector('[data-action="hear-language"]')?.addEventListener("click",()=>{this._triggerSpeech(!1)}),this.rootEl.querySelector('[data-action="play-melody"]')?.addEventListener("click",()=>{this._toggleMelody()}),this.rootEl.querySelectorAll("[data-dossier-tab]").forEach(t=>{t.addEventListener("click",()=>{this.setActiveTab(t.dataset.dossierTab)})}))}_startClock(e){this._clockTimer&&clearInterval(this._clockTimer);let t=()=>{if(!this.rootEl||!this._open)return;let n=Ph(e),s=this.rootEl.querySelector('[data-role="live-clock"]');if(s){let a=s.querySelector(".clock-sky-icon"),o=s.querySelector(".clock-digits");a&&(a.textContent=n.isDay?"\u2600":"\u263E"),o&&(o.textContent=n.timeStr)}let r=this.rootEl.querySelector('[data-role="stat-local-time"]');r&&(r.textContent=`${n.shortStr} ${n.utcLabel}`)};this._clockTimer=setInterval(t,1e3)}_triggerSpeech(e=!1){if(!this._country)return;this._speechTimer&&(clearInterval(this._speechTimer),this._speechTimer=null),this._speechActive=!0;let t=this.rootEl?.querySelector('[data-action="hear-language"]'),n=this.rootEl?.querySelector('[data-role="speech-wave"]'),s=[...this.rootEl?.querySelectorAll(".karaoke-word")||[]];t?.classList.add("is-active"),n?.classList.add("is-speaking");let r=0,a=!1,o=u=>{if(!s.length)return;let d=Math.max(0,Math.min(s.length-1,Number(u)||0));s.forEach((p,g)=>p.classList.toggle("is-spoken",g===d))};o(0);let l=e?520:320;this._speechTimer=setInterval(()=>{a||(r++,r<s.length?o(r):this._finishSpeechUI())},l);let c=u=>{a=!0,o(u)},h=()=>this._finishSpeechUI();try{typeof this.speechEngine?.speakGreeting=="function"?this.speechEngine.speakGreeting(this._country,{slow:e,onWord:c,onEnd:h}):typeof this.speechEngine?.speak=="function"&&this.speechEngine.speak(this._country,{slow:e,rate:e?.65:.96,onWord:c,onEnd:h})}catch{}}_finishSpeechUI(){this._speechActive=!1,this._speechTimer&&(clearInterval(this._speechTimer),this._speechTimer=null),this.rootEl?.querySelector('[data-action="hear-language"]')?.classList.remove("is-active"),this.rootEl?.querySelector('[data-role="speech-wave"]')?.classList.remove("is-speaking"),this.rootEl?.querySelectorAll(".karaoke-word").forEach(e=>e.classList.remove("is-spoken"))}_toggleMelody(){if(!this._country)return;if(this._melodyPlaying){this._melodyPlaying=!1,this._melodyStopTimeout&&(clearTimeout(this._melodyStopTimeout),this._melodyStopTimeout=null);try{this.ethnoAudio?.stop?.(),this.ethnoAudio?.stopMelody?.()}catch{}this._syncMelodyButtons();return}this._melodyPlaying=!0,this._padEnergy=1,this._syncMelodyButtons();let e=Math.max(0,this._instruments.findIndex(t=>t.id===this._selectedInstrumentId));try{this.ethnoAudio?.playTraditionalMelody?.(this._country,{instrumentIndex:e,onNote:t=>{this._padEnergy=1,this._flashPad(t)},onEnd:()=>{this._melodyPlaying=!1,this._syncMelodyButtons()}})}catch{}this._melodyStopTimeout&&clearTimeout(this._melodyStopTimeout),this._melodyStopTimeout=setTimeout(()=>{!(typeof this.ethnoAudio?.getStatus=="function"?this.ethnoAudio.getStatus().isPlaying:!1)&&this._melodyPlaying&&(this._melodyPlaying=!1,this._syncMelodyButtons())},12e3)}_syncMelodyButtons(){if(!this.rootEl)return;let e=this.rootEl.querySelector('[data-action="play-melody"]'),t=this.rootEl.querySelector('[data-role="melody-btn-label"]'),n=this.rootEl.querySelector('[data-action="studio-play-melody"]'),s=this.rootEl.querySelector('[data-role="studio-melody-label"]'),r=n?.querySelector(".transport-icon");e?.classList.toggle("is-active",this._melodyPlaying),t&&(t.textContent=this._melodyPlaying?"Stop Music":"Play Music"),n?.classList.toggle("is-playing",this._melodyPlaying),s&&(s.textContent=this._melodyPlaying?"Stop Traditional Melody":"Play Traditional Melody"),r&&(r.textContent=this._melodyPlaying?"\u23F9":"\u25B6")}_flashPad(e,t=null){let n=t||this.rootEl?.querySelector(`.scale-pad-btn[data-pad-index="${e}"]`);n&&(n.classList.remove("is-pressed"),n.offsetWidth,n.classList.add("is-pressed"),setTimeout(()=>n.classList.remove("is-pressed"),260))}_playPad(e,t=null){if(!this._country)return;this._flashPad(e,t),this._padEnergy=1;let n=Math.max(0,this._instruments.findIndex(s=>s.id===this._selectedInstrumentId));try{typeof this.ethnoAudio?.playScalePad=="function"?this.ethnoAudio.playScalePad(this._country,e,n):typeof this.ethnoAudio?.playScaleNote=="function"?this.ethnoAudio.playScaleNote(this._country,e,this._selectedInstrumentId):typeof this.ethnoAudio?.playPadNote=="function"?this.ethnoAudio.playPadNote(this._country,e,this._selectedInstrumentId):typeof this.ethnoAudio?.playNote=="function"&&this.ethnoAudio.playNote(this._selectedInstrumentId||"harp",261.63*Math.pow(2,e/7))}catch{}}_handleKeyDown(e){if(!this._open)return;let t=e.target?.tagName;if(!(t==="INPUT"||t==="TEXTAREA"||e.target?.isContentEditable)){if(e.key==="Escape"){!document.querySelector(".atlas-lightbox-backdrop")&&!document.querySelector(".atlas-modal-backdrop")&&this._closeInternal(!0);return}if(e.key>="1"&&e.key<="8"&&!e.metaKey&&!e.ctrlKey&&!e.altKey){let n=parseInt(e.key,10)-1;this._playPad(n)}}}_startVisualizerLoop(){this._stopVisualizerLoop();let e=t=>{!this._open||this._activeTab!=="music"||(this._drawVisualizerFrame(t),this._vizRaf=requestAnimationFrame(e))};this._vizRaf=requestAnimationFrame(e)}_stopVisualizerLoop(){this._vizRaf&&(cancelAnimationFrame(this._vizRaf),this._vizRaf=null)}_drawVisualizerFrame(e){let t=this._vizCanvas,n=this._vizCtx;if(!t||!n)return;let s=t.width,r=t.height;n.clearRect(0,0,s,r),n.fillStyle="rgba(6, 13, 24, 0.72)",n.fillRect(0,0,s,r),n.strokeStyle="rgba(229, 184, 105, 0.1)",n.lineWidth=1,n.beginPath(),n.moveTo(0,r/2),n.lineTo(s,r/2),n.stroke();let a=!1,o=this._freqBuf;try{if(typeof this.ethnoAudio?.getAnalyserData=="function"){let g=this.ethnoAudio.getAnalyserData();if(g&&g.length){o=g;for(let _=0;_<Math.min(48,g.length);_++)if(g[_]>4){a=!0;break}}}else{let g=this.ethnoAudio?.getAnalyser?.()||this.ethnoAudio?.getAnalyserNode?.();if(g&&typeof g.getByteFrequencyData=="function"){this._freqBuf.length!==g.frequencyBinCount&&(this._freqBuf=new Uint8Array(g.frequencyBinCount)),g.getByteFrequencyData(this._freqBuf),o=this._freqBuf;for(let _=0;_<Math.min(32,o.length);_++)if(o[_]>4){a=!0;break}}}}catch{}this._padEnergy=Math.max(0,this._padEnergy*.94);let l=this._melodyPlaying?Math.max(.72,this._padEnergy):this._padEnergy,c=28,h=4,u=(s-h*(c+1))/c,d=e*.004,p=n.createLinearGradient(0,0,s,0);p.addColorStop(0,"#e5b869"),p.addColorStop(.55,"#64dfdf"),p.addColorStop(1,"#38d9c0"),n.fillStyle=p;for(let g=0;g<c;g++){let _;if(a){let x=Math.min(o.length-1,Math.floor(g/c*Math.min(48,o.length)));_=o[x]/255}else if(l>.03){let x=.5+.5*Math.sin(d*2.2+g*.55)*Math.cos(d*1.1-g*.25),v=Math.sin(g/(c-1)*Math.PI);_=Math.min(1,(.14+x*.78*v)*l)}else _=.07+.05*Math.sin(d*.7+g*.42);let m=Math.max(4,_*(r-14)),f=h+g*(u+h),b=(r-m)/2;n.beginPath(),n.roundRect?n.roundRect(f,b,u,m,3):n.rect(f,b,u,m),n.fill()}}_escapeHtml(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}};var ml=[{id:"satellite",label:"Satellite",icon:"\u{1F30D}",description:"Physically lit NASA Blue & Black Marble Earth with clouds and relief.",legend:[]},{id:"political",label:"Political",icon:"\u{1F5FA}",description:"Sovereign nations shaded in harmonious cartographic palettes.",legend:[{color:"#efb04a",label:"Africa"},{color:"#eb6c59",label:"Asia"},{color:"#6ca2ff",label:"Europe"},{color:"#43c89f",label:"North America"},{color:"#ee77a8",label:"South America"},{color:"#46cae8",label:"Oceania"}]},{id:"biomes",label:"Biomes",icon:"\u{1F33F}",description:"Earth\u2019s major ecological zones from tropical rainforests to polar tundra.",legend:[{color:"#1b9967",label:"Tropical Forest"},{color:"#e0a951",label:"Desert & Arid"},{color:"#c4b049",label:"Savanna & Steppe"},{color:"#58b368",label:"Temperate"},{color:"#2b7a78",label:"Boreal Taiga"},{color:"#7db7d6",label:"Alpine & Polar"},{color:"#38d9c0",label:"Island & Coastal"}]},{id:"languages",label:"Languages",icon:"\u{1F4AC}",description:"Primary linguistic macro-families spoken across sovereign nations.",legend:[{color:"#6ca2ff",label:"Indo-European"},{color:"#eb6c59",label:"Sino-Tibetan & Asian"},{color:"#efb04a",label:"Afroasiatic"},{color:"#43c89f",label:"Niger-Congo"},{color:"#46cae8",label:"Austronesian"},{color:"#c684f5",label:"Turkic, Uralic & Other"}]},{id:"music",label:"Music",icon:"\u{1F3B5}",description:"Global ethnomusicological regions, modal scales, and instrument traditions.",legend:[{color:"#f29e4c",label:"South Asian Raga"},{color:"#e76f51",label:"Middle East Maqam"},{color:"#e9c46a",label:"East Asian Pentatonic"},{color:"#2a9d8f",label:"Gamelan & Oceanic"},{color:"#f4a261",label:"African Polyrhythm"},{color:"#6ca2ff",label:"European & Celtic"},{color:"#d972a6",label:"Americas & Andean"}]},{id:"timezones",label:"Time Zones",icon:"\u{1F552}",description:"Meridian time belts relative to Coordinated Universal Time (UTC).",legend:[{color:"#5b8def",label:"Americas (UTC\u221210 to \u22123)"},{color:"#38d9c0",label:"Atlantic / Europe / Africa (UTC\u22121 to +3)"},{color:"#e5b869",label:"West & Central Asia (UTC+4 to +7)"},{color:"#f06d5b",label:"East Asia & Pacific (UTC+8 to +13)"}]}],Fh={day:{icon:"\u2600",label:"Day",title:"Sun Mode: Daylight"},daylight:{icon:"\u2600",label:"Day",title:"Sun Mode: Daylight"},live:{icon:"\u25D0",label:"Live",title:"Sun Mode: Live Terminator"},terminator:{icon:"\u25D0",label:"Live",title:"Sun Mode: Live Terminator"},realtime:{icon:"\u25D0",label:"Live",title:"Sun Mode: Live Terminator"},night:{icon:"\u2726",label:"Night",title:"Sun Mode: Night Lights"}};function gt(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Bh(i,e){let t=String(e||"").toUpperCase(),n=i?.[t]||i?.[t.toLowerCase()],s=typeof n=="string"?n:n?.svg||n?.dataUrl||"";return s.trim().startsWith("<svg")?s:s.startsWith("data:image/")?`<img src="${s}" alt="" class="flag-img-inner" />`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="2" fill="#172c4a"/><text x="15" y="13.5" text-anchor="middle" font-size="8" font-weight="700" fill="#e5b869">${gt(t||"\u2022")}</text></svg>`}function Ug(i){if(!i)return ml;let e=new Map(ml.map(n=>[n.id,n])),t=Array.isArray(i)?i:Object.entries(i).map(([n,s])=>({id:n,...s}));return t.length?t.map(n=>{let s=String(n.id||n.key||"satellite").toLowerCase(),r=e.get(s)||{},o=(Array.isArray(n.legend)?n.legend:r.legend||[]).map(l=>({color:l.color||l.hex||"#e5b869",label:l.label||l.name||""})).filter(l=>l.label);return{id:s,label:n.label||n.name||r.label||s,icon:n.icon||r.icon||"\u25C8",description:n.description||r.description||"",legend:o}}):ml}function Oh(i){return(Array.isArray(i?.music?.instruments)?i.music.instruments:Array.isArray(i?.instruments)?i.instruments:[]).map(t=>typeof t=="string"?t:t?.name||t?.id||"").filter(Boolean)}function gl(i){return i?Array.isArray(i.capital)?i.capital[0]||"":String(i.capital||""):""}function kg(i){if(!i)return"";if(i.greeting?.languageName)return i.greeting.languageName;if(i.greeting?.language)return i.greeting.language;if(Array.isArray(i.languages)){let e=i.languages[0];return typeof e=="string"?e:e?.name||""}return String(i.language||"")}var Zr=class{constructor(e,{countries:t=[],flagsMap:n={},lensConfigs:s=null,onSelectCountry:r=null,onSetLens:a=null,onSetDepth:o=null,onCycleSunMode:l=null,onToggleFog:c=null,onToggleRadioSpin:h=null,onOpenPassport:u=null,onOpenQuests:d=null,onToggleTour:p=null,onToggleMute:g=null,onZoomIn:_=null,onZoomOut:m=null,onResetView:f=null}={}){this.rootEl=e,this.countries=Array.isArray(t)?t:Object.values(t||{}),this.flagsMap=n||{},this.lensConfigs=Ug(s),this.callbacks={onSelectCountry:r,onSetLens:a,onSetDepth:o,onCycleSunMode:l,onToggleFog:c,onToggleRadioSpin:h,onOpenPassport:u,onOpenQuests:d,onToggleTour:p,onToggleMute:g,onZoomIn:_,onZoomOut:m,onResetView:f},this._state={depth:"navigator",lens:"satellite",sunMode:"live",fog:!1,radio:!1,radioCountry:null,tour:!1,muted:!1,visitedCount:0,totalCount:this.countries.length||197,rankName:"Armchair Traveler"},this._searchMatches=[],this._searchActiveIdx=-1,this._lensesOpen=!1,this._toolsOpen=!1,this._searchIndex=this.countries.map(b=>{let x=gl(b),v=kg(b),A=Oh(b),T=b.nativeName||b.endonym||"";return{country:b,iso2:String(b.iso2||"").toUpperCase(),name:String(b.name||""),nameLower:String(b.name||"").toLowerCase(),officialLower:String(b.officialName||"").toLowerCase(),endonym:T,endonymLower:String(T).toLowerCase(),capital:x,capitalLower:x.toLowerCase(),lang:v,langLower:v.toLowerCase(),instruments:A,instrumentsLower:A.join(" ").toLowerCase()}}),this._render(),this._bindEvents(),this.setDepthUI(this._state.depth),this.setLensUI(this._state.lens),this.setSunModeUI(this._state.sunMode),this.updatePassportBadge(0,this._state.totalCount,this._state.rankName)}_render(){this.rootEl&&(this.rootEl.innerHTML=`
      <!-- Top Floating Cartographic Header Bar -->
      <header id="atlas-topbar" class="atlas-topbar" role="banner">
        <div class="atlas-brand" title="Living World Atlas">
          <span class="atlas-brand-emblem" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="13.5" stroke="#e5b869" stroke-width="1.5"/>
              <ellipse cx="16" cy="16" rx="6.5" ry="13.5" stroke="#38d9c0" stroke-width="1.1" stroke-opacity="0.8"/>
              <path d="M3 16h26M6 10.2c6.5 2 13.5 2 20 0M6 21.8c6.5-2 13.5-2 20 0" stroke="#e5b869" stroke-width="1" stroke-opacity="0.65"/>
              <circle cx="16" cy="16" r="2.2" fill="#e5b869"/>
            </svg>
          </span>
          <div class="atlas-brand-text">
            <span class="atlas-brand-title">Living World Atlas</span>
            <span class="atlas-rank-pill" data-role="rank-pill">Armchair Traveler</span>
          </div>
        </div>

        <!-- Instant Search -->
        <div class="atlas-search-wrap">
          <span class="search-icon" aria-hidden="true">\u2315</span>
          <input
            id="atlas-search"
            type="search"
            class="atlas-search-input"
            placeholder="Search nation, capital, instrument\u2026"
            autocomplete="off"
            spellcheck="false"
            aria-label="Search countries, capitals, languages, or instruments"
          />
          <button type="button" class="search-clear-btn" data-action="clear-search" aria-label="Clear search" hidden>\xD7</button>
          <div class="atlas-search-results" data-role="search-results" role="listbox" hidden></div>
        </div>

        <!-- 3-Tier Depth Segmented Pill -->
        <div class="depth-segmented" role="group" aria-label="Educational depth tier">
          <button type="button" class="depth-btn" data-depth="explorer">Explorer</button>
          <button type="button" class="depth-btn" data-depth="navigator">Navigator</button>
          <button type="button" class="depth-btn" data-depth="scholar">Scholar</button>
        </div>

        <!-- Action Pills -->
        <div class="atlas-actions">
          <div class="atlas-popover-anchor">
            <button type="button" class="hud-pill-btn" data-action="toggle-lenses" aria-expanded="false" aria-haspopup="true" title="Data Lenses">
              <span class="pill-icon" data-role="lens-btn-icon" aria-hidden="true">\u{1F30D}</span>
              <span class="pill-label" data-role="lens-btn-label">Lenses</span>
            </button>
            <div class="atlas-popover lens-popover" data-role="lens-popover" hidden>
              <div class="popover-eyebrow">CARTOGRAPHIC DATA LENSES</div>
              <div class="lens-list">
                ${this.lensConfigs.map(e=>`
                  <button type="button" class="lens-option-btn" data-lens-id="${gt(e.id)}">
                    <span class="lens-opt-icon" aria-hidden="true">${gt(e.icon)}</span>
                    <span class="lens-opt-body">
                      <span class="lens-opt-name">${gt(e.label)}</span>
                      <span class="lens-opt-desc">${gt(e.description)}</span>
                    </span>
                    <span class="lens-opt-check" aria-hidden="true">\u2713</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>

          <!-- Secondary tools (inline on Desktop/Landscape, inside Tools popover on Portrait) -->
          <div class="atlas-secondary-tools">
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="cycle-sun" title="Cycle Sun Lighting (Day / Live / Night)" aria-label="Cycle sun lighting">
              <span class="pill-icon" data-role="sun-icon">\u25D0</span>
              <span class="pill-label" data-role="sun-label">Live</span>
            </button>
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="toggle-fog" title="Discovery Fog of War" aria-label="Toggle Fog of War" aria-pressed="false">
              <span class="pill-icon">\u2601</span>
              <span class="pill-label">Fog</span>
            </button>
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="toggle-radio" title="Radio Spin Cultural Tuner" aria-label="Toggle Radio Spin Mode" aria-pressed="false">
              <span class="pill-icon">\u{1F4FB}</span>
              <span class="pill-label">Radio</span>
            </button>
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="toggle-tour" title="Guided World Tour" aria-label="Toggle Guided World Tour" aria-pressed="false">
              <span class="pill-icon">\u2708</span>
              <span class="pill-label">Tour</span>
            </button>
            <button type="button" class="hud-pill-btn is-icon-only" data-action="toggle-mute" title="Mute / Unmute Audio" aria-label="Mute or unmute audio" aria-pressed="false">
              <span class="pill-icon" data-role="mute-icon">\u{1F50A}</span>
            </button>
          </div>

          <button type="button" class="hud-pill-btn is-accent-gold" data-action="open-passport" title="World Passport & Stamp Book">
            <span class="pill-icon" aria-hidden="true">\u{1F6C2}</span>
            <span class="pill-label is-passport-lbl">Passport</span>
            <span class="passport-count-badge" data-role="passport-badge">0/197</span>
          </button>

          <button type="button" class="hud-pill-btn is-accent-teal" data-action="open-quests" title="Discovery Quests & Trails">
            <span class="pill-icon" aria-hidden="true">\u{1F9ED}</span>
            <span class="pill-label is-quests-lbl">Quests</span>
          </button>

          <!-- Portrait Tools Overflow Trigger (<= 860px only) -->
          <div class="atlas-popover-anchor atlas-tools-anchor">
            <button type="button" class="hud-pill-btn atlas-tools-toggle" data-action="toggle-tools" aria-expanded="false" aria-haspopup="true" aria-label="Atlas tools menu" title="Tools">
              <span class="pill-icon">\u2630</span>
            </button>
            <div class="atlas-popover tools-popover" data-role="tools-popover" hidden>
              <div class="popover-eyebrow">GLOBE CONTROLS</div>
              <div class="tools-popover-list">
                <button type="button" class="tools-item-btn" data-action="cycle-sun">
                  <span class="pill-icon" data-role="sun-icon-m">\u25D0</span>
                  <span>Sun Lighting: <strong data-role="sun-label-m">Live</strong></span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-fog">
                  <span class="pill-icon">\u2601</span>
                  <span>Fog of War</span>
                  <span class="tools-state-pill" data-role="fog-state-m">Off</span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-radio">
                  <span class="pill-icon">\u{1F4FB}</span>
                  <span>Radio Spin Tuner</span>
                  <span class="tools-state-pill" data-role="radio-state-m">Off</span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-tour">
                  <span class="pill-icon">\u2708</span>
                  <span>Guided World Tour</span>
                  <span class="tools-state-pill" data-role="tour-state-m">Off</span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-mute">
                  <span class="pill-icon" data-role="mute-icon-m">\u{1F50A}</span>
                  <span data-role="mute-label-m">Sound On</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Floating Hover Tooltip -->
      <div class="atlas-hover-tooltip" data-role="hover-tooltip" hidden aria-hidden="true"></div>

      <!-- Radio Spin Center Crosshair & Live Tuner Pill -->
      <div class="radio-reticle" data-role="radio-reticle" hidden aria-hidden="true">
        <div class="radio-reticle-ring"></div>
        <div class="radio-reticle-cross"></div>
      </div>

      <div class="radio-tuner-pill" data-role="radio-tuner" hidden>
        <div class="radio-tuner-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <div class="radio-tuner-info">
          <span class="radio-tuner-eyebrow">RADIO SPIN TUNER</span>
          <span class="radio-tuner-station" data-role="radio-station">Spin the globe to tune a nation\u2026</span>
        </div>
        <button type="button" class="radio-open-btn" data-action="radio-open-dossier" hidden>Open Dossier</button>
      </div>

      <!-- Bottom-Left Active Lens Legend -->
      <aside class="atlas-lens-legend" data-role="lens-legend" hidden aria-label="Active data lens legend"></aside>

      <!-- Bottom-Right Globe Navigation Controls -->
      <div class="atlas-nav-controls" role="group" aria-label="Globe zoom and orientation">
        <button type="button" class="nav-ctrl-btn" data-action="zoom-in" aria-label="Zoom in" title="Zoom In">+</button>
        <button type="button" class="nav-ctrl-btn" data-action="zoom-out" aria-label="Zoom out" title="Zoom Out">\u2212</button>
        <button type="button" class="nav-ctrl-btn" data-action="reset-view" aria-label="Reset globe view" title="Reset North & View">\u{1F9ED}</button>
      </div>

      <!-- Celebratory Toast Stack -->
      <div class="atlas-toast-stack" data-role="toast-stack" aria-live="polite"></div>
    `)}_bindEvents(){if(!this.rootEl)return;let e=this.rootEl.querySelector("#atlas-search"),t=this.rootEl.querySelector('[data-action="clear-search"]');e?.addEventListener("input",()=>{let n=e.value;t&&(t.hidden=!n),this._updateSearch(n)}),e?.addEventListener("focus",()=>{e.value.trim()&&this._updateSearch(e.value)}),e?.addEventListener("keydown",n=>{if(n.key==="ArrowDown")n.preventDefault(),this._searchMatches.length&&(this._searchActiveIdx=(this._searchActiveIdx+1)%this._searchMatches.length,this._highlightSearchItem());else if(n.key==="ArrowUp")n.preventDefault(),this._searchMatches.length&&(this._searchActiveIdx=(this._searchActiveIdx-1+this._searchMatches.length)%this._searchMatches.length,this._highlightSearchItem());else if(n.key==="Enter"){if(this._searchMatches.length){n.preventDefault();let s=this._searchMatches[Math.max(0,this._searchActiveIdx)];s&&this._pickSearchCountry(s.country)}}else n.key==="Escape"&&(this._hideSearchResults(),e.blur())}),t?.addEventListener("click",()=>{e&&(e.value="",e.focus()),t.hidden=!0,this._hideSearchResults()}),this.rootEl.querySelectorAll("[data-depth]").forEach(n=>{n.addEventListener("click",()=>{let s=n.dataset.depth;this.setDepthUI(s),this.callbacks.onSetDepth?.(s)})}),this.rootEl.querySelector('[data-action="toggle-lenses"]')?.addEventListener("click",n=>{n.stopPropagation(),this._setLensesOpen(!this._lensesOpen),this._lensesOpen&&this._setToolsOpen(!1)}),this.rootEl.querySelectorAll("[data-lens-id]").forEach(n=>{n.addEventListener("click",()=>{let s=n.dataset.lensId;this.setLensUI(s),this._setLensesOpen(!1),this.callbacks.onSetLens?.(s)})}),this.rootEl.querySelector('[data-action="toggle-tools"]')?.addEventListener("click",n=>{n.stopPropagation(),this._setToolsOpen(!this._toolsOpen),this._toolsOpen&&this._setLensesOpen(!1)}),this.rootEl.querySelectorAll('[data-action="cycle-sun"]').forEach(n=>{n.addEventListener("click",()=>this.callbacks.onCycleSunMode?.())}),this.rootEl.querySelectorAll('[data-action="toggle-fog"]').forEach(n=>{n.addEventListener("click",()=>this.callbacks.onToggleFog?.())}),this.rootEl.querySelectorAll('[data-action="toggle-radio"]').forEach(n=>{n.addEventListener("click",()=>this.callbacks.onToggleRadioSpin?.())}),this.rootEl.querySelectorAll('[data-action="toggle-tour"]').forEach(n=>{n.addEventListener("click",()=>this.callbacks.onToggleTour?.())}),this.rootEl.querySelectorAll('[data-action="toggle-mute"]').forEach(n=>{n.addEventListener("click",()=>this.callbacks.onToggleMute?.())}),this.rootEl.querySelector('[data-action="open-passport"]')?.addEventListener("click",()=>{this._closeAllPopovers(),this.callbacks.onOpenPassport?.()}),this.rootEl.querySelector('[data-action="open-quests"]')?.addEventListener("click",()=>{this._closeAllPopovers(),this.callbacks.onOpenQuests?.()}),this.rootEl.querySelector('[data-action="radio-open-dossier"]')?.addEventListener("click",()=>{this._state.radioCountry?.iso2&&this.callbacks.onSelectCountry?.(this._state.radioCountry.iso2)}),this.rootEl.querySelector('[data-action="zoom-in"]')?.addEventListener("click",()=>this.callbacks.onZoomIn?.()),this.rootEl.querySelector('[data-action="zoom-out"]')?.addEventListener("click",()=>this.callbacks.onZoomOut?.()),this.rootEl.querySelector('[data-action="reset-view"]')?.addEventListener("click",()=>this.callbacks.onResetView?.()),document.addEventListener("pointerdown",n=>{if(!this.rootEl)return;let s=n.target;s.closest?.(".atlas-search-wrap")||this._hideSearchResults(),s.closest?.(".atlas-popover-anchor")||this._closeAllPopovers()}),window.addEventListener("keydown",n=>{if(n.key==="/"&&!n.metaKey&&!n.ctrlKey&&!n.altKey){let s=n.target?.tagName;s!=="INPUT"&&s!=="TEXTAREA"&&!n.target?.isContentEditable&&(n.preventDefault(),e?.focus())}else n.key==="Escape"&&(this._closeAllPopovers(),this._hideSearchResults())})}_setLensesOpen(e){this._lensesOpen=!!e;let t=this.rootEl?.querySelector('[data-role="lens-popover"]'),n=this.rootEl?.querySelector('[data-action="toggle-lenses"]');t&&(t.hidden=!this._lensesOpen),n&&(n.setAttribute("aria-expanded",this._lensesOpen?"true":"false"),n.classList.toggle("is-open",this._lensesOpen))}_setToolsOpen(e){this._toolsOpen=!!e;let t=this.rootEl?.querySelector('[data-role="tools-popover"]'),n=this.rootEl?.querySelector('[data-action="toggle-tools"]');t&&(t.hidden=!this._toolsOpen),n&&(n.setAttribute("aria-expanded",this._toolsOpen?"true":"false"),n.classList.toggle("is-open",this._toolsOpen))}_closeAllPopovers(){this._setLensesOpen(!1),this._setToolsOpen(!1)}_updateSearch(e){let t=this.rootEl?.querySelector('[data-role="search-results"]');if(!t)return;let n=String(e||"").trim().toLowerCase();if(!n){this._hideSearchResults();return}let s=[];for(let r of this._searchIndex){let a=0,o="";r.iso2.toLowerCase()===n?a=120:r.nameLower.startsWith(n)?a=100:r.endonymLower&&r.endonymLower.includes(n)?a=92:r.capitalLower.startsWith(n)?(a=86,o=`Capital: ${r.capital}`):r.nameLower.includes(n)?a=78:r.capitalLower.includes(n)?(a=66,o=`Capital: ${r.capital}`):r.instrumentsLower.includes(n)?(a=62,o=`Instrument: ${r.instruments.slice(0,2).join(", ")}`):r.langLower.includes(n)?(a=55,o=`Language: ${r.lang}`):r.officialLower.includes(n)&&(a=45),a>0&&s.push({...r,score:a,matchTag:o})}if(s.sort((r,a)=>a.score-r.score||r.name.localeCompare(a.name)),this._searchMatches=s.slice(0,8),this._searchActiveIdx=this._searchMatches.length?0:-1,!this._searchMatches.length){t.innerHTML=`<div class="search-empty">No countries or instruments matched \u201C${gt(e)}\u201D</div>`,t.hidden=!1;return}t.innerHTML=this._searchMatches.map((r,a)=>{let o=[r.matchTag||r.capital,!r.matchTag&&r.instruments.length?r.instruments[0]:""].filter(Boolean);return`
        <button type="button" class="search-result-item ${a===0?"is-focused":""}" role="option" data-search-idx="${a}">
          <span class="search-result-flag">${Bh(this.flagsMap,r.iso2)}</span>
          <span class="search-result-text">
            <span class="search-result-name">
              ${gt(r.name)}
              ${r.endonym&&r.endonym!==r.name?`<span class="search-result-endonym">${gt(r.endonym)}</span>`:""}
            </span>
            <span class="search-result-sub">${gt(o.join(" \xB7 ")||r.country.continent||"")}</span>
          </span>
        </button>
      `}).join(""),t.querySelectorAll(".search-result-item").forEach(r=>{r.addEventListener("click",()=>{let a=Number(r.dataset.searchIdx||0),o=this._searchMatches[a];o&&this._pickSearchCountry(o.country)})}),t.hidden=!1}_highlightSearchItem(){this.rootEl?.querySelectorAll(".search-result-item")?.forEach((t,n)=>{t.classList.toggle("is-focused",n===this._searchActiveIdx)})}_pickSearchCountry(e){let t=this.rootEl?.querySelector("#atlas-search"),n=this.rootEl?.querySelector('[data-action="clear-search"]');t&&(t.value="",t.blur()),n&&(n.hidden=!0),this._hideSearchResults(),e?.iso2&&this.callbacks.onSelectCountry?.(e.iso2)}_hideSearchResults(){let e=this.rootEl?.querySelector('[data-role="search-results"]');e&&(e.hidden=!0),this._searchMatches=[],this._searchActiveIdx=-1}setDepthUI(e){e&&(this._state.depth=e,this.rootEl?.querySelectorAll("[data-depth]").forEach(t=>{let n=t.dataset.depth===e;t.classList.toggle("is-active",n),t.setAttribute("aria-pressed",n?"true":"false")}))}setLensUI(e){let t=String(e||"satellite").toLowerCase();this._state.lens=t;let n=this.lensConfigs.find(l=>l.id===t)||this.lensConfigs[0],s=this.rootEl?.querySelector('[data-role="lens-btn-icon"]'),r=this.rootEl?.querySelector('[data-role="lens-btn-label"]'),a=this.rootEl?.querySelector('[data-action="toggle-lenses"]');s&&n&&(s.textContent=n.icon),r&&n&&(r.textContent=t==="satellite"?"Lenses":n.label),a?.classList.toggle("is-active",t!=="satellite"),this.rootEl?.querySelectorAll("[data-lens-id]").forEach(l=>{l.classList.toggle("is-active",l.dataset.lensId===t)});let o=this.rootEl?.querySelector('[data-role="lens-legend"]');if(o){if(!n||t==="satellite"||!n.legend?.length){o.hidden=!0,o.innerHTML="";return}o.innerHTML=`
      <div class="legend-header">
        <span class="legend-icon" aria-hidden="true">${gt(n.icon)}</span>
        <div>
          <div class="legend-title">${gt(n.label)} Lens</div>
          ${n.description?`<div class="legend-desc">${gt(n.description)}</div>`:""}
        </div>
      </div>
      <div class="legend-swatches">
        ${n.legend.map(l=>`
          <span class="legend-swatch">
            <i class="legend-dot" style="background:${gt(l.color)}"></i>
            <span>${gt(l.label)}</span>
          </span>
        `).join("")}
      </div>
    `,o.hidden=!1}}setSunModeUI(e){let t=String(e||"live").toLowerCase(),n=Fh[t]||Fh.live;this._state.sunMode=t;let s=this.rootEl?.querySelector('[data-role="sun-icon"]'),r=this.rootEl?.querySelector('[data-role="sun-label"]'),a=this.rootEl?.querySelector('[data-role="sun-icon-m"]'),o=this.rootEl?.querySelector('[data-role="sun-label-m"]');s&&(s.textContent=n.icon),r&&(r.textContent=n.label),a&&(a.textContent=n.icon),o&&(o.textContent=n.label),this.rootEl?.querySelectorAll('[data-action="cycle-sun"]').forEach(l=>{l.title=n.title,l.classList.toggle("is-active",t==="night")})}setFogUI(e){let t=!!e;this._state.fog=t,this.rootEl?.querySelectorAll('[data-action="toggle-fog"]').forEach(s=>{s.classList.toggle("is-active",t),s.setAttribute("aria-pressed",t?"true":"false")});let n=this.rootEl?.querySelector('[data-role="fog-state-m"]');n&&(n.textContent=t?"On":"Off",n.classList.toggle("is-on",t))}setRadioUI(e,t=null){let n=!!e;this._state.radio=n,this._state.radioCountry=t||null,this.rootEl?.querySelectorAll('[data-action="toggle-radio"]').forEach(c=>{c.classList.toggle("is-active",n),c.setAttribute("aria-pressed",n?"true":"false")});let s=this.rootEl?.querySelector('[data-role="radio-state-m"]');s&&(s.textContent=n?"On":"Off",s.classList.toggle("is-on",n));let r=this.rootEl?.querySelector('[data-role="radio-reticle"]'),a=this.rootEl?.querySelector('[data-role="radio-tuner"]'),o=this.rootEl?.querySelector('[data-role="radio-station"]'),l=this.rootEl?.querySelector('[data-action="radio-open-dossier"]');if(r&&(r.hidden=!n),a&&(a.hidden=!n),n&&o)if(t){let c=Oh(t).slice(0,2).join(" & "),h=t.music?.scaleName||t.music?.region||"",u=c||h||gl(t);o.textContent=`\u{1F3B5} Tuning: ${t.name}${u?` \u2014 ${u}`:""}`,l&&(l.hidden=!1)}else o.textContent="Spin the Earth to tune live regional music\u2026",l&&(l.hidden=!0)}setTourUI(e){let t=!!e;this._state.tour=t,this.rootEl?.querySelectorAll('[data-action="toggle-tour"]').forEach(s=>{s.classList.toggle("is-active",t),s.setAttribute("aria-pressed",t?"true":"false")});let n=this.rootEl?.querySelector('[data-role="tour-state-m"]');n&&(n.textContent=t?"Active":"Off",n.classList.toggle("is-on",t))}setMuteUI(e){let t=!!e;this._state.muted=t;let n=t?"\u{1F507}":"\u{1F50A}",s=this.rootEl?.querySelector('[data-role="mute-icon"]'),r=this.rootEl?.querySelector('[data-role="mute-icon-m"]'),a=this.rootEl?.querySelector('[data-role="mute-label-m"]');s&&(s.textContent=n),r&&(r.textContent=n),a&&(a.textContent=t?"Sound Muted":"Sound On"),this.rootEl?.querySelectorAll('[data-action="toggle-mute"]').forEach(o=>{o.classList.toggle("is-muted",t),o.setAttribute("aria-pressed",t?"true":"false")})}updatePassportBadge(e,t,n){this._state.visitedCount=Number(e||0),this._state.totalCount=Number(t||this._state.totalCount||197),n&&(this._state.rankName=n);let s=this.rootEl?.querySelector('[data-role="passport-badge"]');s&&(s.textContent=`${this._state.visitedCount}/${this._state.totalCount}`);let r=this.rootEl?.querySelector('[data-role="rank-pill"]');r&&this._state.rankName&&(r.textContent=this._state.rankName)}updateHover(e,t,n){let s=this.rootEl?.querySelector('[data-role="hover-tooltip"]');if(!s)return;let r=typeof window<"u"&&window.matchMedia?.("(pointer: coarse) and (hover: none)").matches;if(!e||r||!Number.isFinite(Number(t))||!Number.isFinite(Number(n))){s.hidden=!0;return}let a=e.nativeName||e.endonym||"",o=gl(e);s.innerHTML=`
      <span class="tooltip-flag">${Bh(this.flagsMap,e.iso2)}</span>
      <span class="tooltip-body">
        <span class="tooltip-name">${gt(e.name)}</span>
        ${a&&a!==e.name?`<span class="tooltip-endonym">${gt(a)}</span>`:""}
        ${o?`<span class="tooltip-capital">\u2605 ${gt(o)}</span>`:""}
      </span>
    `,s.hidden=!1;let l=window.innerWidth,c=window.innerHeight,h=s.offsetWidth||190,u=s.offsetHeight||56,d=Math.max(12,Math.min(l-h-12,t+16)),p=Math.max(72,Math.min(c-u-12,n-u/2));s.style.transform=`translate3d(${Math.round(d)}px, ${Math.round(p)}px, 0)`}showToast(e,t="",n="\u2726"){let s=this.rootEl?.querySelector('[data-role="toast-stack"]');if(!s||!e)return;for(;s.children.length>=1;)s.firstElementChild?.remove();let r=document.createElement("div");r.className="atlas-toast",r.innerHTML=`
      <span class="atlas-toast-icon" aria-hidden="true">${gt(n)}</span>
      <div class="atlas-toast-body">
        <div class="atlas-toast-title">${gt(e)}</div>
        ${t?`<div class="atlas-toast-sub">${gt(t)}</div>`:""}
      </div>
    `,s.appendChild(r),setTimeout(()=>{r.classList.add("is-leaving"),setTimeout(()=>r.remove(),320)},4200)}};var zh="living-world-atlas-save-v1",Kr=["Africa","Asia","Europe","North America","South America","Oceania"],Is={Africa:{color:"#efb04a",softBg:"rgba(239, 176, 74, 0.14)",ink:"#f3b756",shape:"diamond",short:"Africa"},Asia:{color:"#eb6c59",softBg:"rgba(235, 108, 89, 0.14)",ink:"#f07967",shape:"scalloped",short:"Asia"},Europe:{color:"#6ca2ff",softBg:"rgba(108, 162, 255, 0.14)",ink:"#7fb0ff",shape:"postmark",short:"Europe"},"North America":{color:"#43c89f",softBg:"rgba(67, 200, 159, 0.14)",ink:"#54d4ad",shape:"hexagonal",short:"N. America"},"South America":{color:"#ee77a8",softBg:"rgba(238, 119, 168, 0.14)",ink:"#f38ab5",shape:"sunburst",short:"S. America"},Oceania:{color:"#46cae8",softBg:"rgba(70, 202, 232, 0.14)",ink:"#62d7f2",shape:"wave",short:"Oceania"}},Jr=[{level:1,min:0,nextThreshold:3,name:"Armchair Traveler",motto:"The atlas lies open before you"},{level:2,min:3,nextThreshold:10,name:"Horizon Wayfarer",motto:"Following trade winds across distant seas"},{level:3,min:10,nextThreshold:25,name:"World Cartographer",motto:"Charting borders, rivers, and capitals"},{level:4,min:25,nextThreshold:55,name:"Ethnomusicologist",motto:"Fluent in the scales and rhythms of Earth"},{level:5,min:55,nextThreshold:110,name:"Cultural Envoy",motto:"Ambassador of living heritage and wonder"},{level:6,min:110,nextThreshold:null,name:"Grand Atlas Laureate",motto:"Master chronicler of our living planet"}],Fg=["JP","IN","EG","GR","BR","PE","MA","TR","CN","KR","ID","KE","ML","GH","ZA","IE","NO","CH","ES","IT","FR","MX","US","AU","NZ","VN","TH","MN","ET","IS","CU","AR","CO","PT","JO","IR","GE","FJ","NG","SE","RU","PH","JM","PK","BO","TZ","UA","HU","CZ","GB","NP","KH","LK","CA","CL","EC","SN","MG","NA","OM"],Bg=[{id:"pt-it",start:"PT",end:"IT",title:"Mediterranean Crossing",subtitle:"Atlantic cliffs of Portugal to the Roman hills of Italy"},{id:"ma-eg",start:"MA",end:"EG",title:"Maghreb to the Nile",subtitle:"Follow the sunlit North African coast overland"},{id:"sn-gh",start:"SN",end:"GH",title:"West African Gold Road",subtitle:"Journey from the Atlantic cape to the Gulf of Guinea"},{id:"ke-za",start:"KE",end:"ZA",title:"Great Rift to Table Mountain",subtitle:"Travel south across eastern savannas to the Cape"},{id:"tr-in",start:"TR",end:"IN",title:"Caravan to the Ganges",subtitle:"Cross Anatolia, Persia, and the Indus by land"},{id:"ar-ec",start:"AR",end:"EC",title:"Spine of the Andes",subtitle:"Follow high Andean passes northward to the Equator"},{id:"in-kh",start:"IN",end:"KH",title:"Monsoon Temple Trail",subtitle:"Traverse great river valleys toward Angkor"},{id:"es-pl",start:"ES",end:"PL",title:"Pyrenees to the Vistula",subtitle:"Span Western and Central Europe across historic borders"},{id:"mx-pa",start:"MX",end:"PA",title:"Mesoamerican Isthmus",subtitle:"Thread the volcanic bridge linking two great oceans"},{id:"de-gr",start:"DE",end:"GR",title:"Danube to the Aegean",subtitle:"Journey from Central Europe down to the Greek seas"},{id:"pt-pl",start:"PT",end:"PL",title:"Atlantic to Central Europe",subtitle:"Four iconic border crossings from Iberia to Poland"},{id:"et-za",start:"ET",end:"ZA",title:"Highlands to Southern Cape",subtitle:"Follow the African Rift southward across four borders"}],Og=[{id:"oud-maqam",title:"Trail of the Oud & Maqam",regionTag:"Maghreb, Levant & Anatolia",description:"Trace the pear-shaped oud lute and expressive maqam scales from the Atlas Mountains to the Bosphorus.",stops:["MA","EG","JO","TR"]},{id:"silk-road-strings",title:"Silk Road & Pentatonic Strings",regionTag:"East & Inner Asia",description:"Journey across silk-stringed zithers, bamboo flutes, and horsehead fiddles of the eastern steppe.",stops:["CN","JP","KR","MN"]},{id:"rhythms-of-africa",title:"Rhythms of Africa",regionTag:"Sub-Saharan Africa",description:"Discover 21-string kora harps, talking drums, Rift Valley lyres, and soaring vocal polyphony.",stops:["ML","GH","KE","ZA"]},{id:"andean-tango",title:"Andean Peaks & Tango",regionTag:"South America",description:"Move from emerald valleys to breathy Andean zampona panpipes and Rio de la Plata bandoneon salons.",stops:["CO","PE","BO","AR"]},{id:"celtic-nordic-alpine",title:"Celtic, Nordic & Alpine Echoes",regionTag:"Northern & Mountain Europe",description:"Hear Atlantic harps, highland drones, resonant Hardanger fiddles, and echoing alpine horns.",stops:["IE","GB","NO","CH"]},{id:"islands-spice-coral",title:"Islands of Spice & Coral",regionTag:"Maritime Asia & Oceania",description:"Sail across shimmering bronze gamelans, island strings, and Pacific voyaging chants.",stops:["ID","PH","FJ","NZ"]}],zg=[{iso2:"JP",wonder:"Mount Fuji, lantern-lit shrines & serene koto pentatonics across an island archipelago."},{iso2:"IN",wonder:"Marble symmetry of the Taj Mahal, Himalayan peaks & cascading sitar ragas."},{iso2:"EG",wonder:"Ancient pyramids of Giza rising beside the timeless green ribbon of the Nile."},{iso2:"GR",wonder:"Sun-bleached Aegean islands, marble sanctuaries & sparkling bouzouki melodies."},{iso2:"NO",wonder:"Glacial emerald fjords, dancing northern lights & resonant Hardanger fiddles."},{iso2:"BR",wonder:"Emerald Amazon rainforests, Rio granite peaks & buoyant samba polyrhythms."},{iso2:"PE",wonder:"Cloud-ringed Inca terraces at Machu Picchu & breathy high-altitude panpipes."},{iso2:"US",wonder:"Layered canyons of the Southwest & a vibrant crossroads of blues, jazz, and folk."},{iso2:"AU",wonder:"Coral reef horizons, ochre desert monoliths & deep resonant didgeridoo drones."},{iso2:"KE",wonder:"Golden acacia savannas of the Great Rift Valley & jubilant East African rhythms."}],Vg=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"],_l=new Set(["explorer","navigator","scholar"]),fi=9e3,Vh={south_asian_raga:"South Asian Raga",middle_east_maqam:"Middle Eastern & Maghreb Maqam",east_asian_pentatonic:"East Asian Pentatonic",southeast_asian_gamelan:"Southeast Asian Gamelan",west_african_polyrhythm:"West African Polyrhythm",east_south_african:"East & Southern African Harmony",celtic_western_europe:"Celtic & Western European Folk",mediterranean_iberian:"Mediterranean & Iberian Modal",nordic_alpine:"Nordic & Alpine Folk",slavic_balkan:"Slavic & Balkan Aksak",andean_south_america:"Andean & South American Folk",latin_caribbean:"Latin & Caribbean Rhythm",north_american_roots:"North American Roots & Folk",oceanic_polynesian:"Oceanic & Polynesian Tradition"};function Hh(i){let e=String(i??"").trim();return e?Vh[e]?Vh[e]:/^[a-z0-9_-]+$/.test(e)?e.replace(/[_-]+/g," ").replace(/\b\w/g,t=>t.toUpperCase()):e:""}function Ps(i,e){let t=String(i??"").trim(),n=String(e??"").trim();if(!t||!n||n.length<3)return t;let s=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return t=t.replace(new RegExp(`\\b${s}\\b`,"gi"),"this nation"),t}function Ce(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ts(i,e){let t=String(i??"").trim();return t.length<=e?t:t.slice(0,Math.max(1,e-1)).trimEnd()+"\u2026"}function Hg(i){let e=2166136261,t=String(i||"XX");for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function Gg(i){let t=Hg(i)%1001/1e3*10-5;return Math.abs(t)<.8&&(t=t<0?-1.4:1.4),Math.round(t*10)/10}function qg(i){let e=i?new Date(i):new Date;return Number.isNaN(e.getTime())?"DEC 2026":`${Vg[e.getUTCMonth()]} ${e.getUTCFullYear()}`}function Wg(i,e,t,n){let r=c=>c*Math.PI/180,a=r(t-i),o=r(n-e),l=Math.sin(a/2)**2+Math.cos(r(i))*Math.cos(r(t))*Math.sin(o/2)**2;return 2*6371*Math.atan2(Math.sqrt(l),Math.sqrt(1-l))}function $g(i,e,t,n){let s=d=>d*Math.PI/180,r=d=>d*180/Math.PI,a=s(Math.max(-89.5,Math.min(89.5,i))),o=s(Math.max(-89.5,Math.min(89.5,t))),l=s(n-e);Math.abs(l)>Math.PI&&(l=l>0?-(2*Math.PI-l):2*Math.PI+l);let c=Math.log(Math.tan(o/2+Math.PI/4)/Math.tan(a/2+Math.PI/4)),h=(r(Math.atan2(l,c))+360)%360;return[{name:"North",arrow:"\u2191"},{name:"Northeast",arrow:"\u2197"},{name:"East",arrow:"\u2192"},{name:"Southeast",arrow:"\u2198"},{name:"South",arrow:"\u2193"},{name:"Southwest",arrow:"\u2199"},{name:"West",arrow:"\u2190"},{name:"Northwest",arrow:"\u2196"}][Math.round(h/45)%8]}function Rt(i){return i?typeof i=="string"?i.trim().toUpperCase():String(i.iso2||i.cca2||i.code||i.id||"").trim().toUpperCase():""}function qh(i){return!i||typeof i=="string"?"":String(i.iso3||i.cca3||Rt(i)||"").trim().toUpperCase()}function ze(i){return i?typeof i.name=="string"?i.name:i.name&&typeof i.name.common=="string"?i.name.common:Rt(i)||"Unknown":"Unknown"}function Wh(i){if(!i)return"";let e=i.nativeName||i.endonym||i.native||"";return typeof e=="string"?e.trim():""}function Ls(i){return i?Array.isArray(i.capital)?String(i.capital[0]||"").trim():String(i.capital||"").trim():""}function In(i){if(!i)return"Europe";let e=String(i.continent||"").trim();for(let s of Kr)if(s.toLowerCase()===e.toLowerCase())return s;let t=String(i.region||e||"").toLowerCase(),n=String(i.subregion||"").toLowerCase();return t.includes("africa")?"Africa":t.includes("asia")?"Asia":t.includes("europe")?"Europe":t.includes("oceania")||t.includes("australia")||t.includes("pacific")?"Oceania":t.includes("south america")||n.includes("south america")?"South America":t.includes("north america")||n.includes("north")||n.includes("central america")||n.includes("caribbean")?"North America":t.includes("america")?Number(i.lat??i.latlng?.[0]??0)<12.5?"South America":"North America":"Europe"}function yl(i){if(!i)return{lat:0,lon:0};let e=Number(i.lat??i.latitude??i.latlng?.[0]??0),t=Number(i.lon??i.lng??i.longitude??i.latlng?.[1]??0);return{lat:Number.isFinite(e)?e:0,lon:Number.isFinite(t)?t:0}}function Xg(i){let e=ze(i),t=[],n=Array.isArray(i?.instruments)&&i.instruments.length?i.instruments:Array.isArray(i?.music?.instruments)?i.music.instruments:[];for(let l of n)typeof l=="string"?t.push(Hh(l)):l?.name&&t.push(String(l.name).trim());let s=i?.music?.tradition||i?.music?.style||i?.music?.scaleName||i?.musicRegionLabel||i?.music?.regionLabel||i?.musicTradition||i?.scaleName||i?.musicRegion||i?.music?.region||i?.scaleId||"",r=Hh(s),a=t.filter(Boolean).slice(0,2).join(" & "),o="Regional folk ensemble";return a&&r?o=`${a} \xB7 ${r}`:a?o=`Traditional ${a}`:r&&(o=`${r} musical heritage`),Ps(o,e)}function Yg(i){let e=ze(i),t=i?.greeting;if(!t){let o=Array.isArray(i?.languages)?i.languages[0]:i?.language||"",l=typeof o=="string"?o:o?.name||"";return l?`Spoken language: ${l}`:"Listen to the regional voice"}if(typeof t=="string")return Ps(`"${t}"`,e);let n=String(t.native||t.script||t.text||"").trim(),s=String(t.romanized||t.romanization||t.pronunciation||"").trim(),r=[];n&&r.push(n),s&&s.toLowerCase()!==n.toLowerCase()&&r.push(`"${ts(s,34)}"`);let a=r.join(" \xB7 ")||"Listen to the native greeting";return Ps(a,e)}function Zg(i){let e=ze(i),t=In(i),n="",s=i?.nationalAnimal||i?.animal||i?.wonders?.animal||i?.wonders?.wildlife;if(typeof s=="string")n=s;else if(Array.isArray(i?.wildlife)&&i.wildlife.length){let h=i.wildlife[0];n=typeof h=="string"?h:h?.name||""}else if(Array.isArray(i?.animals)&&i.animals.length){let h=i.animals[0];n=typeof h=="string"?h:h?.name||""}let r="",a=i?.nationalDish||i?.dish||i?.wonders?.dish||i?.wonders?.cuisine;if(typeof a=="string")r=a;else if(Array.isArray(i?.cuisine)&&i.cuisine.length){let h=i.cuisine[0];r=typeof h=="string"?h:h?.name||""}else if(typeof i?.cuisine=="string")r=i.cuisine;else if(Array.isArray(i?.foods)&&i.foods.length){let h=i.foods[0];r=typeof h=="string"?h:h?.name||""}let o=n?ts(n.split(",")[0].trim(),32):"",l=r?ts(r.split(",")[0].trim(),34):"",c=[t];return o&&c.push(Ps(o,e)),l&&c.push(Ps(l,e)),c.join(" \xB7 ")}function Jg(i,e,t,n,s){let r=s*8,a="";for(let o=0;o<=r;o++){let l=o/r*Math.PI*2,c=t+Math.abs(Math.sin(l*s/2))*n,h=i+Math.cos(l)*c,u=e+Math.sin(l)*c;a+=(o===0?"M":"L")+h.toFixed(2)+" "+u.toFixed(2)+" "}return a+"Z"}function Kg(i,e,t,n,s){let r=s*10,a="";for(let o=0;o<=r;o++){let l=o/r*Math.PI*2,c=t+Math.sin(l*s)*n,h=i+Math.cos(l)*c,u=e+Math.sin(l)*c;a+=(o===0?"M":"L")+h.toFixed(2)+" "+u.toFixed(2)+" "}return a+"Z"}function jg(i,e,t,n,s){let r="";for(let a=0;a<s;a++){let o=a/s*Math.PI*2,l=a%2===0?7.5:4.2,c=i+Math.cos(o)*(t+1.5),h=e+Math.sin(o)*(n+1.5),u=i+Math.cos(o)*(t+1.5+l),d=e+Math.sin(o)*(n+1.5+l*.78);r+=`<line x1="${c.toFixed(1)}" y1="${h.toFixed(1)}" x2="${u.toFixed(1)}" y2="${d.toFixed(1)}" stroke-width="${a%2===0?1.5:1}"/>`}return r}function Qg(i,e,t,n,s){let r="";for(let a=0;a<s;a++){let o=a/s*Math.PI*2,l=i+Math.cos(o)*t,c=e+Math.sin(o)*t,h=i+Math.cos(o)*n,u=e+Math.sin(o)*n;r+=`<line x1="${l.toFixed(1)}" y1="${c.toFixed(1)}" x2="${h.toFixed(1)}" y2="${u.toFixed(1)}" stroke-width="0.9" stroke-opacity="0.55"/>`}return r}function Gh(i,e={}){let t=Rt(i),n=qh(i)||t||"WLD",s=In(i),r=Is[s]||Is.Europe,a=r.ink,o=Gg(t),l=ze(i),c=ts(l.toUpperCase(),19),h=Wh(i),u=h&&h.toLowerCase()!==l.toLowerCase()?ts(h,18):"",d=ts((Ls(i)||s).toUpperCase(),18),p=qg(e?.firstVisitedAt),g=Number(e?.visits||1),_=c.length>15?8.2:c.length>12?9.1:10.2,m=d.length>14?6.8:7.5,f="";return r.shape==="scalloped"?f=`
      <path d="${Jg(92,64,51,5.2,18)}" fill="${r.softBg}" stroke="${a}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="92" cy="64" r="46.5" fill="none" stroke="${a}" stroke-width="1.2" stroke-opacity="0.82"/>
      <circle cx="92" cy="64" r="42.5" fill="none" stroke="${a}" stroke-width="0.85" stroke-dasharray="2.5 2.5" stroke-opacity="0.65"/>
      <line x1="56" y1="45" x2="128" y2="45" stroke="${a}" stroke-width="0.85" stroke-opacity="0.55"/>
      <line x1="56" y1="83" x2="128" y2="83" stroke="${a}" stroke-width="0.85" stroke-opacity="0.55"/>
      <circle cx="49" cy="64" r="1.8" fill="${a}" fill-opacity="0.75"/>
      <circle cx="135" cy="64" r="1.8" fill="${a}" fill-opacity="0.75"/>
    `:r.shape==="postmark"?f=`
      <g stroke="${a}" fill="none" stroke-opacity="0.48" stroke-width="1.2">
        <path d="M 6 52 Q 14 48 22 52 T 36 52"/>
        <path d="M 4 60 Q 13 56 21 60 T 35 60"/>
        <path d="M 6 68 Q 14 64 22 68 T 36 68"/>
        <path d="M 8 76 Q 15 72 23 76 T 37 76"/>
        <path d="M 148 52 Q 156 48 164 52 T 178 52"/>
        <path d="M 149 60 Q 157 56 165 60 T 180 60"/>
        <path d="M 148 68 Q 156 64 164 68 T 178 68"/>
        <path d="M 147 76 Q 155 72 163 76 T 176 76"/>
      </g>
      <circle cx="92" cy="64" r="53" fill="${r.softBg}" stroke="${a}" stroke-width="2.1"/>
      <circle cx="92" cy="64" r="46" fill="none" stroke="${a}" stroke-width="1.2" stroke-opacity="0.85"/>
      <g stroke="${a}">${Qg(92,64,46.5,51.8,36)}</g>
      <line x1="49" y1="47" x2="135" y2="47" stroke="${a}" stroke-width="0.9" stroke-opacity="0.6"/>
      <line x1="49" y1="81" x2="135" y2="81" stroke="${a}" stroke-width="0.9" stroke-opacity="0.6"/>
      <text x="48" y="67" fill="${a}" font-size="8" text-anchor="middle" opacity="0.8">\u2605</text>
      <text x="136" y="67" fill="${a}" font-size="8" text-anchor="middle" opacity="0.8">\u2605</text>
    `:r.shape==="diamond"?f=`
      <polygon points="92,7 171,64 92,121 13,64" fill="${r.softBg}" stroke="${a}" stroke-width="2.2" stroke-linejoin="miter"/>
      <polygon points="92,14 161,64 92,114 23,64" fill="none" stroke="${a}" stroke-width="1.1" stroke-opacity="0.85"/>
      <polygon points="92,19 154,64 92,109 30,64" fill="none" stroke="${a}" stroke-width="0.8" stroke-dasharray="3 2.5" stroke-opacity="0.62"/>
      <path d="M 85 18 L 92 12 L 99 18 M 85 110 L 92 116 L 99 110" fill="none" stroke="${a}" stroke-width="1.3"/>
      <line x1="44" y1="47" x2="140" y2="47" stroke="${a}" stroke-width="0.85" stroke-opacity="0.52"/>
      <line x1="44" y1="81" x2="140" y2="81" stroke="${a}" stroke-width="0.85" stroke-opacity="0.52"/>
    `:r.shape==="hexagonal"?f=`
      <polygon points="44,12 140,12 173,64 140,116 44,116 11,64" fill="${r.softBg}" stroke="${a}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="48,18 136,18 165,64 136,110 48,110 19,64" fill="none" stroke="${a}" stroke-width="1.15" stroke-opacity="0.84"/>
      <polygon points="51,22 133,22 160,64 133,106 51,106 24,64" fill="none" stroke="${a}" stroke-width="0.75" stroke-dasharray="4 3" stroke-opacity="0.55"/>
      <line x1="34" y1="45" x2="150" y2="45" stroke="${a}" stroke-width="0.95" stroke-opacity="0.6"/>
      <line x1="34" y1="83" x2="150" y2="83" stroke="${a}" stroke-width="0.95" stroke-opacity="0.6"/>
      <circle cx="31" cy="64" r="2.2" fill="${a}" fill-opacity="0.75"/>
      <circle cx="153" cy="64" r="2.2" fill="${a}" fill-opacity="0.75"/>
    `:r.shape==="sunburst"?f=`
      <g stroke="${a}" stroke-opacity="0.78">${jg(92,64,67,43,30)}</g>
      <ellipse cx="92" cy="64" rx="67" ry="43" fill="${r.softBg}" stroke="${a}" stroke-width="2.1"/>
      <ellipse cx="92" cy="64" rx="61" ry="37.5" fill="none" stroke="${a}" stroke-width="1.15" stroke-opacity="0.82"/>
      <ellipse cx="92" cy="64" rx="56.5" ry="33.5" fill="none" stroke="${a}" stroke-width="0.8" stroke-dasharray="2.5 2.5" stroke-opacity="0.58"/>
      <line x1="42" y1="47" x2="142" y2="47" stroke="${a}" stroke-width="0.85" stroke-opacity="0.55"/>
      <line x1="42" y1="81" x2="142" y2="81" stroke="${a}" stroke-width="0.85" stroke-opacity="0.55"/>
    `:f=`
      <path d="${Kg(92,64,52,3.6,16)}" fill="${r.softBg}" stroke="${a}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="92" cy="64" r="45.5" fill="none" stroke="${a}" stroke-width="1.2" stroke-opacity="0.84"/>
      <circle cx="92" cy="64" r="41.5" fill="none" stroke="${a}" stroke-width="0.8" stroke-dasharray="3 2.5" stroke-opacity="0.6"/>
      <path d="M 55 46 Q 64 42 73 46 T 92 46 T 111 46 T 129 46" fill="none" stroke="${a}" stroke-width="1" stroke-opacity="0.65"/>
      <path d="M 55 82 Q 64 78 73 82 T 92 82 T 111 82 T 129 82" fill="none" stroke="${a}" stroke-width="1" stroke-opacity="0.65"/>
    `,`
    <svg class="pq-stamp-svg" viewBox="0 0 184 128" role="img" aria-label="Passport stamp for ${Ce(l)}">
      <g transform="rotate(${o} 92 64)" opacity="0.94">
        ${f}
        <text x="92" y="34" fill="${a}" font-family="'Georgia', 'Times New Roman', serif" font-size="7.2" font-weight="700" letter-spacing="1.8" text-anchor="middle" opacity="0.88">${Ce(p)}</text>
        <text x="92" y="42.5" fill="${a}" font-family="system-ui, -apple-system, sans-serif" font-size="${m}" font-weight="600" letter-spacing="1.1" text-anchor="middle" opacity="0.82">${Ce(d)}</text>
        <text x="92" y="64" fill="${a}" font-family="'Georgia', 'Times New Roman', serif" font-size="22" font-weight="800" letter-spacing="3.2" text-anchor="middle">${Ce(n)}</text>
        <text x="92" y="76.5" fill="${a}" font-family="system-ui, -apple-system, sans-serif" font-size="${_}" font-weight="700" letter-spacing="1.1" text-anchor="middle">${Ce(c)}</text>
        ${u?`<text x="92" y="91.5" fill="${a}" font-family="system-ui, -apple-system, sans-serif" font-size="8.2" font-weight="600" text-anchor="middle" opacity="0.88">${Ce(u)}</text>`:`<text x="92" y="91.5" fill="${a}" font-family="'Georgia', serif" font-size="7.2" font-weight="600" letter-spacing="1.4" text-anchor="middle" opacity="0.76">${Ce(r.short.toUpperCase())}</text>`}
        ${g>1?`<text x="92" y="100.5" fill="${a}" font-family="system-ui, sans-serif" font-size="6.4" font-weight="700" letter-spacing="1" text-anchor="middle" opacity="0.72">\u2605 ${g} VISITS</text>`:`<text x="92" y="100.5" fill="${a}" font-family="system-ui, sans-serif" font-size="6.2" font-weight="600" letter-spacing="1.2" text-anchor="middle" opacity="0.65">ATLAS ENTRY</text>`}
      </g>
    </svg>
  `}function e_(){if(typeof document>"u"||document.getElementById("lwa-passport-quests-style"))return;let i=document.createElement("style");i.id="lwa-passport-quests-style",i.textContent=`
    :where(.atlas-modal-backdrop) {
      position: fixed;
      inset: 0;
      z-index: 60;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));
      background: rgba(5, 11, 22, 0.72);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-sizing: border-box;
    }
    :where(.atlas-modal) {
      width: min(920px, 100%);
      max-height: min(86vh, 820px);
      display: flex;
      flex-direction: column;
      background: linear-gradient(165deg, rgba(13, 25, 45, 0.96), rgba(8, 17, 33, 0.98));
      border: 1px solid rgba(229, 184, 91, 0.28);
      border-radius: 20px;
      box-shadow: 0 24px 70px rgba(0, 0, 0, 0.62);
      color: #eef4fb;
      overflow: hidden;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    :where(.modal-header) {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.09);
      background: rgba(255, 255, 255, 0.02);
    }
    :where(.modal-close) {
      min-width: 44px;
      min-height: 44px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.06);
      color: #eef4fb;
      font-size: 18px;
      cursor: pointer;
    }
    :where(.modal-close:hover) {
      background: rgba(255, 255, 255, 0.14);
    }
    :where(.pq-modal-body) {
      overflow-y: auto;
      padding: 18px 20px 22px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    :where(.pq-title-group h2) {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      color: #fff6df;
    }
    :where(.pq-title-group p) {
      margin: 3px 0 0;
      font-size: 0.85rem;
      color: rgba(215, 229, 245, 0.76);
    }
    :where(.pq-rank-card) {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 16px 18px;
      border-radius: 16px;
      background: linear-gradient(135deg, rgba(229, 184, 91, 0.14), rgba(20, 122, 156, 0.14));
      border: 1px solid rgba(229, 184, 91, 0.3);
    }
    :where(.pq-rank-left) {
      display: flex;
      align-items: center;
      gap: 14px;
      min-width: 0;
    }
    :where(.pq-rank-crest) {
      width: 52px;
      height: 52px;
      flex: 0 0 52px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at 35% 30%, rgba(229, 184, 91, 0.38), rgba(14, 30, 56, 0.92));
      border: 1.5px solid rgba(229, 184, 91, 0.72);
      color: #f6d586;
      font-weight: 800;
      font-size: 1.15rem;
    }
    :where(.pq-rank-name) {
      font-size: 1.12rem;
      font-weight: 700;
      color: #ffe9b8;
    }
    :where(.pq-rank-sub) {
      font-size: 0.82rem;
      color: rgba(225, 236, 248, 0.8);
      margin-top: 2px;
    }
    :where(.pq-rank-stats) {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    :where(.pq-stat-pill) {
      padding: 8px 12px;
      border-radius: 12px;
      background: rgba(7, 16, 31, 0.62);
      border: 1px solid rgba(255, 255, 255, 0.1);
      text-align: center;
      min-width: 86px;
    }
    :where(.pq-stat-val) {
      font-size: 1.05rem;
      font-weight: 700;
      color: #fff6df;
    }
    :where(.pq-stat-lbl) {
      font-size: 0.72rem;
      color: rgba(205, 222, 240, 0.72);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    :where(.pq-progress-bar) {
      width: 100%;
      height: 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.1);
      overflow: hidden;
      margin-top: 8px;
    }
    :where(.pq-progress-fill) {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #e5b85b, #5ce1e6);
      transition: width 300ms ease;
    }
    :where(.continent-rings) {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 10px;
    }
    @media (max-width: 720px) {
      :where(.continent-rings) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    :where(.pq-ring-btn) {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 10px 6px;
      min-height: 44px;
      border-radius: 14px;
      border: 1px solid rgba(255, 255, 255, 0.09);
      background: rgba(255, 255, 255, 0.03);
      color: #e8f1fb;
      cursor: pointer;
      transition: transform 150ms ease, border-color 150ms ease, background 150ms ease;
    }
    :where(.pq-ring-btn:hover),
    :where(.pq-ring-btn.is-active) {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(229, 184, 91, 0.55);
      transform: translateY(-1px);
    }
    :where(.pq-ring-label) {
      font-size: 0.74rem;
      font-weight: 600;
      text-align: center;
      color: rgba(226, 236, 248, 0.88);
    }
    :where(.pq-filter-row) {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    :where(.pq-pill-btn) {
      min-height: 44px;
      min-width: 44px;
      padding: 0 14px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.05);
      color: #dbe9f8;
      font-size: 0.83rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
    :where(.pq-pill-btn.is-active) {
      background: rgba(229, 184, 91, 0.22);
      border-color: rgba(229, 184, 91, 0.72);
      color: #fff2ce;
    }
    :where(.stamp-grid) {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
      gap: 12px;
    }
    :where(.stamp-card) {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 10px 8px 8px;
      min-height: 146px;
      border-radius: 14px;
      border: 1px solid rgba(255, 240, 200, 0.14);
      background:
        radial-gradient(circle at 20% 20%, rgba(255, 244, 214, 0.06), transparent 60%),
        rgba(9, 18, 34, 0.82);
      color: inherit;
      cursor: pointer;
      transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
      text-align: center;
    }
    :where(.stamp-card:hover) {
      transform: translateY(-2px);
      border-color: rgba(229, 184, 91, 0.58);
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.34);
    }
    :where(.pq-stamp-svg) {
      width: 100%;
      max-width: 176px;
      height: auto;
      display: block;
    }
    :where(.pq-empty-passport) {
      padding: 28px 20px;
      border-radius: 16px;
      border: 1.5px dashed rgba(229, 184, 91, 0.28);
      background: rgba(255, 255, 255, 0.02);
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    :where(.pq-modal-footer) {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding-top: 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    :where(.pq-btn) {
      min-height: 44px;
      min-width: 44px;
      padding: 0 16px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.07);
      color: #f0f6fc;
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      white-space: nowrap;
    }
    :where(.pq-btn:hover) {
      background: rgba(255, 255, 255, 0.14);
    }
    :where(.pq-btn-primary) {
      background: linear-gradient(135deg, #e5b85b, #cc9433);
      border-color: rgba(255, 232, 175, 0.6);
      color: #0b1426;
      font-weight: 700;
    }
    :where(.pq-btn-primary:hover) {
      filter: brightness(1.06);
    }
    :where(.pq-btn-teal) {
      background: rgba(92, 225, 230, 0.16);
      border-color: rgba(92, 225, 230, 0.5);
      color: #baf7f9;
    }
    :where(.pq-btn-danger) {
      background: rgba(235, 95, 95, 0.15);
      border-color: rgba(235, 95, 95, 0.45);
      color: #ffb8b8;
    }
    :where(.pq-quest-section) {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    :where(.pq-section-head) {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    :where(.pq-section-head h3) {
      margin: 0;
      font-size: 1rem;
      font-weight: 700;
      color: #ffe9b8;
    }
    :where(.pq-section-head span) {
      font-size: 0.8rem;
      color: rgba(205, 222, 240, 0.72);
    }
    :where(.pq-quest-grid) {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(255px, 1fr));
      gap: 12px;
    }
    :where(.quest-card) {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      padding: 14px 16px;
      border-radius: 15px;
      border: 1px solid rgba(255, 255, 255, 0.11);
      background: rgba(255, 255, 255, 0.04);
    }
    :where(.quest-card.is-complete) {
      border-color: rgba(67, 200, 159, 0.45);
      background: rgba(67, 200, 159, 0.08);
    }
    :where(.pq-card-title) {
      font-size: 0.96rem;
      font-weight: 700;
      color: #f6f9fe;
    }
    :where(.pq-card-desc) {
      font-size: 0.82rem;
      line-height: 1.42;
      color: rgba(213, 227, 243, 0.78);
    }
    :where(.pq-stops-row) {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    :where(.pq-stop-chip) {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.11);
      font-size: 0.76rem;
      color: #e4eef9;
    }
    :where(.pq-stop-chip.is-found) {
      background: rgba(67, 200, 159, 0.2);
      border-color: rgba(67, 200, 159, 0.6);
      color: #baf6e1;
    }
    :where(.pq-flag-inline) {
      display: inline-flex;
      width: 22px;
      height: 15px;
      border-radius: 2px;
      overflow: hidden;
      flex: 0 0 auto;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.16);
    }
    :where(.pq-flag-inline svg),
    :where(.pq-flag-inline img) {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    :where(.pq-flag-clue) {
      display: inline-flex;
      width: 44px;
      height: 30px;
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.2);
      vertical-align: middle;
    }
    :where(.pq-flag-clue svg),
    :where(.pq-flag-clue img) {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    :where(#quest-banner-root) {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 35;
    }
    :where(.quest-banner) {
      pointer-events: auto;
      position: fixed;
      top: calc(max(68px, env(safe-area-inset-top) + 64px));
      left: 50%;
      transform: translateX(-50%);
      width: min(560px, calc(100vw - 28px));
      max-width: 560px;
      padding: 12px 14px;
      border-radius: 16px;
      background: linear-gradient(160deg, rgba(10, 21, 39, 0.93), rgba(7, 16, 30, 0.95));
      border: 1px solid rgba(229, 184, 91, 0.36);
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      color: #eef5fc;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      flex-direction: column;
      gap: 9px;
      box-sizing: border-box;
    }
    :where(.pq-banner-top) {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    :where(.pq-banner-title) {
      font-size: 0.92rem;
      font-weight: 700;
      color: #fff2ce;
    }
    :where(.pq-banner-badge) {
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 700;
      background: rgba(229, 184, 91, 0.18);
      border: 1px solid rgba(229, 184, 91, 0.42);
      color: #ffe3a3;
      white-space: nowrap;
    }
    :where(.pq-clues-wrap) {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }
    :where(.pq-clue-chip) {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.12);
      font-size: 0.8rem;
      color: #e9f3fd;
    }
    :where(.pq-clue-chip.is-locked) {
      opacity: 0.48;
      border-style: dashed;
    }
    :where(.pq-feedback) {
      font-size: 0.84rem;
      padding: 7px 11px;
      border-radius: 10px;
      background: rgba(92, 225, 230, 0.12);
      border: 1px solid rgba(92, 225, 230, 0.34);
      color: #d6fbff;
    }
    :where(.pq-feedback.is-win) {
      background: rgba(67, 200, 159, 0.18);
      border-color: rgba(67, 200, 159, 0.56);
      color: #d5ffef;
    }
    :where(.pq-actions-row) {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    :where(.tour-card) {
      pointer-events: auto;
      position: fixed;
      bottom: calc(max(20px, env(safe-area-inset-bottom) + 16px));
      left: 50%;
      transform: translateX(-50%);
      width: min(560px, calc(100vw - 28px));
      max-width: 560px;
      padding: 14px 16px;
      border-radius: 18px;
      background: linear-gradient(160deg, rgba(10, 21, 39, 0.94), rgba(6, 14, 28, 0.96));
      border: 1px solid rgba(229, 184, 91, 0.4);
      box-shadow: 0 18px 46px rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #eef5fc;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-sizing: border-box;
    }
    :where(.pq-tour-header) {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    :where(.pq-tour-flag) {
      width: 44px;
      height: 30px;
      border-radius: 5px;
      overflow: hidden;
      flex: 0 0 44px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
    }
    :where(.pq-tour-flag svg),
    :where(.pq-tour-flag img) {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    :where(.pq-tour-kicker) {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #e5b85b;
      font-weight: 700;
    }
    :where(.pq-tour-title) {
      font-size: 1.05rem;
      font-weight: 700;
      color: #fff6df;
    }
    :where(.pq-tour-caption) {
      font-size: 0.84rem;
      line-height: 1.42;
      color: rgba(219, 232, 247, 0.86);
    }
    :where(.pq-tour-bar) {
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      overflow: hidden;
    }
    :where(.pq-tour-bar-fill) {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: linear-gradient(90deg, #e5b85b, #5ce1e6);
    }
  `,document.head.appendChild(i)}var jr=class{constructor({modalRootEl:e,bannerRootEl:t,countries:n=[],flagsMap:s={},globeEngine:r=null,ethnoAudio:a=null,speechEngine:o=null,onSelectCountry:l=null,onPassportChange:c=null,onToast:h=null}={}){e_(),this.modalRootEl=e||null,this.bannerRootEl=t||null,this.countries=Array.isArray(n)?n:[],this.flagsMap=s||{},this.globeEngine=r,this.ethnoAudio=a,this.speechEngine=o,this.onSelectCountry=typeof l=="function"?l:null,this.onPassportChange=typeof c=="function"?c:null,this.onToast=typeof h=="function"?h:null,this.byIso2=new Map,this.byIso3=new Map,this.continentTotals={};for(let u of Kr)this.continentTotals[u]=0;for(let u of this.countries){let d=Rt(u),p=qh(u);d&&this.byIso2.set(d,u),p&&this.byIso3.set(p,u);let g=In(u);this.continentTotals[g]!=null&&(this.continentTotals[g]+=1)}this.borderGraph=this._buildBorderGraph(),this.verifiedBorderRoutes=this._verifyBorderHopRoutes(),this.verifiedTrails=this._verifyTrails(),this.tourStops=this._buildTourStops(),this.state=this._loadState(),this.activeModal=null,this.passportFilter="ALL",this.resetConfirmArmed=!1,this.activeQuest=null,this.lastMysteryIso2=null,this.tourState={active:!1,paused:!1,index:0,timerId:null,startedAt:0,remainingMs:fi},this._onModalClick=this._handleModalClick.bind(this),this._onBannerClick=this._handleBannerClick.bind(this),this._onKeyDown=this._handleKeyDown.bind(this),this.modalRootEl&&this.modalRootEl.addEventListener("click",this._onModalClick),this.bannerRootEl&&this.bannerRootEl.addEventListener("click",this._onBannerClick),typeof window<"u"&&window.addEventListener("keydown",this._onKeyDown);try{this.globeEngine?.updateVisitedSet?.(this.getVisitedSet())}catch{}}_defaultState(){return{visited:{},completedQuests:[],mysteryStreak:0,bestMysteryStreak:0,depthTier:"navigator"}}_loadState(){let e=this._defaultState();try{if(typeof localStorage>"u")return e;let t=localStorage.getItem(zh);if(!t)return e;let n=JSON.parse(t);if(!n||typeof n!="object")return e;let s={};if(n.visited&&typeof n.visited=="object")for(let[o,l]of Object.entries(n.visited)){let c=String(o).toUpperCase();l&&typeof l=="object"&&(s[c]={firstVisitedAt:typeof l.firstVisitedAt=="string"?l.firstVisitedAt:new Date().toISOString(),visits:Math.max(1,Number(l.visits)||1)})}let r=Array.isArray(n.completedQuests)?[...new Set(n.completedQuests.map(String))]:[],a=_l.has(n.depthTier)?n.depthTier:"navigator";return{visited:s,completedQuests:r,mysteryStreak:Math.max(0,Number(n.mysteryStreak)||0),bestMysteryStreak:Math.max(0,Number(n.bestMysteryStreak)||0),depthTier:a}}catch{return e}}_saveState(){try{if(typeof localStorage>"u")return;localStorage.setItem(zh,JSON.stringify(this.state))}catch{}}_notifyPassportChange(){let e=this.getVisitedSet(),t=this.getRank(),n=this.getContinentalProgress();try{this.globeEngine?.updateVisitedSet?.(e)}catch{}try{this.onPassportChange?.({visitedSet:e,rank:t,continentalProgress:n})}catch{}}getVisitedSet(){return new Set(Object.keys(this.state.visited))}getRank(){let e=Object.keys(this.state.visited).length,t=this.countries.length||197,n=this.state.completedQuests.length,s=e+n,r=Jr[0];for(let a of Jr)s>=a.min&&(r=a);return{name:r.name,level:r.level,nextThreshold:r.nextThreshold,visitedCount:e,totalCount:t,completedCount:n,points:s,motto:r.motto}}getContinentalProgress(){let e={};for(let t of Kr)e[t]=0;for(let t of Object.keys(this.state.visited)){let n=this.byIso2.get(t);if(!n)continue;let s=In(n);e[s]!=null&&(e[s]+=1)}return Kr.map(t=>{let n=e[t]||0,s=this.continentTotals[t]||0,r=s>0?Math.round(n/s*100):0;return{continent:t,visited:n,total:s,percent:r,color:Is[t].color}})}getSavedDepth(){return _l.has(this.state.depthTier)?this.state.depthTier:"navigator"}saveDepth(e){_l.has(e)&&(this.state.depthTier=e,this._saveState())}recordVisit(e){let t=this._resolveCountry(e);if(!t)return;let n=Rt(t);if(!n)return;let s=this.getRank().level,r=this.state.visited[n],a=!r;if(a?this.state.visited[n]={firstVisitedAt:new Date().toISOString(),visits:1}:this.state.visited[n]={firstVisitedAt:r.firstVisitedAt||new Date().toISOString(),visits:(r.visits||1)+1},this._saveState(),this._notifyPassportChange(),a){this._playStampSound();let o=ze(t),l=Wh(t),c=Ls(t),h=In(t),u=[];l&&l.toLowerCase()!==o.toLowerCase()&&u.push(l),c&&u.push(c),h&&u.push(h);let d=this.getRank();d.level>s&&u.push(`Rank Up: ${d.name}!`);try{this.onToast?.(`Passport Stamped: ${o}`,u.join(" \xB7 "))}catch{}}this.activeModal==="passport"&&this._renderModal()}renderStampSvg(e,t){let n=this._resolveCountry(e)||e,s=Rt(n),r=t||this.state.visited[s]||{firstVisitedAt:new Date().toISOString(),visits:1};return Gh(n,r)}_resolveCountry(e){if(!e)return null;if(typeof e=="string"){let n=e.trim().toUpperCase();return this.byIso2.get(n)||this.byIso3.get(n)||null}let t=Rt(e);return t&&this.byIso2.get(t)||e}_buildBorderGraph(){let e=new Map;for(let t of this.countries){let n=Rt(t);n&&(e.has(n)||e.set(n,new Set))}for(let t of this.countries){let n=Rt(t);if(!n)continue;let s=Array.isArray(t.borders)?t.borders:[];for(let r of s){let a=String(r||"").trim().toUpperCase(),o=this.byIso2.get(a)||this.byIso3.get(a),l=o?Rt(o):"";!l||l===n||(e.get(n).add(l),e.has(l)||e.set(l,new Set),e.get(l).add(n))}}return e}_findShortestLandPath(e,t){let n=String(e||"").toUpperCase(),s=String(t||"").toUpperCase();if(!n||!s)return null;if(n===s)return[n];if(!this.borderGraph.has(n)||!this.borderGraph.has(s))return null;let r=[[n]],a=new Set([n]);for(;r.length>0;){let o=r.shift(),l=o[o.length-1],c=this.borderGraph.get(l);if(c)for(let h of c){if(h===s)return[...o,h];a.has(h)||(a.add(h),r.push([...o,h]))}}return null}_verifyBorderHopRoutes(){let e=[],t=[];for(let n of Bg){let s=this._findShortestLandPath(n.start,n.end);if(!s)continue;let r=s.length-1,a={...n,parHops:r,samplePath:s};r>=3&&r<=5?e.push(a):r>=2&&t.push(a)}return e.length?e:t}_verifyTrails(){return Og.map(e=>{let t=e.stops.filter(n=>this.byIso2.has(n));return{...e,stops:t.length?t:e.stops}})}_buildTourStops(){let e=[];for(let t of zg){let n=this.byIso2.get(t.iso2);n&&e.push({iso2:t.iso2,country:n,name:ze(n),capital:Ls(n),continent:In(n),wonder:t.wonder})}return e}_renderFlagMarkup(e,t="pq-flag-inline"){let n=String(e||"").toUpperCase(),s=this.flagsMap?.[n]||this.flagsMap?.[n.toLowerCase()],r=typeof s=="string"?s:s?.svg||s?.dataUrl||"";if(typeof r=="string"&&r.trim()){let a=r.trim();if(a.startsWith("<svg"))return`<span class="${t}" aria-hidden="true">${a}</span>`;if(a.startsWith("data:")||a.startsWith("http")||a.startsWith(".")||a.startsWith("/")||a.startsWith("assets/"))return`<span class="${t}" aria-hidden="true"><img src="${Ce(a)}" alt="${Ce(n)} flag"></span>`}return`
      <span class="${t}" aria-hidden="true">
        <svg viewBox="0 0 36 24" xmlns="http://www.w3.org/2000/svg">
          <rect width="36" height="24" rx="2" fill="#183254"/>
          <text x="18" y="15.5" fill="#f3d085" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle">${Ce(n||"??")}</text>
        </svg>
      </span>
    `}_playStampSound(){try{this.ethnoAudio?.playStampSound?.()}catch{}}_playQuestSuccess(){try{this.ethnoAudio?.playQuestSuccess?.()}catch{}}_playQuestHint(){try{this.ethnoAudio?.playQuestHint?.()}catch{}}_playMelody(e,t={}){if(!(!e||!this.ethnoAudio))try{typeof this.ethnoAudio.playTraditionalMelody=="function"&&this.ethnoAudio.playTraditionalMelody(e,{instrumentIndex:0,...t})}catch{}}_stopAudio(){try{this.ethnoAudio?.stopMelody?.(),this.ethnoAudio?.stop?.()}catch{}try{this.speechEngine?.stop?.()}catch{}}_speakGreeting(e){if(!(!e||!this.speechEngine))try{typeof this.speechEngine.speakGreeting=="function"?this.speechEngine.speakGreeting(e,{greetingOnly:!0}):typeof this.speechEngine.speak=="function"&&this.speechEngine.speak(e,{greetingOnly:!0})}catch{}}_flyToCountry(e,t={}){let n=this._resolveCountry(e);if(!n||!this.globeEngine)return;let s=Rt(n),{lat:r,lon:a}=yl(n);try{typeof this.globeEngine.flyToCountry=="function"?this.globeEngine.flyToCountry(s,t):typeof this.globeEngine.flyTo=="function"&&this.globeEngine.flyTo(r,a,t)}catch{}}_clearGlobeQuestVisuals(){try{this.globeEngine?.setBorderHopPath?.([])}catch{}try{this.globeEngine?.setConstellationArcs?.([])}catch{}}_markQuestCompleted(e){e&&(this.state.completedQuests.includes(e)||(this.state.completedQuests.push(e),this._saveState(),this._notifyPassportChange()))}openPassport(){this.activeModal="passport",this.resetConfirmArmed=!1,this._renderModal()}openQuests(){this.activeModal="quests",this.resetConfirmArmed=!1,this._renderModal()}closeModal(){!this.activeModal&&(!this.modalRootEl||!this.modalRootEl.innerHTML)||(this.activeModal=null,this.resetConfirmArmed=!1,this.modalRootEl&&(this.modalRootEl.innerHTML=""))}isModalOpen(){return this.activeModal!==null}_handleKeyDown(e){e.key==="Escape"&&this.isModalOpen()&&(e.preventDefault(),this.closeModal())}_renderModal(){if(this.modalRootEl){if(!this.activeModal){this.modalRootEl.innerHTML="";return}this.activeModal==="passport"?this.modalRootEl.innerHTML=this._buildPassportModalHtml():this.activeModal==="quests"&&(this.modalRootEl.innerHTML=this._buildQuestsModalHtml())}}_buildContinentRingSvg(e){let n=2*Math.PI*24,s=e.total>0?Math.min(1,e.visited/e.total):0,r=n*(1-s);return`
      <svg viewBox="0 0 64 64" width="58" height="58" aria-hidden="true">
        <circle cx="32" cy="32" r="24" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="5"/>
        <circle
          cx="32" cy="32" r="24"
          fill="none"
          stroke="${e.color}"
          stroke-width="5"
          stroke-linecap="round"
          stroke-dasharray="${n.toFixed(2)}"
          stroke-dashoffset="${r.toFixed(2)}"
          transform="rotate(-90 32 32)"
        />
        <text x="32" y="31" fill="#f5f9fe" font-size="11.5" font-weight="700" text-anchor="middle">${e.visited}</text>
        <text x="32" y="42" fill="rgba(205,222,240,0.72)" font-size="8.5" font-weight="600" text-anchor="middle">/${e.total}</text>
      </svg>
    `}_buildPassportModalHtml(){let e=this.getRank(),t=this.getContinentalProgress(),n=Jr.find(p=>p.level===e.level)?.min??0,s=e.nextThreshold?Math.max(0,Math.min(100,Math.round((e.points-n)/(e.nextThreshold-n)*100))):100,r=Jr.find(p=>p.level===e.level+1),a=r?`${Math.max(0,e.nextThreshold-e.points)} more stamps or quests to reach ${r.name}`:"Highest Explorer Honors Achieved",o=Object.entries(this.state.visited).map(([p,g])=>({iso2:p,info:g,country:this.byIso2.get(p)})).filter(p=>!!p.country).sort((p,g)=>{let _=Date.parse(p.info.firstVisitedAt||0)||0;return(Date.parse(g.info.firstVisitedAt||0)||0)-_}),l=this.passportFilter==="ALL"?o:o.filter(p=>In(p.country)===this.passportFilter),c=t.map(p=>{let g=Is[p.continent],_=this.passportFilter===p.continent?"is-active":"";return`
        <button
          type="button"
          class="pq-ring-btn ${_}"
          data-pq-action="filter-continent"
          data-continent="${Ce(p.continent)}"
          aria-pressed="${_?"true":"false"}"
          title="Filter stamps by ${Ce(p.continent)} (${p.visited}/${p.total})"
        >
          ${this._buildContinentRingSvg(p)}
          <span class="pq-ring-label">${Ce(g.short)}</span>
        </button>
      `}).join(""),h=[`<button type="button" class="pq-pill-btn ${this.passportFilter==="ALL"?"is-active":""}" data-pq-action="filter-continent" data-continent="ALL">All (${o.length})</button>`,...t.map(p=>`<button type="button" class="pq-pill-btn ${this.passportFilter===p.continent?"is-active":""}" data-pq-action="filter-continent" data-continent="${Ce(p.continent)}">${Ce(Is[p.continent].short)} (${p.visited})</button>`)].join(""),u=l.length>0?`<div class="stamp-grid">
          ${l.map(({iso2:p,info:g,country:_})=>`
            <button
              type="button"
              class="stamp-card"
              data-pq-action="fly-stamp"
              data-iso2="${Ce(p)}"
              title="Fly back to ${Ce(ze(_))}"
            >
              ${Gh(_,g)}
            </button>
          `).join("")}
        </div>`:`<div class="pq-empty-passport">
          <svg viewBox="0 0 184 100" width="160" height="86" aria-hidden="true" opacity="0.55">
            <circle cx="92" cy="50" r="38" fill="none" stroke="#e5b85b" stroke-width="1.6" stroke-dasharray="4 4"/>
            <text x="92" y="48" fill="#e5b85b" font-family="Georgia, serif" font-size="11" font-weight="700" letter-spacing="2" text-anchor="middle">PASSPORT</text>
            <text x="92" y="62" fill="#e5b85b" font-family="system-ui, sans-serif" font-size="8" letter-spacing="1.4" text-anchor="middle">AWAITING STAMP</text>
          </svg>
          <div style="font-size:0.95rem;font-weight:600;color:#fff2ce;">
            ${this.passportFilter==="ALL"?"Your World Passport is ready for its first ink stamp!":`No stamps collected in ${Ce(this.passportFilter)} yet.`}
          </div>
          <div style="font-size:0.83rem;color:rgba(213,227,243,0.78);max-width:420px;">
            Spin the 3D Earth and tap any nation to collect its regional vintage stamp, or set sail on a guided Grand Voyage.
          </div>
          <div class="pq-actions-row" style="justify-content:center;margin-top:4px;">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-action="launch-tour">\u26F5 Start Grand Voyage</button>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-action="switch-quests">\u{1F9ED} Open Quests</button>
          </div>
        </div>`,d=this.resetConfirmArmed?`
        <div class="pq-actions-row" style="align-items:center;">
          <span style="font-size:0.8rem;color:#ffb8b8;">Erase all passport stamps &amp; quest progress?</span>
          <button type="button" class="pq-btn pq-btn-danger" data-pq-action="confirm-reset">Confirm Reset</button>
          <button type="button" class="pq-btn" data-pq-action="cancel-reset">Cancel</button>
        </div>
      `:'<button type="button" class="pq-btn" data-pq-action="arm-reset" style="opacity:0.78;">Reset Progress</button>';return`
      <div class="atlas-modal-backdrop" data-pq-backdrop="true" role="dialog" aria-modal="true" aria-label="World Passport">
        <div class="atlas-modal">
          <div class="modal-header">
            <div class="pq-title-group">
              <h2>World Passport &amp; Stamp Book</h2>
              <p>Click any collected stamp to fly directly back to that nation</p>
            </div>
            <button type="button" class="modal-close" data-pq-action="close-modal" aria-label="Close World Passport">\u2715</button>
          </div>
          <div class="pq-modal-body">
            <div class="pq-rank-card">
              <div class="pq-rank-left">
                <div class="pq-rank-crest" aria-label="Explorer Rank Level ${e.level}">\u2726${e.level}</div>
                <div>
                  <div class="pq-rank-name">${Ce(e.name)}</div>
                  <div class="pq-rank-sub">${Ce(a)}</div>
                  <div class="pq-progress-bar" aria-hidden="true">
                    <div class="pq-progress-fill" style="width:${s}%"></div>
                  </div>
                </div>
              </div>
              <div class="pq-rank-stats">
                <div class="pq-stat-pill">
                  <div class="pq-stat-val">${e.visitedCount} / ${e.totalCount}</div>
                  <div class="pq-stat-lbl">Nations</div>
                </div>
                <div class="pq-stat-pill">
                  <div class="pq-stat-val">${e.completedCount}</div>
                  <div class="pq-stat-lbl">Quests</div>
                </div>
                <div class="pq-stat-pill">
                  <div class="pq-stat-val">${this.state.bestMysteryStreak}</div>
                  <div class="pq-stat-lbl">Best Streak</div>
                </div>
              </div>
            </div>

            <div class="continent-rings" aria-label="Continental Mastery Rings">
              ${c}
            </div>

            <div class="pq-filter-row" role="tablist" aria-label="Filter stamps by continent">
              ${h}
            </div>

            ${u}

            <div class="pq-modal-footer">
              <button type="button" class="pq-btn pq-btn-teal" data-pq-action="switch-quests">\u{1F9ED} Discovery Quests</button>
              ${d}
            </div>
          </div>
        </div>
      </div>
    `}_buildQuestsModalHtml(){let e=this.getActiveQuestState(),t=new Set(this.state.completedQuests),n=this.getVisitedSet(),s=e?`
        <div class="pq-rank-card" style="padding:12px 16px;">
          <div>
            <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.08em;color:#5ce1e6;font-weight:700;">Active Expedition</div>
            <div style="font-size:0.96rem;font-weight:700;color:#fff6df;margin-top:2px;">${Ce(e.summary)}</div>
          </div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-action="close-modal">Resume on Globe</button>
            <button type="button" class="pq-btn pq-btn-danger" data-pq-action="stop-quest">End Quest</button>
          </div>
        </div>
      `:"",r=this.verifiedBorderRoutes.slice(0,6).map((o,l)=>{let c=this.byIso2.get(o.start),h=this.byIso2.get(o.end),u=t.has(`borderhop:${o.id}`);return`
        <div class="quest-card ${u?"is-complete":""}">
          <div>
            <div class="pq-banner-top" style="margin-bottom:6px;">
              <span class="pq-card-title">${Ce(ze(c))} \u2192 ${Ce(ze(h))}</span>
              <span class="pq-banner-badge">${u?"\u2713 ":""}${o.parHops} hops</span>
            </div>
            <div class="pq-card-desc">${Ce(o.subtitle)}</div>
          </div>
          <div class="pq-actions-row" style="justify-content:space-between;align-items:center;">
            <span style="display:inline-flex;align-items:center;gap:6px;">
              ${this._renderFlagMarkup(o.start)}
              <span style="opacity:0.6;font-size:0.8rem;">\u21E2</span>
              ${this._renderFlagMarkup(o.end)}
            </span>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-action="start-borderhop" data-route-idx="${l}">
              ${u?"Replay Route":"Start Journey"}
            </button>
          </div>
        </div>
      `}).join(""),a=this.verifiedTrails.map(o=>{let l=t.has(`trail:${o.id}`),c=o.stops.map(h=>{let u=this.byIso2.get(h);return`
          <span class="pq-stop-chip ${n.has(h)?"is-found":""}">
            ${this._renderFlagMarkup(h)}
            <span>${Ce(u?ze(u):h)}</span>
          </span>
        `}).join("");return`
        <div class="quest-card ${l?"is-complete":""}">
          <div>
            <div class="pq-banner-top" style="margin-bottom:6px;">
              <span class="pq-card-title">${Ce(o.title)}</span>
              <span class="pq-banner-badge">${l?"\u2713 Complete":`${o.stops.length} stops`}</span>
            </div>
            <div class="pq-card-desc" style="margin-bottom:8px;">${Ce(o.description)}</div>
            <div class="pq-stops-row">${c}</div>
          </div>
          <div class="pq-actions-row" style="justify-content:space-between;align-items:center;margin-top:4px;">
            <span style="font-size:0.75rem;color:rgba(205,222,240,0.68);">${Ce(o.regionTag)}</span>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-action="start-trail" data-trail-id="${Ce(o.id)}">
              ${l?"Replay Trail":"Begin Trail"}
            </button>
          </div>
        </div>
      `}).join("");return`
      <div class="atlas-modal-backdrop" data-pq-backdrop="true" role="dialog" aria-modal="true" aria-label="Discovery Quests">
        <div class="atlas-modal">
          <div class="modal-header">
            <div class="pq-title-group">
              <h2>Open-World Discovery Quests</h2>
              <p>Play directly on the 3D Earth \u2014 listen to melodies, cross borders, and illuminate cultural trails</p>
            </div>
            <button type="button" class="modal-close" data-pq-action="close-modal" aria-label="Close Quests">\u2715</button>
          </div>
          <div class="pq-modal-body">
            ${s}

            <section class="pq-quest-section">
              <div class="pq-section-head">
                <h3>\u{1F50A} Audio &amp; Flag Mystery</h3>
                <span>Streak: ${this.state.mysteryStreak} \xB7 Best: ${this.state.bestMysteryStreak}</span>
              </div>
              <div class="quest-card" style="background:linear-gradient(135deg, rgba(229,184,91,0.12), rgba(20,122,156,0.12));border-color:rgba(229,184,91,0.34);">
                <div class="pq-banner-top" style="flex-wrap:wrap;">
                  <div style="flex:1;min-width:220px;">
                    <div class="pq-card-title">Listen, Spin &amp; Deduce!</div>
                    <div class="pq-card-desc" style="margin-top:4px;">
                      A mystery country's traditional music plays across the globe. Spin the Earth and click your guess \u2014 every miss reveals exact distance, compass bearing, native greetings, wildlife, and its flag crest!
                    </div>
                  </div>
                  <button type="button" class="pq-btn pq-btn-primary" data-pq-action="start-mystery">
                    \u{1F3B5} Launch Mystery
                  </button>
                </div>
              </div>
            </section>

            <section class="pq-quest-section">
              <div class="pq-section-head">
                <h3>\u{1F9ED} Border-Hop Overland Journeys</h3>
                <span>Click neighboring countries sharing a real land border</span>
              </div>
              <div class="pq-quest-grid">
                ${r}
              </div>
            </section>

            <section class="pq-quest-section">
              <div class="pq-section-head">
                <h3>\u2728 Ethnomusicology &amp; Wonder Trails</h3>
                <span>Visit all 4 stops in any order to light up glowing globe constellations</span>
              </div>
              <div class="pq-quest-grid">
                ${a}
              </div>
            </section>

            <div class="pq-modal-footer">
              <button type="button" class="pq-btn" data-pq-action="switch-passport">\u{1F6C2} World Passport</button>
              <button type="button" class="pq-btn pq-btn-primary" data-pq-action="launch-tour">\u26F5 Launch Grand Voyage Tour</button>
            </div>
          </div>
        </div>
      </div>
    `}_handleModalClick(e){if(e.target&&e.target.dataset&&e.target.dataset.pqBackdrop==="true"){this.closeModal();return}let t=e.target?.closest?.("[data-pq-action]");if(!t)return;let n=t.dataset.pqAction;if(n==="close-modal")this.closeModal();else if(n==="filter-continent"){let s=t.dataset.continent||"ALL";this.passportFilter=this.passportFilter===s&&s!=="ALL"?"ALL":s,this._renderModal()}else if(n==="fly-stamp"){let s=t.dataset.iso2;this.closeModal(),s&&(this.onSelectCountry?this.onSelectCountry(s,{fly:!0,openDossier:!0,source:"passport"}):this._flyToCountry(s))}else if(n==="arm-reset")this.resetConfirmArmed=!0,this._renderModal();else if(n==="cancel-reset")this.resetConfirmArmed=!1,this._renderModal();else if(n==="confirm-reset")this._resetProgress();else if(n==="switch-quests")this.openQuests();else if(n==="switch-passport")this.openPassport();else if(n==="start-mystery")this.startMysteryQuest();else if(n==="start-borderhop"){let s=Number(t.dataset.routeIdx);this.startBorderHopQuest(Number.isFinite(s)?s:0)}else n==="start-trail"?this.startTrailQuest(t.dataset.trailId):n==="stop-quest"?(this.stopQuest(),this._renderModal()):n==="launch-tour"&&(this.closeModal(),this.startTour())}_resetProgress(){this.state={...this._defaultState(),depthTier:this.state.depthTier},this.passportFilter="ALL",this.resetConfirmArmed=!1,this._saveState(),this._notifyPassportChange(),this.onToast?.("World Passport Reset","All stamps cleared \u2014 a fresh journey begins."),this.activeModal==="passport"&&this._renderModal()}startMysteryQuest(){this.closeModal(),this.tourState.active&&this.stopTour(),this._clearGlobeQuestVisuals();let e=Fg.map(a=>this.byIso2.get(a)).filter(Boolean),t=e.length>0?e:this.countries;if(!t.length)return;let n=t.length>1?t.filter(a=>Rt(a)!==this.lastMysteryIso2):t,s=n[Math.floor(Math.random()*n.length)]||t[0],r=Rt(s);this.lastMysteryIso2=r,this.activeQuest={type:"mystery",target:s,targetIso2:r,clueLevel:1,guesses:[],feedback:null,solved:!1},this._playMelody(s),this._renderBanner()}_handleMysteryClick(e){let t=this.activeQuest;if(!t||t.type!=="mystery")return{consumed:!1};if(t.solved)return{consumed:!1};let n=Rt(e),s=t.target;if(n===t.targetIso2)return t.solved=!0,t.clueLevel=4,t.feedback=`Brilliant! You found ${ze(s)} (${Ls(s)||In(s)}) in ${t.guesses.length+1} ${t.guesses.length===0?"try":"tries"}!`,this.state.mysteryStreak+=1,this.state.mysteryStreak>this.state.bestMysteryStreak&&(this.state.bestMysteryStreak=this.state.mysteryStreak),this._saveState(),this._markQuestCompleted(`mystery:${t.targetIso2}`),this._playQuestSuccess(),this.recordVisit(s),this.onSelectCountry?this.onSelectCountry(t.targetIso2,{openDossier:!1,fly:!0,source:"quest-win"}):this._flyToCountry(s),this._renderBanner(),{consumed:!0};let r=yl(e),a=yl(s),o=Math.round(Wg(r.lat,r.lon,a.lat,a.lon)),l=$g(r.lat,r.lon,a.lat,a.lon);return t.guesses.push({iso2:n,name:ze(e),distKm:o,dir:l}),t.clueLevel=Math.min(4,t.clueLevel+1),t.feedback=`Not ${ze(e)} \u2014 try ${o.toLocaleString()} km ${l.name}! (${l.arrow})`,this._playQuestHint(),this._renderBanner(),{consumed:!0}}startBorderHopQuest(e){if(this.closeModal(),this.tourState.active&&this.stopTour(),this._clearGlobeQuestVisuals(),!this.verifiedBorderRoutes.length){this.onToast?.("Overland Routes Unavailable","Border data is not loaded yet.");return}let t=Number(e);if(!Number.isFinite(t)||t<0||t>=this.verifiedBorderRoutes.length){let r=this.verifiedBorderRoutes.findIndex(a=>!this.state.completedQuests.includes(`borderhop:${a.id}`));t=r>=0?r:Math.floor(Math.random()*this.verifiedBorderRoutes.length)}let n=this.verifiedBorderRoutes[t],s=this.byIso2.get(n.start);this.activeQuest={type:"borderhop",routeIdx:t,route:n,chain:[n.start],feedback:`Starting in ${ze(s)}. Click a country sharing a land border to head toward ${ze(this.byIso2.get(n.end))}!`,solved:!1};try{this.globeEngine?.setBorderHopPath?.(this.activeQuest.chain)}catch{}this._flyToCountry(n.start),this._renderBanner()}_handleBorderHopClick(e){let t=this.activeQuest;if(!t||t.type!=="borderhop")return{consumed:!1};if(t.solved)return{consumed:!1};let n=Rt(e),s=t.chain[t.chain.length-1],r=this.byIso2.get(s),a=this.byIso2.get(t.route.end);if(n===s)return t.feedback=`You are already in ${ze(r)} \u2014 click a land-bordering neighbor!`,this._renderBanner(),{consumed:!0};let o=this.borderGraph.get(s);if(o&&o.has(n)){t.chain.push(n);try{this.globeEngine?.setBorderHopPath?.(t.chain)}catch{}if(this.recordVisit(e),n===t.route.end){t.solved=!0;let l=t.chain.length-1;t.feedback=`Overland Route Complete! Reached ${ze(a)} in ${l} ${l===1?"hop":"hops"} (Optimal: ${t.route.parHops}).`,this._markQuestCompleted(`borderhop:${t.route.id}`),this._playQuestSuccess(),this._flyToCountry(e)}else t.feedback=`Crossed into ${ze(e)}! Continue overland toward ${ze(a)}.`,this._playQuestHint(),this._flyToCountry(e);return this._renderBanner(),{consumed:!0}}return t.feedback=`${ze(e)} doesn't border ${ze(r)}. Click a country sharing a land border with ${ze(r)}!`,this._playQuestHint(),this._renderBanner(),{consumed:!0}}startTrailQuest(e){this.closeModal(),this.tourState.active&&this.stopTour(),this._clearGlobeQuestVisuals();let t=this.verifiedTrails.find(n=>n.id===e)||this.verifiedTrails[0];if(t){this.activeQuest={type:"trail",trail:t,foundStops:[],solved:!1,feedback:`Click the ${t.stops.length} nations below on the 3D globe in any order to light up the constellation!`};try{this.globeEngine?.setConstellationArcs?.([])}catch{}this._renderBanner()}}_handleTrailClick(e){let t=this.activeQuest;if(!t||t.type!=="trail")return{consumed:!1};let n=Rt(e);if(t.trail.stops.includes(n)&&!t.foundStops.includes(n)){t.foundStops.push(n);try{this.globeEngine?.setConstellationArcs?.(t.foundStops)}catch{}t.foundStops.length>=t.trail.stops.length?(t.solved=!0,t.feedback=`Constellation Complete! All ${t.trail.stops.length} cultural stops of ${t.trail.title} illuminated!`,this._markQuestCompleted(`trail:${t.trail.id}`),this._playQuestSuccess(),this.onToast?.(`Trail Complete: ${t.trail.title}`,"All 4 cultural stops illuminated across the globe!")):t.feedback=`Illuminated ${ze(e)} (${t.foundStops.length}/${t.trail.stops.length}). Keep exploring!`,this._renderBanner()}return{consumed:!1}}stopQuest(){this.activeQuest=null,this._stopAudio(),this._clearGlobeQuestVisuals(),this._renderBanner()}handleCountryClick(e){let t=this._resolveCountry(e);return t?this.tourState.active?(this.stopTour(),{consumed:!1}):this.activeQuest?this.activeQuest.type==="mystery"?this._handleMysteryClick(t):this.activeQuest.type==="borderhop"?this._handleBorderHopClick(t):this.activeQuest.type==="trail"?this._handleTrailClick(t):{consumed:!1}:{consumed:!1}:{consumed:!1}}getActiveQuestState(){let e=this.activeQuest;if(!e)return null;if(e.type==="mystery")return{type:"mystery",summary:"Audio & Flag Mystery",progress:{clueLevel:e.clueLevel,guesses:e.guesses.length,solved:e.solved,streak:this.state.mysteryStreak}};if(e.type==="borderhop"){let t=ze(this.byIso2.get(e.route.start)),n=ze(this.byIso2.get(e.route.end));return{type:"borderhop",summary:`${t} \u2192 ${n}`,progress:{hops:e.chain.length-1,parHops:e.route.parHops,chain:[...e.chain],solved:e.solved}}}return e.type==="trail"?{type:"trail",summary:e.trail.title,progress:{found:e.foundStops.length,total:e.trail.stops.length,foundStops:[...e.foundStops],stops:[...e.trail.stops],solved:e.solved}}:null}startTour(){this.tourStops.length&&(this.closeModal(),this.activeQuest&&this.stopQuest(),this._clearTourTimer(),this.tourState.active=!0,this.tourState.paused=!1,this.tourState.index=0,this.tourState.remainingMs=fi,this._visitTourStop(0))}stopTour(){this.tourState.active&&(this._clearTourTimer(),this.tourState.active=!1,this.tourState.paused=!1,this._stopAudio(),this._clearGlobeQuestVisuals(),this._renderBanner())}toggleTour(){this.tourState.active?this.stopTour():this.startTour()}isTourActive(){return this.tourState.active}_clearTourTimer(){this.tourState.timerId!=null&&(clearTimeout(this.tourState.timerId),this.tourState.timerId=null)}_scheduleNextTourStop(e=fi){this._clearTourTimer(),!(!this.tourState.active||this.tourState.paused)&&(this.tourState.startedAt=Date.now(),this.tourState.remainingMs=e,this.tourState.timerId=setTimeout(()=>{if(!this.tourState.active||this.tourState.paused)return;let t=(this.tourState.index+1)%this.tourStops.length;this._visitTourStop(t)},e))}_visitTourStop(e){if(!this.tourStops.length)return;this.tourState.index=(e%this.tourStops.length+this.tourStops.length)%this.tourStops.length;let t=this.tourStops[this.tourState.index],n=this.tourStops.slice(0,this.tourState.index+1).map(s=>s.iso2);try{this.globeEngine?.setConstellationArcs?.(n)}catch{}this.onSelectCountry?this.onSelectCountry(t.iso2,{openDossier:!1,fly:!0,source:"tour"}):this._flyToCountry(t.country),this._stopAudio(),this._playMelody(t.country),this._renderBanner(),this._scheduleNextTourStop(fi)}_toggleTourPause(){if(this.tourState.active)if(this.tourState.paused)this.tourState.paused=!1,this._renderBanner(),this._scheduleNextTourStop(Math.max(1500,this.tourState.remainingMs||fi));else{let e=Date.now()-(this.tourState.startedAt||Date.now());this.tourState.remainingMs=Math.max(1500,(this.tourState.remainingMs||fi)-e),this.tourState.paused=!0,this._clearTourTimer(),this._stopAudio(),this._renderBanner()}}_renderBanner(){if(this.bannerRootEl){if(this.tourState.active){this.bannerRootEl.innerHTML=this._buildTourCardHtml(),this._animateTourProgressBar();return}if(!this.activeQuest){this.bannerRootEl.innerHTML="";return}this.activeQuest.type==="mystery"?this.bannerRootEl.innerHTML=this._buildMysteryBannerHtml():this.activeQuest.type==="borderhop"?this.bannerRootEl.innerHTML=this._buildBorderHopBannerHtml():this.activeQuest.type==="trail"&&(this.bannerRootEl.innerHTML=this._buildTrailBannerHtml())}}_buildMysteryBannerHtml(){let e=this.activeQuest,t=e.target;if(e.solved)return`
        <div class="quest-banner" role="region" aria-label="Mystery Solved">
          <div class="pq-banner-top">
            <div style="display:flex;align-items:center;gap:10px;">
              ${this._renderFlagMarkup(e.targetIso2,"pq-flag-clue")}
              <div>
                <div class="pq-banner-title">\u{1F389} ${Ce(ze(t))} Discovered!</div>
                <div style="font-size:0.78rem;color:rgba(213,227,243,0.8);">
                  ${Ce(Ls(t))} \xB7 ${Ce(In(t))}
                </div>
              </div>
            </div>
            <span class="pq-banner-badge">\u{1F525} Streak ${this.state.mysteryStreak}</span>
          </div>
          <div class="pq-feedback is-win">${Ce(e.feedback)}</div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="next-mystery">\u{1F3B5} Next Mystery</button>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="open-target-dossier">\u{1F4D6} Open Dossier</button>
            <button type="button" class="pq-btn" data-pq-banner="stop-quest">Done</button>
          </div>
        </div>
      `;let n=Xg(t),s=Yg(t),r=Zg(t);return`
      <div class="quest-banner" role="region" aria-label="Audio and Flag Mystery Quest">
        <div class="pq-banner-top">
          <div class="pq-banner-title">\u{1F50A} Mystery Signal \u2014 Listen &amp; click the country on the globe!</div>
          <span class="pq-banner-badge">Streak ${this.state.mysteryStreak}</span>
        </div>

        <div class="pq-clues-wrap">
          <span class="pq-clue-chip">\u{1F3B5} ${Ce(n)}</span>
          ${e.clueLevel>=2?`<span class="pq-clue-chip">\u{1F4AC} ${Ce(s)}</span>`:'<span class="pq-clue-chip is-locked">\u{1F512} Clue 2: Greeting</span>'}
          ${e.clueLevel>=3?`<span class="pq-clue-chip">\u{1F30D} ${Ce(r)}</span>`:'<span class="pq-clue-chip is-locked">\u{1F512} Clue 3: Region &amp; Culture</span>'}
          ${e.clueLevel>=4?`<span class="pq-clue-chip" style="padding:3px 8px;">Flag: ${this._renderFlagMarkup(e.targetIso2,"pq-flag-clue")}</span>`:'<span class="pq-clue-chip is-locked">\u{1F512} Clue 4: Flag Crest</span>'}
        </div>

        ${e.feedback?`<div class="pq-feedback">${Ce(e.feedback)}</div>`:""}

        <div class="pq-actions-row">
          <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="replay-music">\u{1F3B5} Replay Music</button>
          <button type="button" class="pq-btn" data-pq-banner="hear-greeting">\u{1F5E3} Hear Greeting</button>
          ${e.clueLevel<4?'<button type="button" class="pq-btn" data-pq-banner="mystery-hint">\u{1F4A1} Hint</button>':""}
          <button type="button" class="pq-btn" data-pq-banner="skip-mystery">\u23ED Skip</button>
          <button type="button" class="pq-btn" data-pq-banner="stop-quest">\u2715 Exit</button>
        </div>
      </div>
    `}_buildBorderHopBannerHtml(){let e=this.activeQuest,t=this.byIso2.get(e.route.start),n=this.byIso2.get(e.route.end),s=e.chain.length-1,r=e.chain.map(a=>{let o=this.byIso2.get(a);return`<span class="pq-stop-chip is-found">${this._renderFlagMarkup(a)} ${Ce(o?ze(o):a)}</span>`}).join('<span style="opacity:0.6;align-self:center;">\u2192</span>');return`
      <div class="quest-banner" role="region" aria-label="Border-Hop Overland Quest">
        <div class="pq-banner-top">
          <div class="pq-banner-title">
            \u{1F9ED} Overland: ${Ce(ze(t))} \u2192 ${Ce(ze(n))}
          </div>
          <span class="pq-banner-badge">Hops: ${s} (Par ${e.route.parHops})</span>
        </div>

        <div class="pq-stops-row" style="align-items:center;">
          ${r}
          ${e.solved?"":`<span style="opacity:0.6;">\u2192 \u2026 \u2192</span><span class="pq-stop-chip">${this._renderFlagMarkup(e.route.end)} ${Ce(ze(n))}</span>`}
        </div>

        ${e.feedback?`<div class="pq-feedback ${e.solved?"is-win":""}">${Ce(e.feedback)}</div>`:""}

        <div class="pq-actions-row">
          ${e.solved?`
              <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="next-borderhop">\u{1F9ED} Next Route</button>
              <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="open-border-end-dossier">\u{1F4D6} Open Dossier</button>
              <button type="button" class="pq-btn" data-pq-banner="stop-quest">Done</button>
            `:`
              <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="borderhop-hint">\u{1F4A1} Next Border Hint</button>
              ${e.chain.length>1?'<button type="button" class="pq-btn" data-pq-banner="borderhop-undo">\u21A9 Undo Hop</button>':""}
              <button type="button" class="pq-btn" data-pq-banner="borderhop-focus">\u{1F3AF} Focus Here</button>
              <button type="button" class="pq-btn" data-pq-banner="stop-quest">\u2715 Exit</button>
            `}
        </div>
      </div>
    `}_buildTrailBannerHtml(){let e=this.activeQuest,t=e.trail.stops.map(n=>{let s=this.byIso2.get(n),r=e.foundStops.includes(n);return`
        <button
          type="button"
          class="pq-stop-chip ${r?"is-found":""}"
          style="min-height:44px;cursor:pointer;"
          data-pq-banner="trail-fly-stop"
          data-iso2="${Ce(n)}"
          title="Locate ${Ce(s?ze(s):n)}"
        >
          ${this._renderFlagMarkup(n)}
          <span>${r?"\u2713 ":""}${Ce(s?ze(s):n)}</span>
        </button>
      `}).join("");return`
      <div class="quest-banner" role="region" aria-label="Ethnomusicology Wonder Trail">
        <div class="pq-banner-top">
          <div class="pq-banner-title">\u2728 ${Ce(e.trail.title)}</div>
          <span class="pq-banner-badge">${e.foundStops.length} / ${e.trail.stops.length}</span>
        </div>

        <div class="pq-stops-row">
          ${t}
        </div>

        ${e.feedback?`<div class="pq-feedback ${e.solved?"is-win":""}">${Ce(e.feedback)}</div>`:""}

        <div class="pq-actions-row">
          ${e.solved?'<button type="button" class="pq-btn pq-btn-primary" data-pq-banner="open-quests">\u2728 Choose Another Trail</button>':""}
          <button type="button" class="pq-btn" data-pq-banner="stop-quest">${e.solved?"Done":"\u2715 Exit Trail"}</button>
        </div>
      </div>
    `}_buildTourCardHtml(){let e=this.tourStops[this.tourState.index];if(!e)return"";let t=this.tourState.index+1,n=this.tourStops.length;return`
      <div class="tour-card" role="region" aria-label="Grand Voyage Guided World Tour">
        <div class="pq-tour-header">
          ${this._renderFlagMarkup(e.iso2,"pq-tour-flag")}
          <div style="flex:1;min-width:0;">
            <div class="pq-tour-kicker">Grand Voyage \xB7 Stop ${t} of ${n} \xB7 ${Ce(e.continent)}</div>
            <div class="pq-tour-title">${Ce(e.name)}${e.capital?` \u2014 ${Ce(e.capital)}`:""}</div>
          </div>
        </div>
        <div class="pq-tour-caption">${Ce(e.wonder)}</div>
        <div class="pq-tour-bar" aria-hidden="true">
          <div class="pq-tour-bar-fill" id="pq-tour-bar-fill"></div>
        </div>
        <div class="pq-actions-row" style="justify-content:space-between;">
          <div class="pq-actions-row">
            <button type="button" class="pq-btn" data-pq-banner="tour-prev" aria-label="Previous stop">\u25C0 Prev</button>
            <button type="button" class="pq-btn" data-pq-banner="tour-pause" aria-label="${this.tourState.paused?"Resume tour":"Pause tour"}">
              ${this.tourState.paused?"\u25B6 Play":"\u23F8 Pause"}
            </button>
            <button type="button" class="pq-btn" data-pq-banner="tour-next" aria-label="Next stop">Next \u25B6</button>
          </div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="tour-explore">\u{1F9ED} Explore Here</button>
            <button type="button" class="pq-btn" data-pq-banner="tour-exit" aria-label="Exit Grand Voyage">\u2715 Exit</button>
          </div>
        </div>
      </div>
    `}_animateTourProgressBar(){if(!this.bannerRootEl||!this.tourState.active)return;let e=this.bannerRootEl.querySelector("#pq-tour-bar-fill");if(e){if(this.tourState.paused){let t=Math.max(0,Math.min(100,Math.round((1-this.tourState.remainingMs/fi)*100)));e.style.transition="none",e.style.width=`${t}%`;return}e.style.transition="none",e.style.width="0%",requestAnimationFrame(()=>{e.isConnected&&(e.style.transition=`width ${this.tourState.remainingMs}ms linear`,e.style.width="100%")})}}_handleBannerClick(e){let t=e.target?.closest?.("[data-pq-banner]");if(!t)return;let n=t.dataset.pqBanner,s=this.activeQuest;if(n==="replay-music"&&s?.type==="mystery")this._playMelody(s.target);else if(n==="hear-greeting"&&s?.type==="mystery")this._speakGreeting(s.target),s.clueLevel<2&&(s.clueLevel=2,this._renderBanner());else if(n==="mystery-hint"&&s?.type==="mystery")s.clueLevel<4&&(s.clueLevel+=1,this._playQuestHint(),this._renderBanner());else if(n==="skip-mystery"&&s?.type==="mystery"){let r=ze(s.target);this.state.mysteryStreak=0,this._saveState(),this.onToast?.(`Mystery Revealed: ${r}`,"Loading a fresh musical signal\u2026"),this.startMysteryQuest()}else if(n==="next-mystery")this.startMysteryQuest();else if(n==="open-target-dossier"&&s?.type==="mystery"){let r=s.targetIso2;this.stopQuest(),this.onSelectCountry?.(r,{openDossier:!0,fly:!0})}else if(n==="borderhop-hint"&&s?.type==="borderhop"){let r=s.chain[s.chain.length-1],a=this._findShortestLandPath(r,s.route.end);if(a&&a.length>=2){let o=a[1],l=this.byIso2.get(o);s.feedback=`Hint: Try crossing into ${ze(l)} next!`,this._playQuestHint(),this._renderBanner()}}else if(n==="borderhop-undo"&&s?.type==="borderhop"){if(s.chain.length>1){s.chain.pop();let r=s.chain[s.chain.length-1];try{this.globeEngine?.setBorderHopPath?.(s.chain)}catch{}s.feedback=`Stepped back to ${ze(this.byIso2.get(r))}.`,this._flyToCountry(r),this._renderBanner()}}else if(n==="borderhop-focus"&&s?.type==="borderhop"){let r=s.chain[s.chain.length-1];this._flyToCountry(r)}else if(n==="next-borderhop"&&s?.type==="borderhop"){let r=(s.routeIdx+1)%Math.max(1,this.verifiedBorderRoutes.length);this.startBorderHopQuest(r)}else if(n==="open-border-end-dossier"&&s?.type==="borderhop"){let r=s.route.end;this.stopQuest(),this.onSelectCountry?.(r,{openDossier:!0,fly:!0})}else if(n==="trail-fly-stop"&&s?.type==="trail"){let r=t.dataset.iso2;r&&this._flyToCountry(r)}else if(n==="open-quests")this.openQuests();else if(n==="stop-quest")this.stopQuest();else if(n==="tour-prev"&&this.tourState.active)this._visitTourStop(this.tourState.index-1);else if(n==="tour-next"&&this.tourState.active)this._visitTourStop(this.tourState.index+1);else if(n==="tour-pause"&&this.tourState.active)this._toggleTourPause();else if(n==="tour-explore"&&this.tourState.active){let r=this.tourStops[this.tourState.index];this.stopTour(),r&&(this.onSelectCountry?this.onSelectCountry(r.iso2,{openDossier:!0,fly:!0,source:"tour-breakaway"}):this._flyToCountry(r.country))}else n==="tour-exit"&&this.stopTour()}};function t_(i,e,t){return i<e?e:i>t?t:i}function n_(i,e,t=0){if(!Number.isFinite(i)||!Number.isFinite(e)||i<=0||e<=0)return{ratio:1,smoothLog:Number.isFinite(t)?t:0};let n=t_(Math.log(i/e),-.24,.24),r=(Number.isFinite(t)?t:0)*.22+n*.78;return{ratio:Math.exp(r),smoothLog:r}}function $h(i){if(!i||typeof i!="object")return!1;let e=(i.tagName||"").toUpperCase();return!!(e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||i.isContentEditable)}var Qr=class{constructor(e,t={}){this.canvasEl=e,this.callbacks=t,this.pointers=new Map,this._wasPinching=!1,this._prevPinchDist=0,this._smoothPinchLog=0,this._pinchGuardUntil=0,this._tapCandidate=null,this._lastTap=null,this._disposed=!1,this.canvasEl&&this.canvasEl.style&&(this.canvasEl.style.touchAction="none"),this._onPointerDown=this._handlePointerDown.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerUp=this._handlePointerUp.bind(this),this._onPointerCancel=this._handlePointerCancel.bind(this),this._onPointerLeave=this._handlePointerLeave.bind(this),this._onTouchPrevent=this._handleTouchPrevent.bind(this),this._onGesturePrevent=this._handleGesturePrevent.bind(this),this._onWheel=this._handleWheel.bind(this),this._onKeyDown=this._handleKeyDown.bind(this),this._bindEvents()}_bindEvents(){let e=this.canvasEl;e&&(e.addEventListener("pointerdown",this._onPointerDown),e.addEventListener("pointermove",this._onPointerMove),e.addEventListener("pointerup",this._onPointerUp),e.addEventListener("pointercancel",this._onPointerCancel),e.addEventListener("pointerleave",this._onPointerLeave),e.addEventListener("touchstart",this._onTouchPrevent,{passive:!1}),e.addEventListener("touchmove",this._onTouchPrevent,{passive:!1}),e.addEventListener("gesturestart",this._onGesturePrevent,{passive:!1}),e.addEventListener("gesturechange",this._onGesturePrevent,{passive:!1}),e.addEventListener("wheel",this._onWheel,{passive:!1}),window.addEventListener("keydown",this._onKeyDown))}_handleTouchPrevent(e){e.cancelable&&e.preventDefault()}_handleGesturePrevent(e){e.cancelable&&e.preventDefault()}_getTwoPointerMetrics(){let e=this.pointers.values(),t=e.next().value,n=e.next().value;if(!t||!n)return null;let s=Math.hypot(n.x-t.x,n.y-t.y),r=(t.x+n.x)*.5,a=(t.y+n.y)*.5;return{dist:s,midX:r,midY:a}}_handlePointerDown(e){if(this._disposed||e.pointerType==="mouse"&&e.button!==0)return;let t=performance.now();try{this.canvasEl.setPointerCapture(e.pointerId)}catch{}let n={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,pointerType:e.pointerType||"mouse",downTime:t,totalTravel:0,dragStarted:!1};if(this.pointers.set(e.pointerId,n),this.pointers.size>=2){this._wasPinching=!0,this._tapCandidate=null,this._smoothPinchLog=0;let s=this._getTwoPointerMetrics();this._prevPinchDist=s?s.dist:0;for(let r of this.pointers.values())r.dragStarted=!1;return}this.pointers.size===1&&t>=this._pinchGuardUntil?this._tapCandidate={id:e.pointerId,startX:e.clientX,startY:e.clientY,downTime:t,totalTravel:0}:this._tapCandidate=null}_handlePointerMove(e){if(this._disposed)return;if(e.pointerType==="mouse"&&e.buttons===0&&this.pointers.size===0){this.callbacks.onHover?.(e.clientX,e.clientY);return}let t=this.pointers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,s=e.clientY-t.y,r=Math.hypot(n,s);if(t.x=e.clientX,t.y=e.clientY,t.totalTravel+=r,this.pointers.size>=2){this._wasPinching=!0,this._tapCandidate=null;let o=this._getTwoPointerMetrics();if(o&&o.dist>1)if(this._prevPinchDist>1){let{ratio:l,smoothLog:c}=n_(this._prevPinchDist,o.dist,this._smoothPinchLog);this._smoothPinchLog=c,this._prevPinchDist=o.dist,this.callbacks.onPinch?.(l,o.midX,o.midY)}else this._prevPinchDist=o.dist;return}let a=performance.now();if(this._tapCandidate&&this._tapCandidate.id===e.pointerId){this._tapCandidate.totalTravel+=r;let o=Math.hypot(e.clientX-this._tapCandidate.startX,e.clientY-this._tapCandidate.startY);(this._tapCandidate.totalTravel>=12||o>=12)&&(this._tapCandidate=null)}a<this._pinchGuardUntil||(t.dragStarted?(n!==0||s!==0)&&this.callbacks.onDrag?.(n,s):t.totalTravel>=2.5&&(t.dragStarted=!0,this.callbacks.onDrag?.(n,s)))}_finishPointer(e,t){if(this._disposed)return;let n=this.pointers.size,s=this.pointers.delete(e.pointerId);try{this.canvasEl.hasPointerCapture?.(e.pointerId)&&this.canvasEl.releasePointerCapture(e.pointerId)}catch{}if(!s)return;let r=performance.now();if(n>=2||this._wasPinching){this._pinchGuardUntil=r+180,this._prevPinchDist=0,this._smoothPinchLog=0,this._tapCandidate=null;for(let o of this.pointers.values())o.startX=o.x,o.startY=o.y,o.totalTravel=0,o.dragStarted=!1;this.pointers.size===0&&(this._wasPinching=!1);return}let a=this._tapCandidate;if(this._tapCandidate=null,!t&&a&&a.id===e.pointerId&&r>=this._pinchGuardUntil){let o=r-a.downTime,l=Math.hypot(e.clientX-a.startX,e.clientY-a.startY);if(a.totalTravel<12&&l<12&&o<320){let c=this._lastTap;c&&r-c.time<360&&Math.hypot(e.clientX-c.x,e.clientY-c.y)<40?(this._lastTap=null,this.callbacks.onDoubleTap?.(e.clientX,e.clientY)):(this._lastTap={time:r,x:e.clientX,y:e.clientY},this.callbacks.onTap?.(e.clientX,e.clientY))}}}_handlePointerUp(e){this._finishPointer(e,!1)}_handlePointerCancel(e){this._finishPointer(e,!0)}_handlePointerLeave(e){this._disposed||e.pointerType==="mouse"&&this.pointers.size===0&&this.callbacks.onHover?.(null,null)}_handleWheel(e){if(this._disposed)return;e.cancelable&&e.preventDefault();let t=e.deltaY;e.deltaMode===1?t*=18:e.deltaMode===2&&(t*=120),this.callbacks.onWheel?.(t,e.clientX,e.clientY)}_handleKeyDown(e){if(this._disposed||e.metaKey||e.ctrlKey||e.altKey||$h(e.target)||$h(document.activeElement))return;let t=e.key,n=null;if(t==="ArrowLeft"?n={type:"spin",dx:1,dy:0,key:t}:t==="ArrowRight"?n={type:"spin",dx:-1,dy:0,key:t}:t==="ArrowUp"?n={type:"spin",dx:0,dy:1,key:t}:t==="ArrowDown"?n={type:"spin",dx:0,dy:-1,key:t}:t==="+"||t==="="?n={type:"zoom",direction:"in",key:t}:t==="-"||t==="_"?n={type:"zoom",direction:"out",key:t}:t==="Escape"?n={type:"escape",key:t}:t>="1"&&t<="8"&&(n={type:"pad",index:Number(t)-1,key:t}),!n)return;this.callbacks.onKeyAction?.(n)!==!1&&(n.type==="spin"||n.type==="zoom")&&e.preventDefault()}dispose(){if(this._disposed)return;this._disposed=!0,this.pointers.clear(),this._tapCandidate=null,this._lastTap=null;let e=this.canvasEl;e&&(e.removeEventListener("pointerdown",this._onPointerDown),e.removeEventListener("pointermove",this._onPointerMove),e.removeEventListener("pointerup",this._onPointerUp),e.removeEventListener("pointercancel",this._onPointerCancel),e.removeEventListener("pointerleave",this._onPointerLeave),e.removeEventListener("touchstart",this._onTouchPrevent),e.removeEventListener("touchmove",this._onTouchPrevent),e.removeEventListener("gesturestart",this._onGesturePrevent),e.removeEventListener("gesturechange",this._onGesturePrevent),e.removeEventListener("wheel",this._onWheel)),window.removeEventListener("keydown",this._onKeyDown)}};var ea=["daylight","realtime","night"],i_=new Set(["explorer","navigator","scholar"]);function s_(i){return Array.isArray(i)?i:i&&Array.isArray(i.countries)?i.countries:i&&typeof i=="object"?Object.values(i):[]}function r_(i){return Array.isArray(i?.music?.instruments)&&i.music.instruments.length?i.music.instruments:Array.isArray(i?.instruments)&&i.instruments.length?i.instruments:[]}function vl(i,e){if(typeof e=="number"&&Number.isFinite(e))return Math.max(0,Math.floor(e));if(!e||typeof e!="string")return 0;let t=e.toLowerCase().trim(),n=r_(i);for(let s=0;s<n.length;s++){let r=n[s];if(typeof r=="string"){let a=r.toLowerCase().replace(/[^a-z0-9]+/g,"_");if(r.toLowerCase()===t||a===t)return s}else if(r&&typeof r=="object"&&[r.id,r.voice,r.voiceType,r.key,r.name,r.name?String(r.name).toLowerCase().replace(/[^a-z0-9]+/g,"_"):""].filter(Boolean).some(o=>String(o).toLowerCase()===t))return s}return 0}function a_(i){let e=0,t=-1,n=(s,r,a=0)=>{let o=Math.max(0,Math.min(7,Number(r)||0)),l=performance.now();if(o===t&&l-e<35)return;t=o,e=l,i.unlock();let c=vl(s,a);return i.playScalePad(s,o,c)};return{unlock:()=>i.unlock(),getContext:()=>i.getContext(),getMelodicBus:()=>i.getMelodicBus(),notifyExternalAudioActivity:(s,r)=>i.notifyExternalAudioActivity(s,r),getScaleNotes:s=>i.getScaleNotes(s),playNote:(s,r,a)=>(i.unlock(),i.playNote(s,r,a)),playScalePad:(s,r,a=0)=>n(s,r,a),playScaleNote:(s,r,a=0)=>n(s,r,a),playPadNote:(s,r,a=0)=>n(s,r,a),playTraditionalMelody:(s,r=void 0)=>{if(i.unlock(),typeof r=="string"||typeof r=="number")return i.playTraditionalMelody(s,{instrumentIndex:vl(s,r)});if(r&&typeof r=="object"){let a=r.instrumentIndex!=null?vl(s,r.instrumentIndex):0;return i.playTraditionalMelody(s,{...r,instrumentIndex:a})}return i.playTraditionalMelody(s)},stop:()=>i.stopMelody(),stopMelody:()=>i.stopMelody(),isPlaying:()=>!!i.getStatus?.().playingMelody,playSelectionChime:s=>(i.unlock(),i.playSelectionChime(s)),playStampSound:()=>(i.unlock(),i.playStampSound()),playQuestSuccess:()=>(i.unlock(),i.playQuestSuccess()),playQuestHint:()=>(i.unlock(),i.playQuestHint()),playRadioWhisper:s=>(i.unlock(),i.playRadioWhisper(s)),setMuted:s=>i.setMuted(s),isMuted:()=>i.isMuted(),getAnalyserData:()=>i.getAnalyserData(),getFrequencyData:s=>{let r=i.getAnalyserData();if(s&&r&&s.length){let a=Math.min(s.length,r.length);for(let o=0;o<a;o++)s[o]=r[o];return s}return r},getStatus:()=>i.getStatus(),wasRecentlyTriggeredPad:s=>s===t&&performance.now()-e<45}}function o_(){if(typeof navigator>"u"||!("serviceWorker"in navigator))return;let{protocol:i,hostname:e}=window.location;(i==="https:"||e==="localhost"||e==="127.0.0.1")&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}function l_(){let i=document.getElementById("atlas-loader");i&&(i.classList.add("is-hidden","hidden"),i.setAttribute("aria-hidden","true"))}function c_(i){let e=document.getElementById("atlas-loader");if(!e)return;let t=e.querySelector(".loader-sub");t&&(t.textContent=`Unable to initialize atlas: ${i?.message||"Load error"}`)}async function xl(i){let e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch ${i} (${e.status})`);return e.json()}async function h_(){let i=document.getElementById("globe-container"),e=document.getElementById("label-canvas"),t=document.getElementById("atlas-hud"),n=document.getElementById("quest-banner-root"),s=document.getElementById("dossier-root"),r=document.getElementById("modal-root"),[a,o,l]=await Promise.all([xl("./data/countries.json"),xl("./data/world-geo.json"),xl("./data/flags.json")]),c=s_(a),h=new Map;for(let W of c){if(!W)continue;let Q=String(W.iso2||W.code||W.cca2||"").toUpperCase();Q&&h.set(Q,{...W,iso2:Q})}let u=[...h.values()],d=!1,p=null,g=null,_="satellite",m="navigator",f="daylight",b=!1,x=!1,v=null,A=!1,T=new qr,E=a_(T),R=new $r(T),M=()=>{T.unlock()};document.addEventListener("pointerdown",M,{capture:!0,once:!0});let y=null,L=null,F=null,I=null,P=null,q=null;function O(){if(!y||!F)return;let{dxPx:W=0,dyPx:Q=0}=F.getLayoutOffsets();y.setViewportOffset(W,Q)}function J(){p=null,y&&(y.setViewportOffset(0,0),y.clearSelection()),L?.setSelected?.(null),T.stopMelody(),R.stop()}function V(){F?.isOpen()&&F.close(),J()}function te(W,Q={}){let{fly:oe=!0,openDossier:$e=!0,silent:Se=!1,recordStamp:C=!0,source:S=null}=Q||{},z=String(W||"").trim().toUpperCase(),Y=h.get(z);if(!Y)return null;let j=g&&g.iso2!==z?g:null,Z=j?Math.round(wh(j.lat,j.lon,Y.lat,Y.lon)):null;if(C&&P?.recordVisit(Y),!Se&&S!=="tour"&&S!=="quest-win"&&(T.unlock(),T.playSelectionChime(Y)),p=z,g=Y,I?.updateHover(null,null,null),$e){let ce=P?P.getVisitedSet().has(z):!1;F?.open(Y,{depthTier:m,prevCountry:j,distanceKm:Z,isVisited:ce}),O()}else F?.isOpen()&&(F.close(),y?.setViewportOffset(0,0));return y?.selectCountry(z,{fly:oe,prevIso2:j?j.iso2:null}),L?.setSelected?.(z),P&&I?.setTourUI(P.isTourActive()),Y}function re(W){let Q=String(W||"navigator").toLowerCase();return i_.has(Q)&&(m=Q,P?.saveDepth(Q),I?.setDepthUI(Q),F?.setDepthTier(Q)),m}function ae(W){let Q=String(W||"satellite").toLowerCase(),oe=Or[Q]?Q:"satellite";return _=oe,y?.setLens(oe),I?.setLensUI(oe),_}function Ee(W){let Q=String(W||"daylight").toLowerCase(),oe=Q==="day"?"daylight":Q==="live"||Q==="terminator"?"realtime":ea.includes(Q)?Q:"daylight";return f=oe,y?.setSunMode(oe),I?.setSunModeUI(oe),f}function me(){let W=ea.indexOf(f),Q=ea[(W+1)%ea.length];return Ee(Q)}function $(W){b=!!W;let Q=P?P.getVisitedSet():new Set;return y?.setFogOfWar(b,Q),I?.setFogUI(b),b}function ee(W){return x=!!W,v=null,x&&T.unlock(),y?.setRadioSpinEnabled(x),I?.setRadioUI(x,null),x}function he(){return A=!A,T.setMuted(A),R.setMuted(A),I?.setMuteUI(A),A}function ne(W){T.unlock();let Q=String(W||"").toLowerCase();Q==="passport"?P?.openPassport():Q==="quests"&&P?.openQuests()}function _e(){P?.closeModal()}function Ae(W){T.unlock(),F?.isOpen()&&V();let Q=String(W||"mystery").toLowerCase();Q==="borderhop"||Q==="border-hop"?P?.startBorderHopQuest():Q==="trail"||Q==="instrument-trail"?P?.startTrailQuest():P?.startMysteryQuest(),I?.setTourUI(!!P?.isTourActive())}function Re(){if(T.unlock(),!P)return!1;!P.isTourActive()&&F?.isOpen()&&V(),P.toggleTour();let W=P.isTourActive();return I?.setTourUI(W),W}y=new Br(i,{countries:u,geoData:o,onHoverCountry:(W,Q,oe)=>{I?.updateHover(W,Q,oe),L?.setHovered?.(W?W.iso2:null)},onReticleCountry:W=>{if(!x)return;I?.setRadioUI(!0,W||null);let Q=W?.iso2||null;Q&&Q!==v?(v=Q,T.playRadioWhisper(W)):Q||(v=null)}}),await y.init(),L=new Vr(e,y,u),F=new Yr(s,{flagsMap:l,geoData:o,ethnoAudio:E,speechEngine:R,countries:u,onSelectNeighbor:W=>{T.unlock(),te(W,{fly:!0})},onClose:()=>{J()},onStampClick:()=>{ne("passport")},onExpandedChange:()=>{O()}}),I=new Zr(t,{countries:u,flagsMap:l,lensConfigs:Or,onSelectCountry:W=>{T.unlock(),te(W,{fly:!0})},onSetLens:W=>ae(W),onSetDepth:W=>re(W),onCycleSunMode:()=>me(),onToggleFog:()=>$(!b),onToggleRadioSpin:()=>ee(!x),onOpenPassport:()=>ne("passport"),onOpenQuests:()=>ne("quests"),onToggleTour:()=>Re(),onToggleMute:()=>he(),onZoomIn:()=>{T.unlock(),y.zoomBy(.78)},onZoomOut:()=>{T.unlock(),y.zoomBy(1.28)},onResetView:()=>{y.resetNorth()}}),P=new jr({modalRootEl:r,bannerRootEl:n,countries:u,flagsMap:l,globeEngine:y,ethnoAudio:E,speechEngine:R,onSelectCountry:(W,Q)=>{te(W,Q)},onPassportChange:({visitedSet:W,rank:Q})=>{I?.updatePassportBadge(W?.size||0,u.length,Q?.name),y?.updateVisitedSet(W),p&&F?.isOpen()&&F.setVisited(!!W?.has(p))},onToast:(W,Q)=>{I?.showToast(W,Q)}}),n&&n.addEventListener("click",()=>{queueMicrotask(()=>{I?.setTourUI(!!P?.isTourActive())})});let We=P.getSavedDepth();re(We||"navigator"),ae("satellite"),Ee("daylight"),$(!1),ee(!1),I.setMuteUI(!1),I.setTourUI(!1);let Le=P.getVisitedSet(),Je=P.getRank();I.updatePassportBadge(Le.size,u.length,Je?.name),y.updateVisitedSet(Le);let D=y.renderer?.domElement||i;q=new Qr(D,{onDrag:(W,Q)=>{y.applyDragDelta(W,Q)},onPinch:W=>{y.applyPinchScale(W)},onWheel:W=>{y.applyWheelDelta(W)},onHover:(W,Q)=>{y.hoverAtScreen(W,Q)},onTap:(W,Q)=>{T.unlock();let oe=y.pickAtScreen(W,Q);if(!oe)return;let $e=h.get(oe);if(!$e)return;let Se=P.handleCountryClick($e);I.setTourUI(P.isTourActive()),Se?.consumed||te(oe,{fly:!0})},onDoubleTap:(W,Q)=>{T.unlock();let oe=y.pickAtScreen(W,Q),$e=y.getCameraState();if(oe&&h.has(oe)){let Se=h.get(oe),C=Math.max(12.2,($e.distance||22)*.68);y.flyToLatLon(Se.lat,Se.lon,C,{durationMs:620})}else y.zoomBy(.72)},onKeyAction:W=>{if(!W)return!1;if(W.type==="spin")return y.applyDragDelta(W.dx*36,W.dy*26),!0;if(W.type==="zoom")return y.zoomBy(W.direction==="in"?.84:1.19),!0;if(W.type==="escape")return P.isModalOpen()?(P.closeModal(),!0):F.isOpen()?(V(),!0):!1;if(W.type==="pad"&&F.isOpen()&&p){let Q=h.get(p);if(!Q)return!1;let oe=s?.querySelector(`.scale-pad-btn[data-pad-index="${W.index}"]`);return oe&&(oe.classList.remove("is-pressed"),oe.offsetWidth,oe.classList.add("is-pressed"),setTimeout(()=>oe.classList.remove("is-pressed"),260)),E.wasRecentlyTriggeredPad(W.index)||E.playScaleNote(Q,W.index,F._selectedInstrumentId),!0}return!1}});let Lt=()=>{y.resize(),L.resize(),O()};window.addEventListener("resize",Lt),window.addEventListener("orientationchange",()=>{setTimeout(Lt,120)}),o_(),d=!0,l_(),window.__ATLAS__={isReady:()=>d,getState:()=>{let W=P?P.getVisitedSet():new Set;return{ready:d,countryCount:u.length,selectedIso2:p,lens:_,depthTier:m,sunMode:f,fogOfWar:b,radioSpin:x,tourActive:!!P?.isTourActive(),visitedCount:W.size,rank:P?P.getRank():null,camera:y?y.getCameraState():null,activeQuest:P?P.getActiveQuestState():null}},getCountry:W=>{let Q=String(W||"").trim().toUpperCase();return h.get(Q)||null},selectCountry:(W,Q)=>te(W,Q),closeDossier:()=>V(),setLens:W=>ae(W),setDepth:W=>re(W),setSunMode:W=>Ee(W),setFogOfWar:W=>$(W),setRadioSpin:W=>ee(W),openModal:W=>ne(W),closeModal:()=>_e(),startQuest:W=>Ae(W),toggleTour:()=>Re(),focusLatLonImmediate:(W,Q,oe=22)=>y.focusLatLonImmediate(W,Q,oe),projectLatLon:(W,Q)=>y.projectLatLon(W,Q),pickAtScreen:(W,Q)=>y.pickAtScreen(W,Q),getAudioStatus:()=>({ethno:T.getStatus(),speech:R.getStatus()}),_dispose:()=>{q?.dispose(),L?.dispose(),y?.dispose()}}}h_().catch(i=>{console.error("[Living World Atlas] Boot failed:",i),c_(i)});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
