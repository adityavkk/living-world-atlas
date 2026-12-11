var Kd=0,vc=1,Jd=2;var Lh=1,Qd=2,Li=3,Ki=0,Dt=1,wt=2,ji=0,qn=1,Ji=2,bc=3,xc=4,eu=5,gn=100,tu=101,iu=102,nu=103,su=104,au=200,ru=201,ou=202,lu=203,lo=204,co=205,cu=206,hu=207,du=208,uu=209,pu=210,fu=211,mu=212,gu=213,_u=214,ho=0,uo=1,po=2,Zn=3,fo=4,mo=5,go=6,_o=7,Ih=0,yu=1,vu=2,Zi=0,bu=1,xu=2,Su=3,Pl=4,Mu=5,Tu=6,Au=7;var Ph=300,Kn=301,Jn=302,yo=303,vo=304,Ka=306,vn=1e3,di=1001,bo=1002,Jt=1003,wu=1004;var js=1005;var Ot=1006,Cr=1007;var bi=1008;var Di=1009,kh=1010,Dh=1011,Es=1012,kl=1013,bn=1014,xi=1015,Us=1016,Dl=1017,Nl=1018,Qn=1020,Nh=35902,Fh=1021,Uh=1022,Kt=1023,Bh=1024,Oh=1025,Xn=1026,es=1027,Fl=1028,Ul=1029,zh=1030,Bl=1031;var Ol=1033,Ma=33776,Ta=33777,Aa=33778,wa=33779,xo=35840,So=35841,Mo=35842,To=35843,Ao=36196,wo=37492,Eo=37496,Co=37808,Ro=37809,Lo=37810,Io=37811,Po=37812,ko=37813,Do=37814,No=37815,Fo=37816,Uo=37817,Bo=37818,Oo=37819,zo=37820,Ho=37821,Ea=36492,Vo=36494,Go=36495,Hh=36283,Wo=36284,$o=36285,qo=36286;var Ca=2300,Xo=2301,Rr=2302,Sc=2400,Mc=2401,Tc=2402;var Eu=3200,Cu=3201;var Ru=0,Lu=1,hi="",Pt="srgb",rs="srgb-linear",Ja="linear",rt="srgb";var Ln=7680;var Ac=519,Iu=512,Pu=513,ku=514,Vh=515,Du=516,Nu=517,Fu=518,Uu=519,wc=35044;var Ec="300 es",Pi=2e3,Ra=2001,Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lr=Math.PI/180,Yo=180/Math.PI;function Bs(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Lt[a&255]+Lt[a>>8&255]+Lt[a>>16&255]+Lt[a>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function kt(a,e,t){return Math.max(e,Math.min(t,a))}function Bu(a,e){return(a%e+e)%e}function Ir(a,e,t){return(1-t)*a+t*e}function fs(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Wt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var Ne=class a{constructor(e=0,t=0){a.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*n+e.x,this.y=s*n+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class a{constructor(e,t,i,n,s,r,o,l,c){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,r,o,l,c)}set(e,t,i,n,s,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],_=n[0],m=n[3],f=n[6],b=n[1],v=n[4],y=n[7],A=n[2],M=n[5],S=n[8];return s[0]=r*_+o*b+l*A,s[3]=r*m+o*v+l*M,s[6]=r*f+o*y+l*S,s[1]=c*_+h*b+d*A,s[4]=c*m+h*v+d*M,s[7]=c*f+h*y+d*S,s[2]=u*_+p*b+g*A,s[5]=u*m+p*v+g*M,s[8]=u*f+p*y+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*s*h+i*o*l+n*s*c-n*r*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,u=o*l-h*s,p=c*s-r*l,g=t*d+i*u+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(n*c-h*i)*_,e[2]=(o*i-n*r)*_,e[3]=u*_,e[4]=(h*t-n*l)*_,e[5]=(n*s-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(r*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-n*c,n*l,-n*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pr.makeScale(e,t)),this}rotate(e){return this.premultiply(Pr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pr=new Ve;function Gh(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Cs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Ou(){let a=Cs("canvas");return a.style.display="block",a}var Cc={};function Ss(a){a in Cc||(Cc[a]=!0,console.warn(a))}function zu(a,e,t){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Hu(a){let e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vu(a){let e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Je={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(a,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===rt&&(a.r=ki(a.r),a.g=ki(a.g),a.b=ki(a.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(a.applyMatrix3(this.spaces[e].toXYZ),a.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===rt&&(a.r=Yn(a.r),a.g=Yn(a.g),a.b=Yn(a.b))),a},fromWorkingColorSpace:function(a,e){return this.convert(a,this.workingColorSpace,e)},toWorkingColorSpace:function(a,e){return this.convert(a,e,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===hi?Ja:this.spaces[a].transfer},getLuminanceCoefficients:function(a,e=this.workingColorSpace){return a.fromArray(this.spaces[e].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,e,t){return a.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function ki(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Yn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Rc=[.64,.33,.3,.6,.15,.06],Lc=[.2126,.7152,.0722],Ic=[.3127,.329],Pc=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je.define({[rs]:{primaries:Rc,whitePoint:Ic,transfer:Ja,toXYZ:Pc,fromXYZ:kc,luminanceCoefficients:Lc,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:Rc,whitePoint:Ic,transfer:rt,toXYZ:Pc,fromXYZ:kc,luminanceCoefficients:Lc,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});var In,jo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{In===void 0&&(In=Cs("canvas")),In.width=e.width,In.height=e.height;let i=In.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=In}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=ki(s[r]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gu=0,La=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(kr(n[r].image)):s.push(kr(n[r]))}else s=kr(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function kr(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?jo.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wu=0,Ht=class a extends Qi{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,i=di,n=di,s=Ot,r=bi,o=Kt,l=Di,c=a.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Bs(),this.name="",this.source=new La(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Ph;Ht.DEFAULT_ANISOTROPY=1;var yt=class a{constructor(e=0,t=0,i=0,n=1){a.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*n+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(p+1)/2,A=(f+1)/2,M=(h+u)/4,S=(d+_)/4,C=(g+m)/4;return v>y&&v>A?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=M/i,s=S/i):y>A?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=M/n,s=C/n):A<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(A),i=S/s,n=C/s),this.set(i,n,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends Qi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Ht(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new La(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends Zo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends Ht{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends Ht{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,r,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[r+0],p=s[r+1],g=s[r+2],_=s[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==u||c!==p||h!==g){let m=1-o,f=l*u+c*p+h*g+d*_,b=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let A=Math.sqrt(v),M=Math.atan2(A,f*b);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A}let y=o*b;if(l=l*m+u*y,c=c*m+p*y,h=h*m+g*y,d=d*m+_*y,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,r){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[r],u=s[r+1],p=s[r+2],g=s[r+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),p=l(n/2),g=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(r-n)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+r)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(n+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(r-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+n*c-s*l,this._y=n*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-n*o,this._w=r*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,r=this._w,o=r*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*r+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class a{constructor(e=0,t=0,i=0){a.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*n-o*i),h=2*(o*t-s*n),d=2*(s*i-r*t);return this.x=t+l*c+r*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dr.copy(this).projectOnVector(e),this.sub(Dr)}reflect(e){return this.sub(Dr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dr=new U,Dc=new en,Fi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,oi):oi.fromBufferAttribute(s,r),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zs.copy(i.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}let n=e.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),Ks.subVectors(this.max,ms),Pn.subVectors(e.a,ms),kn.subVectors(e.b,ms),Dn.subVectors(e.c,ms),Gi.subVectors(kn,Pn),Wi.subVectors(Dn,kn),cn.subVectors(Pn,Dn);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-cn.z,cn.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,cn.z,0,-cn.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-cn.y,cn.x,0];return!Nr(t,Pn,kn,Dn,Ks)||(t=[1,0,0,0,1,0,0,0,1],!Nr(t,Pn,kn,Dn,Ks))?!1:(Js.crossVectors(Gi,Wi),t=[Js.x,Js.y,Js.z],Nr(t,Pn,kn,Dn,Ks))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ai=[new U,new U,new U,new U,new U,new U,new U,new U],oi=new U,Zs=new Fi,Pn=new U,kn=new U,Dn=new U,Gi=new U,Wi=new U,cn=new U,ms=new U,Ks=new U,Js=new U,hn=new U;function Nr(a,e,t,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){hn.fromArray(a,s);let o=n.x*Math.abs(hn.x)+n.y*Math.abs(hn.y)+n.z*Math.abs(hn.z),l=e.dot(hn),c=t.dot(hn),h=i.dot(hn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $u=new Fi,gs=new U,Fr=new U,ui=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$u.setFromPoints(e).getCenter(i);let n=0;for(let s=0,r=e.length;s<r;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(gs,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Fr)),this.expandByPoint(gs.copy(e.center).sub(Fr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new U,Ur=new U,Qs=new U,$i=new U,Br=new U,ea=new U,Or=new U,ts=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ur.copy(e).add(t).multiplyScalar(.5),Qs.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(Ur);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Qs),o=$i.dot(this.direction),l=-$i.dot(Qs),c=$i.lengthSq(),h=Math.abs(1-r*r),d,u,p,g;if(h>0)if(d=r*l-o,u=r*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,p=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(r*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Ur).addScaledVector(Qs,u),p}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let i=wi.dot(this.direction),n=wi.dot(wi)-i*i,s=e.radius*e.radius;if(n>s)return null;let r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,r,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,n,s){Br.subVectors(t,e),ea.subVectors(i,e),Or.crossVectors(Br,ea);let r=this.direction.dot(Or),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;$i.subVectors(this.origin,e);let l=o*this.direction.dot(ea.crossVectors($i,ea));if(l<0)return null;let c=o*this.direction.dot(Br.cross($i));if(c<0||l+c>r)return null;let h=-o*$i.dot(Or);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class a{constructor(e,t,i,n,s,r,o,l,c,h,d,u,p,g,_,m){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,r,o,l,c,h,d,u,p,g,_,m)}set(e,t,i,n,s,r,o,l,c,h,d,u,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Nn.setFromMatrixColumn(e,0).length(),s=1/Nn.setFromMatrixColumn(e,1).length(),r=1/Nn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=r*h,p=r*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=r*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-r*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=r*h,t[9]=_-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let u=r*h,p=r*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,p=r*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=r*l,p=r*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=r*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qu,e,Xu)}lookAt(e,t,i){let n=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),qi.crossVectors(i,jt),qi.lengthSq()===0&&(Math.abs(i.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),qi.crossVectors(i,jt)),qi.normalize(),ta.crossVectors(jt,qi),n[0]=qi.x,n[4]=ta.x,n[8]=jt.x,n[1]=qi.y,n[5]=ta.y,n[9]=jt.y,n[2]=qi.z,n[6]=ta.z,n[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],b=i[3],v=i[7],y=i[11],A=i[15],M=n[0],S=n[4],C=n[8],T=n[12],x=n[1],R=n[5],I=n[9],P=n[13],F=n[2],G=n[6],D=n[10],q=n[14],z=n[3],ie=n[7],re=n[11],K=n[15];return s[0]=r*M+o*x+l*F+c*z,s[4]=r*S+o*R+l*G+c*ie,s[8]=r*C+o*I+l*D+c*re,s[12]=r*T+o*P+l*q+c*K,s[1]=h*M+d*x+u*F+p*z,s[5]=h*S+d*R+u*G+p*ie,s[9]=h*C+d*I+u*D+p*re,s[13]=h*T+d*P+u*q+p*K,s[2]=g*M+_*x+m*F+f*z,s[6]=g*S+_*R+m*G+f*ie,s[10]=g*C+_*I+m*D+f*re,s[14]=g*T+_*P+m*q+f*K,s[3]=b*M+v*x+y*F+A*z,s[7]=b*S+v*R+y*G+A*ie,s[11]=b*C+v*I+y*D+A*re,s[15]=b*T+v*P+y*q+A*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+s*l*d-n*c*d-s*o*u+i*c*u+n*o*p-i*l*p)+_*(+t*l*p-t*c*u+s*r*u-n*r*p+n*c*h-s*l*h)+m*(+t*c*d-t*o*p-s*r*d+i*r*p+s*o*h-i*c*h)+f*(-n*o*h-t*l*d+t*o*u+n*r*d-i*r*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],b=d*m*c-_*u*c+_*l*p-o*m*p-d*l*f+o*u*f,v=g*u*c-h*m*c-g*l*p+r*m*p+h*l*f-r*u*f,y=h*_*c-g*d*c+g*o*p-r*_*p-h*o*f+r*d*f,A=g*d*l-h*_*l-g*o*u+r*_*u+h*o*m-r*d*m,M=t*b+i*v+n*y+s*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=b*S,e[1]=(_*u*s-d*m*s-_*n*p+i*m*p+d*n*f-i*u*f)*S,e[2]=(o*m*s-_*l*s+_*n*c-i*m*c-o*n*f+i*l*f)*S,e[3]=(d*l*s-o*u*s-d*n*c+i*u*c+o*n*p-i*l*p)*S,e[4]=v*S,e[5]=(h*m*s-g*u*s+g*n*p-t*m*p-h*n*f+t*u*f)*S,e[6]=(g*l*s-r*m*s-g*n*c+t*m*c+r*n*f-t*l*f)*S,e[7]=(r*u*s-h*l*s+h*n*c-t*u*c-r*n*p+t*l*p)*S,e[8]=y*S,e[9]=(g*d*s-h*_*s-g*i*p+t*_*p+h*i*f-t*d*f)*S,e[10]=(r*_*s-g*o*s+g*i*c-t*_*c-r*i*f+t*o*f)*S,e[11]=(h*o*s-r*d*s-h*i*c+t*d*c+r*i*p-t*o*p)*S,e[12]=A*S,e[13]=(h*_*n-g*d*n+g*i*u-t*_*u-h*i*m+t*d*m)*S,e[14]=(g*o*n-r*_*n-g*i*l+t*_*l+r*i*m-t*o*m)*S,e[15]=(r*d*n-h*o*n+h*i*l-t*d*l-r*i*u+t*o*u)*S,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,r=e.x,o=e.y,l=e.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*r,0,c*l-n*o,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,r){return this.set(1,i,s,0,e,1,r,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,h=r+r,d=o+o,u=s*c,p=s*h,g=s*d,_=r*h,m=r*d,f=o*d,b=l*c,v=l*h,y=l*d,A=i.x,M=i.y,S=i.z;return n[0]=(1-(_+f))*A,n[1]=(p+y)*A,n[2]=(g-v)*A,n[3]=0,n[4]=(p-y)*M,n[5]=(1-(u+f))*M,n[6]=(m+b)*M,n[7]=0,n[8]=(g+v)*S,n[9]=(m-b)*S,n[10]=(1-(u+_))*S,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=Nn.set(n[0],n[1],n[2]).length(),r=Nn.set(n[4],n[5],n[6]).length(),o=Nn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],li.copy(this);let c=1/s,h=1/r,d=1/o;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,t.setFromRotationMatrix(li),i.x=s,i.y=r,i.z=o,this}makePerspective(e,t,i,n,s,r,o=Pi){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n),p,g;if(o===Pi)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===Ra)p=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,r,o=Pi){let l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(r-s),u=(t+e)*c,p=(i+n)*h,g,_;if(o===Pi)g=(r+s)*d,_=-2*d;else if(o===Ra)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Nn=new U,li=new lt,qu=new U(0,0,0),Xu=new U(1,1,1),qi=new U,ta=new U,jt=new U,Nc=new lt,Fc=new en,pi=class a{constructor(e=0,t=0,i=0,n=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],r=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yu=0,Uc=new U,Fn=new en,Ei=new lt,ia=new U,_s=new U,ju=new U,Zu=new en,Bc=new U(1,0,0),Oc=new U(0,1,0),zc=new U(0,0,1),Hc={type:"added"},Ku={type:"removed"},Un={type:"childadded",child:null},zr={type:"childremoved",child:null},Vt=class a extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new U,t=new pi,i=new en,n=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ve}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fn.setFromAxisAngle(e,t),this.quaternion.multiply(Fn),this}rotateOnWorldAxis(e,t){return Fn.setFromAxisAngle(e,t),this.quaternion.premultiply(Fn),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(Oc,e)}rotateZ(e){return this.rotateOnAxis(zc,e)}translateOnAxis(e,t){return Uc.copy(e).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(Oc,e)}translateZ(e){return this.translateOnAxis(zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ia.copy(e):ia.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(_s,ia,this.up):Ei.lookAt(ia,_s,this.up),this.quaternion.setFromRotationMatrix(Ei),n&&(Ei.extractRotation(n.matrixWorld),Fn.setFromRotationMatrix(Ei),this.quaternion.premultiply(Fn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),Un.child=e,this.dispatchEvent(Un),Un.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ku),zr.child=e,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),Un.child=e,this.dispatchEvent(Un),Un.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Vt.DEFAULT_UP=new U(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new U,Ci=new U,Hr=new U,Ri=new U,Bn=new U,On=new U,Vc=new U,Vr=new U,Gr=new U,Wr=new U,$r=new yt,qr=new yt,Xr=new yt,_n=class a{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ci.subVectors(e,t),n.cross(ci);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){ci.subVectors(n,t),Ci.subVectors(i,t),Hr.subVectors(e,t);let r=ci.dot(ci),o=ci.dot(Ci),l=ci.dot(Hr),c=Ci.dot(Ci),h=Ci.dot(Hr),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(r*h-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,n,s,r,o,l){return this.getBarycoord(e,t,i,n,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ri.x),l.addScaledVector(r,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,i,n,s,r){return $r.setScalar(0),qr.setScalar(0),Xr.setScalar(0),$r.fromBufferAttribute(e,t),qr.fromBufferAttribute(e,i),Xr.fromBufferAttribute(e,n),r.setScalar(0),r.addScaledVector($r,s.x),r.addScaledVector(qr,s.y),r.addScaledVector(Xr,s.z),r}static isFrontFacing(e,t,i,n){return ci.subVectors(i,t),Ci.subVectors(e,t),ci.cross(Ci).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ci.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return a.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,r,o;Bn.subVectors(n,i),On.subVectors(s,i),Vr.subVectors(e,i);let l=Bn.dot(Vr),c=On.dot(Vr);if(l<=0&&c<=0)return t.copy(i);Gr.subVectors(e,n);let h=Bn.dot(Gr),d=On.dot(Gr);if(h>=0&&d<=h)return t.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(i).addScaledVector(Bn,r);Wr.subVectors(e,s);let p=Bn.dot(Wr),g=On.dot(Wr);if(g>=0&&p<=g)return t.copy(s);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(On,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Vc.subVectors(s,n),o=(d-h)/(d-h+(p-g)),t.copy(n).addScaledVector(Vc,o);let f=1/(m+_+u);return r=_*f,o=u*f,t.copy(i).addScaledVector(Bn,r).addScaledVector(On,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},na={h:0,s:0,l:0};function Yr(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Je.workingColorSpace){if(e=Bu(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=Yr(r,s,e+1/3),this.g=Yr(r,s,e),this.b=Yr(r,s,e-1/3)}return Je.toWorkingColorSpace(this,n),this}setStyle(e,t=Pt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let i=Wh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Je.fromWorkingColorSpace(It.copy(this),e),Math.round(kt(It.r*255,0,255))*65536+Math.round(kt(It.g*255,0,255))*256+Math.round(kt(It.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(It.copy(this),t);let i=It.r,n=It.g,s=It.b,r=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Pt){Je.fromWorkingColorSpace(It.copy(this),e);let t=It.r,i=It.g,n=It.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(na);let i=Ir(Xi.h,na.h,t),n=Ir(Xi.s,na.s,t),s=Ir(Xi.l,na.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new Oe;Oe.NAMES=Wh;var Ju=0,tn=class extends Qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Bs(),this.name="",this.blending=qn,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=co,this.blendEquation=gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ln,this.stencilZFail=Ln,this.stencilZPass=Ln,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qn&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lo&&(i.blendSrc=this.blendSrc),this.blendDst!==co&&(i.blendDst=this.blendDst),this.blendEquation!==gn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ln&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ln&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ln&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=n(e.textures),r=n(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bt=class extends tn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vt=new U,sa=new Ne,ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wc,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wc&&(e.usage=this.usage),e}};var Pa=class extends ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ka=class extends ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qu=0,ii=new lt,jr=new Vt,zn=new U,Zt=new Fi,ys=new Fi,Mt=new U,_t=class a extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?ka:Pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return jr.lookAt(e),jr.updateMatrix(),this.applyMatrix4(jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zn).negate(),this.translate(zn.x,zn.y,zn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ct(i,3))}else{for(let i=0,n=t.count;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(Zt.min,ys.min),Zt.expandByPoint(Mt),Mt.addVectors(Zt.max,ys.max),Zt.expandByPoint(Mt)):(Zt.expandByPoint(ys.min),Zt.expandByPoint(ys.max))}Zt.getCenter(i);let n=0;for(let s=0,r=e.count;s<r;s++)Mt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Mt));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mt.fromBufferAttribute(o,c),l&&(zn.fromBufferAttribute(e,c),Mt.add(zn)),n=Math.max(n,i.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new U,l[C]=new U;let c=new U,h=new U,d=new U,u=new Ne,p=new Ne,g=new Ne,_=new U,m=new U;function f(C,T,x){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,x),u.fromBufferAttribute(s,C),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,x),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[C].add(_),o[T].add(_),o[x].add(_),l[C].add(m),l[T].add(m),l[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,T=b.length;C<T;++C){let x=b[C],R=x.start,I=x.count;for(let P=R,F=R+I;P<F;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new U,y=new U,A=new U,M=new U;function S(C){A.fromBufferAttribute(n,C),M.copy(A);let T=o[C];v.copy(T),v.sub(A.multiplyScalar(A.dot(T))).normalize(),y.crossVectors(M,T);let R=y.dot(l[C])<0?-1:1;r.setXYZW(C,v.x,v.y,v.z,R)}for(let C=0,T=b.length;C<T;++C){let x=b[C],R=x.start,I=x.count;for(let P=R,F=R+I;P<F;P+=3)S(e.getX(P+0)),S(e.getX(P+1)),S(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new U,s=new U,r=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new ut(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gc=new lt,dn=new ts,aa=new ui,Wc=new U,ra=new U,oa=new U,la=new U,Zr=new U,ca=new U,$c=new U,ha=new U,Qe=class extends Vt{constructor(e=new _t,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Zr.fromBufferAttribute(d,e),r?ca.addScaledVector(Zr,h):ca.addScaledVector(Zr.sub(t),h))}t.add(ca)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(s),dn.copy(e.ray).recast(e.near),!(aa.containsPoint(dn.origin)===!1&&(dn.intersectSphere(aa,Wc)===null||dn.origin.distanceToSquared(Wc)>(e.far-e.near)**2))&&(Gc.copy(s).invert(),dn.copy(e.ray).applyMatrix4(Gc),!(i.boundingBox!==null&&dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dn)))}_computeIntersections(e,t,i){let n,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=r[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,A=v;y<A;y+=3){let M=o.getX(y),S=o.getX(y+1),C=o.getX(y+2);n=da(this,f,e,i,c,h,d,M,S,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let b=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);n=da(this,r,e,i,c,h,d,b,v,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=r[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,A=v;y<A;y+=3){let M=y,S=y+1,C=y+2;n=da(this,f,e,i,c,h,d,M,S,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let b=m,v=m+1,y=m+2;n=da(this,r,e,i,c,h,d,b,v,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function ep(a,e,t,i,n,s,r,o){let l;if(e.side===Dt?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,e.side===Ki,o),l===null)return null;ha.copy(o),ha.applyMatrix4(a.matrixWorld);let c=t.ray.origin.distanceTo(ha);return c<t.near||c>t.far?null:{distance:c,point:ha.clone(),object:a}}function da(a,e,t,i,n,s,r,o,l,c){a.getVertexPosition(o,ra),a.getVertexPosition(l,oa),a.getVertexPosition(c,la);let h=ep(a,e,t,i,ra,oa,la,$c);if(h){let d=new U;_n.getBarycoord($c,ra,oa,la,d),n&&(h.uv=_n.getInterpolatedAttribute(n,o,l,c,d,new Ne)),s&&(h.uv1=_n.getInterpolatedAttribute(s,o,l,c,d,new Ne)),r&&(h.normal=_n.getInterpolatedAttribute(r,o,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};_n.getNormal(ra,oa,la,u.normal),h.face=u,h.barycoord=d}return h}var Ls=class a extends _t{constructor(e=1,t=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};let o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,r,s,0),g("z","y","x",1,-1,i,t,-e,r,s,1),g("x","z","y",1,1,e,i,t,n,r,2),g("x","z","y",1,-1,e,i,-t,n,r,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function g(_,m,f,b,v,y,A,M,S,C,T){let x=y/S,R=A/C,I=y/2,P=A/2,F=M/2,G=S+1,D=C+1,q=0,z=0,ie=new U;for(let re=0;re<D;re++){let K=re*R-P;for(let fe=0;fe<G;fe++){let Q=fe*x-I;ie[_]=Q*b,ie[m]=K*v,ie[f]=F,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[m]=0,ie[f]=M>0?1:-1,h.push(ie.x,ie.y,ie.z),d.push(fe/S),d.push(1-re/C),q+=1}}for(let re=0;re<C;re++)for(let K=0;K<S;K++){let fe=u+K+G*re,Q=u+K+G*(re+1),O=u+(K+1)+G*(re+1),Y=u+(K+1)+G*re;l.push(fe,Q,Y),l.push(Q,O,Y),z+=6}o.addGroup(p,z,T),p+=z,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function is(a){let e={};for(let t in a){e[t]={};for(let i in a[t]){let n=a[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Ut(a){let e={};for(let t=0;t<a.length;t++){let i=is(a[t]);for(let n in i)e[n]=i[n]}return e}function tp(a){let e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function $h(a){let e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var ip={clone:is,merge:Ut},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends tn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Da=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new U,qc=new Ne,Xc=new Ne,Bt=class extends Da{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,qc,Xc),t.subVectors(Xc,qc)}setViewOffset(e,t,i,n,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/l,t-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hn=-90,Vn=1,Jo=class extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Bt(Hn,Vn,e,t);n.layers=this.layers,this.add(n);let s=new Bt(Hn,Vn,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Hn,Vn,e,t);r.layers=this.layers,this.add(r);let o=new Bt(Hn,Vn,e,t);o.layers=this.layers,this.add(o);let l=new Bt(Hn,Vn,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Hn,Vn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,r,o,l]=t;for(let c of t)this.remove(c);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,r),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Na=class extends Ht{constructor(e,t,i,n,s,r,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Kn,super(e,t,i,n,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qo=class extends Ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Na(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ot}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ls(5,5,5),s=new Et({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:ji});s.uniforms.tEquirect.value=t;let r=new Qe(n,s),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=Ot),new Jo(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,n);e.setRenderTarget(s)}},Kr=new U,ap=new U,rp=new Ve,Ii=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Kr.subVectors(i,t).cross(ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Kr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||rp.getNormalMatrix(e),n=this.coplanarPoint(Kr).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},un=new ui,ua=new U,Fa=class{constructor(e=new Ii,t=new Ii,i=new Ii,n=new Ii,s=new Ii,r=new Ii){this.planes=[e,t,i,n,s,r]}set(e,t,i,n,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi){let i=this.planes,n=e.elements,s=n[0],r=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],p=n[8],g=n[9],_=n[10],m=n[11],f=n[12],b=n[13],v=n[14],y=n[15];if(i[0].setComponents(l-s,u-c,m-p,y-f).normalize(),i[1].setComponents(l+s,u+c,m+p,y+f).normalize(),i[2].setComponents(l+r,u+h,m+g,y+b).normalize(),i[3].setComponents(l-r,u-h,m-g,y-b).normalize(),i[4].setComponents(l-o,u-d,m-_,y-v).normalize(),t===Pi)i[5].setComponents(l+o,u+d,m+_,y+v).normalize();else if(t===Ra)i[5].setComponents(o,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),un.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),un.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(un)}intersectsSprite(e){return un.center.set(0,0,0),un.radius=.7071067811865476,un.applyMatrix4(e.matrixWorld),this.intersectsSphere(un)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(ua.x=n.normal.x>0?e.max.x:e.min.x,ua.y=n.normal.y>0?e.max.y:e.min.y,ua.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qh(){let a=null,e=!1,t=null,i=null;function n(s,r){t(s,r),i=a.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=a.requestAnimationFrame(n),e=!0)},stop:function(){a.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function op(a){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=a.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=a.HALF_FLOAT:p=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=a.SHORT;else if(c instanceof Uint32Array)p=a.UNSIGNED_INT;else if(c instanceof Int32Array)p=a.INT;else if(c instanceof Int8Array)p=a.BYTE;else if(c instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(a.bindBuffer(c,o),d.length===0)a.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let _=d[p];a.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(a.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:r}}var ns=class a extends _t{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,r=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let b=f*u-r;for(let v=0;v<c;v++){let y=v*d-s;g.push(y,-b,0),_.push(0,0,1),m.push(v/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let v=b+c*f,y=b+c*(f+1),A=b+1+c*(f+1),M=b+1+c*f;p.push(v,y,M),p.push(y,A,M)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}},lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,Sp=`#ifdef USE_BUMPMAP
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ip=`#define PI 3.141592653589793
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
} // validated`,Pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jp=`#ifdef USE_GRADIENTMAP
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
}`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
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
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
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
#endif`,of=`struct PhysicalMaterial {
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
}`,lf=`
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yf=`#if defined( USE_POINTS_UV )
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
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`#ifdef USE_MORPHTARGETS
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
#endif`,Af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,If=`#ifdef USE_NORMALMAP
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
#endif`,Pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xf=`float getShadowMask() {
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cm=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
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
}`,mm=`#if DEPTH_PACKING == 3200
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
}`,gm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Cm=`#define NORMAL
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
}`,Rm=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Im=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,km=`#define STANDARD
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
}`,Dm=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Fm=`uniform float size;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,zm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:hp,alphamap_pars_fragment:dp,alphatest_fragment:up,alphatest_pars_fragment:pp,aomap_fragment:fp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:_p,begin_vertex:yp,beginnormal_vertex:vp,bsdfs:bp,iridescence_fragment:xp,bumpmap_pars_fragment:Sp,clipping_planes_fragment:Mp,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:wp,color_fragment:Ep,color_pars_fragment:Cp,color_pars_vertex:Rp,color_vertex:Lp,common:Ip,cube_uv_reflection_fragment:Pp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Dp,displacementmap_vertex:Np,emissivemap_fragment:Fp,emissivemap_pars_fragment:Up,colorspace_fragment:Bp,colorspace_pars_fragment:Op,envmap_fragment:zp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Vp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:ef,envmap_vertex:Wp,fog_vertex:$p,fog_pars_vertex:qp,fog_fragment:Xp,fog_pars_fragment:Yp,gradientmap_pars_fragment:jp,lightmap_pars_fragment:Zp,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:Jp,lights_pars_begin:Qp,lights_toon_fragment:tf,lights_toon_pars_fragment:nf,lights_phong_fragment:sf,lights_phong_pars_fragment:af,lights_physical_fragment:rf,lights_physical_pars_fragment:of,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:hf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:ff,map_fragment:mf,map_pars_fragment:gf,map_particle_fragment:_f,map_particle_pars_fragment:yf,metalnessmap_fragment:vf,metalnessmap_pars_fragment:bf,morphinstance_vertex:xf,morphcolor_vertex:Sf,morphnormal_vertex:Mf,morphtarget_pars_vertex:Tf,morphtarget_vertex:Af,normal_fragment_begin:wf,normal_fragment_maps:Ef,normal_pars_fragment:Cf,normal_pars_vertex:Rf,normal_vertex:Lf,normalmap_pars_fragment:If,clearcoat_normal_fragment_begin:Pf,clearcoat_normal_fragment_maps:kf,clearcoat_pars_fragment:Df,iridescence_pars_fragment:Nf,opaque_fragment:Ff,packing:Uf,premultiplied_alpha_fragment:Bf,project_vertex:Of,dithering_fragment:zf,dithering_pars_fragment:Hf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Gf,shadowmap_pars_fragment:Wf,shadowmap_pars_vertex:$f,shadowmap_vertex:qf,shadowmask_pars_fragment:Xf,skinbase_vertex:Yf,skinning_pars_vertex:jf,skinning_vertex:Zf,skinnormal_vertex:Kf,specularmap_fragment:Jf,specularmap_pars_fragment:Qf,tonemapping_fragment:em,tonemapping_pars_fragment:tm,transmission_fragment:im,transmission_pars_fragment:nm,uv_pars_fragment:sm,uv_pars_vertex:am,uv_vertex:rm,worldpos_vertex:om,background_vert:lm,background_frag:cm,backgroundCube_vert:hm,backgroundCube_frag:dm,cube_vert:um,cube_frag:pm,depth_vert:fm,depth_frag:mm,distanceRGBA_vert:gm,distanceRGBA_frag:_m,equirect_vert:ym,equirect_frag:vm,linedashed_vert:bm,linedashed_frag:xm,meshbasic_vert:Sm,meshbasic_frag:Mm,meshlambert_vert:Tm,meshlambert_frag:Am,meshmatcap_vert:wm,meshmatcap_frag:Em,meshnormal_vert:Cm,meshnormal_frag:Rm,meshphong_vert:Lm,meshphong_frag:Im,meshphysical_vert:Pm,meshphysical_frag:km,meshtoon_vert:Dm,meshtoon_frag:Nm,points_vert:Fm,points_frag:Um,shadow_vert:Bm,shadow_frag:Om,sprite_vert:zm,sprite_frag:Hm},pe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},vi={basic:{uniforms:Ut([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Ut([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Ut([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Ut([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Ut([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Ut([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Ut([pe.points,pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Ut([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Ut([pe.common,pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Ut([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Ut([pe.sprite,pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Ut([pe.common,pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Ut([pe.lights,pe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};vi.physical={uniforms:Ut([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var pa={r:0,b:0,g:0},pn=new pi,Vm=new lt;function Gm(a,e,t,i,n,s,r){let o=new Oe(0),l=s===!0?0:1,c,h,d=null,u=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function _(b){let v=!1,y=g(b);y===null?f(o,l):y&&y.isColor&&(f(y,1),v=!0);let A=a.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(a.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(b,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===Ka)?(h===void 0&&(h=new Qe(new Ls(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:is(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),pn.copy(v.backgroundRotation),pn.x*=-1,pn.y*=-1,pn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(pn.y*=-1,pn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(pn)),h.material.toneMapped=Je.getTransfer(y.colorSpace)!==rt,(d!==y||u!==y.version||p!==a.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,p=a.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Qe(new ns(2,2),new Et({name:"BackgroundMaterial",uniforms:is(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Je.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||p!==a.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,p=a.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,v){b.getRGB(pa,$h(a)),i.buffers.color.setClear(pa.r,pa.g,pa.b,v,r)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:_,addToRenderList:m}}function Wm(a,e){let t=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,r=!1;function o(x,R,I,P,F){let G=!1,D=d(P,I,R);s!==D&&(s=D,c(s.object)),G=p(x,P,I,F),G&&g(x,P,I,F),F!==null&&e.update(F,a.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,y(x,R,I,P),F!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return a.createVertexArray()}function c(x){return a.bindVertexArray(x)}function h(x){return a.deleteVertexArray(x)}function d(x,R,I){let P=I.wireframe===!0,F=i[x.id];F===void 0&&(F={},i[x.id]=F);let G=F[R.id];G===void 0&&(G={},F[R.id]=G);let D=G[P];return D===void 0&&(D=u(l()),G[P]=D),D}function u(x){let R=[],I=[],P=[];for(let F=0;F<t;F++)R[F]=0,I[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:P,object:x,attributes:{},index:null}}function p(x,R,I,P){let F=s.attributes,G=R.attributes,D=0,q=I.getAttributes();for(let z in q)if(q[z].location>=0){let re=F[z],K=G[z];if(K===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),re===void 0||re.attribute!==K||K&&re.data!==K.data)return!0;D++}return s.attributesNum!==D||s.index!==P}function g(x,R,I,P){let F={},G=R.attributes,D=0,q=I.getAttributes();for(let z in q)if(q[z].location>=0){let re=G[z];re===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(re=x.instanceColor));let K={};K.attribute=re,re&&re.data&&(K.data=re.data),F[z]=K,D++}s.attributes=F,s.attributesNum=D,s.index=P}function _(){let x=s.newAttributes;for(let R=0,I=x.length;R<I;R++)x[R]=0}function m(x){f(x,0)}function f(x,R){let I=s.newAttributes,P=s.enabledAttributes,F=s.attributeDivisors;I[x]=1,P[x]===0&&(a.enableVertexAttribArray(x),P[x]=1),F[x]!==R&&(a.vertexAttribDivisor(x,R),F[x]=R)}function b(){let x=s.newAttributes,R=s.enabledAttributes;for(let I=0,P=R.length;I<P;I++)R[I]!==x[I]&&(a.disableVertexAttribArray(I),R[I]=0)}function v(x,R,I,P,F,G,D){D===!0?a.vertexAttribIPointer(x,R,I,F,G):a.vertexAttribPointer(x,R,I,P,F,G)}function y(x,R,I,P){_();let F=P.attributes,G=I.getAttributes(),D=R.defaultAttributeValues;for(let q in G){let z=G[q];if(z.location>=0){let ie=F[q];if(ie===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(ie=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(ie=x.instanceColor)),ie!==void 0){let re=ie.normalized,K=ie.itemSize,fe=e.get(ie);if(fe===void 0)continue;let Q=fe.buffer,O=fe.type,Y=fe.bytesPerElement,ue=O===a.INT||O===a.UNSIGNED_INT||ie.gpuType===kl;if(ie.isInterleavedBufferAttribute){let se=ie.data,ye=se.stride,we=ie.offset;if(se.isInstancedInterleavedBuffer){for(let Le=0;Le<z.locationSize;Le++)f(z.location+Le,se.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Le=0;Le<z.locationSize;Le++)m(z.location+Le);a.bindBuffer(a.ARRAY_BUFFER,Q);for(let Le=0;Le<z.locationSize;Le++)v(z.location+Le,K/z.locationSize,O,re,ye*Y,(we+K/z.locationSize*Le)*Y,ue)}else{if(ie.isInstancedBufferAttribute){for(let se=0;se<z.locationSize;se++)f(z.location+se,ie.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let se=0;se<z.locationSize;se++)m(z.location+se);a.bindBuffer(a.ARRAY_BUFFER,Q);for(let se=0;se<z.locationSize;se++)v(z.location+se,K/z.locationSize,O,re,K*Y,K/z.locationSize*se*Y,ue)}}else if(D!==void 0){let re=D[q];if(re!==void 0)switch(re.length){case 2:a.vertexAttrib2fv(z.location,re);break;case 3:a.vertexAttrib3fv(z.location,re);break;case 4:a.vertexAttrib4fv(z.location,re);break;default:a.vertexAttrib1fv(z.location,re)}}}}b()}function A(){C();for(let x in i){let R=i[x];for(let I in R){let P=R[I];for(let F in P)h(P[F].object),delete P[F];delete R[I]}delete i[x]}}function M(x){if(i[x.id]===void 0)return;let R=i[x.id];for(let I in R){let P=R[I];for(let F in P)h(P[F].object),delete P[F];delete R[I]}delete i[x.id]}function S(x){for(let R in i){let I=i[R];if(I[x.id]===void 0)continue;let P=I[x.id];for(let F in P)h(P[F].object),delete P[F];delete I[x.id]}}function C(){T(),r=!0,s!==n&&(s=n,c(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function $m(a,e,t){let i;function n(c){i=c}function s(c,h){a.drawArrays(i,c,h),t.update(h,i,1)}function r(c,h,d){d!==0&&(a.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,i,1)}function l(c,h,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qm(a,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");n=a.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){return!(S!==Kt&&i.convert(S)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let C=S===Us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Di&&i.convert(S)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==xi&&!C)}function l(S){if(S==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),f=a.getParameter(a.MAX_VERTEX_ATTRIBS),b=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),v=a.getParameter(a.MAX_VARYING_VECTORS),y=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,M=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:A,maxSamples:M}}function Xm(a){let e=this,t=null,i=0,n=!1,s=!1,r=new Ii,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||n;return n=u,i=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=a.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{let b=s?0:i,v=b*4,y=f.clippingState||null;l.value=y,y=h(g,u,v,p);for(let A=0;A!==v;++A)y[A]=t[A];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,y=p;v!==_;++v,y+=4)r.copy(d[v]).applyMatrix4(b,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Ym(a){let e=new WeakMap;function t(r,o){return o===yo?r.mapping=Kn:o===vo&&(r.mapping=Jn),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===yo||o===vo)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Qo(l.height);return c.fromEquirectangularTexture(a,r),e.set(r,c),r.addEventListener("dispose",n),t(c.texture,r.mapping)}else return null}}return r}function n(r){let o=r.target;o.removeEventListener("dispose",n);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var el=class extends Da{constructor(e=-1,t=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,r=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$n=4,Yc=[.125,.215,.35,.446,.526,.582],yn=20,Jr=new el,jc=new Oe,Qr=null,eo=0,to=0,io=!1,mn=(1+Math.sqrt(5))/2,Gn=1/mn,Zc=[new U(-mn,Gn,0),new U(mn,Gn,0),new U(-Gn,0,mn),new U(Gn,0,mn),new U(0,mn,-Gn),new U(0,mn,Gn),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ua=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Qr=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qr,eo,to),this._renderer.xr.enabled=io,e.scissorTest=!1,fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kn||e.mapping===Jn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qr=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:Us,format:Kt,colorSpace:rs,depthBuffer:!1},n=Kc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kc(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(s)),this._blurMaterial=Zm(s,e,t)}return n}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,Jr)}_sceneToCubeUV(e,t,i,n){let o=new Bt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(jc),h.toneMapping=Zi,h.autoClear=!1;let p=new bt({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),g=new Qe(new Ls,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(jc),_=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):b===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let v=this._cubeSize;fa(n,b*v,f>2?v:0,v,v),h.setRenderTarget(n),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Kn||e.mapping===Jn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jc());let s=n?this._cubemapMaterial:this._equirectMaterial,r=new Qe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;fa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Jr)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Zc[(n-s-1)%Zc.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,n,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,n,"latitudinal",s),this._halfBlur(r,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Qe(this._lodPlanes[n],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*yn-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):yn;m>yn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yn}`);let f=[],b=0;for(let S=0;S<yn;++S){let C=S/_,T=Math.exp(-C*C/2);f.push(T),S===0?b+=T:S<m&&(b+=2*T)}for(let S=0;S<f.length;S++)f[S]=f[S]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let y=this._sizeLods[n],A=3*y*(n>v-$n?n-v+$n:0),M=4*(this._cubeSize-y);fa(t,A,M,3*y,2*y),l.setRenderTarget(t),l.render(d,Jr)}};function jm(a){let e=[],t=[],i=[],n=a,s=a-$n+1+Yc.length;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let l=1/o;r>a-$n?l=Yc[r-a+$n-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,f=1,b=new Float32Array(_*g*p),v=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let M=0;M<p;M++){let S=M%3*2/3-1,C=M>2?0:-1,T=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];b.set(T,_*g*M),v.set(u,m*g*M);let x=[M,M,M,M,M,M];y.set(x,f*g*M)}let A=new _t;A.setAttribute("position",new ut(b,_)),A.setAttribute("uv",new ut(v,m)),A.setAttribute("faceIndex",new ut(y,f)),e.push(A),n>$n&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Kc(a,e,t){let i=new Ni(a,e,t);return i.texture.mapping=Ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fa(a,e,t,i,n){a.viewport.set(e,t,i,n),a.scissor.set(e,t,i,n)}function Zm(a,e,t){let i=new Float32Array(yn),n=new U(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:yn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Jc(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Qc(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function Km(a){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===yo||l===vo,h=l===Kn||l===Jn;if(c||h){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Ua(a)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&n(p)?(t===null&&(t=new Ua(a)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function Jm(a){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Ss("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Qm(a,e,t,i){let n={},s=new WeakMap;function r(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let _=u.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}u.removeEventListener("dispose",r),delete n[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",r),n[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],a.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],a.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,g=d.attributes.position,_=0;if(p!==null){let b=p.array;_=p.version;for(let v=0,y=b.length;v<y;v+=3){let A=b[v+0],M=b[v+1],S=b[v+2];u.push(A,M,M,S,S,A)}}else if(g!==void 0){let b=g.array;_=g.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let A=v+0,M=v+1,S=v+2;u.push(A,M,M,S,S,A)}}else return;let m=new(Gh(u)?ka:Pa)(u,1);m.version=_;let f=s.get(d);f&&e.remove(f),s.set(d,m)}function h(d){let u=s.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function eg(a,e,t){let i;function n(u){i=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,p){a.drawElements(i,p,s,u*r),t.update(p,i,1)}function c(u,p,g){g!==0&&(a.drawElementsInstanced(i,p,s,u*r,g),t.update(p,i,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(u,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,_,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*_[b];t.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function tg(a){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case a.TRIANGLES:t.triangles+=o*(s/3);break;case a.LINES:t.lines+=o*(s/2);break;case a.LINE_STRIP:t.lines+=o*(s-1);break;case a.LINE_LOOP:t.lines+=o*s;break;case a.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function ig(a,e,t){let i=new WeakMap,n=new yt;function s(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let T=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let y=o.attributes.position.count*v,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*A*4*d),S=new Ia(M,y,A,d);S.type=xi,S.needsUpdate=!0;let C=v*4;for(let x=0;x<d;x++){let R=m[x],I=f[x],P=b[x],F=y*A*4*x;for(let G=0;G<R.count;G++){let D=G*C;p===!0&&(n.fromBufferAttribute(R,G),M[F+D+0]=n.x,M[F+D+1]=n.y,M[F+D+2]=n.z,M[F+D+3]=0),g===!0&&(n.fromBufferAttribute(I,G),M[F+D+4]=n.x,M[F+D+5]=n.y,M[F+D+6]=n.z,M[F+D+7]=0),_===!0&&(n.fromBufferAttribute(P,G),M[F+D+8]=n.x,M[F+D+9]=n.y,M[F+D+10]=n.z,M[F+D+11]=P.itemSize===4?n.w:1)}}u={count:d,texture:S,size:new Ne(y,A)},i.set(o,u),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(a,"morphTargetBaseInfluence",g),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function ng(a,e,t,i){let n=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(n.get(d)!==c&&(e.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function r(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}var Ba=class extends Ht{constructor(e,t,i,n,s,r,o,l,c,h=Xn){if(h!==Xn&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Xn&&(i=bn),i===void 0&&h===es&&(i=Qn),super(null,n,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xh=new Ht,eh=new Ba(1,1),Yh=new Ia,jh=new Ko,Zh=new Na,th=[],ih=[],nh=new Float32Array(16),sh=new Float32Array(9),ah=new Float32Array(4);function os(a,e,t){let i=a[0];if(i<=0||i>0)return a;let n=e*t,s=th[n];if(s===void 0&&(s=new Float32Array(n),th[n]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,a[r].toArray(s,o)}return s}function xt(a,e){if(a.length!==e.length)return!1;for(let t=0,i=a.length;t<i;t++)if(a[t]!==e[t])return!1;return!0}function St(a,e){for(let t=0,i=e.length;t<i;t++)a[t]=e[t]}function Qa(a,e){let t=ih[e];t===void 0&&(t=new Int32Array(e),ih[e]=t);for(let i=0;i!==e;++i)t[i]=a.allocateTextureUnit();return t}function sg(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function ag(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;a.uniform2fv(this.addr,e),St(t,e)}}function rg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;a.uniform3fv(this.addr,e),St(t,e)}}function og(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;a.uniform4fv(this.addr,e),St(t,e)}}function lg(a,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(xt(t,i))return;ah.set(i),a.uniformMatrix2fv(this.addr,!1,ah),St(t,i)}}function cg(a,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(xt(t,i))return;sh.set(i),a.uniformMatrix3fv(this.addr,!1,sh),St(t,i)}}function hg(a,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(xt(t,i))return;nh.set(i),a.uniformMatrix4fv(this.addr,!1,nh),St(t,i)}}function dg(a,e){let t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function ug(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;a.uniform2iv(this.addr,e),St(t,e)}}function pg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;a.uniform3iv(this.addr,e),St(t,e)}}function fg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;a.uniform4iv(this.addr,e),St(t,e)}}function mg(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function gg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;a.uniform2uiv(this.addr,e),St(t,e)}}function _g(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;a.uniform3uiv(this.addr,e),St(t,e)}}function yg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;a.uniform4uiv(this.addr,e),St(t,e)}}function vg(a,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(eh.compareFunction=Vh,s=eh):s=Xh,t.setTexture2D(e||s,n)}function bg(a,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||jh,n)}function xg(a,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Zh,n)}function Sg(a,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Yh,n)}function Mg(a){switch(a){case 5126:return sg;case 35664:return ag;case 35665:return rg;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return dg;case 35667:case 35671:return ug;case 35668:case 35672:return pg;case 35669:case 35673:return fg;case 5125:return mg;case 36294:return gg;case 36295:return _g;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return Sg}}function Tg(a,e){a.uniform1fv(this.addr,e)}function Ag(a,e){let t=os(e,this.size,2);a.uniform2fv(this.addr,t)}function wg(a,e){let t=os(e,this.size,3);a.uniform3fv(this.addr,t)}function Eg(a,e){let t=os(e,this.size,4);a.uniform4fv(this.addr,t)}function Cg(a,e){let t=os(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function Rg(a,e){let t=os(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function Lg(a,e){let t=os(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function Ig(a,e){a.uniform1iv(this.addr,e)}function Pg(a,e){a.uniform2iv(this.addr,e)}function kg(a,e){a.uniform3iv(this.addr,e)}function Dg(a,e){a.uniform4iv(this.addr,e)}function Ng(a,e){a.uniform1uiv(this.addr,e)}function Fg(a,e){a.uniform2uiv(this.addr,e)}function Ug(a,e){a.uniform3uiv(this.addr,e)}function Bg(a,e){a.uniform4uiv(this.addr,e)}function Og(a,e,t){let i=this.cache,n=e.length,s=Qa(t,n);xt(i,s)||(a.uniform1iv(this.addr,s),St(i,s));for(let r=0;r!==n;++r)t.setTexture2D(e[r]||Xh,s[r])}function zg(a,e,t){let i=this.cache,n=e.length,s=Qa(t,n);xt(i,s)||(a.uniform1iv(this.addr,s),St(i,s));for(let r=0;r!==n;++r)t.setTexture3D(e[r]||jh,s[r])}function Hg(a,e,t){let i=this.cache,n=e.length,s=Qa(t,n);xt(i,s)||(a.uniform1iv(this.addr,s),St(i,s));for(let r=0;r!==n;++r)t.setTextureCube(e[r]||Zh,s[r])}function Vg(a,e,t){let i=this.cache,n=e.length,s=Qa(t,n);xt(i,s)||(a.uniform1iv(this.addr,s),St(i,s));for(let r=0;r!==n;++r)t.setTexture2DArray(e[r]||Yh,s[r])}function Gg(a){switch(a){case 5126:return Tg;case 35664:return Ag;case 35665:return wg;case 35666:return Eg;case 35674:return Cg;case 35675:return Rg;case 35676:return Lg;case 5124:case 35670:return Ig;case 35667:case 35671:return Pg;case 35668:case 35672:return kg;case 35669:case 35673:return Dg;case 5125:return Ng;case 36294:return Fg;case 36295:return Ug;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Vg}}var tl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mg(t.type)}},il=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gg(t.type)}},nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,r=n.length;s!==r;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},no=/(\w+)(\])?(\[|\.)?/g;function rh(a,e){a.seq.push(e),a.map[e.id]=e}function Wg(a,e,t){let i=a.name,n=i.length;for(no.lastIndex=0;;){let s=no.exec(i),r=no.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){rh(t,c===void 0?new tl(o,a,e):new il(o,a,e));break}else{let d=t.map[o];d===void 0&&(d=new nl(o),rh(t,d)),t=d}}}var jn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),r=e.getUniformLocation(t,s.name);Wg(s,r,this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,r=t.length;s!==r;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.id in t&&i.push(r)}return i}};function oh(a,e,t){let i=a.createShader(e);return a.shaderSource(i,t),a.compileShader(i),i}var $g=37297,qg=0;function Xg(a,e){let t=a.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=n;r<s;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var lh=new Ve;function Yg(a){Je._getMatrix(lh,Je.workingColorSpace,a);let e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(a)){case Ja:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function ch(a,e,t){let i=a.getShaderParameter(e,a.COMPILE_STATUS),n=a.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let r=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+Xg(a.getShaderSource(e),r)}else return n}function jg(a,e){let t=Yg(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zg(a,e){let t;switch(e){case bu:t="Linear";break;case xu:t="Reinhard";break;case Su:t="Cineon";break;case Pl:t="ACESFilmic";break;case Tu:t="AgX";break;case Au:t="Neutral";break;case Mu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ma=new U;function Kg(){Je.getLuminanceCoefficients(ma);let a=ma.x.toFixed(4),e=ma.y.toFixed(4),t=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function Qg(a){let e=[];for(let t in a){let i=a[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function e0(a,e){let t={},i=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=a.getActiveAttrib(e,n),r=s.name,o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:a.getAttribLocation(e,r),locationSize:o}}return t}function Ms(a){return a!==""}function hh(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dh(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(a){return a.replace(t0,n0)}var i0=new Map;function n0(a,e){let t=$e[e];if(t===void 0){let i=i0.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return sl(t)}var s0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(a){return a.replace(s0,a0)}function a0(a,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function ph(a){let e=`precision ${a.precision} float;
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
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function r0(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===Qd?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function o0(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Kn:case Jn:e="ENVMAP_TYPE_CUBE";break;case Ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l0(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Jn:e="ENVMAP_MODE_REFRACTION";break}return e}function c0(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Ih:e="ENVMAP_BLENDING_MULTIPLY";break;case yu:e="ENVMAP_BLENDING_MIX";break;case vu:e="ENVMAP_BLENDING_ADD";break}return e}function h0(a){let e=a.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function d0(a,e,t,i){let n=a.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,l=r0(t),c=o0(t),h=l0(t),d=c0(t),u=h0(t),p=Jg(t),g=Qg(s),_=n.createProgram(),m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ms).join(`
`),f.length>0&&(f+=`
`)):(m=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),f=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?$e.tonemapping_pars_fragment:"",t.toneMapping!==Zi?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),Kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ms).join(`
`)),r=sl(r),r=hh(r,t),r=dh(r,t),o=sl(o),o=hh(o,t),o=dh(o,t),r=uh(r),o=uh(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=b+m+r,y=b+f+o,A=oh(n,n.VERTEX_SHADER,v),M=oh(n,n.FRAGMENT_SHADER,y);n.attachShader(_,A),n.attachShader(_,M),t.index0AttributeName!==void 0?n.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function S(R){if(a.debug.checkShaderErrors){let I=n.getProgramInfoLog(_).trim(),P=n.getShaderInfoLog(A).trim(),F=n.getShaderInfoLog(M).trim(),G=!0,D=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(G=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,_,A,M);else{let q=ch(n,A,"vertex"),z=ch(n,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+q+`
`+z)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(P===""||F==="")&&(D=!1);D&&(R.diagnostics={runnable:G,programLog:I,vertexShader:{log:P,prefix:m},fragmentShader:{log:F,prefix:f}})}n.deleteShader(A),n.deleteShader(M),C=new jn(n,_),T=e0(n,_)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=n.getProgramParameter(_,$g)),x},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=M,this}var u0=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new rl(e),t.set(e,i)),i}},rl=class{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}};function p0(a,e,t,i,n,s,r){let o=new Rs,l=new al,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures,p=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,x,R,I,P){let F=I.fog,G=P.geometry,D=T.isMeshStandardMaterial?I.environment:null,q=(T.isMeshStandardMaterial?t:e).get(T.envMap||D),z=q&&q.mapping===Ka?q.image.height:null,ie=g[T.type];T.precision!==null&&(p=n.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,K=re!==void 0?re.length:0,fe=0;G.morphAttributes.position!==void 0&&(fe=1),G.morphAttributes.normal!==void 0&&(fe=2),G.morphAttributes.color!==void 0&&(fe=3);let Q,O,Y,ue;if(ie){let st=vi[ie];Q=st.vertexShader,O=st.fragmentShader}else Q=T.vertexShader,O=T.fragmentShader,l.update(T),Y=l.getVertexShaderID(T),ue=l.getFragmentShaderID(T);let se=a.getRenderTarget(),ye=a.state.buffers.depth.getReversed(),we=P.isInstancedMesh===!0,Le=P.isBatchedMesh===!0,Ye=!!T.map,Fe=!!T.matcap,je=!!q,B=!!T.aoMap,qe=!!T.lightMap,be=!!T.bumpMap,De=!!T.normalMap,Me=!!T.displacementMap,Ke=!!T.emissiveMap,Ae=!!T.metalnessMap,L=!!T.roughnessMap,w=T.anisotropy>0,W=T.clearcoat>0,te=T.dispersion>0,ne=T.iridescence>0,J=T.sheen>0,xe=T.transmission>0,de=w&&!!T.anisotropyMap,ve=W&&!!T.clearcoatMap,Xe=W&&!!T.clearcoatNormalMap,oe=W&&!!T.clearcoatRoughnessMap,N=ne&&!!T.iridescenceMap,$=ne&&!!T.iridescenceThicknessMap,ae=J&&!!T.sheenColorMap,ce=J&&!!T.sheenRoughnessMap,Te=!!T.specularMap,Se=!!T.specularColorMap,Ie=!!T.specularIntensityMap,k=xe&&!!T.transmissionMap,le=xe&&!!T.thicknessMap,X=!!T.gradientMap,ee=!!T.alphaMap,me=T.alphaTest>0,ge=!!T.alphaHash,Ue=!!T.extensions,ft=Zi;T.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ft=a.toneMapping);let Rt={shaderID:ie,shaderType:T.type,shaderName:T.name,vertexShader:Q,fragmentShader:O,defines:T.defines,customVertexShaderID:Y,customFragmentShaderID:ue,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Le,batchingColor:Le&&P._colorsTexture!==null,instancing:we,instancingColor:we&&P.instanceColor!==null,instancingMorph:we&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:se===null?a.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:rs,alphaToCoverage:!!T.alphaToCoverage,map:Ye,matcap:Fe,envMap:je,envMapMode:je&&q.mapping,envMapCubeUVHeight:z,aoMap:B,lightMap:qe,bumpMap:be,normalMap:De,displacementMap:u&&Me,emissiveMap:Ke,normalMapObjectSpace:De&&T.normalMapType===Lu,normalMapTangentSpace:De&&T.normalMapType===Ru,metalnessMap:Ae,roughnessMap:L,anisotropy:w,anisotropyMap:de,clearcoat:W,clearcoatMap:ve,clearcoatNormalMap:Xe,clearcoatRoughnessMap:oe,dispersion:te,iridescence:ne,iridescenceMap:N,iridescenceThicknessMap:$,sheen:J,sheenColorMap:ae,sheenRoughnessMap:ce,specularMap:Te,specularColorMap:Se,specularIntensityMap:Ie,transmission:xe,transmissionMap:k,thicknessMap:le,gradientMap:X,opaque:T.transparent===!1&&T.blending===qn&&T.alphaToCoverage===!1,alphaMap:ee,alphaTest:me,alphaHash:ge,combine:T.combine,mapUv:Ye&&_(T.map.channel),aoMapUv:B&&_(T.aoMap.channel),lightMapUv:qe&&_(T.lightMap.channel),bumpMapUv:be&&_(T.bumpMap.channel),normalMapUv:De&&_(T.normalMap.channel),displacementMapUv:Me&&_(T.displacementMap.channel),emissiveMapUv:Ke&&_(T.emissiveMap.channel),metalnessMapUv:Ae&&_(T.metalnessMap.channel),roughnessMapUv:L&&_(T.roughnessMap.channel),anisotropyMapUv:de&&_(T.anisotropyMap.channel),clearcoatMapUv:ve&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:N&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:$&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:ce&&_(T.sheenRoughnessMap.channel),specularMapUv:Te&&_(T.specularMap.channel),specularColorMapUv:Se&&_(T.specularColorMap.channel),specularIntensityMapUv:Ie&&_(T.specularIntensityMap.channel),transmissionMapUv:k&&_(T.transmissionMap.channel),thicknessMapUv:le&&_(T.thicknessMap.channel),alphaMapUv:ee&&_(T.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(De||w),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!G.attributes.uv&&(Ye||ee),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ye,skinning:P.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:fe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:a.shadowMap.enabled&&R.length>0,shadowMapType:a.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ye&&T.map.isVideoTexture===!0&&Je.getTransfer(T.map.colorSpace)===rt,decodeVideoTextureEmissive:Ke&&T.emissiveMap.isVideoTexture===!0&&Je.getTransfer(T.emissiveMap.colorSpace)===rt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===wt,flipSided:T.side===Dt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ue&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&T.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function f(T){let x=[];if(T.shaderID?x.push(T.shaderID):(x.push(T.customVertexShaderID),x.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)x.push(R),x.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(b(x,T),v(x,T),x.push(a.outputColorSpace)),x.push(T.customProgramCacheKey),x.join()}function b(T,x){T.push(x.precision),T.push(x.outputColorSpace),T.push(x.envMapMode),T.push(x.envMapCubeUVHeight),T.push(x.mapUv),T.push(x.alphaMapUv),T.push(x.lightMapUv),T.push(x.aoMapUv),T.push(x.bumpMapUv),T.push(x.normalMapUv),T.push(x.displacementMapUv),T.push(x.emissiveMapUv),T.push(x.metalnessMapUv),T.push(x.roughnessMapUv),T.push(x.anisotropyMapUv),T.push(x.clearcoatMapUv),T.push(x.clearcoatNormalMapUv),T.push(x.clearcoatRoughnessMapUv),T.push(x.iridescenceMapUv),T.push(x.iridescenceThicknessMapUv),T.push(x.sheenColorMapUv),T.push(x.sheenRoughnessMapUv),T.push(x.specularMapUv),T.push(x.specularColorMapUv),T.push(x.specularIntensityMapUv),T.push(x.transmissionMapUv),T.push(x.thicknessMapUv),T.push(x.combine),T.push(x.fogExp2),T.push(x.sizeAttenuation),T.push(x.morphTargetsCount),T.push(x.morphAttributeCount),T.push(x.numDirLights),T.push(x.numPointLights),T.push(x.numSpotLights),T.push(x.numSpotLightMaps),T.push(x.numHemiLights),T.push(x.numRectAreaLights),T.push(x.numDirLightShadows),T.push(x.numPointLightShadows),T.push(x.numSpotLightShadows),T.push(x.numSpotLightShadowsWithMaps),T.push(x.numLightProbes),T.push(x.shadowMapType),T.push(x.toneMapping),T.push(x.numClippingPlanes),T.push(x.numClipIntersection),T.push(x.depthPacking)}function v(T,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let x=g[T.type],R;if(x){let I=vi[x];R=ip.clone(I.uniforms)}else R=T.uniforms;return R}function A(T,x){let R;for(let I=0,P=h.length;I<P;I++){let F=h[I];if(F.cacheKey===x){R=F,++R.usedTimes;break}}return R===void 0&&(R=new d0(a,x,T,s),h.push(R)),R}function M(T){if(--T.usedTimes===0){let x=h.indexOf(T);h[x]=h[h.length-1],h.pop(),T.destroy()}}function S(T){l.remove(T)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:A,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:C}}function f0(){let a=new WeakMap;function e(r){return a.has(r)}function t(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function m0(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function fh(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function mh(){let a=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function r(d,u,p,g,_,m){let f=a[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},a[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),e++,f}function o(d,u,p,g,_,m){let f=r(d,u,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):t.push(f)}function l(d,u,p,g,_,m){let f=r(d,u,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||m0),i.length>1&&i.sort(u||fh),n.length>1&&n.sort(u||fh)}function h(){for(let d=e,u=a.length;d<u;d++){let p=a[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:h,sort:c}}function g0(){let a=new WeakMap;function e(i,n){let s=a.get(i),r;return s===void 0?(r=new mh,a.set(i,[r])):n>=s.length?(r=new mh,s.push(r)):r=s[n],r}function t(){a=new WeakMap}return{get:e,dispose:t}}function _0(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Oe};break;case"SpotLight":t={position:new U,direction:new U,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new U,halfWidth:new U,halfHeight:new U};break}return a[e.id]=t,t}}}function y0(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}var v0=0;function b0(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function x0(a){let e=new _0,t=y0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let n=new U,s=new lt,r=new lt;function o(c){let h=0,d=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,b=0,v=0,y=0,A=0,M=0,S=0;c.sort(b0);for(let T=0,x=c.length;T<x;T++){let R=c[T],I=R.color,P=R.intensity,F=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*P,d+=I.g*P,u+=I.b*P;else if(R.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(R.sh.coefficients[D],P);S++}else if(R.isDirectionalLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,z=t.get(R);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=R.shadow.matrix,b++}i.directional[p]=D,p++}else if(R.isSpotLight){let D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(I).multiplyScalar(P),D.distance=F,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,i.spot[_]=D;let q=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,q.updateMatrices(R),R.castShadow&&M++),i.spotLightMatrix[_]=q.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=G,y++}_++}else if(R.isRectAreaLight){let D=e.get(R);D.color.copy(I).multiplyScalar(P),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=D,m++}else if(R.isPointLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let q=R.shadow,z=t.get(R);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=R.shadow.matrix,v++}i.point[g]=D,g++}else if(R.isHemisphereLight){let D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(P),D.groundColor.copy(R.groundColor).multiplyScalar(P),i.hemi[f]=D,f++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==b||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==A||C.numLightProbes!==S)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+A-M,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=S,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=b,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=A,C.numLightProbes=S,i.version=v0++)}function l(c,h){let d=0,u=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let v=c[f];if(v.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(v.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function gh(a){let e=new x0(a),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function r(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function S0(a){let e=new WeakMap;function t(n,s=0){let r=e.get(n),o;return r===void 0?(o=new gh(a),e.set(n,[o])):s>=r.length?(o=new gh(a),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ol=class extends tn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends tn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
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
}`;function A0(a,e,t){let i=new Fa,n=new Ne,s=new Ne,r=new yt,o=new ol({depthPacking:Cu}),l=new ll,c={},h=t.maxTextureSize,d={[Ki]:Dt,[Dt]:Ki,[wt]:wt},u=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:M0,fragmentShader:T0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let f=this.type;this.render=function(M,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let T=a.getRenderTarget(),x=a.getActiveCubeFace(),R=a.getActiveMipmapLevel(),I=a.state;I.setBlending(ji),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=f!==Li&&this.type===Li,F=f===Li&&this.type!==Li;for(let G=0,D=M.length;G<D;G++){let q=M[G],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let ie=z.getFrameExtents();if(n.multiply(ie),s.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/ie.x),n.x=s.x*ie.x,z.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/ie.y),n.y=s.y*ie.y,z.mapSize.y=s.y)),z.map===null||P===!0||F===!0){let K=this.type!==Li?{minFilter:Jt,magFilter:Jt}:{};z.map!==null&&z.map.dispose(),z.map=new Ni(n.x,n.y,K),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}a.setRenderTarget(z.map),a.clear();let re=z.getViewportCount();for(let K=0;K<re;K++){let fe=z.getViewport(K);r.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),I.viewport(r),z.updateMatrices(q,K),i=z.getFrustum(),y(S,C,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===Li&&b(z,C),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,a.setRenderTarget(T,x,R)};function b(M,S){let C=e.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ni(n.x,n.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,a.setRenderTarget(M.mapPass),a.clear(),a.renderBufferDirect(S,null,C,u,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,a.setRenderTarget(M.map),a.clear(),a.renderBufferDirect(S,null,C,p,_,null)}function v(M,S,C,T){let x=null,R=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)x=R;else if(x=C.isPointLight===!0?l:o,a.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let I=x.uuid,P=S.uuid,F=c[I];F===void 0&&(F={},c[I]=F);let G=F[P];G===void 0&&(G=x.clone(),F[P]=G,S.addEventListener("dispose",A)),x=G}if(x.visible=S.visible,x.wireframe=S.wireframe,T===Li?x.side=S.shadowSide!==null?S.shadowSide:S.side:x.side=S.shadowSide!==null?S.shadowSide:d[S.side],x.alphaMap=S.alphaMap,x.alphaTest=S.alphaTest,x.map=S.map,x.clipShadows=S.clipShadows,x.clippingPlanes=S.clippingPlanes,x.clipIntersection=S.clipIntersection,x.displacementMap=S.displacementMap,x.displacementScale=S.displacementScale,x.displacementBias=S.displacementBias,x.wireframeLinewidth=S.wireframeLinewidth,x.linewidth=S.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let I=a.properties.get(x);I.light=C}return x}function y(M,S,C,T,x){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===Li)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let P=e.update(M),F=M.material;if(Array.isArray(F)){let G=P.groups;for(let D=0,q=G.length;D<q;D++){let z=G[D],ie=F[z.materialIndex];if(ie&&ie.visible){let re=v(M,ie,T,x);M.onBeforeShadow(a,M,S,C,P,re,z),a.renderBufferDirect(C,null,P,re,M,z),M.onAfterShadow(a,M,S,C,P,re,z)}}}else if(F.visible){let G=v(M,F,T,x);M.onBeforeShadow(a,M,S,C,P,G,null),a.renderBufferDirect(C,null,P,G,M,null),M.onAfterShadow(a,M,S,C,P,G,null)}}let I=M.children;for(let P=0,F=I.length;P<F;P++)y(I[P],S,C,T,x)}function A(M){M.target.removeEventListener("dispose",A);for(let C in c){let T=c[C],x=M.target.uuid;x in T&&(T[x].dispose(),delete T[x])}}}var w0={[ho]:uo,[po]:go,[fo]:_o,[Zn]:mo,[uo]:ho,[go]:po,[_o]:fo,[mo]:Zn};function E0(a,e){function t(){let k=!1,le=new yt,X=null,ee=new yt(0,0,0,0);return{setMask:function(me){X!==me&&!k&&(a.colorMask(me,me,me,me),X=me)},setLocked:function(me){k=me},setClear:function(me,ge,Ue,ft,Rt){Rt===!0&&(me*=ft,ge*=ft,Ue*=ft),le.set(me,ge,Ue,ft),ee.equals(le)===!1&&(a.clearColor(me,ge,Ue,ft),ee.copy(le))},reset:function(){k=!1,X=null,ee.set(-1,0,0,0)}}}function i(){let k=!1,le=!1,X=null,ee=null,me=null;return{setReversed:function(ge){if(le!==ge){let Ue=e.get("EXT_clip_control");le?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);let ft=me;me=null,this.setClear(ft)}le=ge},getReversed:function(){return le},setTest:function(ge){ge?se(a.DEPTH_TEST):ye(a.DEPTH_TEST)},setMask:function(ge){X!==ge&&!k&&(a.depthMask(ge),X=ge)},setFunc:function(ge){if(le&&(ge=w0[ge]),ee!==ge){switch(ge){case ho:a.depthFunc(a.NEVER);break;case uo:a.depthFunc(a.ALWAYS);break;case po:a.depthFunc(a.LESS);break;case Zn:a.depthFunc(a.LEQUAL);break;case fo:a.depthFunc(a.EQUAL);break;case mo:a.depthFunc(a.GEQUAL);break;case go:a.depthFunc(a.GREATER);break;case _o:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}ee=ge}},setLocked:function(ge){k=ge},setClear:function(ge){me!==ge&&(le&&(ge=1-ge),a.clearDepth(ge),me=ge)},reset:function(){k=!1,X=null,ee=null,me=null,le=!1}}}function n(){let k=!1,le=null,X=null,ee=null,me=null,ge=null,Ue=null,ft=null,Rt=null;return{setTest:function(st){k||(st?se(a.STENCIL_TEST):ye(a.STENCIL_TEST))},setMask:function(st){le!==st&&!k&&(a.stencilMask(st),le=st)},setFunc:function(st,ai,Mi){(X!==st||ee!==ai||me!==Mi)&&(a.stencilFunc(st,ai,Mi),X=st,ee=ai,me=Mi)},setOp:function(st,ai,Mi){(ge!==st||Ue!==ai||ft!==Mi)&&(a.stencilOp(st,ai,Mi),ge=st,Ue=ai,ft=Mi)},setLocked:function(st){k=st},setClear:function(st){Rt!==st&&(a.clearStencil(st),Rt=st)},reset:function(){k=!1,le=null,X=null,ee=null,me=null,ge=null,Ue=null,ft=null,Rt=null}}}let s=new t,r=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,v=null,y=null,A=null,M=null,S=new Oe(0,0,0),C=0,T=!1,x=null,R=null,I=null,P=null,F=null,G=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,q=0,z=a.getParameter(a.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=q>=2);let ie=null,re={},K=a.getParameter(a.SCISSOR_BOX),fe=a.getParameter(a.VIEWPORT),Q=new yt().fromArray(K),O=new yt().fromArray(fe);function Y(k,le,X,ee){let me=new Uint8Array(4),ge=a.createTexture();a.bindTexture(k,ge),a.texParameteri(k,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(k,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ue=0;Ue<X;Ue++)k===a.TEXTURE_3D||k===a.TEXTURE_2D_ARRAY?a.texImage3D(le,0,a.RGBA,1,1,ee,0,a.RGBA,a.UNSIGNED_BYTE,me):a.texImage2D(le+Ue,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,me);return ge}let ue={};ue[a.TEXTURE_2D]=Y(a.TEXTURE_2D,a.TEXTURE_2D,1),ue[a.TEXTURE_CUBE_MAP]=Y(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[a.TEXTURE_2D_ARRAY]=Y(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ue[a.TEXTURE_3D]=Y(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),se(a.DEPTH_TEST),r.setFunc(Zn),be(!1),De(vc),se(a.CULL_FACE),B(ji);function se(k){h[k]!==!0&&(a.enable(k),h[k]=!0)}function ye(k){h[k]!==!1&&(a.disable(k),h[k]=!1)}function we(k,le){return d[k]!==le?(a.bindFramebuffer(k,le),d[k]=le,k===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=le),k===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=le),!0):!1}function Le(k,le){let X=p,ee=!1;if(k){X=u.get(le),X===void 0&&(X=[],u.set(le,X));let me=k.textures;if(X.length!==me.length||X[0]!==a.COLOR_ATTACHMENT0){for(let ge=0,Ue=me.length;ge<Ue;ge++)X[ge]=a.COLOR_ATTACHMENT0+ge;X.length=me.length,ee=!0}}else X[0]!==a.BACK&&(X[0]=a.BACK,ee=!0);ee&&a.drawBuffers(X)}function Ye(k){return g!==k?(a.useProgram(k),g=k,!0):!1}let Fe={[gn]:a.FUNC_ADD,[tu]:a.FUNC_SUBTRACT,[iu]:a.FUNC_REVERSE_SUBTRACT};Fe[nu]=a.MIN,Fe[su]=a.MAX;let je={[au]:a.ZERO,[ru]:a.ONE,[ou]:a.SRC_COLOR,[lo]:a.SRC_ALPHA,[pu]:a.SRC_ALPHA_SATURATE,[du]:a.DST_COLOR,[cu]:a.DST_ALPHA,[lu]:a.ONE_MINUS_SRC_COLOR,[co]:a.ONE_MINUS_SRC_ALPHA,[uu]:a.ONE_MINUS_DST_COLOR,[hu]:a.ONE_MINUS_DST_ALPHA,[fu]:a.CONSTANT_COLOR,[mu]:a.ONE_MINUS_CONSTANT_COLOR,[gu]:a.CONSTANT_ALPHA,[_u]:a.ONE_MINUS_CONSTANT_ALPHA};function B(k,le,X,ee,me,ge,Ue,ft,Rt,st){if(k===ji){_===!0&&(ye(a.BLEND),_=!1);return}if(_===!1&&(se(a.BLEND),_=!0),k!==eu){if(k!==m||st!==T){if((f!==gn||y!==gn)&&(a.blendEquation(a.FUNC_ADD),f=gn,y=gn),st)switch(k){case qn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ji:a.blendFunc(a.ONE,a.ONE);break;case bc:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case xc:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case qn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ji:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case bc:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case xc:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,v=null,A=null,M=null,S.set(0,0,0),C=0,m=k,T=st}return}me=me||le,ge=ge||X,Ue=Ue||ee,(le!==f||me!==y)&&(a.blendEquationSeparate(Fe[le],Fe[me]),f=le,y=me),(X!==b||ee!==v||ge!==A||Ue!==M)&&(a.blendFuncSeparate(je[X],je[ee],je[ge],je[Ue]),b=X,v=ee,A=ge,M=Ue),(ft.equals(S)===!1||Rt!==C)&&(a.blendColor(ft.r,ft.g,ft.b,Rt),S.copy(ft),C=Rt),m=k,T=!1}function qe(k,le){k.side===wt?ye(a.CULL_FACE):se(a.CULL_FACE);let X=k.side===Dt;le&&(X=!X),be(X),k.blending===qn&&k.transparent===!1?B(ji):B(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),s.setMask(k.colorWrite);let ee=k.stencilWrite;o.setTest(ee),ee&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ke(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?se(a.SAMPLE_ALPHA_TO_COVERAGE):ye(a.SAMPLE_ALPHA_TO_COVERAGE)}function be(k){x!==k&&(k?a.frontFace(a.CW):a.frontFace(a.CCW),x=k)}function De(k){k!==Kd?(se(a.CULL_FACE),k!==R&&(k===vc?a.cullFace(a.BACK):k===Jd?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):ye(a.CULL_FACE),R=k}function Me(k){k!==I&&(D&&a.lineWidth(k),I=k)}function Ke(k,le,X){k?(se(a.POLYGON_OFFSET_FILL),(P!==le||F!==X)&&(a.polygonOffset(le,X),P=le,F=X)):ye(a.POLYGON_OFFSET_FILL)}function Ae(k){k?se(a.SCISSOR_TEST):ye(a.SCISSOR_TEST)}function L(k){k===void 0&&(k=a.TEXTURE0+G-1),ie!==k&&(a.activeTexture(k),ie=k)}function w(k,le,X){X===void 0&&(ie===null?X=a.TEXTURE0+G-1:X=ie);let ee=re[X];ee===void 0&&(ee={type:void 0,texture:void 0},re[X]=ee),(ee.type!==k||ee.texture!==le)&&(ie!==X&&(a.activeTexture(X),ie=X),a.bindTexture(k,le||ue[k]),ee.type=k,ee.texture=le)}function W(){let k=re[ie];k!==void 0&&k.type!==void 0&&(a.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function te(){try{a.compressedTexImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{a.compressedTexImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{a.texSubImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{a.texSubImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(){try{a.texStorage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{a.texStorage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function N(){try{a.texImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{a.texImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(k){Q.equals(k)===!1&&(a.scissor(k.x,k.y,k.z,k.w),Q.copy(k))}function ce(k){O.equals(k)===!1&&(a.viewport(k.x,k.y,k.z,k.w),O.copy(k))}function Te(k,le){let X=c.get(le);X===void 0&&(X=new WeakMap,c.set(le,X));let ee=X.get(k);ee===void 0&&(ee=a.getUniformBlockIndex(le,k.name),X.set(k,ee))}function Se(k,le){let ee=c.get(le).get(k);l.get(le)!==ee&&(a.uniformBlockBinding(le,ee,k.__bindingPointIndex),l.set(le,ee))}function Ie(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},ie=null,re={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,v=null,y=null,A=null,M=null,S=new Oe(0,0,0),C=0,T=!1,x=null,R=null,I=null,P=null,F=null,Q.set(0,0,a.canvas.width,a.canvas.height),O.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:se,disable:ye,bindFramebuffer:we,drawBuffers:Le,useProgram:Ye,setBlending:B,setMaterial:qe,setFlipSided:be,setCullFace:De,setLineWidth:Me,setPolygonOffset:Ke,setScissorTest:Ae,activeTexture:L,bindTexture:w,unbindTexture:W,compressedTexImage2D:te,compressedTexImage3D:ne,texImage2D:N,texImage3D:$,updateUBOMapping:Te,uniformBlockBinding:Se,texStorage2D:Xe,texStorage3D:oe,texSubImage2D:J,texSubImage3D:xe,compressedTexSubImage2D:de,compressedTexSubImage3D:ve,scissor:ae,viewport:ce,reset:Ie}}function _h(a,e,t,i){let n=C0(i);switch(t){case Fh:return a*e;case Bh:return a*e;case Oh:return a*e*2;case Fl:return a*e/n.components*n.byteLength;case Ul:return a*e/n.components*n.byteLength;case zh:return a*e*2/n.components*n.byteLength;case Bl:return a*e*2/n.components*n.byteLength;case Uh:return a*e*3/n.components*n.byteLength;case Kt:return a*e*4/n.components*n.byteLength;case Ol:return a*e*4/n.components*n.byteLength;case Ma:case Ta:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Aa:case wa:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case So:case To:return Math.max(a,16)*Math.max(e,8)/4;case xo:case Mo:return Math.max(a,8)*Math.max(e,8)/2;case Ao:case wo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Eo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Io:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Po:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case zo:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Ea:case Vo:case Go:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Hh:case Wo:return Math.ceil(a/4)*Math.ceil(e/4)*8;case $o:case qo:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C0(a){switch(a){case Di:case kh:return{byteLength:1,components:1};case Es:case Dh:case Us:return{byteLength:2,components:1};case Dl:case Nl:return{byteLength:2,components:4};case bn:case kl:case xi:return{byteLength:4,components:1};case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function R0(a,e,t,i,n,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return p?new OffscreenCanvas(L,w):Cs("canvas")}function _(L,w,W){let te=1,ne=Ae(L);if((ne.width>W||ne.height>W)&&(te=W/Math.max(ne.width,ne.height)),te<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let J=Math.floor(te*ne.width),xe=Math.floor(te*ne.height);d===void 0&&(d=g(J,xe));let de=w?g(J,xe):d;return de.width=J,de.height=xe,de.getContext("2d").drawImage(L,0,0,J,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+J+"x"+xe+")."),de}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){a.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?a.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function v(L,w,W,te,ne=!1){if(L!==null){if(a[L]!==void 0)return a[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=w;if(w===a.RED&&(W===a.FLOAT&&(J=a.R32F),W===a.HALF_FLOAT&&(J=a.R16F),W===a.UNSIGNED_BYTE&&(J=a.R8)),w===a.RED_INTEGER&&(W===a.UNSIGNED_BYTE&&(J=a.R8UI),W===a.UNSIGNED_SHORT&&(J=a.R16UI),W===a.UNSIGNED_INT&&(J=a.R32UI),W===a.BYTE&&(J=a.R8I),W===a.SHORT&&(J=a.R16I),W===a.INT&&(J=a.R32I)),w===a.RG&&(W===a.FLOAT&&(J=a.RG32F),W===a.HALF_FLOAT&&(J=a.RG16F),W===a.UNSIGNED_BYTE&&(J=a.RG8)),w===a.RG_INTEGER&&(W===a.UNSIGNED_BYTE&&(J=a.RG8UI),W===a.UNSIGNED_SHORT&&(J=a.RG16UI),W===a.UNSIGNED_INT&&(J=a.RG32UI),W===a.BYTE&&(J=a.RG8I),W===a.SHORT&&(J=a.RG16I),W===a.INT&&(J=a.RG32I)),w===a.RGB_INTEGER&&(W===a.UNSIGNED_BYTE&&(J=a.RGB8UI),W===a.UNSIGNED_SHORT&&(J=a.RGB16UI),W===a.UNSIGNED_INT&&(J=a.RGB32UI),W===a.BYTE&&(J=a.RGB8I),W===a.SHORT&&(J=a.RGB16I),W===a.INT&&(J=a.RGB32I)),w===a.RGBA_INTEGER&&(W===a.UNSIGNED_BYTE&&(J=a.RGBA8UI),W===a.UNSIGNED_SHORT&&(J=a.RGBA16UI),W===a.UNSIGNED_INT&&(J=a.RGBA32UI),W===a.BYTE&&(J=a.RGBA8I),W===a.SHORT&&(J=a.RGBA16I),W===a.INT&&(J=a.RGBA32I)),w===a.RGB&&W===a.UNSIGNED_INT_5_9_9_9_REV&&(J=a.RGB9_E5),w===a.RGBA){let xe=ne?Ja:Je.getTransfer(te);W===a.FLOAT&&(J=a.RGBA32F),W===a.HALF_FLOAT&&(J=a.RGBA16F),W===a.UNSIGNED_BYTE&&(J=xe===rt?a.SRGB8_ALPHA8:a.RGBA8),W===a.UNSIGNED_SHORT_4_4_4_4&&(J=a.RGBA4),W===a.UNSIGNED_SHORT_5_5_5_1&&(J=a.RGB5_A1)}return(J===a.R16F||J===a.R32F||J===a.RG16F||J===a.RG32F||J===a.RGBA16F||J===a.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(L,w){let W;return L?w===null||w===bn||w===Qn?W=a.DEPTH24_STENCIL8:w===xi?W=a.DEPTH32F_STENCIL8:w===Es&&(W=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===bn||w===Qn?W=a.DEPTH_COMPONENT24:w===xi?W=a.DEPTH_COMPONENT32F:w===Es&&(W=a.DEPTH_COMPONENT16),W}function A(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Jt&&L.minFilter!==Ot?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function M(L){let w=L.target;w.removeEventListener("dispose",M),C(w),w.isVideoTexture&&h.delete(w)}function S(L){let w=L.target;w.removeEventListener("dispose",S),x(w)}function C(L){let w=i.get(L);if(w.__webglInit===void 0)return;let W=L.source,te=u.get(W);if(te){let ne=te[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&T(L),Object.keys(te).length===0&&u.delete(W)}i.remove(L)}function T(L){let w=i.get(L);a.deleteTexture(w.__webglTexture);let W=L.source,te=u.get(W);delete te[w.__cacheKey],r.memory.textures--}function x(L){let w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ne=0;ne<w.__webglFramebuffer[te].length;ne++)a.deleteFramebuffer(w.__webglFramebuffer[te][ne]);else a.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)a.deleteFramebuffer(w.__webglFramebuffer[te]);else a.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&a.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&a.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&a.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=L.textures;for(let te=0,ne=W.length;te<ne;te++){let J=i.get(W[te]);J.__webglTexture&&(a.deleteTexture(J.__webglTexture),r.memory.textures--),i.remove(W[te])}i.remove(L)}let R=0;function I(){R=0}function P(){let L=R;return L>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+n.maxTextures),R+=1,L}function F(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function G(L,w){let W=i.get(L);if(L.isVideoTexture&&Me(L),L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){let te=L.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(W,L,w);return}}t.bindTexture(a.TEXTURE_2D,W.__webglTexture,a.TEXTURE0+w)}function D(L,w){let W=i.get(L);if(L.version>0&&W.__version!==L.version){O(W,L,w);return}t.bindTexture(a.TEXTURE_2D_ARRAY,W.__webglTexture,a.TEXTURE0+w)}function q(L,w){let W=i.get(L);if(L.version>0&&W.__version!==L.version){O(W,L,w);return}t.bindTexture(a.TEXTURE_3D,W.__webglTexture,a.TEXTURE0+w)}function z(L,w){let W=i.get(L);if(L.version>0&&W.__version!==L.version){Y(W,L,w);return}t.bindTexture(a.TEXTURE_CUBE_MAP,W.__webglTexture,a.TEXTURE0+w)}let ie={[vn]:a.REPEAT,[di]:a.CLAMP_TO_EDGE,[bo]:a.MIRRORED_REPEAT},re={[Jt]:a.NEAREST,[wu]:a.NEAREST_MIPMAP_NEAREST,[js]:a.NEAREST_MIPMAP_LINEAR,[Ot]:a.LINEAR,[Cr]:a.LINEAR_MIPMAP_NEAREST,[bi]:a.LINEAR_MIPMAP_LINEAR},K={[Iu]:a.NEVER,[Uu]:a.ALWAYS,[Pu]:a.LESS,[Vh]:a.LEQUAL,[ku]:a.EQUAL,[Fu]:a.GEQUAL,[Du]:a.GREATER,[Nu]:a.NOTEQUAL};function fe(L,w){if(w.type===xi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ot||w.magFilter===Cr||w.magFilter===js||w.magFilter===bi||w.minFilter===Ot||w.minFilter===Cr||w.minFilter===js||w.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(L,a.TEXTURE_WRAP_S,ie[w.wrapS]),a.texParameteri(L,a.TEXTURE_WRAP_T,ie[w.wrapT]),(L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY)&&a.texParameteri(L,a.TEXTURE_WRAP_R,ie[w.wrapR]),a.texParameteri(L,a.TEXTURE_MAG_FILTER,re[w.magFilter]),a.texParameteri(L,a.TEXTURE_MIN_FILTER,re[w.minFilter]),w.compareFunction&&(a.texParameteri(L,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(L,a.TEXTURE_COMPARE_FUNC,K[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Jt||w.minFilter!==js&&w.minFilter!==bi||w.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");a.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Q(L,w){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",M));let te=w.source,ne=u.get(te);ne===void 0&&(ne={},u.set(te,ne));let J=F(w);if(J!==L.__cacheKey){ne[J]===void 0&&(ne[J]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ne[J].usedTimes++;let xe=ne[L.__cacheKey];xe!==void 0&&(ne[L.__cacheKey].usedTimes--,xe.usedTimes===0&&T(w)),L.__cacheKey=J,L.__webglTexture=ne[J].texture}return W}function O(L,w,W){let te=a.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=a.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=a.TEXTURE_3D);let ne=Q(L,w),J=w.source;t.bindTexture(te,L.__webglTexture,a.TEXTURE0+W);let xe=i.get(J);if(J.version!==xe.__version||ne===!0){t.activeTexture(a.TEXTURE0+W);let de=Je.getPrimaries(Je.workingColorSpace),ve=w.colorSpace===hi?null:Je.getPrimaries(w.colorSpace),Xe=w.colorSpace===hi||de===ve?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let oe=_(w.image,!1,n.maxTextureSize);oe=Ke(w,oe);let N=s.convert(w.format,w.colorSpace),$=s.convert(w.type),ae=v(w.internalFormat,N,$,w.colorSpace,w.isVideoTexture);fe(te,w);let ce,Te=w.mipmaps,Se=w.isVideoTexture!==!0,Ie=xe.__version===void 0||ne===!0,k=J.dataReady,le=A(w,oe);if(w.isDepthTexture)ae=y(w.format===es,w.type),Ie&&(Se?t.texStorage2D(a.TEXTURE_2D,1,ae,oe.width,oe.height):t.texImage2D(a.TEXTURE_2D,0,ae,oe.width,oe.height,0,N,$,null));else if(w.isDataTexture)if(Te.length>0){Se&&Ie&&t.texStorage2D(a.TEXTURE_2D,le,ae,Te[0].width,Te[0].height);for(let X=0,ee=Te.length;X<ee;X++)ce=Te[X],Se?k&&t.texSubImage2D(a.TEXTURE_2D,X,0,0,ce.width,ce.height,N,$,ce.data):t.texImage2D(a.TEXTURE_2D,X,ae,ce.width,ce.height,0,N,$,ce.data);w.generateMipmaps=!1}else Se?(Ie&&t.texStorage2D(a.TEXTURE_2D,le,ae,oe.width,oe.height),k&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,oe.width,oe.height,N,$,oe.data)):t.texImage2D(a.TEXTURE_2D,0,ae,oe.width,oe.height,0,N,$,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&Ie&&t.texStorage3D(a.TEXTURE_2D_ARRAY,le,ae,Te[0].width,Te[0].height,oe.depth);for(let X=0,ee=Te.length;X<ee;X++)if(ce=Te[X],w.format!==Kt)if(N!==null)if(Se){if(k)if(w.layerUpdates.size>0){let me=_h(ce.width,ce.height,w.format,w.type);for(let ge of w.layerUpdates){let Ue=ce.data.subarray(ge*me/ce.data.BYTES_PER_ELEMENT,(ge+1)*me/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,X,0,0,ge,ce.width,ce.height,1,N,Ue)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,X,0,0,0,ce.width,ce.height,oe.depth,N,ce.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,X,ae,ce.width,ce.height,oe.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?k&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,X,0,0,0,ce.width,ce.height,oe.depth,N,$,ce.data):t.texImage3D(a.TEXTURE_2D_ARRAY,X,ae,ce.width,ce.height,oe.depth,0,N,$,ce.data)}else{Se&&Ie&&t.texStorage2D(a.TEXTURE_2D,le,ae,Te[0].width,Te[0].height);for(let X=0,ee=Te.length;X<ee;X++)ce=Te[X],w.format!==Kt?N!==null?Se?k&&t.compressedTexSubImage2D(a.TEXTURE_2D,X,0,0,ce.width,ce.height,N,ce.data):t.compressedTexImage2D(a.TEXTURE_2D,X,ae,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?k&&t.texSubImage2D(a.TEXTURE_2D,X,0,0,ce.width,ce.height,N,$,ce.data):t.texImage2D(a.TEXTURE_2D,X,ae,ce.width,ce.height,0,N,$,ce.data)}else if(w.isDataArrayTexture)if(Se){if(Ie&&t.texStorage3D(a.TEXTURE_2D_ARRAY,le,ae,oe.width,oe.height,oe.depth),k)if(w.layerUpdates.size>0){let X=_h(oe.width,oe.height,w.format,w.type);for(let ee of w.layerUpdates){let me=oe.data.subarray(ee*X/oe.data.BYTES_PER_ELEMENT,(ee+1)*X/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,N,$,me)}w.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,N,$,oe.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,ae,oe.width,oe.height,oe.depth,0,N,$,oe.data);else if(w.isData3DTexture)Se?(Ie&&t.texStorage3D(a.TEXTURE_3D,le,ae,oe.width,oe.height,oe.depth),k&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,N,$,oe.data)):t.texImage3D(a.TEXTURE_3D,0,ae,oe.width,oe.height,oe.depth,0,N,$,oe.data);else if(w.isFramebufferTexture){if(Ie)if(Se)t.texStorage2D(a.TEXTURE_2D,le,ae,oe.width,oe.height);else{let X=oe.width,ee=oe.height;for(let me=0;me<le;me++)t.texImage2D(a.TEXTURE_2D,me,ae,X,ee,0,N,$,null),X>>=1,ee>>=1}}else if(Te.length>0){if(Se&&Ie){let X=Ae(Te[0]);t.texStorage2D(a.TEXTURE_2D,le,ae,X.width,X.height)}for(let X=0,ee=Te.length;X<ee;X++)ce=Te[X],Se?k&&t.texSubImage2D(a.TEXTURE_2D,X,0,0,N,$,ce):t.texImage2D(a.TEXTURE_2D,X,ae,N,$,ce);w.generateMipmaps=!1}else if(Se){if(Ie){let X=Ae(oe);t.texStorage2D(a.TEXTURE_2D,le,ae,X.width,X.height)}k&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,N,$,oe)}else t.texImage2D(a.TEXTURE_2D,0,ae,N,$,oe);m(w)&&f(te),xe.__version=J.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Y(L,w,W){if(w.image.length!==6)return;let te=Q(L,w),ne=w.source;t.bindTexture(a.TEXTURE_CUBE_MAP,L.__webglTexture,a.TEXTURE0+W);let J=i.get(ne);if(ne.version!==J.__version||te===!0){t.activeTexture(a.TEXTURE0+W);let xe=Je.getPrimaries(Je.workingColorSpace),de=w.colorSpace===hi?null:Je.getPrimaries(w.colorSpace),ve=w.colorSpace===hi||xe===de?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Xe=w.isCompressedTexture||w.image[0].isCompressedTexture,oe=w.image[0]&&w.image[0].isDataTexture,N=[];for(let ee=0;ee<6;ee++)!Xe&&!oe?N[ee]=_(w.image[ee],!0,n.maxCubemapSize):N[ee]=oe?w.image[ee].image:w.image[ee],N[ee]=Ke(w,N[ee]);let $=N[0],ae=s.convert(w.format,w.colorSpace),ce=s.convert(w.type),Te=v(w.internalFormat,ae,ce,w.colorSpace),Se=w.isVideoTexture!==!0,Ie=J.__version===void 0||te===!0,k=ne.dataReady,le=A(w,$);fe(a.TEXTURE_CUBE_MAP,w);let X;if(Xe){Se&&Ie&&t.texStorage2D(a.TEXTURE_CUBE_MAP,le,Te,$.width,$.height);for(let ee=0;ee<6;ee++){X=N[ee].mipmaps;for(let me=0;me<X.length;me++){let ge=X[me];w.format!==Kt?ae!==null?Se?k&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,0,0,ge.width,ge.height,ae,ge.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,Te,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?k&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,0,0,ge.width,ge.height,ae,ce,ge.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,Te,ge.width,ge.height,0,ae,ce,ge.data)}}}else{if(X=w.mipmaps,Se&&Ie){X.length>0&&le++;let ee=Ae(N[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,le,Te,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){Se?k&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,N[ee].width,N[ee].height,ae,ce,N[ee].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Te,N[ee].width,N[ee].height,0,ae,ce,N[ee].data);for(let me=0;me<X.length;me++){let Ue=X[me].image[ee].image;Se?k&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,0,0,Ue.width,Ue.height,ae,ce,Ue.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,Te,Ue.width,Ue.height,0,ae,ce,Ue.data)}}else{Se?k&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ae,ce,N[ee]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Te,ae,ce,N[ee]);for(let me=0;me<X.length;me++){let ge=X[me];Se?k&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,0,0,ae,ce,ge.image[ee]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,Te,ae,ce,ge.image[ee])}}}m(w)&&f(a.TEXTURE_CUBE_MAP),J.__version=ne.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ue(L,w,W,te,ne,J){let xe=s.convert(W.format,W.colorSpace),de=s.convert(W.type),ve=v(W.internalFormat,xe,de,W.colorSpace),Xe=i.get(w),oe=i.get(W);if(oe.__renderTarget=w,!Xe.__hasExternalTextures){let N=Math.max(1,w.width>>J),$=Math.max(1,w.height>>J);ne===a.TEXTURE_3D||ne===a.TEXTURE_2D_ARRAY?t.texImage3D(ne,J,ve,N,$,w.depth,0,xe,de,null):t.texImage2D(ne,J,ve,N,$,0,xe,de,null)}t.bindFramebuffer(a.FRAMEBUFFER,L),De(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,te,ne,oe.__webglTexture,0,be(w)):(ne===a.TEXTURE_2D||ne>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,te,ne,oe.__webglTexture,J),t.bindFramebuffer(a.FRAMEBUFFER,null)}function se(L,w,W){if(a.bindRenderbuffer(a.RENDERBUFFER,L),w.depthBuffer){let te=w.depthTexture,ne=te&&te.isDepthTexture?te.type:null,J=y(w.stencilBuffer,ne),xe=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,de=be(w);De(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,de,J,w.width,w.height):W?a.renderbufferStorageMultisample(a.RENDERBUFFER,de,J,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,J,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,xe,a.RENDERBUFFER,L)}else{let te=w.textures;for(let ne=0;ne<te.length;ne++){let J=te[ne],xe=s.convert(J.format,J.colorSpace),de=s.convert(J.type),ve=v(J.internalFormat,xe,de,J.colorSpace),Xe=be(w);W&&De(w)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Xe,ve,w.width,w.height):De(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Xe,ve,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,ve,w.width,w.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function ye(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(w.depthTexture);te.__renderTarget=w,(!te.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let ne=te.__webglTexture,J=be(w);if(w.depthTexture.format===Xn)De(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ne,0,J):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ne,0);else if(w.depthTexture.format===es)De(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ne,0,J):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function we(L){let w=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let te=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){let ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",ne)};te.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=te}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ye(w.__webglFramebuffer,L)}else if(W){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=a.createRenderbuffer(),se(w.__webglDepthbuffer[te],L,!1);else{let ne=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[te];a.bindRenderbuffer(a.RENDERBUFFER,J),a.framebufferRenderbuffer(a.FRAMEBUFFER,ne,a.RENDERBUFFER,J)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=a.createRenderbuffer(),se(w.__webglDepthbuffer,L,!1);else{let te=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ne),a.framebufferRenderbuffer(a.FRAMEBUFFER,te,a.RENDERBUFFER,ne)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Le(L,w,W){let te=i.get(L);w!==void 0&&ue(te.__webglFramebuffer,L,L.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),W!==void 0&&we(L)}function Ye(L){let w=L.texture,W=i.get(L),te=i.get(w);L.addEventListener("dispose",S);let ne=L.textures,J=L.isWebGLCubeRenderTarget===!0,xe=ne.length>1;if(xe||(te.__webglTexture===void 0&&(te.__webglTexture=a.createTexture()),te.__version=w.version,r.memory.textures++),J){W.__webglFramebuffer=[];for(let de=0;de<6;de++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[de]=[];for(let ve=0;ve<w.mipmaps.length;ve++)W.__webglFramebuffer[de][ve]=a.createFramebuffer()}else W.__webglFramebuffer[de]=a.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let de=0;de<w.mipmaps.length;de++)W.__webglFramebuffer[de]=a.createFramebuffer()}else W.__webglFramebuffer=a.createFramebuffer();if(xe)for(let de=0,ve=ne.length;de<ve;de++){let Xe=i.get(ne[de]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=a.createTexture(),r.memory.textures++)}if(L.samples>0&&De(L)===!1){W.__webglMultisampledFramebuffer=a.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){let ve=ne[de];W.__webglColorRenderbuffer[de]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,W.__webglColorRenderbuffer[de]);let Xe=s.convert(ve.format,ve.colorSpace),oe=s.convert(ve.type),N=v(ve.internalFormat,Xe,oe,ve.colorSpace,L.isXRRenderTarget===!0),$=be(L);a.renderbufferStorageMultisample(a.RENDERBUFFER,$,N,L.width,L.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+de,a.RENDERBUFFER,W.__webglColorRenderbuffer[de])}a.bindRenderbuffer(a.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=a.createRenderbuffer(),se(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(J){t.bindTexture(a.TEXTURE_CUBE_MAP,te.__webglTexture),fe(a.TEXTURE_CUBE_MAP,w);for(let de=0;de<6;de++)if(w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)ue(W.__webglFramebuffer[de][ve],L,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+de,ve);else ue(W.__webglFramebuffer[de],L,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(w)&&f(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let de=0,ve=ne.length;de<ve;de++){let Xe=ne[de],oe=i.get(Xe);t.bindTexture(a.TEXTURE_2D,oe.__webglTexture),fe(a.TEXTURE_2D,Xe),ue(W.__webglFramebuffer,L,Xe,a.COLOR_ATTACHMENT0+de,a.TEXTURE_2D,0),m(Xe)&&f(a.TEXTURE_2D)}t.unbindTexture()}else{let de=a.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),fe(de,w),w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)ue(W.__webglFramebuffer[ve],L,w,a.COLOR_ATTACHMENT0,de,ve);else ue(W.__webglFramebuffer,L,w,a.COLOR_ATTACHMENT0,de,0);m(w)&&f(de),t.unbindTexture()}L.depthBuffer&&we(L)}function Fe(L){let w=L.textures;for(let W=0,te=w.length;W<te;W++){let ne=w[W];if(m(ne)){let J=b(L),xe=i.get(ne).__webglTexture;t.bindTexture(J,xe),f(J),t.unbindTexture()}}}let je=[],B=[];function qe(L){if(L.samples>0){if(De(L)===!1){let w=L.textures,W=L.width,te=L.height,ne=a.COLOR_BUFFER_BIT,J=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,xe=i.get(L),de=w.length>1;if(de)for(let ve=0;ve<w.length;ve++)t.bindFramebuffer(a.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,xe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ve=0;ve<w.length;ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=a.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=a.STENCIL_BUFFER_BIT)),de){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,xe.__webglColorRenderbuffer[ve]);let Xe=i.get(w[ve]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Xe,0)}a.blitFramebuffer(0,0,W,te,0,0,W,te,ne,a.NEAREST),l===!0&&(je.length=0,B.length=0,je.push(a.COLOR_ATTACHMENT0+ve),L.depthBuffer&&L.resolveDepthBuffer===!1&&(je.push(J),B.push(J),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,B)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),de)for(let ve=0;ve<w.length;ve++){t.bindFramebuffer(a.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.RENDERBUFFER,xe.__webglColorRenderbuffer[ve]);let Xe=i.get(w[ve]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,xe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.TEXTURE_2D,Xe,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[w])}}}function be(L){return Math.min(n.maxSamples,L.samples)}function De(L){let w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Me(L){let w=r.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Ke(L,w){let W=L.colorSpace,te=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==rs&&W!==hi&&(Je.getTransfer(W)===rt?(te!==Kt||ne!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Ae(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=I,this.setTexture2D=G,this.setTexture2DArray=D,this.setTexture3D=q,this.setTextureCube=z,this.rebindTextures=Le,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=De}function L0(a,e){function t(i,n=hi){let s,r=Je.getTransfer(n);if(i===Di)return a.UNSIGNED_BYTE;if(i===Dl)return a.UNSIGNED_SHORT_4_4_4_4;if(i===Nl)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===kh)return a.BYTE;if(i===Dh)return a.SHORT;if(i===Es)return a.UNSIGNED_SHORT;if(i===kl)return a.INT;if(i===bn)return a.UNSIGNED_INT;if(i===xi)return a.FLOAT;if(i===Us)return a.HALF_FLOAT;if(i===Fh)return a.ALPHA;if(i===Uh)return a.RGB;if(i===Kt)return a.RGBA;if(i===Bh)return a.LUMINANCE;if(i===Oh)return a.LUMINANCE_ALPHA;if(i===Xn)return a.DEPTH_COMPONENT;if(i===es)return a.DEPTH_STENCIL;if(i===Fl)return a.RED;if(i===Ul)return a.RED_INTEGER;if(i===zh)return a.RG;if(i===Bl)return a.RG_INTEGER;if(i===Ol)return a.RGBA_INTEGER;if(i===Ma||i===Ta||i===Aa||i===wa)if(r===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xo||i===So||i===Mo||i===To)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===So)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===To)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ao||i===wo||i===Eo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ao||i===wo)return r===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Eo)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Co||i===Ro||i===Lo||i===Io||i===Po||i===ko||i===Do||i===No||i===Fo||i===Uo||i===Bo||i===Oo||i===zo||i===Ho)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Co)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ro)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lo)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Io)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Po)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ko)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Do)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===No)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fo)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uo)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bo)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oo)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zo)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ho)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ea||i===Vo||i===Go)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ea)return r===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Go)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hh||i===Wo||i===$o||i===qo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ea)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$o)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qn?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:t}}var cl=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},zt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},I0={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(I0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},P0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k0=`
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

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new Ht,s=e.properties.get(n);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Et({vertexShader:P0,fragmentShader:k0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends Qi{constructor(e,t){super();let i=this,n=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,_=new hl,m=t.getContextAttributes(),f=null,b=null,v=[],y=[],A=new Ne,M=null,S=new Bt;S.viewport=new yt;let C=new Bt;C.viewport=new yt;let T=[S,C],x=new cl,R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Y=v[O];return Y===void 0&&(Y=new Ts,v[O]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(O){let Y=v[O];return Y===void 0&&(Y=new Ts,v[O]=Y),Y.getGripSpace()},this.getHand=function(O){let Y=v[O];return Y===void 0&&(Y=new Ts,v[O]=Y),Y.getHandSpace()};function P(O){let Y=y.indexOf(O.inputSource);if(Y===-1)return;let ue=v[Y];ue!==void 0&&(ue.update(O.inputSource,O.frame,c||r),ue.dispatchEvent({type:O.type,data:O.inputSource}))}function F(){n.removeEventListener("select",P),n.removeEventListener("selectstart",P),n.removeEventListener("selectend",P),n.removeEventListener("squeeze",P),n.removeEventListener("squeezestart",P),n.removeEventListener("squeezeend",P),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",G);for(let O=0;O<v.length;O++){let Y=y[O];Y!==null&&(y[O]=null,v[O].disconnect(Y))}R=null,I=null,_.reset(),e.setRenderTarget(f),p=null,u=null,d=null,n=null,b=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(O){if(n=O,n!==null){if(f=e.getRenderTarget(),n.addEventListener("select",P),n.addEventListener("selectstart",P),n.addEventListener("selectend",P),n.addEventListener("squeeze",P),n.addEventListener("squeezestart",P),n.addEventListener("squeezeend",P),n.addEventListener("end",F),n.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),n.renderState.layers===void 0){let Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,Y),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Ni(p.framebufferWidth,p.framebufferHeight,{format:Kt,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,ue=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=m.stencil?es:Xn,ue=m.stencil?Qn:bn);let ye={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(ye),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Ni(u.textureWidth,u.textureHeight,{format:Kt,type:Di,depthTexture:new Ba(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),Q.setContext(n),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(O){for(let Y=0;Y<O.removed.length;Y++){let ue=O.removed[Y],se=y.indexOf(ue);se>=0&&(y[se]=null,v[se].disconnect(ue))}for(let Y=0;Y<O.added.length;Y++){let ue=O.added[Y],se=y.indexOf(ue);if(se===-1){for(let we=0;we<v.length;we++)if(we>=y.length){y.push(ue),se=we;break}else if(y[we]===null){y[we]=ue,se=we;break}if(se===-1)break}let ye=v[se];ye&&ye.connect(ue)}}let D=new U,q=new U;function z(O,Y,ue){D.setFromMatrixPosition(Y.matrixWorld),q.setFromMatrixPosition(ue.matrixWorld);let se=D.distanceTo(q),ye=Y.projectionMatrix.elements,we=ue.projectionMatrix.elements,Le=ye[14]/(ye[10]-1),Ye=ye[14]/(ye[10]+1),Fe=(ye[9]+1)/ye[5],je=(ye[9]-1)/ye[5],B=(ye[8]-1)/ye[0],qe=(we[8]+1)/we[0],be=Le*B,De=Le*qe,Me=se/(-B+qe),Ke=Me*-B;if(Y.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Ke),O.translateZ(Me),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ye[10]===-1)O.projectionMatrix.copy(Y.projectionMatrix),O.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Ae=Le+Me,L=Ye+Me,w=be-Ke,W=De+(se-Ke),te=Fe*Ye/L*Ae,ne=je*Ye/L*Ae;O.projectionMatrix.makePerspective(w,W,te,ne,Ae,L),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function ie(O,Y){Y===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Y.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(n===null)return;let Y=O.near,ue=O.far;_.texture!==null&&(_.depthNear>0&&(Y=_.depthNear),_.depthFar>0&&(ue=_.depthFar)),x.near=C.near=S.near=Y,x.far=C.far=S.far=ue,(R!==x.near||I!==x.far)&&(n.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,I=x.far),S.layers.mask=O.layers.mask|2,C.layers.mask=O.layers.mask|4,x.layers.mask=S.layers.mask|C.layers.mask;let se=O.parent,ye=x.cameras;ie(x,se);for(let we=0;we<ye.length;we++)ie(ye[we],se);ye.length===2?z(x,S,C):x.projectionMatrix.copy(S.projectionMatrix),re(O,x,se)};function re(O,Y,ue){ue===null?O.matrix.copy(Y.matrixWorld):(O.matrix.copy(ue.matrixWorld),O.matrix.invert(),O.matrix.multiply(Y.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Y.projectionMatrix),O.projectionMatrixInverse.copy(Y.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Yo*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let K=null;function fe(O,Y){if(h=Y.getViewerPose(c||r),g=Y,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let se=!1;ue.length!==x.cameras.length&&(x.cameras.length=0,se=!0);for(let we=0;we<ue.length;we++){let Le=ue[we],Ye=null;if(p!==null)Ye=p.getViewport(Le);else{let je=d.getViewSubImage(u,Le);Ye=je.viewport,we===0&&(e.setRenderTargetTextures(b,je.colorTexture,u.ignoreDepthValues?void 0:je.depthStencilTexture),e.setRenderTarget(b))}let Fe=T[we];Fe===void 0&&(Fe=new Bt,Fe.layers.enable(we),Fe.viewport=new yt,T[we]=Fe),Fe.matrix.fromArray(Le.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Le.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),we===0&&(x.matrix.copy(Fe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),se===!0&&x.cameras.push(Fe)}let ye=n.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let we=d.getDepthInformation(ue[0]);we&&we.isValid&&we.texture&&_.init(e,we,n.renderState)}}for(let ue=0;ue<v.length;ue++){let se=y[ue],ye=v[ue];se!==null&&ye!==void 0&&ye.update(se,Y,c||r)}K&&K(O,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let Q=new qh;Q.setAnimationLoop(fe),this.setAnimationLoop=function(O){K=O},this.dispose=function(){}}},fn=new pi,D0=new lt;function N0(a,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,$h(a)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,b,v,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Dt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Dt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=e.get(f),v=b.envMap,y=b.envMapRotation;v&&(m.envMap.value=v,fn.copy(y),fn.x*=-1,fn.y*=-1,fn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fn.y*=-1,fn.z*=-1),m.envMapRotation.value.setFromMatrix4(D0.makeRotationFromEuler(fn)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function F0(a,e,t,i){let n={},s={},r=[],o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let y=v.program;i.uniformBlockBinding(b,y)}function c(b,v){let y=n[b.id];y===void 0&&(g(b),y=h(b),n[b.id]=y,b.addEventListener("dispose",m));let A=v.program;i.updateUBOMapping(b,A);let M=e.render.frame;s[b.id]!==M&&(u(b),s[b.id]=M)}function h(b){let v=d();b.__bindingPointIndex=v;let y=a.createBuffer(),A=b.__size,M=b.usage;return a.bindBuffer(a.UNIFORM_BUFFER,y),a.bufferData(a.UNIFORM_BUFFER,A,M),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,v,y),y}function d(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let v=n[b.id],y=b.uniforms,A=b.__cache;a.bindBuffer(a.UNIFORM_BUFFER,v);for(let M=0,S=y.length;M<S;M++){let C=Array.isArray(y[M])?y[M]:[y[M]];for(let T=0,x=C.length;T<x;T++){let R=C[T];if(p(R,M,T,A)===!0){let I=R.__offset,P=Array.isArray(R.value)?R.value:[R.value],F=0;for(let G=0;G<P.length;G++){let D=P[G],q=_(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,a.bufferSubData(a.UNIFORM_BUFFER,I+F,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,I,R.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function p(b,v,y,A){let M=b.value,S=v+"_"+y;if(A[S]===void 0)return typeof M=="number"||typeof M=="boolean"?A[S]=M:A[S]=M.clone(),!0;{let C=A[S];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return A[S]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(b){let v=b.uniforms,y=0,A=16;for(let S=0,C=v.length;S<C;S++){let T=Array.isArray(v[S])?v[S]:[v[S]];for(let x=0,R=T.length;x<R;x++){let I=T[x],P=Array.isArray(I.value)?I.value:[I.value];for(let F=0,G=P.length;F<G;F++){let D=P[F],q=_(D),z=y%A,ie=z%q.boundary,re=z+ie;y+=ie,re!==0&&A-re<q.storage&&(y+=A-re),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=q.storage}}}let M=y%A;return M>0&&(y+=A-M),b.__size=y,b.__cache={},this}function _(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),a.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function f(){for(let b in n)a.deleteBuffer(n[b]);r=[],n={},s={}}return{bind:l,update:c,dispose:f}}var Oa=class{constructor(e={}){let{canvas:t=Ou(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Zi,this.toneMappingExposure=1;let y=this,A=!1,M=0,S=0,C=null,T=-1,x=null,R=new yt,I=new yt,P=null,F=new Oe(0),G=0,D=t.width,q=t.height,z=1,ie=null,re=null,K=new yt(0,0,D,q),fe=new yt(0,0,D,q),Q=!1,O=new Fa,Y=!1,ue=!1,se=new lt,ye=new lt,we=new U,Le=new yt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function je(){return C===null?z:1}let B=i;function qe(E,H){return t.getContext(E,H)}try{let E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ge,!1),B===null){let H="webgl2";if(B=qe(H,E),B===null)throw qe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let be,De,Me,Ke,Ae,L,w,W,te,ne,J,xe,de,ve,Xe,oe,N,$,ae,ce,Te,Se,Ie,k;function le(){be=new Jm(B),be.init(),Se=new L0(B,be),De=new qm(B,be,e,Se),Me=new E0(B,be),De.reverseDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),Ke=new tg(B),Ae=new f0,L=new R0(B,be,Me,Ae,De,Se,Ke),w=new Ym(y),W=new Km(y),te=new op(B),Ie=new Wm(B,te),ne=new Qm(B,te,Ke,Ie),J=new ng(B,ne,te,Ke),ae=new ig(B,De,L),oe=new Xm(Ae),xe=new p0(y,w,W,be,De,Ie,oe),de=new N0(y,Ae),ve=new g0,Xe=new S0(be),$=new Gm(y,w,W,Me,J,p,l),N=new A0(y,J,De),k=new F0(B,Ke,De,Me),ce=new $m(B,be,Ke),Te=new eg(B,be,Ke),Ke.programs=xe.programs,y.capabilities=De,y.extensions=be,y.properties=Ae,y.renderLists=ve,y.shadowMap=N,y.state=Me,y.info=Ke}le();let X=new dl(y,B);this.xr=X,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(D,q,!1))},this.getSize=function(E){return E.set(D,q)},this.setSize=function(E,H,j=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,q=H,t.width=Math.floor(E*z),t.height=Math.floor(H*z),j===!0&&(t.style.width=E+"px",t.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(D*z,q*z).floor()},this.setDrawingBufferSize=function(E,H,j){D=E,q=H,z=j,t.width=Math.floor(E*j),t.height=Math.floor(H*j),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(K)},this.setViewport=function(E,H,j,Z){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,H,j,Z),Me.viewport(R.copy(K).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,H,j,Z){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,H,j,Z),Me.scissor(I.copy(fe).multiplyScalar(z).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(E){Me.setScissorTest(Q=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){re=E},this.getClearColor=function(E){return E.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor.apply($,arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha.apply($,arguments)},this.clear=function(E=!0,H=!0,j=!0){let Z=0;if(E){let V=!1;if(C!==null){let he=C.texture.format;V=he===Ol||he===Bl||he===Ul}if(V){let he=C.texture.type,_e=he===Di||he===bn||he===Es||he===Qn||he===Dl||he===Nl,Ee=$.getClearColor(),Ce=$.getClearAlpha(),Be=Ee.r,He=Ee.g,Re=Ee.b;_e?(g[0]=Be,g[1]=He,g[2]=Re,g[3]=Ce,B.clearBufferuiv(B.COLOR,0,g)):(_[0]=Be,_[1]=He,_[2]=Re,_[3]=Ce,B.clearBufferiv(B.COLOR,0,_))}else Z|=B.COLOR_BUFFER_BIT}H&&(Z|=B.DEPTH_BUFFER_BIT),j&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ve.dispose(),Xe.dispose(),Ae.dispose(),w.dispose(),W.dispose(),J.dispose(),Ie.dispose(),k.dispose(),xe.dispose(),X.dispose(),X.removeEventListener("sessionstart",dc),X.removeEventListener("sessionend",uc),ln.stop()};function ee(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=Ke.autoReset,H=N.enabled,j=N.autoUpdate,Z=N.needsUpdate,V=N.type;le(),Ke.autoReset=E,N.enabled=H,N.autoUpdate=j,N.needsUpdate=Z,N.type=V}function ge(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ue(E){let H=E.target;H.removeEventListener("dispose",Ue),ft(H)}function ft(E){Rt(E),Ae.remove(E)}function Rt(E){let H=Ae.get(E).programs;H!==void 0&&(H.forEach(function(j){xe.releaseProgram(j)}),E.isShaderMaterial&&xe.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,j,Z,V,he){H===null&&(H=Ye);let _e=V.isMesh&&V.matrixWorld.determinant()<0,Ee=Yd(E,H,j,Z,V);Me.setMaterial(Z,_e);let Ce=j.index,Be=1;if(Z.wireframe===!0){if(Ce=ne.getWireframeAttribute(j),Ce===void 0)return;Be=2}let He=j.drawRange,Re=j.attributes.position,tt=He.start*Be,ot=(He.start+He.count)*Be;he!==null&&(tt=Math.max(tt,he.start*Be),ot=Math.min(ot,(he.start+he.count)*Be)),Ce!==null?(tt=Math.max(tt,0),ot=Math.min(ot,Ce.count)):Re!=null&&(tt=Math.max(tt,0),ot=Math.min(ot,Re.count));let ht=ot-tt;if(ht<0||ht===1/0)return;Ie.setup(V,Z,Ee,j,Ce);let Gt,it=ce;if(Ce!==null&&(Gt=te.get(Ce),it=Te,it.setIndex(Gt)),V.isMesh)Z.wireframe===!0?(Me.setLineWidth(Z.wireframeLinewidth*je()),it.setMode(B.LINES)):it.setMode(B.TRIANGLES);else if(V.isLine){let Pe=Z.linewidth;Pe===void 0&&(Pe=1),Me.setLineWidth(Pe*je()),V.isLineSegments?it.setMode(B.LINES):V.isLineLoop?it.setMode(B.LINE_LOOP):it.setMode(B.LINE_STRIP)}else V.isPoints?it.setMode(B.POINTS):V.isSprite&&it.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)it.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))it.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Pe=V._multiDrawStarts,Ti=V._multiDrawCounts,nt=V._multiDrawCount,ri=Ce?te.get(Ce).bytesPerElement:1,Rn=Ae.get(Z).currentProgram.getUniforms();for(let Yt=0;Yt<nt;Yt++)Rn.setValue(B,"_gl_DrawID",Yt),it.render(Pe[Yt]/ri,Ti[Yt])}else if(V.isInstancedMesh)it.renderInstances(tt,ht,V.count);else if(j.isInstancedBufferGeometry){let Pe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ti=Math.min(j.instanceCount,Pe);it.renderInstances(tt,ht,Ti)}else it.render(tt,ht)};function st(E,H,j){E.transparent===!0&&E.side===wt&&E.forceSinglePass===!1?(E.side=Dt,E.needsUpdate=!0,Ys(E,H,j),E.side=Ki,E.needsUpdate=!0,Ys(E,H,j),E.side=wt):Ys(E,H,j)}this.compile=function(E,H,j=null){j===null&&(j=E),f=Xe.get(j),f.init(H),v.push(f),j.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),E!==j&&E.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),f.setupLights();let Z=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let he=V.material;if(he)if(Array.isArray(he))for(let _e=0;_e<he.length;_e++){let Ee=he[_e];st(Ee,j,V),Z.add(Ee)}else st(he,j,V),Z.add(he)}),v.pop(),f=null,Z},this.compileAsync=function(E,H,j=null){let Z=this.compile(E,H,j);return new Promise(V=>{function he(){if(Z.forEach(function(_e){Ae.get(_e).currentProgram.isReady()&&Z.delete(_e)}),Z.size===0){V(E);return}setTimeout(he,10)}be.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ai=null;function Mi(E){ai&&ai(E)}function dc(){ln.stop()}function uc(){ln.start()}let ln=new qh;ln.setAnimationLoop(Mi),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(E){ai=E,X.setAnimationLoop(E),E===null?ln.stop():ln.start()},X.addEventListener("sessionstart",dc),X.addEventListener("sessionend",uc),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(H),H=X.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,H,C),f=Xe.get(E,v.length),f.init(H),v.push(f),ye.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),O.setFromProjectionMatrix(ye),ue=this.localClippingEnabled,Y=oe.init(this.clippingPlanes,ue),m=ve.get(E,b.length),m.init(),b.push(m),X.enabled===!0&&X.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&Er(he,H,-1/0,y.sortObjects)}Er(E,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ie,re),Fe=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Fe&&$.addToRenderList(m,E),this.info.render.frame++,Y===!0&&oe.beginShadows();let j=f.state.shadowsArray;N.render(j,E,H),Y===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,V=m.transmissive;if(f.setupLights(),H.isArrayCamera){let he=H.cameras;if(V.length>0)for(let _e=0,Ee=he.length;_e<Ee;_e++){let Ce=he[_e];fc(Z,V,E,Ce)}Fe&&$.render(E);for(let _e=0,Ee=he.length;_e<Ee;_e++){let Ce=he[_e];pc(m,E,Ce,Ce.viewport)}}else V.length>0&&fc(Z,V,E,H),Fe&&$.render(E),pc(m,E,H);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,H),Ie.resetDefaultState(),T=-1,x=null,v.pop(),v.length>0?(f=v[v.length-1],Y===!0&&oe.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Er(E,H,j,Z){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||O.intersectsSprite(E)){Z&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);let _e=J.update(E),Ee=E.material;Ee.visible&&m.push(E,_e,Ee,j,Le.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||O.intersectsObject(E))){let _e=J.update(E),Ee=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Le.copy(_e.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(Ee)){let Ce=_e.groups;for(let Be=0,He=Ce.length;Be<He;Be++){let Re=Ce[Be],tt=Ee[Re.materialIndex];tt&&tt.visible&&m.push(E,_e,tt,j,Le.z,Re)}}else Ee.visible&&m.push(E,_e,Ee,j,Le.z,null)}}let he=E.children;for(let _e=0,Ee=he.length;_e<Ee;_e++)Er(he[_e],H,j,Z)}function pc(E,H,j,Z){let V=E.opaque,he=E.transmissive,_e=E.transparent;f.setupLightsView(j),Y===!0&&oe.setGlobalState(y.clippingPlanes,j),Z&&Me.viewport(R.copy(Z)),V.length>0&&Xs(V,H,j),he.length>0&&Xs(he,H,j),_e.length>0&&Xs(_e,H,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function fc(E,H,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new Ni(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Us:Di,minFilter:bi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let he=f.state.transmissionRenderTarget[Z.id],_e=Z.viewport||R;he.setSize(_e.z,_e.w);let Ee=y.getRenderTarget();y.setRenderTarget(he),y.getClearColor(F),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),Fe&&$.render(j);let Ce=y.toneMapping;y.toneMapping=Zi;let Be=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),Y===!0&&oe.setGlobalState(y.clippingPlanes,Z),Xs(E,j,Z),L.updateMultisampleRenderTarget(he),L.updateRenderTargetMipmap(he),be.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Re=0,tt=H.length;Re<tt;Re++){let ot=H[Re],ht=ot.object,Gt=ot.geometry,it=ot.material,Pe=ot.group;if(it.side===wt&&ht.layers.test(Z.layers)){let Ti=it.side;it.side=Dt,it.needsUpdate=!0,mc(ht,j,Z,Gt,it,Pe),it.side=Ti,it.needsUpdate=!0,He=!0}}He===!0&&(L.updateMultisampleRenderTarget(he),L.updateRenderTargetMipmap(he))}y.setRenderTarget(Ee),y.setClearColor(F,G),Be!==void 0&&(Z.viewport=Be),y.toneMapping=Ce}function Xs(E,H,j){let Z=H.isScene===!0?H.overrideMaterial:null;for(let V=0,he=E.length;V<he;V++){let _e=E[V],Ee=_e.object,Ce=_e.geometry,Be=Z===null?_e.material:Z,He=_e.group;Ee.layers.test(j.layers)&&mc(Ee,H,j,Ce,Be,He)}}function mc(E,H,j,Z,V,he){E.onBeforeRender(y,H,j,Z,V,he),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(y,H,j,Z,E,he),V.transparent===!0&&V.side===wt&&V.forceSinglePass===!1?(V.side=Dt,V.needsUpdate=!0,y.renderBufferDirect(j,H,Z,V,E,he),V.side=Ki,V.needsUpdate=!0,y.renderBufferDirect(j,H,Z,V,E,he),V.side=wt):y.renderBufferDirect(j,H,Z,V,E,he),E.onAfterRender(y,H,j,Z,V,he)}function Ys(E,H,j){H.isScene!==!0&&(H=Ye);let Z=Ae.get(E),V=f.state.lights,he=f.state.shadowsArray,_e=V.state.version,Ee=xe.getParameters(E,V.state,he,H,j),Ce=xe.getProgramCacheKey(Ee),Be=Z.programs;Z.environment=E.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(E.isMeshStandardMaterial?W:w).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",Ue),Be=new Map,Z.programs=Be);let He=Be.get(Ce);if(He!==void 0){if(Z.currentProgram===He&&Z.lightsStateVersion===_e)return _c(E,Ee),He}else Ee.uniforms=xe.getUniforms(E),E.onBeforeCompile(Ee,y),He=xe.acquireProgram(Ee,Ce),Be.set(Ce,He),Z.uniforms=Ee.uniforms;let Re=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=oe.uniform),_c(E,Ee),Z.needsLights=Zd(E),Z.lightsStateVersion=_e,Z.needsLights&&(Re.ambientLightColor.value=V.state.ambient,Re.lightProbe.value=V.state.probe,Re.directionalLights.value=V.state.directional,Re.directionalLightShadows.value=V.state.directionalShadow,Re.spotLights.value=V.state.spot,Re.spotLightShadows.value=V.state.spotShadow,Re.rectAreaLights.value=V.state.rectArea,Re.ltc_1.value=V.state.rectAreaLTC1,Re.ltc_2.value=V.state.rectAreaLTC2,Re.pointLights.value=V.state.point,Re.pointLightShadows.value=V.state.pointShadow,Re.hemisphereLights.value=V.state.hemi,Re.directionalShadowMap.value=V.state.directionalShadowMap,Re.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Re.spotShadowMap.value=V.state.spotShadowMap,Re.spotLightMatrix.value=V.state.spotLightMatrix,Re.spotLightMap.value=V.state.spotLightMap,Re.pointShadowMap.value=V.state.pointShadowMap,Re.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=He,Z.uniformsList=null,He}function gc(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=jn.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function _c(E,H){let j=Ae.get(E);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Yd(E,H,j,Z,V){H.isScene!==!0&&(H=Ye),L.resetTextureUnits();let he=H.fog,_e=Z.isMeshStandardMaterial?H.environment:null,Ee=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:rs,Ce=(Z.isMeshStandardMaterial?W:w).get(Z.envMap||_e),Be=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,He=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Re=!!j.morphAttributes.position,tt=!!j.morphAttributes.normal,ot=!!j.morphAttributes.color,ht=Zi;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ht=y.toneMapping);let Gt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,it=Gt!==void 0?Gt.length:0,Pe=Ae.get(Z),Ti=f.state.lights;if(Y===!0&&(ue===!0||E!==x)){let ti=E===x&&Z.id===T;oe.setState(Z,E,ti)}let nt=!1;Z.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Ti.state.version||Pe.outputColorSpace!==Ee||V.isBatchedMesh&&Pe.batching===!1||!V.isBatchedMesh&&Pe.batching===!0||V.isBatchedMesh&&Pe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Pe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Pe.instancing===!1||!V.isInstancedMesh&&Pe.instancing===!0||V.isSkinnedMesh&&Pe.skinning===!1||!V.isSkinnedMesh&&Pe.skinning===!0||V.isInstancedMesh&&Pe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pe.instancingMorph===!1&&V.morphTexture!==null||Pe.envMap!==Ce||Z.fog===!0&&Pe.fog!==he||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==oe.numPlanes||Pe.numIntersection!==oe.numIntersection)||Pe.vertexAlphas!==Be||Pe.vertexTangents!==He||Pe.morphTargets!==Re||Pe.morphNormals!==tt||Pe.morphColors!==ot||Pe.toneMapping!==ht||Pe.morphTargetsCount!==it)&&(nt=!0):(nt=!0,Pe.__version=Z.version);let ri=Pe.currentProgram;nt===!0&&(ri=Ys(Z,H,V));let Rn=!1,Yt=!1,us=!1,dt=ri.getUniforms(),yi=Pe.uniforms;if(Me.useProgram(ri.program)&&(Rn=!0,Yt=!0,us=!0),Z.id!==T&&(T=Z.id,Yt=!0),Rn||x!==E){Me.buffers.depth.getReversed()?(se.copy(E.projectionMatrix),Hu(se),Vu(se),dt.setValue(B,"projectionMatrix",se)):dt.setValue(B,"projectionMatrix",E.projectionMatrix),dt.setValue(B,"viewMatrix",E.matrixWorldInverse);let Hi=dt.map.cameraPosition;Hi!==void 0&&Hi.setValue(B,we.setFromMatrixPosition(E.matrixWorld)),De.logarithmicDepthBuffer&&dt.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&dt.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Yt=!0,us=!0)}if(V.isSkinnedMesh){dt.setOptional(B,V,"bindMatrix"),dt.setOptional(B,V,"bindMatrixInverse");let ti=V.skeleton;ti&&(ti.boneTexture===null&&ti.computeBoneTexture(),dt.setValue(B,"boneTexture",ti.boneTexture,L))}V.isBatchedMesh&&(dt.setOptional(B,V,"batchingTexture"),dt.setValue(B,"batchingTexture",V._matricesTexture,L),dt.setOptional(B,V,"batchingIdTexture"),dt.setValue(B,"batchingIdTexture",V._indirectTexture,L),dt.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&dt.setValue(B,"batchingColorTexture",V._colorsTexture,L));let ps=j.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0)&&ae.update(V,j,ri),(Yt||Pe.receiveShadow!==V.receiveShadow)&&(Pe.receiveShadow=V.receiveShadow,dt.setValue(B,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(yi.envMap.value=Ce,yi.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(yi.envMapIntensity.value=H.environmentIntensity),Yt&&(dt.setValue(B,"toneMappingExposure",y.toneMappingExposure),Pe.needsLights&&jd(yi,us),he&&Z.fog===!0&&de.refreshFogUniforms(yi,he),de.refreshMaterialUniforms(yi,Z,z,q,f.state.transmissionRenderTarget[E.id]),jn.upload(B,gc(Pe),yi,L)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(jn.upload(B,gc(Pe),yi,L),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&dt.setValue(B,"center",V.center),dt.setValue(B,"modelViewMatrix",V.modelViewMatrix),dt.setValue(B,"normalMatrix",V.normalMatrix),dt.setValue(B,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let ti=Z.uniformsGroups;for(let Hi=0,Vi=ti.length;Hi<Vi;Hi++){let yc=ti[Hi];k.update(yc,ri),k.bind(yc,ri)}}return ri}function jd(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Zd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,H,j){Ae.get(E.texture).__webglTexture=H,Ae.get(E.depthTexture).__webglTexture=j;let Z=Ae.get(E);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=j===void 0,Z.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){let j=Ae.get(E);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,j=0){C=E,M=H,S=j;let Z=!0,V=null,he=!1,_e=!1;if(E){let Ce=Ae.get(E);if(Ce.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(B.FRAMEBUFFER,null),Z=!1;else if(Ce.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(Ce.__hasExternalTextures)L.rebindTextures(E,Ae.get(E.texture).__webglTexture,Ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Re=E.depthTexture;if(Ce.__boundDepthTexture!==Re){if(Re!==null&&Ae.has(Re)&&(E.width!==Re.image.width||E.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(_e=!0);let He=Ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[H])?V=He[H][j]:V=He[H],he=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?V=Ae.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?V=He[j]:V=He,R.copy(E.viewport),I.copy(E.scissor),P=E.scissorTest}else R.copy(K).multiplyScalar(z).floor(),I.copy(fe).multiplyScalar(z).floor(),P=Q;if(Me.bindFramebuffer(B.FRAMEBUFFER,V)&&Z&&Me.drawBuffers(E,V),Me.viewport(R),Me.scissor(I),Me.setScissorTest(P),he){let Ce=Ae.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ce.__webglTexture,j)}else if(_e){let Ce=Ae.get(E.texture),Be=H||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,j||0,Be)}T=-1},this.readRenderTargetPixels=function(E,H,j,Z,V,he,_e){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){Me.bindFramebuffer(B.FRAMEBUFFER,Ee);try{let Ce=E.texture,Be=Ce.format,He=Ce.type;if(!De.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-Z&&j>=0&&j<=E.height-V&&B.readPixels(H,j,Z,V,Se.convert(Be),Se.convert(He),he)}finally{let Ce=C!==null?Ae.get(C).__webglFramebuffer:null;Me.bindFramebuffer(B.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,H,j,Z,V,he,_e){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){let Ce=E.texture,Be=Ce.format,He=Ce.type;if(!De.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-Z&&j>=0&&j<=E.height-V){Me.bindFramebuffer(B.FRAMEBUFFER,Ee);let Re=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Re),B.bufferData(B.PIXEL_PACK_BUFFER,he.byteLength,B.STREAM_READ),B.readPixels(H,j,Z,V,Se.convert(Be),Se.convert(He),0);let tt=C!==null?Ae.get(C).__webglFramebuffer:null;Me.bindFramebuffer(B.FRAMEBUFFER,tt);let ot=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await zu(B,ot,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Re),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,he),B.deleteBuffer(Re),B.deleteSync(ot),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,j=0){E.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);let Z=Math.pow(2,-j),V=Math.floor(E.image.width*Z),he=Math.floor(E.image.height*Z),_e=H!==null?H.x:0,Ee=H!==null?H.y:0;L.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,_e,Ee,V,he),Me.unbindTexture()},this.copyTextureToTexture=function(E,H,j=null,Z=null,V=0){E.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1],H=arguments[2],V=arguments[3]||0,j=null);let he,_e,Ee,Ce,Be,He,Re,tt,ot,ht=E.isCompressedTexture?E.mipmaps[V]:E.image;j!==null?(he=j.max.x-j.min.x,_e=j.max.y-j.min.y,Ee=j.isBox3?j.max.z-j.min.z:1,Ce=j.min.x,Be=j.min.y,He=j.isBox3?j.min.z:0):(he=ht.width,_e=ht.height,Ee=ht.depth||1,Ce=0,Be=0,He=0),Z!==null?(Re=Z.x,tt=Z.y,ot=Z.z):(Re=0,tt=0,ot=0);let Gt=Se.convert(H.format),it=Se.convert(H.type),Pe;H.isData3DTexture?(L.setTexture3D(H,0),Pe=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),Pe=B.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),Pe=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let Ti=B.getParameter(B.UNPACK_ROW_LENGTH),nt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ri=B.getParameter(B.UNPACK_SKIP_PIXELS),Rn=B.getParameter(B.UNPACK_SKIP_ROWS),Yt=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ht.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ht.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ce),B.pixelStorei(B.UNPACK_SKIP_ROWS,Be),B.pixelStorei(B.UNPACK_SKIP_IMAGES,He);let us=E.isDataArrayTexture||E.isData3DTexture,dt=H.isDataArrayTexture||H.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let yi=Ae.get(E),ps=Ae.get(H),ti=Ae.get(yi.__renderTarget),Hi=Ae.get(ps.__renderTarget);Me.bindFramebuffer(B.READ_FRAMEBUFFER,ti.__webglFramebuffer),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Vi=0;Vi<Ee;Vi++)us&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ae.get(E).__webglTexture,V,He+Vi),E.isDepthTexture?(dt&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ae.get(H).__webglTexture,V,ot+Vi),B.blitFramebuffer(Ce,Be,he,_e,Re,tt,he,_e,B.DEPTH_BUFFER_BIT,B.NEAREST)):dt?B.copyTexSubImage3D(Pe,V,Re,tt,ot+Vi,Ce,Be,he,_e):B.copyTexSubImage2D(Pe,V,Re,tt,ot+Vi,Ce,Be,he,_e);Me.bindFramebuffer(B.READ_FRAMEBUFFER,null),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else dt?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Pe,V,Re,tt,ot,he,_e,Ee,Gt,it,ht.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Pe,V,Re,tt,ot,he,_e,Ee,Gt,ht.data):B.texSubImage3D(Pe,V,Re,tt,ot,he,_e,Ee,Gt,it,ht):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,V,Re,tt,he,_e,Gt,it,ht.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,V,Re,tt,ht.width,ht.height,Gt,ht.data):B.texSubImage2D(B.TEXTURE_2D,V,Re,tt,he,_e,Gt,it,ht);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ti),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,nt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ri),B.pixelStorei(B.UNPACK_SKIP_ROWS,Rn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Yt),V===0&&H.generateMipmaps&&B.generateMipmap(Pe),Me.unbindTexture()},this.copyTextureToTexture3D=function(E,H,j=null,Z=null,V=0){return E.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Z=arguments[1]||null,E=arguments[2],H=arguments[3],V=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,j,Z,V)},this.initRenderTarget=function(E){Ae.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),Me.unbindTexture()},this.resetState=function(){M=0,S=0,C=null,Me.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var za=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Is=class extends Ht{constructor(e=null,t=1,i=1,n,s,r,o,l,c=Jt,h=Jt,d,u){super(null,r,o,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ha=class extends ut{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wn=new lt,yh=new lt,ga=[],vh=new Fi,U0=new lt,vs=new Qe,bs=new ui,Va=class extends Qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,U0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wn),vh.copy(e.boundingBox).applyMatrix4(Wn),this.boundingBox.union(vh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wn),bs.copy(e.boundingSphere).applyMatrix4(Wn),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(i),e.ray.intersectsSphere(bs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Wn),yh.multiplyMatrices(i,Wn),vs.matrixWorld=yh,vs.raycast(e,ga);for(let r=0,o=ga.length;r<o;r++){let l=ga[r];l.instanceId=s,l.object=this,t.push(l)}ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(n*this.count),n,this.count,Fl,xi));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=n*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var $t=class extends tn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new U,Wa=new U,bh=new lt,xs=new ts,_a=new ui,so=new U,xh=new U,ss=class extends Vt{constructor(e=new _t,t=new $t){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)Ga.fromBufferAttribute(t,n-1),Wa.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Ga.distanceTo(Wa);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(n),_a.radius+=s,e.ray.intersectsSphere(_a)===!1)return;bh.copy(n).invert(),xs.copy(e.ray).applyMatrix4(bh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let _=p,m=g-1;_<m;_+=c){let f=h.getX(_),b=h.getX(_+1),v=ya(this,e,xs,l,f,b);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),f=ya(this,e,xs,l,_,m);f&&t.push(f)}}else{let p=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let _=p,m=g-1;_<m;_+=c){let f=ya(this,e,xs,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){let _=ya(this,e,xs,l,g-1,p);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ya(a,e,t,i,n,s){let r=a.geometry.attributes.position;if(Ga.fromBufferAttribute(r,n),Wa.fromBufferAttribute(r,s),t.distanceSqToSegment(Ga,Wa,so,xh)>i)return;so.applyMatrix4(a.matrixWorld);let l=e.ray.origin.distanceTo(so);if(!(l<e.near||l>e.far))return{distance:l,point:xh.clone().applyMatrix4(a.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:a}}var Sh=new U,Mh=new U,fi=class extends ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)Sh.fromBufferAttribute(t,n),Mh.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Sh.distanceTo(Mh);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ul=class extends tn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Th=new lt,pl=new ts,va=new ui,ba=new U,$a=class extends Vt{constructor(e=new _t,t=new ul){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(n),va.radius+=s,e.ray.intersectsSphere(va)===!1)return;Th.copy(n).invert(),pl.copy(e.ray).applyMatrix4(Th);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=u,_=p;g<_;g++){let m=c.getX(g);ba.fromBufferAttribute(d,m),Ah(ba,m,l,n,e,t,this)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,_=p;g<_;g++)ba.fromBufferAttribute(d,g),Ah(ba,g,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ah(a,e,t,i,n,s,r){let o=pl.distanceSqToPoint(a);if(o<t){let l=new U;pl.closestPointToPoint(a,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Ps=class extends Ht{constructor(e,t,i,n,s,r,o,l,c){super(e,t,i,n,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,r;t?r=t:r=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-r,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===r)return n/(s-1);let h=i[n],u=i[n+1]-h,p=(r-h)/u;return(n+p)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let r=this.getPoint(n),o=this.getPoint(s),l=t||(r.isVector2?new Ne:new U);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,n=[],s=[],r=[],o=new U,l=new lt;for(let p=0;p<=e;p++){let g=p/e;n[p]=this.getTangentAt(g,new U)}s[0]=new U,r[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),r[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(kt(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}r[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(kt(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],p*g)),r[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qa=class extends mi{constructor(e=0,t=0,i=1,n=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ne){let i=t,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(r?s=0:s=n),this.aClockwise===!0&&!r&&(s===n?s=-n:s=s-n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends qa{constructor(e,t,i,n,s,r){super(e,t,i,i,n,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Hl(){let a=0,e=0,t=0,i=0;function n(s,r,o,l){a=s,e=o,t=-3*s+3*r-2*o-l,i=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){n(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,h,d){let u=(r-s)/c-(o-s)/(c+h)+(o-r)/h,p=(o-r)/h-(l-r)/(h+d)+(l-o)/d;u*=h,p*=h,n(r,o,u,p)},calc:function(s){let r=s*s,o=r*s;return a+e*s+t*r+i*o}}}var xa=new U,ao=new Hl,ro=new Hl,oo=new Hl,ks=class extends mi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new U){let i=t,n=this.points,s=n.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(xa.subVectors(n[0],n[1]).add(n[0]),c=xa);let d=n[o%s],u=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(xa.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=xa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ao.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),ro.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),oo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ro.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),oo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(ao.calc(l),ro.calc(l),oo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wh(a,e,t,i,n){let s=(i-e)*.5,r=(n-t)*.5,o=a*a,l=a*o;return(2*t-2*i+s+r)*l+(-3*t+3*i-2*s-r)*o+s*a+t}function B0(a,e){let t=1-a;return t*t*e}function O0(a,e){return 2*(1-a)*a*e}function z0(a,e){return a*a*e}function As(a,e,t,i){return B0(a,e)+O0(a,t)+z0(a,i)}function H0(a,e){let t=1-a;return t*t*t*e}function V0(a,e){let t=1-a;return 3*t*t*a*e}function G0(a,e){return 3*(1-a)*a*a*e}function W0(a,e){return a*a*a*e}function ws(a,e,t,i,n){return H0(a,e)+V0(a,t)+G0(a,i)+W0(a,n)}var ml=class extends mi{constructor(e=new Ne,t=new Ne,i=new Ne,n=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new Ne){let i=t,n=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(ws(e,n.x,s.x,r.x,o.x),ws(e,n.y,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends mi{constructor(e=new U,t=new U,i=new U,n=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new U){let i=t,n=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(ws(e,n.x,s.x,r.x,o.x),ws(e,n.y,s.y,r.y,o.y),ws(e,n.z,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends mi{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends mi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends mi{constructor(e=new Ne,t=new Ne,i=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ne){let i=t,n=this.v0,s=this.v1,r=this.v2;return i.set(As(e,n.x,s.x,r.x),As(e,n.y,s.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends mi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,n=this.v0,s=this.v1,r=this.v2;return i.set(As(e,n.x,s.x,r.x),As(e,n.y,s.y,r.y),As(e,n.z,s.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let i=t,n=this.points,s=(n.length-1)*e,r=Math.floor(s),o=s-r,l=n[r===0?r:r-1],c=n[r],h=n[r>n.length-2?n.length-1:r+1],d=n[r>n.length-3?n.length-1:r+2];return i.set(wh(o,l.x,c.x,h.x,d.x),wh(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new Ne().fromArray(n))}return this}},$0=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:ks,CubicBezierCurve:ml,CubicBezierCurve3:gl,EllipseCurve:qa,LineCurve:_l,LineCurve3:yl,QuadraticBezierCurve:vl,QuadraticBezierCurve3:Xa,SplineCurve:bl});var Ds=class a extends _t{constructor(e=1,t=1,i=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],p=[],g=0,_=[],m=i/2,f=0;b(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(p,2));function b(){let y=new U,A=new U,M=0,S=(t-e)/i;for(let C=0;C<=s;C++){let T=[],x=C/s,R=x*(t-e)+e;for(let I=0;I<=n;I++){let P=I/n,F=P*l+o,G=Math.sin(F),D=Math.cos(F);A.x=R*G,A.y=-x*i+m,A.z=R*D,d.push(A.x,A.y,A.z),y.set(G,S,D).normalize(),u.push(y.x,y.y,y.z),p.push(P,1-x),T.push(g++)}_.push(T)}for(let C=0;C<n;C++)for(let T=0;T<s;T++){let x=_[T][C],R=_[T+1][C],I=_[T+1][C+1],P=_[T][C+1];(e>0||T!==0)&&(h.push(x,R,P),M+=3),(t>0||T!==s-1)&&(h.push(R,I,P),M+=3)}c.addGroup(f,M,0),f+=M}function v(y){let A=g,M=new Ne,S=new U,C=0,T=y===!0?e:t,x=y===!0?1:-1;for(let I=1;I<=n;I++)d.push(0,m*x,0),u.push(0,x,0),p.push(.5,.5),g++;let R=g;for(let I=0;I<=n;I++){let F=I/n*l+o,G=Math.cos(F),D=Math.sin(F);S.x=T*D,S.y=m*x,S.z=T*G,d.push(S.x,S.y,S.z),u.push(0,x,0),M.x=G*.5+.5,M.y=D*.5*x+.5,p.push(M.x,M.y),g++}for(let I=0;I<n;I++){let P=A+I,F=R+I;y===!0?h.push(F,F+1,P):h.push(F+1,F,P),C+=3}c.addGroup(f,C,y===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xn=class a extends _t{constructor(e=.5,t=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/n,p=new U,g=new Ne;for(let _=0;_<=n;_++){for(let m=0;m<=i;m++){let f=s+m/i*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<n;_++){let m=_*(i+1);for(let f=0;f<i;f++){let b=f+m,v=b,y=b+i+1,A=b+i+2,M=b+1;o.push(v,y,M),o.push(y,A,M)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var qt=class a extends _t{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,h=[],d=new U,u=new U,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){let b=[],v=f/i,y=0;f===0&&r===0?y=.5/t:f===i&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let M=A/t;d.x=-e*Math.cos(n+M*s)*Math.sin(r+v*o),d.y=e*Math.cos(r+v*o),d.z=e*Math.sin(n+M*s)*Math.sin(r+v*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(M+y,1-v),b.push(c++)}h.push(b)}for(let f=0;f<i;f++)for(let b=0;b<t;b++){let v=h[f][b+1],y=h[f][b],A=h[f+1][b],M=h[f+1][b+1];(f!==0||r>0)&&p.push(v,y,M),(f!==i-1||l<Math.PI)&&p.push(y,A,M)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ns=class a extends _t{constructor(e=new Xa(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new U,l=new U,c=new Ne,h=new U,d=[],u=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(p,2));function _(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),b(),f()}function m(v){h=e.getPointAt(v/t,h);let y=r.normals[v],A=r.binormals[v];for(let M=0;M<=n;M++){let S=M/n*Math.PI*2,C=Math.sin(S),T=-Math.cos(S);l.x=T*y.x+C*A.x,l.y=T*y.y+C*A.y,l.z=T*y.z+C*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function f(){for(let v=1;v<=t;v++)for(let y=1;y<=n;y++){let A=(n+1)*(v-1)+(y-1),M=(n+1)*v+(y-1),S=(n+1)*v+y,C=(n+1)*(v-1)+y;g.push(A,M,C),g.push(M,S,C)}}function b(){for(let v=0;v<=t;v++)for(let y=0;y<=n;y++)c.x=v/t,c.y=y/n,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new a(new $0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Sa(a,e,t){return!a||!t&&a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function q0(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var as=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let r;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}r=i,i=0;break t}break i}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let r=0;r!==n;++r)t[r]=i[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends as{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,r=e+1,o=n[s],l=n[r];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:s=e,o=2*t-i;break;case Tc:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:r=e,l=2*i-t;break;case Tc:r=1,l=i+n[1]-n[0];break;default:r=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(n-t),_=g*g,m=_*g,f=-u*m+2*u*_-u*g,b=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*_+.5*g,y=p*m-p*_;for(let A=0;A!==o;++A)s[A]=f*r[h+A]+b*r[c+A]+v*r[l+A]+y*r[d+A];return s}},Sl=class extends as{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)s[u]=r[c+u]*d+r[l+u]*h;return s}},Ml=class extends as{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case Xo:t=this.InterpolantFactoryMethodLinear;break;case Rr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Rr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,r=n-1;for(;s!==n&&i[s]<e;)++s;for(;r!==-1&&i[r]>t;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(n!==void 0&&q0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Rr,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let d=o*i,u=r*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Xo;var Sn=class extends gi{constructor(e,t,i){super(e,t,i)}};Sn.prototype.ValueTypeName="bool";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=Ca;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends gi{};Tl.prototype.ValueTypeName="color";var Al=class extends gi{};Al.prototype.ValueTypeName="number";var wl=class extends as{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(s,0,r,c-o,r,c,l);return s}},Ya=class extends gi{InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends gi{constructor(e,t,i){super(e,t,i)}};Mn.prototype.ValueTypeName="string";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=Ca;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends gi{};El.prototype.ValueTypeName="vector";var Eh={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(this.files[a]=e)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},Cl=class{constructor(e,t,i){let n=this,s=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,o),r===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},X0=new Cl,Fs=class{constructor(e){this.manager=e!==void 0?e:X0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rl=class extends Fs{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Eh.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;let o=Cs("img");function l(){h(),Eh.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),n&&n(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var ja=class extends Fs{constructor(e){super(e)}load(e,t,i,n){let s=new Ht,r=new Rl(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}};var Vl="\\[\\]\\.:\\/",Y0=new RegExp("["+Vl+"]","g"),Gl="[^"+Vl+"]",j0="[^"+Vl.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",Gl),K0=/(WCOD+)?/.source.replace("WCOD",j0),J0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),e_=new RegExp("^"+Z0+K0+J0+Q0+"$"),t_=["material","materials","bones","map"],Ll=class{constructor(e,t,i){let n=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class a{constructor(e,t,i){this.path=t,this.parsedPath=i||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,i):new a(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Y0,"")}static parseTrackName(e){let t=e_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);t_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[n];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Ll;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gy=new Float32Array(1);var Ch=new lt,Za=class{constructor(e,t,i=0,n=1/0){this.ray=new ts(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(e,t=!0,i=[]){return Il(e,this,i,t),i.sort(Rh),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)Il(e[n],this,i,t);return i.sort(Rh),i}};function Rh(a,e){return a.distance-e.distance}function Il(a,e,t,i){let n=!0;if(a.layers.test(e.layers)&&a.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let s=a.children;for(let r=0,o=s.length;r<o;r++)Il(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Wl(a=new Date,e="daylight",t=0){let i=a instanceof Date&&!Number.isNaN(a.getTime())?a:new Date,n=Date.UTC(i.getUTCFullYear(),0,0),s=i.getTime(),r=Math.floor((s-n)/864e5),o=-23.44*Math.cos(2*Math.PI/365*(r+10)),c=(12-(i.getUTCHours()+i.getUTCMinutes()/60+i.getUTCSeconds()/3600+(Number.isFinite(t)?t:0)))*15;c=((c+180)%360+360)%360-180;let h=o,d=c;e==="daylight"?(h=22,d=28+(Number.isFinite(t)?t*15:0)):e==="night"&&(h=-o*.65,d=((c+180+180)%360+360)%360-180);let u=(180+d)*(Math.PI/180),p=(90-h)*(Math.PI/180),g=Math.sin(p);return new U(-g*Math.cos(u),Math.cos(p),g*Math.sin(u)).normalize()}var Jh=`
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
`,Qh=`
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
  uniform float uCloseDetail;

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

    // Use SphereGeometry's split-seam vUv directly across the entire sphere (pole-to-pole & \xB1180\xB0):
    // matches equirectangular (lon, lat) to ~1e-8 with zero mipmap derivative wrap seam
    // and zero polar cutoff discontinuity.
    vec2 uv = vUv;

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

    // Suppress NASA Blue Marble lavender/periwinkle chroma artifacts on tiny tropical islets & reefs
    // (e.g. Fiji's Kadavu & Ovalau where 8K day pixels carry elevated R\u2248G with extreme B on land/coast)
    float maxRG = max(dayTex.r, dayTex.g);
    float rgRatio = dayTex.r / max(dayTex.g, 0.005);
    float blueSpike = max(dayTex.b - maxRG * 1.28, 0.0);
    float nonPolar = smoothstep(0.84, 0.68, abs(p.y));
    float landBlueArtifact = smoothstep(0.78, 0.30, specMask) * smoothstep(0.03, 0.14, dayTex.b - maxRG) * nonPolar;
    float violetChromaArtifact = smoothstep(0.48, 0.72, rgRatio) * smoothstep(0.10, 0.26, blueSpike) * nonPolar;
    float lavenderMask = clamp(max(landBlueArtifact, violetChromaArtifact), 0.0, 1.0) * texMix;

    vec3 cleanDayTex = dayTex;
    if (lavenderMask > 0.001) {
      float isleLandWeight = smoothstep(0.72, 0.32, specMask);
      float baseTone = clamp(dayTex.g * 0.72 + dayTex.r * 0.28, 0.035, 0.16);
      vec3 tropicalIsle = vec3(baseTone * 0.62, baseTone * 0.96, baseTone * 0.26);
      vec3 coastalWater = vec3(min(dayTex.r, dayTex.g * 0.42), dayTex.g * 0.78, min(dayTex.b, 0.20));
      vec3 naturalClean = mix(coastalWater, tropicalIsle, isleLandWeight);
      cleanDayTex = mix(dayTex, naturalClean, lavenderMask);
    }

    // Gate ocean blue boost & specular strictly by BOTH specMask AND blue-dominant water color
    // so tiny Pacific islands in the 8K day map NEVER receive blue ocean tinting or lavender specular bleed
    float isWater = specMask * smoothstep(0.02, 0.14, cleanDayTex.b - max(cleanDayTex.r, cleanDayTex.g) * 0.75);

    // Refine Blue Marble linear tones: lift deep ocean sapphire slightly and keep landmasses crisp
    vec3 refinedDay = pow(max(cleanDayTex, vec3(0.0)), vec3(0.93)) * 1.12;
    refinedDay += vec3(0.011, 0.036, 0.092) * isWater;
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
    float polarDamp = smoothstep(0.992, 0.92, abs(p.y));
    float waterSmooth = smoothstep(0.25, 0.75, isWater);
    float landMask = clamp(1.0 - isWater, 0.0, 1.0);

    // Subtle analytical 3D fBm micro-relief on close-zoom land (seam-free across poles & \xB1180\xB0)
    float microH = 0.0;
    vec3 microSlope = vec3(0.0);
    float closeMix = clamp(uCloseDetail, 0.0, 1.0) * landMask * texMix;
    if (closeMix > 0.005) {
      vec3 sp = p * 115.0 + vec3(3.7, 1.9, 5.1);
      float h0 = fbm3(sp);
      float hFine = noise3(p * 260.0 + vec3(11.3, 4.7, 8.9));
      float hVal = h0 * 0.68 + hFine * 0.32;
      float eps = 0.0022;
      float hE = fbm3((p + T * eps) * 115.0 + vec3(3.7, 1.9, 5.1));
      float hN = fbm3((p + B * eps) * 115.0 + vec3(3.7, 1.9, 5.1));
      float dE = (hE - h0) * 1.85;
      float dN = (hN - h0) * 1.85;
      microH = (hVal - 0.5) * 2.0;
      microSlope = (T * -dE + B * -dN) * closeMix * mix(1.0, 0.45, uLensOpacity);
      dayAlbedo *= 1.0 + microH * 0.042 * closeMix * mix(1.0, 0.35, uLensOpacity);
    }

    float reliefStrength = mix(1.45, 0.78, uLensOpacity) * texMix * polarDamp * (1.0 - waterSmooth * 0.85);
    vec3 N = normalize(p * max(tn.z, 0.25) + (T * tn.x + B * tn.y) * reliefStrength + microSlope * 0.28);
    // Blend water shading normal smoothly toward exact analytical sphere normal p
    // so 8-bit normal-map quantization never creates concentric rings in ocean sun-glint
    vec3 Nspec = normalize(mix(N, p, waterSmooth));

    // View & Sun vectors
    vec3 L = normalize(uSunDir);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndlGeom = dot(p, L);
    float ndlRelief = dot(Nspec, L);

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

    // --- Refined Ocean Specular Sun-Glint (exact analytical water normal, zero banding rings) ---
    vec3 H = normalize(L + V);
    float ndh = max(dot(Nspec, H), 0.0);
    float ndvSpec = max(dot(Nspec, V), 0.0);
    float fresnelGlint = 0.70 + 0.30 * pow(1.0 - ndvSpec, 3.0);
    float albedoLuma = dot(dayAlbedo, vec3(0.299, 0.587, 0.114));
    // Keep polar sea ice & tiny Pacific islets softly matte rather than glossy liquid water
    float liquidMask = isWater * (1.0 - smoothstep(0.62, 0.85, albedoLuma));
    float specGlint = pow(ndh, 22.0) * 0.34 * fresnelGlint;
    float sunVisForSpec = mix(
      smoothstep(-0.04, 0.28, ndlGeom),
      smoothstep(-0.25, 0.38, ndlGeom) * 0.78,
      uDaylightBoost
    );
    vec3 glintColor = mix(vec3(1.0, 0.85, 0.68), vec3(0.92, 0.97, 1.0), smoothstep(0.0, 0.55, ndlGeom));
    surfaceColor += glintColor * specGlint * liquidMask * sunVisForSpec * mix(1.0, 0.30, uLensOpacity);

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
      float lonFog = (uv.x - 0.5) * TWO_PI;
      float latFog = (uv.y - 0.5) * PI;
      float gridWave = 1.0 - 0.04 * polarDamp * (1.0 - sin(lonFog * 24.0) * cos(latFog * 24.0));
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
    // Triangular screen-space dithering eliminates 8-bit gradient banding on ocean glint & twilight
    float ditherR1 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float ditherR2 = fract(sin(dot(gl_FragCoord.xy + vec2(0.73, 1.37), vec2(39.346, 11.135))) * 43758.5453);
    float dither = (ditherR1 + ditherR2 - 1.0) / 180.0;
    gl_FragColor.rgb = clamp(gl_FragColor.rgb + vec3(dither), 0.0, 1.0);
  }
`,ed=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,td=`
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
    float atmoR1 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float atmoR2 = fract(sin(dot(gl_FragCoord.xy + vec2(0.73, 1.37), vec2(39.346, 11.135))) * 43758.5453);
    float atmoDither = (atmoR1 + atmoR2 - 1.0) / 220.0;
    gl_FragColor.rgb = clamp(gl_FragColor.rgb + vec3(atmoDither) * smoothstep(0.01, 0.12, alpha), 0.0, 1.0);
  }
`,id=`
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
`,nd=`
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

    // Continuous SphereGeometry split-seam UV with smooth eastward atmospheric drift
    // (uniform phase offset preserves smooth hardware dFdx/dFdy across \xB1180\xB0 and poles!)
    vec2 driftUv = vec2(vUv.x - mod(uTime * 0.0018, 1.0), vUv.y);
    vec4 cSample = texture2D(uCloudMap, driftUv);
    // Solar System Scope earth_clouds.jpg is a 2560x1280 grayscale cloud map (no alpha channel)
    float density = smoothstep(0.10, 0.88, cSample.r);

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
`;var Ge=10,gt=Math.PI/180,Hs=180/Math.PI,i_=6371,Tn=12.6,An=42,sd=20,ad=18,er=24.2,tr=95,$l=90,n_=85,s_=16,a_=20,r_=22,o_=26,ql={VA:[-22,18],SM:[28,-8],MC:[2,24],LI:[-4,-27],AD:[-24,-12]},l_=[-22,-14],c_=Ge+.014,rd=Ge+.017,h_=Ge+.015,od=Ge+.018,d_=Ge+.02,ld=Ge+.032,u_=Ge+.036,cd=Ge+.058,hd=Ge+.034,Xl=Ge+.045,p_=Ge+.08,f_=Ge+.65,dd={natural:3462041,heritage:16105048,city:3718648,culture:16478597,wildlife:16486972},yd="#e5b869",sn=["#4f86b5","#52a38a","#c97b63","#7c6fb0","#4998a8","#8aa364"],vd="#b86b99",Yl=new U(0,1,0);function et(a,e,t=Ge){let i=(180+e)*gt,n=(90-a)*gt,s=Math.sin(n);return new U(-t*s*Math.cos(i),t*Math.cos(n),t*s*Math.sin(i))}function Os(a){let e=a.length()||1,t=Math.asin(Math.max(-1,Math.min(1,a.y/e)))*Hs,i=Math.atan2(-a.z,a.x)*Hs;return{lat:t,lon:i}}function jl(a,e,t,i){let n=(t-a)*gt,s=(i-e)*gt,r=Math.sin(n*.5)**2+Math.cos(a*gt)*Math.cos(t*gt)*Math.sin(s*.5)**2,o=2*Math.atan2(Math.sqrt(r),Math.sqrt(Math.max(0,1-r)));return i_*o}var ls=["#d7b278","#7ea88f","#c9898d","#7b9fc4","#bfa0c5","#d79b6c","#78b4af","#b5b473"],ni={tropical:"#2e9c65",desert:"#d7a258",savanna:"#ca8a3f",alpine:"#7f99b8",temperate:"#609a68",boreal:"#3d6f65",mediterranean:"#ba7e5c",island:"#3aa8af",steppe:"#b39a5d",arctic:"#bcd4e8"},Nt=[{id:"indo-european",label:"Indo-European",color:"#6b97c7"},{id:"sino-tibetan",label:"Sino-Tibetan",color:"#d2796a"},{id:"afro-asiatic",label:"Afro-Asiatic",color:"#d5aa58"},{id:"niger-congo",label:"Niger-Congo",color:"#58a374"},{id:"austronesian",label:"Austronesian",color:"#43a8a8"},{id:"turkic",label:"Turkic",color:"#c88753"},{id:"japonic",label:"Japonic",color:"#cd7da5"},{id:"koreanic",label:"Koreanic",color:"#9683c8"},{id:"dravidian",label:"Dravidian",color:"#d68e67"},{id:"austroasiatic",label:"Austroasiatic",color:"#8ab35c"},{id:"kra-dai",label:"Kra-Dai",color:"#65b48c"},{id:"uralic",label:"Uralic",color:"#6f85c4"},{id:"indigenous-americas",label:"Indigenous Americas",color:"#be7558"},{id:"nilo-saharan",label:"Nilo-Saharan",color:"#e07a5f"},{id:"other",label:"Mongolic, Kartvelian & Creole",color:"#939fae"}],Ct={south_asian_raga:{label:"South Asian Raga",color:"#d68a4c"},middle_east_maqam:{label:"Middle Eastern & Maghreb Maqam",color:"#cfa953"},east_asian_pentatonic:{label:"East Asian Pentatonic",color:"#cb6f72"},southeast_asian_gamelan:{label:"SE Asian Gamelan & Gong",color:"#45a59e"},west_african_polyrhythm:{label:"West African Polyrhythm",color:"#4fa36b"},east_south_african:{label:"East & Southern African",color:"#89af56"},celtic_western_europe:{label:"Celtic & Western European",color:"#6492c2"},mediterranean_iberian:{label:"Mediterranean & Iberian",color:"#c57e64"},nordic_alpine:{label:"Nordic & Alpine Folk",color:"#7ea5bf"},slavic_balkan:{label:"Slavic & Balkan Aksak",color:"#9580c2"},andean_south_america:{label:"Andean & South American",color:"#b7749c"},latin_caribbean:{label:"Latin & Caribbean Rhythm",color:"#d4955e"},north_american_roots:{label:"North American Roots",color:"#6e8db5"},oceanic_polynesian:{label:"Oceanic & Polynesian",color:"#4da9c2"}},sr={satellite:{id:"satellite",name:"Satellite",label:"Satellite",shortLabel:"Satellite",icon:"\u{1F30D}",description:"NASA Blue Marble terrain, topographic relief, ocean glint & night-side city lights.",legend:[]},political:{id:"political",name:"Political",label:"Political",shortLabel:"Political",icon:"\u{1F5FA}",description:"Sovereign nations shaded in harmonious National Geographic cartographic tones.",legend:[{id:"sovereign",label:"Sovereign Nations",name:"Sovereign Nations",color:"#d7b278"},{id:"neighbors",label:"Adjacent Territories",name:"Adjacent Territories",color:"#7ea88f"},{id:"maritime",label:"Island & Microstate Pins",name:"Island & Microstate Pins",color:"#78b4af"}]},biomes:{id:"biomes",name:"Biomes",label:"Biomes",shortLabel:"Biomes",icon:"\u{1F33F}",description:"Primary ecological biomes shaping wildlife, flora, and human cultures.",legend:[{id:"tropical",label:"Tropical Rainforest",name:"Tropical Rainforest",color:ni.tropical},{id:"temperate",label:"Temperate Forest",name:"Temperate Forest",color:ni.temperate},{id:"boreal",label:"Boreal Taiga",name:"Boreal Taiga",color:ni.boreal},{id:"mediterranean",label:"Mediterranean",name:"Mediterranean",color:ni.mediterranean},{id:"savanna",label:"Savanna",name:"Savanna",color:ni.savanna},{id:"desert",label:"Arid Desert",name:"Arid Desert",color:ni.desert},{id:"steppe",label:"Continental Steppe",name:"Continental Steppe",color:ni.steppe},{id:"alpine",label:"Alpine Highland",name:"Alpine Highland",color:ni.alpine},{id:"island",label:"Oceanic Island",name:"Oceanic Island",color:ni.island},{id:"arctic",label:"Arctic & Subarctic",name:"Arctic & Subarctic",color:ni.arctic}]},languages:{id:"languages",name:"Languages",label:"Languages",shortLabel:"Languages",icon:"\u{1F4AC}",description:"Major linguistic families spanning continents and ancient migrations.",legend:Nt.map(a=>({id:a.id,label:a.label,name:a.label,color:a.color}))},music:{id:"music",name:"Music",label:"Music",shortLabel:"Music",icon:"\u{1F3B5}",description:"Fourteen ethnomusicological traditions, modal scales, and instrument realms.",legend:Object.entries(Ct).map(([a,e])=>({id:a,label:e.label,name:e.label,color:e.color}))},timezones:{id:"timezones",name:"Time Zones",label:"Time Zones",shortLabel:"Time Zones",icon:"\u{1F552}",description:"Real political country UTC offsets shaded across 15\xB0 ocean meridian bands.",legend:[{id:"utc-zero",label:"Prime Meridian (UTC 0)",name:"Prime Meridian (UTC 0)",color:yd},{id:"utc-half",label:"Half-Hour Offsets (e.g. UTC+5:30)",name:"Half-Hour Offsets (e.g. UTC+5:30)",color:vd},{id:"utc-1-7",label:"UTC \xB11 / \xB17",name:"UTC \xB11 / \xB17",color:sn[0]},{id:"utc-2-8",label:"UTC \xB12 / \xB18",name:"UTC \xB12 / \xB18",color:sn[1]},{id:"utc-3-9",label:"UTC \xB13 / \xB19",name:"UTC \xB13 / \xB19",color:sn[2]},{id:"utc-4-10",label:"UTC \xB14 / \xB110",name:"UTC \xB14 / \xB110",color:sn[3]},{id:"utc-5-11",label:"UTC \xB15 / \xB111",name:"UTC \xB15 / \xB111",color:sn[4]},{id:"utc-6-12",label:"UTC \xB16 / \xB112",name:"UTC \xB16 / \xB112",color:sn[5]}]}};function ze(a,e,t){return a<e?e:a>t?t:a}function Xt(a){let e=((a+180)%360+360)%360-180;return e===-180&&a>0&&(e=180),e}function Ui(a,e){let t=a-e;return t>180?t-=360:t<-180&&(t+=360),t}function nn(a,e,t,i){let n=a*gt,s=t*gt,r=s-n,o=Ui(i,e)*gt,l=Math.sin(r*.5)**2+Math.cos(n)*Math.cos(s)*Math.sin(o*.5)**2;return 2*Math.atan2(Math.sqrt(l),Math.sqrt(Math.max(0,1-l)))*Hs}function m_(a,e,t,i,n,s){let r=Math.max(.2,Math.cos(a*gt)),o=Ui(i,e)*r,l=t-a,c=Ui(s,e)*r,h=n-a,d=c-o,u=h-l;if(Math.abs(d)>120)return Math.min(Math.hypot(o,l),Math.hypot(c,h));let p=d*d+u*u;if(p<1e-10)return Math.hypot(o,l);let g=ze(-(o*d+l*u)/p,0,1),_=o+g*d,m=l+g*u;return Math.hypot(_,m)}function g_(a,e,t,i,n,s){let r=n-t,o=s-i,l=r*r+o*o;if(l<1e-6)return Math.hypot(a-t,e-i);let c=ze(((a-t)*r+(e-i)*o)/l,0,1);return Math.hypot(a-(t+c*r),e-(i+c*o))}function ud(a){let e=2166136261;for(let t=0;t<a.length;t++)e^=a.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function pd(a){return a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2}function __(a){let e=String(a||"").toLowerCase();return e.includes("nilo-saharan")||e.includes("nilo saharan")||e.includes("nilotic")?Nt[13].color:e.includes("indo-european")?Nt[0].color:e.includes("sino-tibetan")?Nt[1].color:e.includes("afro-asiatic")||e.includes("afroasiatic")?Nt[2].color:e.includes("niger-congo")?Nt[3].color:e.includes("austronesian")?Nt[4].color:e.includes("turkic")?Nt[5].color:e.includes("japonic")?Nt[6].color:e.includes("koreanic")?Nt[7].color:e.includes("dravidian")?Nt[8].color:e.includes("austroasiatic")?Nt[9].color:e.includes("kra-dai")||e.includes("tai-kadai")?Nt[10].color:e.includes("uralic")?Nt[11].color:e.includes("indigenous")||e.includes("quechua")||e.includes("aymara")||e.includes("tupi")||e.includes("mayan")||e.includes("nahuatl")?Nt[12].color:Nt[14].color}function y_(a){let e=Number.isFinite(Number(a))?Number(a):0,t=Math.round(e);if(Math.abs(e-t)>.12)return vd;if(t===0)return yd;let n=sn.length,s=(Math.abs(t)-1)%n;return sn[s]}function v_(a){let e=String(a||"temperate").toLowerCase().trim();return ni[e]||ni.temperate}function b_(a){let e=String(a||"").toLowerCase().trim();return Ct[e]?Ct[e].color:e.includes("south_asian")||e.includes("raga")?Ct.south_asian_raga.color:e.includes("middle_east")||e.includes("maqam")||e.includes("north_african")?Ct.middle_east_maqam.color:e.includes("east_asian")||e.includes("pentatonic")?Ct.east_asian_pentatonic.color:e.includes("gamelan")||e.includes("southeast_asian")?Ct.southeast_asian_gamelan.color:e.includes("west_african")?Ct.west_african_polyrhythm.color:e.includes("african")?Ct.east_south_african.color:e.includes("celtic")||e.includes("western_europe")?Ct.celtic_western_europe.color:e.includes("mediterranean")||e.includes("iberian")?Ct.mediterranean_iberian.color:e.includes("nordic")||e.includes("alpine")?Ct.nordic_alpine.color:e.includes("slavic")||e.includes("balkan")?Ct.slavic_balkan.color:e.includes("andean")||e.includes("south_america")?Ct.andean_south_america.color:e.includes("latin")||e.includes("caribbean")?Ct.latin_caribbean.color:e.includes("north_american")?Ct.north_american_roots.color:e.includes("oceanic")||e.includes("polynesian")?Ct.oceanic_polynesian.color:"#7b9fc4"}function zs(a,e,t,i=255){let n=new Uint8Array([a,e,t,i]),s=new Is(n,1,1,Kt);return s.needsUpdate=!0,s}function fd(a,e=1){let t=[],i=90,n=-90,s=1/0,r=-1/0;for(let p of a){if(!Array.isArray(p)||p.length<3)continue;let g;if(typeof p[0]=="number"){g=[];for(let A=0;A+1<p.length;A+=2)g.push([p[A]/e,p[A+1]/e])}else g=p.map(A=>[A[0]/e,A[1]/e]);if(g.length<3)continue;let _=new Array(g.length),m=g[0][0],f=90,b=-90,v=1/0,y=-1/0;for(let A=0;A<g.length;A++){let M=g[A][0],S=g[A][1];if(A>0){for(;M-m>180;)M-=360;for(;M-m<-180;)M+=360}_[A]=[M,S],m=M,S<f&&(f=S),S>b&&(b=S),M<v&&(v=M),M>y&&(y=M)}t.length===0&&(i=f,n=b,s=v,r=y),t.push({pts:g,unwrapped:_,minUnwrappedLon:v,maxUnwrappedLon:y,minLat:f,maxLat:b})}if(t.length===0)return null;let o=Math.min(360,r-s),l=n-i,c=Xt((s+r)*.5),h=(i+n)*.5,d=s<-180||r>180,u=o>320&&(i<-75||n>75);return{rings:t,minLat:i,maxLat:n,minUnwrappedLon:s,maxUnwrappedLon:r,lonSpan:o,latSpan:l,centerLon:c,centerLat:h,crossesAntimeridian:d,isPolarCap:u,approxAreaDeg2:o*l*Math.max(.15,Math.cos(h*gt))}}function md(a,e,t){let i=!1,n=t.length;for(let s=0,r=n-1;s<n;r=s++){let o=t[s][1],l=t[r][1];if(o>a==l>a)continue;let c=Ui(t[s][0],e),h=Ui(t[r][0],e);if(Math.abs(h-c)>180)continue;let d=(a-o)/(l-o);c+d*(h-c)>0&&(i=!i)}return i}function gd(a,e,t){if(a<t.minLat-.001||a>t.maxLat+.001||!t.isPolarCap&&t.lonSpan<340&&Math.abs(Ui(e,t.centerLon))>t.lonSpan*.5+.5||!md(a,e,t.rings[0].pts))return!1;for(let i=1;i<t.rings.length;i++)if(md(a,e,t.rings[i].pts))return!1;return!0}function _d(a,e,t){for(let n of a)for(let s of n.rings){let r=s.pts,o=r.length;if(!(o<2))for(let l=0;l<o;l++){let c=r[l],h=r[(l+1)%o],d=c[0],u=c[1],p=h[0],g=h[1],_=p-d;Math.abs(_)>180&&(_>180?_-=360:_<-180&&(_+=360));let m=g-u,f=Math.hypot(_,m);if(f<1e-5)continue;let b=f>1.6?Math.min(48,Math.ceil(f/1.6)):1,v=et(u,d,e);for(let y=1;y<=b;y++){let A=y/b,M=u+m*A,S=Xt(d+_*A),C=et(M,S,e);t.push(v.x,v.y,v.z,C.x,C.y,C.z),v=C}}}}function x_(a,e,t,i=.42,n=.28){let s=i+n,r=.85;for(let o of a)for(let l of o.rings){let c=l.pts,h=c.length;if(h<2)continue;let d=0;for(let u=0;u<h;u++){let p=c[u],g=c[(u+1)%h],_=p[0],m=p[1],f=g[0],b=g[1],v=f-_;v>180?v-=360:v<-180&&(v+=360);let y=b-m,A=Math.max(.2,Math.cos((m+b)*.5*gt)),M=Math.hypot(v*A,y);if(M<1e-5)continue;let S=0;for(;S<M-1e-6;){let C=d<i,T=C?i-d:s-d,x=Math.min(M-S,T);if(C&&x>1e-4){let R=S/M,I=(S+x)/M,P=x>r?Math.ceil(x/r):1,F=et(m+y*R,Xt(_+v*R),e);for(let G=1;G<=P;G++){let D=R+(I-R)*(G/P),q=et(m+y*D,Xt(_+v*D),e);t.push(F.x,F.y,F.z,q.x,q.y,q.z),F=q}}S+=x,d=(d+x)%s}}}}function S_(a,e,t){for(let n of a){let s=n?.rings;if(Array.isArray(s))for(let r of s){if(!Array.isArray(r)||r.length<2)continue;let o=r.length;for(let l=0;l<o-1;l++){let c=r[l],h=r[l+1];if(!c||!h)continue;let d=c[0],u=c[1],p=h[0],g=h[1],_=p-d;if(Math.abs(_)>120)continue;let m=g-u,f=Math.hypot(_,m);if(f<1e-5)continue;let b=f>1.4?Math.min(36,Math.ceil(f/1.4)):1,v=et(u,d,e);for(let y=1;y<=b;y++){let A=y/b,M=et(u+m*A,Xt(d+_*A),e);t.push(v.x,v.y,v.z,M.x,M.y,M.z),v=M}}}}}function ir(a,e,t,i,n,s=null,r=0){let o=[0];e.minUnwrappedLon<-180&&o.push(360),e.maxUnwrappedLon>180&&o.push(-360);for(let l of o){a.beginPath();for(let c of e.rings){let h=c.unwrapped;if(!h||h.length<3)continue;let d=(h[0][0]+l+180)/360*t,u=(90-h[0][1])/180*i;a.moveTo(d,u);for(let p=1;p<h.length;p++){let g=(h[p][0]+l+180)/360*t,_=(90-h[p][1])/180*i;a.lineTo(g,_)}if(e.isPolarCap&&Math.abs(h[h.length-1][0]-h[0][0])>300){let p=e.centerLat<0?i:0,g=(h[h.length-1][0]+l+180)/360*t;a.lineTo(g,p),a.lineTo(d,p)}a.closePath()}n&&(a.fillStyle=n,a.fill("evenodd")),s&&r>0&&(a.strokeStyle=s,a.lineWidth=r,a.stroke())}}var M_=`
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
`,T_=`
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
`,A_=`
  varying vec2 vUv;
  uniform float uPinScale;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * instanceMatrix * vec4(position * uPinScale, 1.0);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,w_=`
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
`,E_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,C_=`
  varying vec2 vUv;
  uniform float uTime;

  void main() {
    float verticalFade = pow(1.0 - vUv.y, 1.65);
    float pulse = 0.82 + 0.18 * sin(uTime * 3.8 - vUv.y * 5.0);
    vec3 col = mix(vec3(1.0, 0.84, 0.42), vec3(0.44, 0.88, 1.0), vUv.y);
    gl_FragColor = vec4(col * 1.15, verticalFade * 0.88 * pulse);
  }
`,nr=class{constructor(e,t={}){this.containerEl=e,this.onSelectCountry=t.onSelectCountry||null,this.onHoverCountry=t.onHoverCountry||null,this.onSelectLandmark=t.onSelectLandmark||null,this.onHoverLandmark=t.onHoverLandmark||null,this.onReticleCountry=t.onReticleCountry||null,this.onCameraChange=t.onCameraChange||null;let i=Array.isArray(t.countries)?t.countries:Object.values(t.countries||{});this.countries=[],this.countryByIso=new Map,this.microstates=[],this.enclaveMicrostates=[],this.oceanMicrostates=[];for(let n of i){if(!n)continue;let s=String(n.iso2||n.code||n.cca2||n.id||"").toUpperCase();if(!s)continue;let r=Number(n.lat??n.centroidLat??n.labelLat??0),o=Number(n.lon??n.lng??n.centroidLon??n.labelLon??0),l=Number(n.area??n.areaKm2??1e4),c=Array.isArray(n.borders)&&n.borders.length>0,h=!!(ql[s]||l>0&&l<500&&c),d=!!(n.isMicrostate||h||l>0&&l<4500),u={...n,iso2:s,name:n.name||n.commonName||s,lat:Number.isFinite(r)?r:0,lon:Number.isFinite(o)?o:0,capital:n.capital||"",capitalLat:Number.isFinite(Number(n.capitalLat))?Number(n.capitalLat):r,capitalLon:Number.isFinite(Number(n.capitalLon))?Number(n.capitalLon):o,area:Number.isFinite(l)?l:1e4,isMicrostate:d,isEnclaveCallout:h,colorIndex:Number.isFinite(Number(n.colorIndex))?Math.abs(Math.floor(Number(n.colorIndex)))%ls.length:ud(s)%ls.length,utcOffset:Number.isFinite(Number(n.utcOffset))?Number(n.utcOffset):Math.round((Number.isFinite(o)?o:0)/15),biome:String(n.biome||n.primaryBiome||"temperate").toLowerCase(),languageFamily:n.languageFamily||n.langFamily||n.language?.family||"Other",musicRegion:n.musicRegion||n.music?.region||"celtic_western_europe"};this.countries.push(u),this.countryByIso.set(s,u),d&&(this.microstates.push(u),h?this.enclaveMicrostates.push(u):this.oceanMicrostates.push(u))}this.geoByIso=new Map,this.geoList=[],this.disputedList=[],this.disputedById=new Map,this._normalizeGeoData(t.geoData),this.camLat=sd,this.camLon=ad,this.camDist=er,this.velLat=0,this.velLon=0,this._dragSamples=[],this._activePointerIds=new Set,this._didDragInGesture=!1,this._usedArcballInGesture=!1,this._flingCommitted=!1,this._wasMultiTouch=!1,this._lastDragMs=0,this._lastSampleMs=0,this._lastPointerType="mouse",this._arcballActive=!1,this._grabLatLon=null,this._lastDragClientX=null,this._lastDragClientY=null,this._livePointerX=null,this._livePointerY=null,this._passiveGrabLatLon=null,this._onCanvasPointerDown=null,this._onCanvasPointerMove=null,this._onWindowPointerUp=null,this._onWindowPointerCancel=null,this._viewOffsetX=0,this._viewOffsetY=0,this._targetViewOffsetX=0,this._targetViewOffsetY=0,this._flyAnim=null,this.lens="satellite",this._lensOpacityCurrent=0,this._lensOpacityTarget=0,this.sunMode="daylight",this._daylightBoostCurrent=1,this._daylightBoostTarget=1,this._sunDirCurrent=Wl(new Date,"daylight"),this._sunDirTarget=this._sunDirCurrent.clone(),this.fogOfWar=!1,this._fogStrengthCurrent=0,this._fogStrengthTarget=0,this.visitedSet=new Set,this.selectedIso2=null,this.hoveredIso2=null,this.hoveredDisputed=null,this._hoverActive=!1,this._countryBorderGeoCache=new Map,this._detailIso2=null,this._activeAdmin1=null,this._activeLandmarks=[],this.selectedLandmark=null,this.hoveredLandmark=null,this._admin1LinesMesh=null,this._admin1FadeStartMs=0,this._landmarkPinItems=[],this._detailSharedGeos=[],this._detailVersion=0,this._detailIsCompact=!1,this._detailOrbLiftBase=.238,this._currentLandmarkPinScale=1,this._currentPearlScale=1,this.radioSpinEnabled=!1,this._lastReticleIso2=null,this._lastReticleCheckMs=0,this._travelArcState=null,this._travelArcMeta=null,this._texturesLoadedCount=0,this._hasTexturesCurrent=0,this._hasTexturesTarget=0,this._hasCloudsTarget=0,this._hasCloudsCurrent=0,this._day8kLoaded=!1,this._day2kTexture=null,this.dayTextureResolution="2k",this._frameListeners=new Set,this._frameCount=0,this.fps=60,this._fpsAccum=0,this._fpsFrames=0,this._lastFrameMs=0,this._elapsedSec=0,this.renderer=null,this.scene=null,this.camera=null,this.raycaster=new Za,this._mathPickSphere=new ui(new U(0,0,0),Ge),this._tempHitVec=new U,this._pickSphere=null,this._earthMesh=null,this._earthUniforms=null,this._cloudMesh=null,this._cloudUniforms=null,this._atmoMesh=null,this._atmoUniforms=null,this._starPoints=null,this._starUniforms=null,this._bordersCasingMesh=null,this._bordersMesh=null,this._disputedBordersCasingMesh=null,this._disputedBordersMesh=null,this._disputedHatchPattern=null,this._microstatePinsMesh=null,this._pearlUniforms=null,this._countryDetailGroup=null,this._hoverGroup=null,this._selectGroup=null,this._beaconGroup=null,this._beaconRings=[],this._spireUniforms=null,this._travelArcGroup=null,this._borderHopGroup=null,this._constellationGroup=null,this._lensCanvas=null,this._lensCtx=null,this._lensTexture=null,this._fogCanvas=null,this._fogCtx=null,this._fogTexture=null,this._rafId=null,this._resizeObserver=null,this._onWindowResize=null,this._disposed=!1,this._initialized=!1,this._width=1,this._height=1,this._placeholderTextures=[],this._loadedTextures=[],this._tempVec=new U,this._tempCamDir=new U}_normalizeGeoData(e){if(!e)return;let t=Number.isFinite(Number(e.scale))&&Number(e.scale)>1?Number(e.scale):Number.isFinite(Number(e.coordScale))&&Number(e.coordScale)>1?Number(e.coordScale):1,i=[];if(Array.isArray(e.countries))for(let o of e.countries)o&&i.push([o.iso2||o.id||o.code,o]);else if(e.countries&&typeof e.countries=="object")for(let[o,l]of Object.entries(e.countries))l&&i.push([l.iso2||o,l]);else if(Array.isArray(e.features))for(let o of e.features){if(!o)continue;let l=o.properties?.iso2||o.properties?.ISO_A2||o.id;i.push([l,o])}let n=e.microstates||e.pins;if(Array.isArray(n))for(let o of n){let l=String(o?.iso2||o?.code||o||"").toUpperCase(),c=this.countryByIso.get(l);c&&!c.isMicrostate&&(c.isMicrostate=!0,this.microstates.push(c),c.isEnclaveCallout?this.enclaveMicrostates.push(c):this.oceanMicrostates.push(c))}for(let[o,l]of i){let c=String(o||"").toUpperCase();if(!c)continue;let h=this._extractPolygonRingSets(l);if(h.length===0)continue;let d=t;if(d===1){let A=h[0]?.[0]?.[0],M=Array.isArray(A)?A[0]:A;typeof M=="number"&&Math.abs(M)>360&&(d=Math.abs(M)>36e3?1e4:100)}let u=[];for(let A of h){let M=fd(A,d);M&&u.push(M)}if(u.length===0)continue;let p=this.countryByIso.get(c),g=u[0];if(u.length>1){let A=-1/0;for(let M of u){let S=p?1+nn(p.lat,p.lon,M.centerLat,M.centerLon)*.12:1,C=M.approxAreaDeg2/S;C>A&&(A=C,g=M)}}let _=null,m=l.properties?.mainBbox||l.mainBbox;if(Array.isArray(m)&&m.length===4){let A=Math.abs(m[3]-m[1]),M=Math.abs(m[2]-m[0]),S=(m[1]+m[3])*.5;_=Math.max(A,Math.min(72,M*Math.max(.28,Math.cos(S*gt))))}let f=Number(l.properties?.spanDeg??l.spanDeg),b=Number.isFinite(f)&&f>0?f:_,v={iso2:c,polygons:u,primaryPoly:g,mainSpanDeg:_,spanDeg:b,area:p?.area??g.approxAreaDeg2*1e4},y=this.geoByIso.get(c);y?y.polygons.push(...u):(this.geoByIso.set(c,v),this.geoList.push(v))}let s=e.disputedTerritories,r=[];if(Array.isArray(s))for(let o of s)o&&r.push([o.properties?.iso2||o.iso2||o.id||o.code,o]);else if(Array.isArray(s?.features))for(let o of s.features)o&&r.push([o.properties?.iso2||o.properties?.ISO_A2||o.id,o]);else if(s&&typeof s=="object")for(let[o,l]of Object.entries(s))l&&r.push([l.properties?.iso2||l.iso2||o,l]);for(let[o,l]of r){let c=String(o||"DISPUTED").toUpperCase(),h=this._extractPolygonRingSets(l);if(h.length===0)continue;let d=t;if(d===1){let m=h[0]?.[0]?.[0],f=Array.isArray(m)?m[0]:m;typeof f=="number"&&Math.abs(f)>360&&(d=Math.abs(f)>36e3?1e4:100)}let u=[];for(let m of h){let f=fd(m,d);f&&u.push(f)}if(u.length===0)continue;let p=String(l.properties?.name||l.name||(c==="EH"?"Western Sahara":"Disputed Territory")).trim(),g=String(l.properties?.status||l.status||l.properties?.note||l.note||"Non-Self-Governing / Disputed Territory").trim(),_=this.disputedById.get(c);if(_)_.polygons.push(...u);else{let m={id:c,iso2:c,name:p,status:g,isDisputed:!0,polygons:u};this.disputedById.set(c,m),this.disputedList.push(m)}}}_extractPolygonRingSets(e){let t=e.geometry||(e.type==="Polygon"||e.type==="MultiPolygon"?e:null);if(t&&Array.isArray(t.coordinates)){if(t.type==="Polygon")return[t.coordinates];if(t.type==="MultiPolygon")return t.coordinates}let i=e.polygons||e.rings||e.coords||e.coordinates;if(!Array.isArray(i)||i.length===0)return[];let n=i[0];if(!Array.isArray(n))return[[i]];if(typeof n[0]=="number")return n.length===2&&i.length>=3&&Array.isArray(i[1])&&i[1].length===2?[[i]]:i.map(s=>[s]);if(Array.isArray(n[0])){if(typeof n[0][0]=="number")return i.map(s=>[s]);if(Array.isArray(n[0][0]))return i}return[]}async init(){if(this._initialized||this._disposed)return;this._initialized=!0;let e=this.containerEl?.getBoundingClientRect?.()||{width:1280,height:800};this._width=Math.max(1,Math.round(e.width||window.innerWidth||1280)),this._height=Math.max(1,Math.round(e.height||window.innerHeight||800)),this.renderer=new Oa({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(this._width,this._height,!1),this.renderer.toneMapping=Pl,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=Pt,this.renderer.setClearColor(198418,1);let t=this.renderer.domElement;t.style.width="100%",t.style.height="100%",t.style.display="block",t.style.touchAction="none",this.containerEl&&(this.containerEl.innerHTML="",this.containerEl.appendChild(t)),this.scene=new za,this.camera=new Bt(42,this._width/this._height,.25,420),this.camDist=this.getDefaultDistance(),this._applyCameraTransform(),this._onCanvasPointerDown=r=>{this._disposed||(this._lastPointerType=r.pointerType||"mouse",this._activePointerIds.add(r.pointerId),this._activePointerIds.size>=2?(this._wasMultiTouch=!0,this._passiveGrabLatLon=null,this._grabLatLon=null,this._arcballActive=!1):(this._livePointerX=r.clientX,this._livePointerY=r.clientY,this._passiveGrabLatLon=this._raycastSphereLatLon(r.clientX,r.clientY)),this.velLat=0,this.velLon=0,this._flingCommitted=!1,this._dragSamples.length=0,this._didDragInGesture=!1,this._usedArcballInGesture=!1,this._lastSampleMs=performance.now())},this._onCanvasPointerMove=r=>{this._disposed||this._activePointerIds.size===1&&this._activePointerIds.has(r.pointerId)&&(this._livePointerX=r.clientX,this._livePointerY=r.clientY)};let i=(r,o)=>{if(this._disposed||!this._activePointerIds.delete(r.pointerId)||this._activePointerIds.size>0)return;let l=this._usedArcballInGesture,c=this._wasMultiTouch,h=this._didDragInGesture;if(this._usedArcballInGesture=!1,this._wasMultiTouch=!1,this._passiveGrabLatLon=null,this._livePointerX=null,this._livePointerY=null,this._arcballActive){o?(this._arcballActive=!1,this._grabLatLon=null,this._lastDragClientX=null,this._lastDragClientY=null,this._didDragInGesture=!1,this.velLon=0,this.velLat=0,this._flingCommitted=!1,this._dragSamples.length=0):this.endDrag();return}if(l){o&&(this.velLon=0,this.velLat=0,this._flingCommitted=!1);return}this._didDragInGesture=!1,!o&&h&&!c?this._commitReleaseFlingVelocity(performance.now()):(this.velLon=0,this.velLat=0,this._flingCommitted=!1),this._dragSamples.length=0};this._onWindowPointerUp=r=>i(r,!1),this._onWindowPointerCancel=r=>i(r,!0),t.addEventListener("pointerdown",this._onCanvasPointerDown,{passive:!0}),t.addEventListener("pointermove",this._onCanvasPointerMove,{passive:!0}),window.addEventListener("pointerup",this._onWindowPointerUp,{passive:!0}),window.addEventListener("pointercancel",this._onWindowPointerCancel,{passive:!0}),this._initDynamicCanvases(),this._buildStarfield(),this._buildEarthAndAtmosphere(),this._buildCountryBorders(),this._buildMicrostatePins(),this._buildDynamicOverlayGroups(),this._buildCapitalBeacon();let n=new qt(Ge,48,32),s=new bt({visible:!1});this._pickSphere=new Qe(n,s),this.scene.add(this._pickSphere),this._loadEarthTextures(),this._onWindowResize=()=>this.resize(),window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver<"u"&&this.containerEl&&(this._resizeObserver=new ResizeObserver(()=>this.resize()),this._resizeObserver.observe(this.containerEl)),this._lastFrameMs=performance.now(),this._renderFrame(this._lastFrameMs),this._scheduleNextFrame()}_initDynamicCanvases(){this._lensCanvas=document.createElement("canvas"),this._lensCanvas.width=2048,this._lensCanvas.height=1024,this._lensCtx=this._lensCanvas.getContext("2d"),this._lensTexture=new Ps(this._lensCanvas),this._lensTexture.colorSpace=Pt,this._lensTexture.wrapS=vn,this._lensTexture.wrapT=di,this._lensTexture.minFilter=bi,this._lensTexture.magFilter=Ot,this._lensTexture.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this._fogCanvas=document.createElement("canvas"),this._fogCanvas.width=1024,this._fogCanvas.height=512,this._fogCtx=this._fogCanvas.getContext("2d"),this._fogCtx.fillStyle="#000000",this._fogCtx.fillRect(0,0,1024,512),this._fogTexture=new Ps(this._fogCanvas),this._fogTexture.colorSpace=hi,this._fogTexture.wrapS=vn,this._fogTexture.wrapT=di,this._fogTexture.minFilter=Ot,this._fogTexture.magFilter=Ot,this._fogTexture.generateMipmaps=!1,this._fogTexture.needsUpdate=!0}_buildStarfield(){let i=new Float32Array(7800),n=new Float32Array(2600*3),s=new Float32Array(2600),r=new Float32Array(2600),o=133742,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296),c=[new Oe("#cadcff"),new Oe("#eef4ff"),new Oe("#fff9ed"),new Oe("#ffe5be"),new Oe("#ffd0a6")],h=new pi(.62,.35,-.48),d=new U;for(let g=0;g<2600;g++){let _=125+l()*58;if(g<720){let b=l()*Math.PI*2,v=(l()+l()+l()-1.5)*.24,y=Math.cos(v);d.set(Math.cos(b)*y*_,Math.sin(v)*_,Math.sin(b)*y*_),d.applyEuler(h),s[g]=.8+Math.pow(l(),2.2)*1.9}else{let b=l()*2-1,v=l()*Math.PI*2,y=Math.sqrt(Math.max(0,1-b*b));d.set(y*Math.cos(v)*_,b*_,y*Math.sin(v)*_),s[g]=1+Math.pow(l(),2.8)*3.1}i[g*3]=d.x,i[g*3+1]=d.y,i[g*3+2]=d.z;let m=c[Math.floor(l()*c.length)],f=g<720?.35+l()*.45:.48+l()*.52;n[g*3]=m.r*f,n[g*3+1]=m.g*f,n[g*3+2]=m.b*f,r[g]=l()*Math.PI*2}let u=new _t;u.setAttribute("position",new ut(i,3)),u.setAttribute("color",new ut(n,3)),u.setAttribute("aSize",new ut(s,1)),u.setAttribute("aPhase",new ut(r,1)),this._starUniforms={uTime:{value:0},uPixelRatio:{value:this.renderer.getPixelRatio()}};let p=new Et({vertexShader:M_,fragmentShader:T_,uniforms:this._starUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ji});this._starPoints=new $a(u,p),this._starPoints.frustumCulled=!1,this.scene.add(this._starPoints)}_buildEarthAndAtmosphere(){let e=zs(18,42,86,255),t=zs(4,8,18,255),i=zs(128,128,128,255),n=zs(128,128,255,255),s=zs(0,0,0,255);this._placeholderTextures.push(e,t,i,n,s);let r=new qt(Ge,128,64);this._earthUniforms={uDayMap:{value:e},uNightMap:{value:t},uSpecMap:{value:i},uNormalMap:{value:n},uLensMap:{value:this._lensTexture},uFogMap:{value:this._fogTexture},uSunDir:{value:this._sunDirCurrent.clone()},uLensOpacity:{value:0},uFogStrength:{value:0},uDaylightBoost:{value:this._daylightBoostCurrent},uHasTextures:{value:0},uCloseDetail:{value:0}};let o=new Et({vertexShader:Jh,fragmentShader:Qh,uniforms:this._earthUniforms});this._earthMesh=new Qe(r,o),this._earthMesh.renderOrder=1,this.scene.add(this._earthMesh);let l=new qt(p_,96,48);this._cloudUniforms={uCloudMap:{value:s},uSunDir:{value:this._sunDirCurrent.clone()},uDaylightBoost:{value:this._daylightBoostCurrent},uOpacity:{value:.34},uTime:{value:0},uHasClouds:{value:0}};let c=new Et({vertexShader:id,fragmentShader:nd,uniforms:this._cloudUniforms,transparent:!0,depthWrite:!1});this._cloudMesh=new Qe(l,c),this._cloudMesh.renderOrder=3,this.scene.add(this._cloudMesh);let h=new qt(f_,72,48);this._atmoUniforms={uSunDir:{value:this._sunDirCurrent.clone()},uDaylightBoost:{value:this._daylightBoostCurrent}};let d=new Et({vertexShader:ed,fragmentShader:td,uniforms:this._atmoUniforms,side:Dt,transparent:!0,blending:Ji,depthWrite:!1});this._atmoMesh=new Qe(h,d),this._atmoMesh.renderOrder=5,this.scene.add(this._atmoMesh)}_loadEarthTextures(){let e=new ja,t=Math.min(8,this.renderer?.capabilities?.getMaxAnisotropy?.()||4),i=(r,o)=>(r.colorSpace=o?Pt:hi,r.wrapS=vn,r.wrapT=di,r.minFilter=bi,r.magFilter=Ot,r.generateMipmaps=!0,r.anisotropy=t,r.needsUpdate=!0,this._loadedTextures.push(r),r),n=(r,o,l)=>{e.load(r,c=>{if(this._disposed){c.dispose();return}l(i(c,o))},void 0,()=>{})};n("assets/textures/earth_day.jpg",!0,r=>{if(this._day8kLoaded){let o=this._loadedTextures.indexOf(r);o>=0&&this._loadedTextures.splice(o,1),r.dispose();return}this._day2kTexture=r,this._earthUniforms.uDayMap.value=r,this._hasTexturesTarget=1,this.dayTextureResolution="2k"}),(this.renderer?.capabilities?.maxTextureSize||4096)>=8192&&n("assets/textures/earth_day_8k.jpg",!0,r=>{if(this._day8kLoaded=!0,this._earthUniforms.uDayMap.value=r,this._hasTexturesTarget=1,this.dayTextureResolution="8k",this._day2kTexture&&this._day2kTexture!==r){let o=this._day2kTexture;this._day2kTexture=null;let l=this._loadedTextures.indexOf(o);l>=0&&this._loadedTextures.splice(l,1),o.dispose()}}),n("assets/textures/earth_night.jpg",!0,r=>{this._earthUniforms.uNightMap.value=r}),n("assets/textures/earth_specular.jpg",!1,r=>{this._earthUniforms.uSpecMap.value=r}),n("assets/textures/earth_normal.jpg",!1,r=>{this._earthUniforms.uNormalMap.value=r}),n("assets/textures/earth_clouds.jpg",!1,r=>{this._cloudUniforms.uCloudMap.value=r,this._hasCloudsTarget=1})}_buildCountryBorders(){let e=[];for(let c of this.geoList)_d(c.polygons,rd,e);let t=new Float32Array(e),i=c_/rd,n=new Float32Array(t.length);for(let c=0;c<t.length;c++)n[c]=t[c]*i;let s=new _t;s.setAttribute("position",new ut(n,3));let r=new $t({color:791588,transparent:!0,opacity:.48,depthWrite:!1});this._bordersCasingMesh=new fi(s,r),this._bordersCasingMesh.renderOrder=2,this.scene.add(this._bordersCasingMesh);let o=new _t;o.setAttribute("position",new ut(t,3));let l=new $t({color:15920089,transparent:!0,opacity:.52,depthWrite:!1});if(this._bordersMesh=new fi(o,l),this._bordersMesh.renderOrder=2.2,this.scene.add(this._bordersMesh),this.disputedList.length>0){let c=[];for(let h of this.disputedList)x_(h.polygons,od,c,.42,.28);if(c.length>0){let h=new Float32Array(c),d=h_/od,u=new Float32Array(h.length);for(let f=0;f<h.length;f++)u[f]=h[f]*d;let p=new _t;p.setAttribute("position",new ut(u,3));let g=new $t({color:791588,transparent:!0,opacity:.4,depthWrite:!1});this._disputedBordersCasingMesh=new fi(p,g),this._disputedBordersCasingMesh.renderOrder=2.3,this.scene.add(this._disputedBordersCasingMesh);let _=new _t;_.setAttribute("position",new ut(h,3));let m=new $t({color:14410734,transparent:!0,opacity:.62,depthWrite:!1});this._disputedBordersMesh=new fi(_,m),this._disputedBordersMesh.renderOrder=2.4,this.scene.add(this._disputedBordersMesh)}}}_buildMicrostatePins(){let e=this.oceanMicrostates;if(e.length===0)return;let t=new ns(.24,.24);this._pearlUniforms={uTime:{value:0},uOpacity:{value:.92},uPinScale:{value:1}};let i=new Et({vertexShader:A_,fragmentShader:w_,uniforms:this._pearlUniforms,transparent:!0,depthWrite:!1,side:wt}),n=new Va(t,i,e.length),s=new Vt,r=new U,o=new U;for(let l=0;l<e.length;l++){let c=e[l];r.copy(et(c.lat,c.lon,hd)),o.copy(r).multiplyScalar(2),s.position.copy(r),s.lookAt(o),s.scale.setScalar(1),s.updateMatrix(),n.setMatrixAt(l,s.matrix)}n.instanceMatrix.needsUpdate=!0,n.renderOrder=4,this._microstatePinsMesh=n,this.scene.add(n)}_buildDynamicOverlayGroups(){this._countryDetailGroup=new zt,this._countryDetailGroup.renderOrder=4,this.scene.add(this._countryDetailGroup),this._hoverGroup=new zt,this._hoverGroup.renderOrder=4,this.scene.add(this._hoverGroup),this._selectGroup=new zt,this._selectGroup.renderOrder=4,this.scene.add(this._selectGroup),this._travelArcGroup=new zt,this._travelArcGroup.renderOrder=5,this.scene.add(this._travelArcGroup),this._borderHopGroup=new zt,this._borderHopGroup.renderOrder=5,this.scene.add(this._borderHopGroup),this._constellationGroup=new zt,this._constellationGroup.renderOrder=5,this.scene.add(this._constellationGroup)}_buildCapitalBeacon(){let e=new zt;e.visible=!1,e.renderOrder=6;let t=new qt(.068,16,12),i=new bt({color:16708551,transparent:!0,opacity:.96}),n=new Qe(t,i);e.add(n),this._beaconRings=[];for(let c=0;c<2;c++){let h=new xn(.11,.145,32);h.rotateX(-Math.PI/2);let d=new bt({color:c===0?16498468:3718648,transparent:!0,opacity:.78,side:wt,depthWrite:!1}),u=new Qe(h,d);u.position.y=.015,e.add(u),this._beaconRings.push({mesh:u,phaseOffset:c*.5})}let s=.95,r=new Ds(.008,.048,s,12,1,!0);r.translate(0,s*.5,0),this._spireUniforms={uTime:{value:0}};let o=new Et({vertexShader:E_,fragmentShader:C_,uniforms:this._spireUniforms,transparent:!0,depthWrite:!1,side:wt,blending:Ji}),l=new Qe(r,o);e.add(l),this._beaconGroup=e,this.scene.add(e)}_getCountryBorderGeo(e,t){let i=`${e}:${t.toFixed(3)}`;if(this._countryBorderGeoCache.has(i))return this._countryBorderGeoCache.get(i);let n=this.geoByIso.get(e);if(!n)return null;let s=[];if(_d(n.polygons,t,s),s.length===0)return null;let r=new _t;return r.setAttribute("position",new ct(s,3)),this._countryBorderGeoCache.set(i,r),r}_createSurfaceRing(e,t,i,n,s,r,o){let l=new xn(i,n,36),c=new bt({color:s,transparent:!0,opacity:r,side:wt,depthWrite:!1}),h=new Qe(l,c),d=et(e,t,o);return h.position.copy(d),h.lookAt(d.clone().multiplyScalar(2)),h}_clearGroup(e,t=!1){if(e)for(;e.children.length>0;){let i=e.children[0];e.remove(i),i.children&&i.children.length>0&&this._clearGroup(i,t),i.geometry&&(!t||i.userData?.ownGeo)&&i.geometry.dispose(),i.material&&(Array.isArray(i.material)?i.material.forEach(n=>n.dispose()):i.material.dispose())}}_updateHoverVisual(e){if(!this._hoverGroup||(this._clearGroup(this._hoverGroup,!0),!e||e===this.selectedIso2))return;let t=this._getCountryBorderGeo(e,ld);if(t){let n=new $t({color:12248829,transparent:!0,opacity:.9,depthWrite:!1});this._hoverGroup.add(new fi(t,n))}let i=this.countryByIso.get(e);if(i&&(i.isMicrostate&&!i.isEnclaveCallout||!t)){let n=this._createSurfaceRing(i.lat,i.lon,.13,.18,16639626,.92,ld+.01);n.userData.ownGeo=!0,n.userData.adaptiveRing=!0,n.scale.setScalar(this._currentPearlScale),this._hoverGroup.add(n)}}_updateSelectVisual(e){if(!this._selectGroup)return;if(this._clearGroup(this._selectGroup,!0),!e){this._beaconGroup&&(this._beaconGroup.visible=!1);return}let t=this._getCountryBorderGeo(e,u_);if(t){let s=new $t({color:16707722,transparent:!0,opacity:1,depthWrite:!1});this._selectGroup.add(new fi(t,s))}let i=this._getCountryBorderGeo(e,cd);if(i){let s=new $t({color:3718648,transparent:!0,opacity:.72,depthWrite:!1});this._selectGroup.add(new fi(i,s))}let n=this.countryByIso.get(e);if(n){if(n.isMicrostate&&!n.isEnclaveCallout||!t){let s=this._createSurfaceRing(n.lat,n.lon,.16,.23,16707722,.98,cd+.006);s.userData.ownGeo=!0,s.userData.adaptiveRing=!0,s.scale.setScalar(this._currentPearlScale),this._selectGroup.add(s)}if(this._beaconGroup){let s=Number.isFinite(n.capitalLat)?n.capitalLat:n.lat,r=Number.isFinite(n.capitalLon)?n.capitalLon:n.lon,o=et(s,r,Ge+.025),l=o.clone().normalize();this._beaconGroup.position.copy(o),this._beaconGroup.quaternion.setFromUnitVectors(Yl,l),this._beaconGroup.visible=!0}}}_buildGeodesicArcGeometry(e,t,i,n,s,r=68,o=null,l=null){let c=et(e,t,1).normalize(),h=et(i,n,1).normalize(),d=ze(c.dot(h),-1,1),u=Math.acos(d),p=new Float32Array((r+1)*3),g=o&&l?new Float32Array((r+1)*3):null,_=o?new Oe(o):null,m=l?new Oe(l):null,f=new Oe,b=new U,v=null;u>Math.PI-.005&&(v=new U(0,1,0).cross(c),v.lengthSq()<1e-4&&v.set(1,0,0).cross(c),v.normalize());for(let A=0;A<=r;A++){let M=A/r;if(u<1e-4)b.copy(c);else if(v)b.copy(c).applyAxisAngle(v,u*M);else{let C=Math.sin(u),T=Math.sin((1-M)*u)/C,x=Math.sin(M*u)/C;b.set(c.x*T+h.x*x,c.y*T+h.y*x,c.z*T+h.z*x).normalize()}let S=Ge+.045+Math.sin(M*Math.PI)*s;p[A*3]=b.x*S,p[A*3+1]=b.y*S,p[A*3+2]=b.z*S,g&&_&&m&&(f.copy(_).lerp(m,M),g[A*3]=f.r,g[A*3+1]=f.g,g[A*3+2]=f.b)}let y=new _t;return y.setAttribute("position",new ut(p,3)),g&&y.setAttribute("color",new ut(g,3)),{geo:y,positions:p,count:r+1}}_spawnTravelArc(e,t){if(this._clearGroup(this._travelArcGroup),this._travelArcState=null,this._travelArcMeta=null,!e||!t||e===t)return;let i=this.countryByIso.get(e),n=this.countryByIso.get(t);if(!i||!n)return;let s=nn(i.lat,i.lon,n.lat,n.lon)*gt,r=Math.min(1.45,.18+s*.48),o=64,l=6,{geo:c,positions:h,count:d}=this._buildGeodesicArcGeometry(i.lat,i.lon,n.lat,n.lon,r,o);c.dispose();let u=new Array(d);for(let z=0;z<d;z++)u[z]=new U(h[z*3],h[z*3+1],h[z*3+2]);let p=new ks(u),g=l*6,_=new Ns(p,o,.042,l,!1);_.setDrawRange(0,g);let m=new bt({color:462882,transparent:!0,opacity:.45,depthWrite:!1}),f=new Qe(_,m);f.renderOrder=5,this._travelArcGroup.add(f);let b=new Ns(p,o,.024,l,!1),v=b.attributes.position.count,y=l+1,A=new Float32Array(v*3),M=new Oe("#38bdf8"),S=new Oe("#fde047"),C=new Oe;for(let z=0;z<=o;z++){let ie=z/o;C.copy(M).lerp(S,ie);for(let re=0;re<y;re++){let K=(z*y+re)*3;K+2<A.length&&(A[K]=C.r,A[K+1]=C.g,A[K+2]=C.b)}}b.setAttribute("color",new ut(A,3)),b.setDrawRange(0,g);let T=new bt({vertexColors:!0,transparent:!0,opacity:.88,depthWrite:!1}),x=new Qe(b,T);x.renderOrder=6,this._travelArcGroup.add(x);let R=new qt(.088,12,10),I=new bt({color:16710083,transparent:!0,opacity:.95}),P=new Qe(R,I);P.renderOrder=6.2,P.position.set(h[0],h[1],h[2]),this._travelArcGroup.add(P);let F=Math.floor((d-1)*.5)*3,G=new U(h[F],h[F+1],h[F+2]),D=Os(G),q=z=>{let ie=Array.isArray(z.capital)?z.capital[0]:z.capital;return(ie?String(ie).trim():"")||z.name||z.iso2};this._travelArcMeta={fromIso2:i.iso2,toIso2:n.iso2,fromName:q(i),toName:q(n),fromCountryName:i.name||i.iso2,toCountryName:n.name||n.iso2,distanceKm:Math.round(jl(i.lat,i.lon,n.lat,n.lon)),midLat:D.lat,midLon:D.lon,midRadius:Ge+Math.min(.45,r*.45)},this._travelArcState={casingMesh:f,casingGeo:_,casingMat:m,coreMesh:x,coreGeo:b,coreMat:T,tubularSegments:o,indicesPerSeg:g,positions:h,count:d,comet:P,cometMat:I,startMs:performance.now(),durationMs:950}}getTravelArcMeta(){return this._travelArcMeta?{...this._travelArcMeta}:null}_isCompactLandmarkCountry(e){let t=e?String(e).toUpperCase():null;if(!t)return!1;let i=this.countryByIso.get(t),n=this.geoByIso.get(t),s=Number(i?.area),r=Number(n?.spanDeg??n?.mainSpanDeg);return!!(Number.isFinite(s)&&s>0&&s<3e4||Number.isFinite(r)&&r>0&&r<4.5)}setCountryDetail(e,t={}){let i=e?String(e).toUpperCase():null,n=i&&this._detailIso2===i?this.selectedLandmark:null;if(this.clearCountryDetail(),!i||!this._countryDetailGroup)return;let{admin1:s=null,landmarks:r=[]}=t||{};this._detailIso2=i,this._activeAdmin1=s,this._detailVersion+=1;let o=Array.isArray(s?.states)?s.states:Array.isArray(s)?s:[];if(o.length>0){let M=[];if(S_(o,d_,M),M.length>0){let S=new _t;S.setAttribute("position",new ct(M,3));let C=new $t({color:16115400,transparent:!0,opacity:0,depthWrite:!1}),T=new fi(S,C);T.renderOrder=3,T.userData.ownGeo=!0,this._admin1LinesMesh=T,this._admin1FadeStartMs=performance.now(),this._countryDetailGroup.add(T)}}let l=Array.isArray(r)?r.filter(M=>M&&Number.isFinite(Number(M.lat))&&Number.isFinite(Number(M.lon))).map((M,S)=>({...M,id:M.id||`${i}_lm_${S}`,name:String(M.name||"Landmark"),lat:Number(M.lat),lon:Number(M.lon),kind:String(M.kind||"heritage").toLowerCase()})):[];if(this._activeLandmarks=l,l.length===0)return;let c=this._isCompactLandmarkCountry(i);this._detailIsCompact=c;let h=c?.55:1,d=c?.72:1,u=.22*d,p=.018*d;this._detailOrbLiftBase=u+p;let g=new Ds(.0045*d,.012*d,u,8,1,!0);g.translate(0,u*.5,0);let _=new qt(.042*d,14,12),m=new qt(.019*d,10,8),f=new qt(.072*h,12,10),b=new xn(.052*h,.078*h,28);b.rotateX(-Math.PI/2);let v=new xn(.088*h,.128*h,36);v.rotateX(-Math.PI/2),this._detailSharedGeos.push(g,_,m,f,b,v);let y=this._computeLandmarkPinScale();this._currentLandmarkPinScale=y;let A=performance.now();this._admin1FadeStartMs||(this._admin1FadeStartMs=A);for(let M=0;M<l.length;M++){let S=l[M],C=dd[S.kind]??dd.heritage,T=new zt,x=et(S.lat,S.lon,Xl),R=x.clone().normalize();T.position.copy(x),T.quaternion.setFromUnitVectors(Yl,R),T.scale.setScalar(y),T.renderOrder=6;let I=new bt({color:C,transparent:!0,opacity:.72,side:wt,depthWrite:!1,blending:Ji}),P=new Qe(g,I);T.add(P);let F=new bt({color:C,transparent:!0,opacity:.96,depthWrite:!1}),G=new Qe(_,F);G.position.y=u+p,T.add(G);let D=new bt({color:16776171,transparent:!0,opacity:.95,depthWrite:!1}),q=new Qe(m,D);q.position.y=u+p,T.add(q);let z=new bt({color:C,transparent:!0,opacity:c?.24:.34,depthWrite:!1,blending:Ji}),ie=new Qe(f,z);ie.position.y=u+p,T.add(ie);let re=new bt({color:C,transparent:!0,opacity:c?.62:.75,side:wt,depthWrite:!1}),K=new Qe(b,re);K.position.y=.004,T.add(K);let fe=new bt({color:16638023,transparent:!0,opacity:.94,side:wt,depthWrite:!1}),Q=new Qe(v,fe);Q.position.y=.008,Q.visible=!1,T.add(Q),this._countryDetailGroup.add(T),this._landmarkPinItems.push({landmark:S,group:T,stemMat:I,orbMat:F,coreMat:D,haloMat:z,ringMesh:K,ringMat:re,selectedRingMesh:Q,selRingMat:fe,phaseOffset:M*.27%1,currentBoost:1,stemTopLocalY:u+p})}if(n){let M=this._activeLandmarks.find(S=>S.id&&S.id===n.id||S.name===n.name&&Math.abs(S.lat-n.lat)<.01&&Math.abs(S.lon-n.lon)<.01);if(M){this.selectedLandmark=M;for(let S of this._landmarkPinItems)S.selectedRingMesh.visible=S.landmark===M}}}clearCountryDetail(){this._countryDetailGroup&&this._clearGroup(this._countryDetailGroup,!0);for(let e of this._detailSharedGeos)e.dispose();this._detailSharedGeos=[],this._admin1LinesMesh=null,this._admin1FadeStartMs=0,this._landmarkPinItems=[],this._activeAdmin1=null,this._activeLandmarks=[],this._detailIso2=null,this._detailIsCompact=!1,this._detailOrbLiftBase=.238,this.selectedLandmark=null,this.hoveredLandmark!==null&&(this.hoveredLandmark=null,this.onHoverLandmark?.(null,null,null)),this._detailVersion+=1}getActiveLandmarks(){return this._activeLandmarks.slice()}getCountryDetail(){return{iso2:this._detailIso2,admin1:this._activeAdmin1,landmarks:this._activeLandmarks,selectedLandmark:this.selectedLandmark,hoveredLandmark:this.hoveredLandmark,version:this._detailVersion}}clearSelectedLandmark(){if(this.selectedLandmark){this.selectedLandmark=null;for(let e of this._landmarkPinItems)e.selectedRingMesh.visible=!1;this._detailVersion+=1}}focusLandmark(e,{fly:t=!0,notify:i=!0}={}){if(!e)return null;let n=null;if(typeof e=="string"){let s=e.toLowerCase();n=this._activeLandmarks.find(r=>r.id?.toLowerCase()===s||r.name?.toLowerCase()===s)||null}else n=this._activeLandmarks.find(s=>s===e||s.id&&s.id===e.id||s.name===e.name&&Math.abs(s.lat-Number(e.lat))<.01&&Math.abs(s.lon-Number(e.lon))<.01)||e;if(!n||!Number.isFinite(Number(n.lat))||!Number.isFinite(Number(n.lon)))return null;this.selectedLandmark=n,this._detailVersion+=1;for(let s of this._landmarkPinItems){let r=s.landmark===n||s.landmark.id&&s.landmark.id===n.id||s.landmark.name===n.name;s.selectedRingMesh.visible=r}if(t){let s=ze(Math.min(this.camDist*.88,13.4),Tn+.4,14.8);this.flyToLatLon(n.lat,n.lon,s,{durationMs:720})}if(i){let s=this._detailIso2?this.countryByIso.get(this._detailIso2)||null:this.selectedIso2&&this.countryByIso.get(this.selectedIso2)||null,r=this.projectLatLon(n.lat,n.lon);this.onSelectLandmark?.(n,s,r)}return n}selectLandmark(e,t={}){return this.focusLandmark(e,t)}_computeLandmarkPinScale(){return ze((this.camDist-Ge)/4.2,.42,1.45)}_computeAdaptivePearlScale(){let e=(this.camera?.fov||42)*.5*gt,i=2*Math.max(.35,(this.camDist-Ge)*Math.tan(e))/Math.max(this._height,1),s=15+ze((24-this.camDist)/11,0,1)*4.5;return ze(s*i/.24,.14,1.35)}_projectWorldPoint(e){if(!this.camera)return{x:0,y:0,visible:!1};let t=this._tempVec.copy(e).normalize(),i=this._tempCamDir.copy(this.camera.position).sub(e).normalize(),n=t.dot(i)>.05,s=e.clone().project(this.camera),r=(s.x*.5+.5)*this._width,o=(-s.y*.5+.5)*this._height;return{x:r,y:o,visible:n&&s.z<=1}}pickLandmarkAtScreen(e,t,i=null){if(!this._activeLandmarks.length||!this.camera||!this.containerEl||!Number.isFinite(e)||!Number.isFinite(t))return null;let n=this.containerEl.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;let s=e-n.left,r=t-n.top,l=(i?.isTouch!==void 0?!!i.isTouch:this._lastPointerType==="touch")?o_:r_;this.camera.updateMatrixWorld();let c=this._currentLandmarkPinScale||this._computeLandmarkPinScale(),h=(this._detailOrbLiftBase||.238)*c,d=null,u=l;for(let p of this._activeLandmarks){let g=et(p.lat,p.lon,Xl),_=this._projectWorldPoint(g);if(!_.visible)continue;let m=et(p.lat,p.lon,Xl+h),f=this._projectWorldPoint(m),b=f.visible?g_(s,r,_.x,_.y,f.x,f.y):Math.hypot(s-_.x,r-_.y);b<=u&&(u=b,d=p)}return d}getEnclaveMicrostates(){return this.enclaveMicrostates}getMicrostateCalloutScreenPos(e){let t=typeof e=="string"?this.countryByIso.get(String(e).toUpperCase()):e;if(!t||!this.camera)return{x:0,y:0,ax:0,ay:0,ox:0,oy:0,isCallout:!1,visible:!1};let i=this.projectLatLon(t.lat,t.lon),n=!!(t.isEnclaveCallout||ql[t.iso2]);if(!i.visible)return{x:i.x,y:i.y,ax:i.x,ay:i.y,ox:0,oy:0,isCallout:n,visible:!1};if(!n)return{x:i.x,y:i.y,ax:i.x,ay:i.y,ox:0,oy:0,isCallout:!1,visible:!0};let s=ql[t.iso2]||l_;return{x:i.x+s[0],y:i.y+s[1],ax:i.x,ay:i.y,ox:s[0],oy:s[1],isCallout:!0,visible:!0}}getGlobeScreenBounds(){if(!this.camera)return{cx:this._width*.5,cy:this._height*.5,radiusPx:0};this.camera.updateMatrixWorld();let e=this._tempVec.set(0,0,0).project(this.camera),t=(e.x*.5+.5)*this._width,i=(-e.y*.5+.5)*this._height,n=(this.camera.fov||42)*.5*gt,s=Math.max(Ge+.5,this.camera.position.length()),r=Ge/s,l=r/Math.sqrt(Math.max(1e-4,1-r*r))/Math.tan(n)*(this._height*.5);return{cx:t,cy:i,radiusPx:l}}_pickEnclaveCalloutAtLocalPx(e,t,i){if(!this.enclaveMicrostates.length||!this.camera)return null;let n=null,s=i;for(let r of this.enclaveMicrostates){let o=this.getMicrostateCalloutScreenPos(r);if(!o.visible)continue;let l=Math.hypot(e-o.x,t-o.y);l<=s&&(s=l,n=r.iso2)}return n}_pickMicrostatePinAtLocalPx(e,t,i,n=1/0){if(!this.oceanMicrostates.length||!this.camera)return null;let s=null,r=i;for(let o of this.oceanMicrostates){if(o.area>n)continue;let l=et(o.lat,o.lon,hd),c=this._projectWorldPoint(l);if(!c.visible)continue;let h=Math.hypot(e-c.x,t-c.y);h<=r&&(r=h,s=o.iso2)}return s}pickAtScreen(e,t,i=null){if(!this.camera||!this.containerEl||!Number.isFinite(e)||!Number.isFinite(t))return null;let n=this.containerEl.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;let s=e-n.left,r=t-n.top,o=s/n.width*2-1,l=-(r/n.height)*2+1;if(o<-1.02||o>1.02||l<-1.02||l>1.02)return null;this.camera.updateMatrixWorld();let c=i?.isTouch!==void 0?!!i.isTouch:this._lastPointerType==="touch",h=c?a_:s_;if(this._activeLandmarks.length>0&&this._detailIso2&&this.camDist<22&&this.pickLandmarkAtScreen(e,t,{isTouch:c}))return this._detailIso2;let d=this._pickEnclaveCalloutAtLocalPx(s,r,h);if(d)return d;this.raycaster.setFromCamera({x:o,y:l},this.camera);let u=this._tempHitVec;if(!this.raycaster.ray.intersectSphere(this._mathPickSphere,u))return null;let{lat:p,lon:g}=Os(u);if(this.countryByIso.has("VA")&&nn(p,g,41.903,12.453)<=.022)return"VA";let _=this._pickPolygonAtLatLon(p,g);if(_)return _;if(this._pickDisputedAtLatLon(p,g))return null;let m=this._pickMicrostatePinAtLocalPx(s,r,h);if(m)return m;let f=null,b=.45,v=1/0;for(let y of this.countries){let A=nn(p,g,y.capitalLat,y.capitalLon);(A<b-.02||Math.abs(A-b)<=.02&&y.area<v)&&A<=.45&&(b=A,v=y.area,f=y.iso2)}return f||this._snapNearestCoastline(p,g,1.6)}_pickPolygonAtLatLon(e,t){let i=null,n=1/0;for(let s of this.geoList)for(let r of s.polygons)if(gd(e,t,r)){s.area<n&&(n=s.area,i=s.iso2);break}return i}_snapNearestCoastline(e,t,i=1.6){let n=null,s=i,r=1/0;for(let o of this.geoList){let l=!1;for(let c of o.polygons){if(e<c.minLat-i||e>c.maxLat+i||!c.isPolarCap&&c.lonSpan<340&&Math.abs(Ui(t,c.centerLon))>c.lonSpan*.5+i+1)continue;l=!0;let h=c.rings[0].pts,d=h.length,u=d>240?2:1;for(let p=0;p<d;p+=u){let g=h[p],_=h[(p+u)%d],m=m_(e,t,g[1],g[0],_[1],_[0]);(m<s-.025||Math.abs(m-s)<=.025&&o.area<r)&&m<=i&&(s=m,r=o.area,n=o.iso2)}}if(l){let c=this.countryByIso.get(o.iso2);if(c){let h=Math.min(nn(e,t,c.lat,c.lon),nn(e,t,c.capitalLat,c.capitalLon));(h<s-.025||Math.abs(h-s)<=.025&&o.area<r)&&h<=i&&(s=h,r=o.area,n=o.iso2)}}}return n}_pickDisputedAtLatLon(e,t){if(!this.disputedList.length)return null;for(let i of this.disputedList)for(let n of i.polygons)if(gd(e,t,n))return i;return null}pickDisputedAtScreen(e,t){if(!this.disputedList.length||!this.camera||!this.containerEl||!Number.isFinite(e)||!Number.isFinite(t))return null;let i=this.containerEl.getBoundingClientRect();if(i.width<=0||i.height<=0)return null;let n=(e-i.left)/i.width*2-1,s=-((t-i.top)/i.height)*2+1;if(n<-1.02||n>1.02||s<-1.02||s>1.02)return null;this.camera.updateMatrixWorld(),this.raycaster.setFromCamera({x:n,y:s},this.camera);let r=this._tempHitVec;if(!this.raycaster.ray.intersectSphere(this._mathPickSphere,r))return null;let{lat:o,lon:l}=Os(r);return this._pickDisputedAtLatLon(o,l)}_pickCountryAtLatLon(e,t){let i=this._pickPolygonAtLatLon(e,t);return i||(this._pickDisputedAtLatLon(e,t)?null:this._snapNearestCoastline(e,t,1.6))}isOceanAtLatLon(e,t){return this._pickPolygonAtLatLon(e,t)===null&&this._pickDisputedAtLatLon(e,t)===null}clearHover(){let e=this.hoveredIso2!==null,t=this.hoveredLandmark!==null,i=this.hoveredDisputed!==null;e&&(this.hoveredIso2=null,this._updateHoverVisual(null)),t&&(this.hoveredLandmark=null,this.onHoverLandmark?.(null,null,null)),i&&(this.hoveredDisputed=null),(e||t||i||this._hoverActive)&&(this._hoverActive=!1,this.renderer?.domElement&&(this.renderer.domElement.style.cursor=""),this.onHoverCountry?.(null,null,null))}hoverAtScreen(e,t){if(e==null||t==null)return this.clearHover(),null;let i=this.pickLandmarkAtScreen(e,t);i!==this.hoveredLandmark?(this.hoveredLandmark=i,this.onHoverLandmark?.(i,i?e:null,i?t:null)):i&&this.onHoverLandmark?.(i,e,t);let n=i&&this._detailIso2?this._detailIso2:this.pickAtScreen(e,t);n!==this.hoveredIso2&&(this.hoveredIso2=n,this._updateHoverVisual(n));let s=n&&this.countryByIso.get(n)||null;if(!s&&!i){let r=this.pickDisputedAtScreen(e,t);if(this.hoveredDisputed=r,r)return this._hoverActive=!0,this.renderer?.domElement&&(this.renderer.domElement.style.cursor=""),this.onHoverCountry?.({iso2:null,isDisputed:!0,name:r.name||"Western Sahara",status:r.status||"Non-Self-Governing / Disputed Territory"},e,t),null}else this.hoveredDisputed=null;return this._hoverActive=!!(s||i),this.renderer?.domElement&&(this.renderer.domElement.style.cursor=i||s?"pointer":""),this.onHoverCountry?.(s,e,t),s}selectCountry(e,{fly:t=!0,prevIso2:i=null}={}){let n=e?String(e).toUpperCase():null;if(!n||!this.countryByIso.has(n)){this.clearSelection();return}this.clearHover();let s=i?String(i).toUpperCase():this.selectedIso2;if(this._detailIso2&&this._detailIso2!==n&&this.clearCountryDetail(),this.selectedIso2=n,this._updateSelectVisual(n),s&&s!==n?this._spawnTravelArc(s,n):s||(this._clearGroup(this._travelArcGroup),this._travelArcState=null,this._travelArcMeta=null),t){let r=this.countryByIso.get(n),o=this._computeSmartFramingDist(n,r);this.flyToLatLon(r.lat,r.lon,o,{durationMs:1150})}}clearSelection(){this.selectedIso2=null,this._updateSelectVisual(null),this.clearCountryDetail(),this._clearGroup(this._travelArcGroup),this._travelArcState=null,this._travelArcMeta=null}_computeSmartFramingDist(e,t){let i=this.geoByIso.get(e),n=this._width/Math.max(this._height,1),s=n<1?1/Math.max(n,.78):1;if(t?.isMicrostate||t?.area&&t.area<4500)return 13.5;let r=null;if(i?.mainSpanDeg!=null&&Number.isFinite(i.mainSpanDeg))r=i.mainSpanDeg;else if(i?.primaryPoly){let l=i.primaryPoly,c=Math.max(.28,Math.cos(l.centerLat*gt));r=Math.max(l.latSpan,Math.min(72,l.lonSpan*c))}if(r!==null){let l=ze(13.4+r*.24,13.5,19.2);return n<1?ze(13.4+(l-13.4)*s,13.5,21.2):l}let o=t?.area||1e5;return ze(13.4+Math.log10(Math.max(100,o))*.85,13.5,19.2)}getDefaultDistance(){let e=this._width/Math.max(this._height,1);if(e<1){let t=(this.camera?.fov||42)*.5*gt,i=Math.tan(t)*Math.max(e,.55),n=Math.sin(Math.atan(i*.93)),s=Ge/Math.max(n,.22);return ze(Math.max(s,er/Math.max(e,.72)),er,An)}return er}flyToLatLon(e,t,i=19,{durationMs:n=1150}={}){this.clearHover();let s=ze(Number(e)||0,-82,82),r=Xt(Number(t)||0),o=ze(Number(i)||this.camDist,Tn,An),l=et(this.camLat,this.camLon,1).normalize(),c=et(s,r,1).normalize(),h=ze(l.dot(c),-1,1),d=Math.acos(h),u=null;d>Math.PI-.01&&(u=new U(0,1,0).cross(l),u.lengthSq()<1e-4&&u.set(1,0,0).cross(l),u.normalize()),this.velLat=0,this.velLon=0,this._dragSamples.length=0,this._flyAnim={startVec:l,endVec:c,omega:d,fallbackAxis:u,startDist:this.camDist,targetDist:o,targetLat:s,targetLon:r,startMs:performance.now(),durationMs:Math.max(180,n)}}flyToCountry(e,t={}){let i=String(e||"").toUpperCase(),n=this.countryByIso.get(i);if(!n)return;let s=t.distance??t.targetDist??this._computeSmartFramingDist(i,n);this.flyToLatLon(n.lat,n.lon,s,{durationMs:t.durationMs??1150})}flyTo(e,t,i={}){let n=typeof i=="number"?i:i.distance??i.targetDist??19,s=typeof i=="object"?i.durationMs??1150:1150;this.flyToLatLon(e,t,n,{durationMs:s})}focusLatLonImmediate(e,t,i=22){if(this.clearHover(),this._flyAnim=null,this.velLat=0,this.velLon=0,this._dragSamples.length=0,this.camLat=ze(Number(e)||0,-82,82),this.camLon=Xt(Number(t)||0),this.camDist=ze(Number(i)||22,Tn,An),this._viewOffsetX=this._targetViewOffsetX,this._viewOffsetY=this._targetViewOffsetY,this._applyViewOffset(),this._applyCameraTransform(),this._earthUniforms){let n=ze((18.5-this.camDist)/5.699999999999999,0,1);this._earthUniforms.uCloseDetail.value=n*n*(3-2*n)}this.renderer&&this.scene&&this.camera&&(this._updateSunUniforms(1),this.renderer.render(this.scene,this.camera),this._notifyFrameListeners())}projectLatLon(e,t,i=Ge){if(!this.camera)return{x:0,y:0,visible:!1};let n=et(e,t,i),s=this._tempVec.copy(n).normalize(),r=this._tempCamDir.copy(this.camera.position).sub(n).normalize(),o=s.dot(r)>.05,l=n.project(this.camera),c=(l.x*.5+.5)*this._width,h=(-l.y*.5+.5)*this._height;return{x:c,y:h,visible:o&&l.z<=1}}setViewportOffset(e,t){this._targetViewOffsetX=Number.isFinite(e)?e:0,this._targetViewOffsetY=Number.isFinite(t)?t:0}_applyViewOffset(){this.camera&&(Math.abs(this._viewOffsetX)<.2&&Math.abs(this._viewOffsetY)<.2?this.camera.clearViewOffset():this.camera.setViewOffset(this._width,this._height,this._viewOffsetX,this._viewOffsetY,this._width,this._height))}_applyCameraTransform(){if(!this.camera)return;let e=et(this.camLat,this.camLon,this.camDist);this.camera.position.copy(e),this.camera.up.copy(Yl),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld(!0)}_commitReleaseFlingVelocity(e){if(this._dragSamples.length===0){this.velLon=0,this.velLat=0,this._flingCommitted=!1;return}let t=this._dragSamples[this._dragSamples.length-1],i=Math.max(0,e-t.t);if(i>n_){this.velLon=0,this.velLat=0,this._flingCommitted=!1;return}let n=e-$l,s=[];for(let u=0;u<this._dragSamples.length;u++)this._dragSamples[u].t>=n&&s.push(this._dragSamples[u]);if(s.length===0){this.velLon=0,this.velLat=0,this._flingCommitted=!1;return}let r=0,o=0;for(let u=0;u<s.length;u++)r+=s[u].dLon,o+=s[u].dLat;let l=0;if(s.length>=2){let u=s[s.length-1].t-s[0].t,p=u/(s.length-1),g=s[0].prevT!=null?Math.max(0,s[0].t-s[0].prevT):p,_=ze(g,0,Math.max(p,18));l=(u+_+i)/1e3}else l=((s[0].prevT!=null?ze(s[0].t-s[0].prevT,0,40):16)+i)/1e3;if(l<.008){this.velLon=0,this.velLat=0,this._flingCommitted=!1;return}let c=r/l,h=o/l,d=Math.hypot(c,h);if(d>tr){let u=tr/d;c*=u,h*=u}this.velLon=c,this.velLat=h,this._flingCommitted=Math.abs(c)>.02||Math.abs(h)>.02}_stepInertia(e){if(!Number.isFinite(e)||e<=0||this._activePointerIds.size>0||this._arcballActive||this._flyAnim)return!1;if(Math.abs(this.velLon)<=.02&&Math.abs(this.velLat)<=.02)return this.velLon=0,this.velLat=0,this._flingCommitted=!1,!1;this.camLon=Xt(this.camLon+this.velLon*e),this.camLat=ze(this.camLat+this.velLat*e,-82,82);let t=Math.pow(.018,e);return this.velLon*=t,this.velLat*=t,Math.abs(this.velLon)<.02&&(this.velLon=0),Math.abs(this.velLat)<.02&&(this.velLat=0),this.velLon===0&&this.velLat===0&&(this._flingCommitted=!1),!0}_raycastSphereLatLon(e,t,i=.14){if(!this.camera||!this.containerEl||!Number.isFinite(e)||!Number.isFinite(t))return null;let n=this.containerEl.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;let s=(e-n.left)/n.width*2-1,r=-((t-n.top)/n.height)*2+1;if(s<-1.05||s>1.05||r<-1.05||r>1.05)return null;this.camera.updateMatrixWorld(),this.raycaster.setFromCamera({x:s,y:r},this.camera);let o=this._tempHitVec;if(!this.raycaster.ray.intersectSphere(this._mathPickSphere,o))return null;let l=this._tempVec.copy(o).normalize(),c=this._tempCamDir.copy(this.camera.position).sub(o).normalize();return l.dot(c)<i?null:Os(o)}_solveArcballToClientPos(e,t,i){if(!i)return{matched:!1,dLat:0,dLon:0};let n=this.camLat,s=this.camLon,r=!1;for(let o=0;o<3;o++){let l=this._raycastSphereLatLon(e,t,.14);if(!l)break;r=!0;let c=ze(i.lat-l.lat,-20,20),h=ze(Ui(i.lon,l.lon),-25,25);if(this.camLat=ze(this.camLat+c,-82,82),this.camLon=Xt(this.camLon+h),this._applyCameraTransform(),Math.abs(c)<1e-4&&Math.abs(h)<1e-4)break}return{matched:r,dLat:this.camLat-n,dLon:Ui(this.camLon,s)}}_recordDragVelocitySample(e,t,i){let n=this._lastSampleMs>0?this._lastSampleMs:i;this._lastDragMs=i,this._lastSampleMs=i,this._dragSamples.length>0&&i-this._dragSamples[this._dragSamples.length-1].t>$l&&(this._dragSamples.length=0),this._dragSamples.push({t:i,prevT:n,dLon:e,dLat:t});let s=i-$l;for(;this._dragSamples.length>1&&this._dragSamples[0].t<s;)this._dragSamples.shift()}beginDrag(e,t){!Number.isFinite(e)||!Number.isFinite(t)||(this._flyAnim=null,this.clearHover(),this.velLat=0,this.velLon=0,this._flingCommitted=!1,this._dragSamples.length=0,this._didDragInGesture=!1,this._arcballActive=!0,this._usedArcballInGesture=!0,this._lastSampleMs=performance.now(),this._lastDragClientX=e,this._lastDragClientY=t,this._grabLatLon=this._raycastSphereLatLon(e,t,.14))}dragTo(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return;if(this._flyAnim=null,this.clearHover(),!this._arcballActive){this.beginDrag(e,t);return}let i=Number.isFinite(this._lastDragClientX)?e-this._lastDragClientX:0,n=Number.isFinite(this._lastDragClientY)?t-this._lastDragClientY:0;this._lastDragClientX=e,this._lastDragClientY=t;let s=0,r=0,o=!1;if(this._grabLatLon){let c=this._solveArcballToClientPos(e,t,this._grabLatLon);c.matched?(s=c.dLon,r=c.dLat,o=!0):this._grabLatLon=null}if(!o){let c=(this.camera?.fov||42)*.5*gt,h=Math.max(.5,(this.camDist-Ge)*Math.tan(c)),d=Math.max(this._height,1)*.5*(Ge/h),u=Hs/Math.max(d,60),p=Math.max(.45,Math.cos(this.camLat*gt));s=-i*u/p,r=n*u,this.camLon=Xt(this.camLon+s),this.camLat=ze(this.camLat+r,-82,82),this._applyCameraTransform();let g=this._raycastSphereLatLon(e,t,.16);g&&(this._grabLatLon=g)}let l=performance.now();this._recordDragVelocitySample(s,r,l),this._didDragInGesture=!0,this._usedArcballInGesture=!0,this.velLon=0,this.velLat=0}endDrag(){let e=this._arcballActive&&this._didDragInGesture&&!this._wasMultiTouch;this._arcballActive=!1,this._grabLatLon=null,this._lastDragClientX=null,this._lastDragClientY=null,this._didDragInGesture=!1,e?this._commitReleaseFlingVelocity(performance.now()):(this.velLon=0,this.velLat=0,this._flingCommitted=!1),this._dragSamples.length=0}applyDragDelta(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return;this._flyAnim=null,this.clearHover();let i=performance.now();if(this._activePointerIds.size===1&&!this._wasMultiTouch&&!this._arcballActive&&Number.isFinite(this._livePointerX)&&Number.isFinite(this._livePointerY)&&this._passiveGrabLatLon){let d=this._solveArcballToClientPos(this._livePointerX,this._livePointerY,this._passiveGrabLatLon);if(d.matched){this._recordDragVelocitySample(d.dLon,d.dLat,i),this._didDragInGesture=!0,this.velLon=0,this.velLat=0;return}this._passiveGrabLatLon=null}let n=(this.camera?.fov||42)*.5*gt,s=Math.max(.5,(this.camDist-Ge)*Math.tan(n)),r=Math.max(this._height,1)*.5*(Ge/s),o=Hs/Math.max(r,60),l=Math.max(.45,Math.cos(this.camLat*gt)),c=-e*o/l,h=t*o;if(this.camLon=Xt(this.camLon+c),this.camLat=ze(this.camLat+h,-82,82),this._applyCameraTransform(),this._activePointerIds.size===1&&!this._wasMultiTouch&&!this._arcballActive&&!this._passiveGrabLatLon&&Number.isFinite(this._livePointerX)&&Number.isFinite(this._livePointerY)&&(this._passiveGrabLatLon=this._raycastSphereLatLon(this._livePointerX,this._livePointerY,.16)),this._recordDragVelocitySample(c,h,i),this._activePointerIds.size>0)this._didDragInGesture=!0,this.velLon=0,this.velLat=0;else if(this._dragSamples.length>=2)this._commitReleaseFlingVelocity(i);else{let d=c*3.5,u=h*3.5,p=Math.hypot(d,u);if(p>tr){let g=tr/p;d*=g,u*=g}this.velLon=d,this.velLat=u}}applyPinchScale(e){if(!Number.isFinite(e)||e<=0)return;this._flyAnim=null,this._arcballActive=!1,this._grabLatLon=null,this._passiveGrabLatLon=null,this.clearHover();let i=Math.max(.25,this.camDist-Ge)*Math.pow(e,.88);this.camDist=ze(Ge+i,Tn,An),this._applyCameraTransform()}applyWheelDelta(e){if(!Number.isFinite(e)||e===0)return;this._flyAnim=null,this.clearHover();let t=ze(e,-180,180),i=Math.exp(t*.00145);this.camDist=ze(this.camDist*i,Tn,An)}zoomBy(e){if(!Number.isFinite(e)||e<=0)return;let t=ze(this.camDist*e,Tn,An);this.flyToLatLon(this.camLat,this.camLon,t,{durationMs:360})}resetNorth(){this.flyToLatLon(sd,ad,this.getDefaultDistance(),{durationMs:900})}setLens(e){let t=sr[e]?e:"satellite";this.lens=t,t==="satellite"?this._lensOpacityTarget=0:(this._redrawLensCanvas(t),this._lensOpacityTarget=1),this._bordersMesh?.material&&(t==="satellite"?(this._bordersMesh.material.color.setHex(15920089),this._bordersMesh.material.opacity=.52,this._bordersCasingMesh?.material&&(this._bordersCasingMesh.material.color.setHex(791588),this._bordersCasingMesh.material.opacity=.48,this._bordersCasingMesh.visible=!0)):t==="timezones"?(this._bordersMesh.material.color.setHex(14870768),this._bordersMesh.material.opacity=.48,this._bordersCasingMesh?.material&&(this._bordersCasingMesh.material.color.setHex(791588),this._bordersCasingMesh.material.opacity=.34,this._bordersCasingMesh.visible=!0)):(this._bordersMesh.material.color.setHex(988970),this._bordersMesh.material.opacity=.56,this._bordersCasingMesh?.material&&(this._bordersCasingMesh.visible=!1))),this._disputedBordersMesh?.material&&(t==="satellite"?(this._disputedBordersMesh.material.color.setHex(14410734),this._disputedBordersMesh.material.opacity=.62,this._disputedBordersCasingMesh?.material&&(this._disputedBordersCasingMesh.material.opacity=.4,this._disputedBordersCasingMesh.visible=!0)):t==="timezones"?(this._disputedBordersMesh.material.color.setHex(13358561),this._disputedBordersMesh.material.opacity=.58,this._disputedBordersCasingMesh?.material&&(this._disputedBordersCasingMesh.material.opacity=.3,this._disputedBordersCasingMesh.visible=!0)):(this._disputedBordersMesh.material.color.setHex(1976635),this._disputedBordersMesh.material.opacity=.66,this._disputedBordersCasingMesh?.material&&(this._disputedBordersCasingMesh.visible=!1)))}_getDisputedHatchPattern(e){if(this._disputedHatchPattern)return this._disputedHatchPattern;if(typeof document>"u"||!e?.createPattern)return"#8c96a6";let t=document.createElement("canvas");t.width=16,t.height=16;let i=t.getContext("2d");if(!i)return"#8c96a6";i.fillStyle="#8c96a6",i.fillRect(0,0,16,16),i.strokeStyle="rgba(236, 241, 248, 0.36)",i.lineWidth=2.4,i.beginPath();for(let n=-16;n<=32;n+=8)i.moveTo(n,16),i.lineTo(n+16,0);i.stroke(),i.strokeStyle="rgba(34, 45, 64, 0.24)",i.lineWidth=1.8,i.beginPath();for(let n=-12;n<=36;n+=8)i.moveTo(n,16),i.lineTo(n+16,0);return i.stroke(),this._disputedHatchPattern=e.createPattern(t,"repeat")||"#8c96a6",this._disputedHatchPattern}_drawDisputedTerritoriesOnLensCanvas(e,t,i){if(!this.disputedList.length)return;let n=this._getDisputedHatchPattern(e);for(let s of this.disputedList)for(let r of s.polygons)ir(e,r,t,i,n,"rgba(30, 41, 59, 0.42)",.9)}_redrawLensCanvas(e){if(!this._lensCtx||!this._lensTexture)return;let t=this._lensCtx,i=this._lensCanvas.width,n=this._lensCanvas.height;if(t.clearRect(0,0,i,n),e==="timezones"){this._drawTimeZoneLens(t,i,n),this._lensTexture.needsUpdate=!0;return}for(let s of this.geoList){let r=this.countryByIso.get(s.iso2),o=this._getCountryLensColor(r,s.iso2,e);for(let l of s.polygons)ir(t,l,i,n,o,"rgba(10, 18, 34, 0.24)",.75)}this._drawDisputedTerritoriesOnLensCanvas(t,i,n),this._lensTexture.needsUpdate=!0}_getCountryLensColor(e,t,i){if(i==="political"){let n=e?e.colorIndex%ls.length:ud(t)%ls.length;return ls[n]}return i==="biomes"?v_(e?.biome):i==="languages"?__(e?.languageFamily):i==="music"?b_(e?.musicRegion):ls[0]}_drawTimeZoneLens(e,t,i){let n=t/24,s=n*.5;for(let r=-12;r<=12;r++){let c=(r*15+180)/360*t-s,h=Math.abs(r)%2===0?"rgba(36, 72, 124, 0.24)":"rgba(22, 46, 86, 0.16)";e.fillStyle=h,e.fillRect(c,0,n,i),e.strokeStyle=r===0?"rgba(229, 184, 105, 0.56)":r===-12||r===12?"rgba(186, 214, 245, 0.44)":"rgba(203, 224, 248, 0.18)",e.lineWidth=r===0?1.6:.85,e.beginPath(),e.moveTo(c,0),e.lineTo(c,i),e.stroke()}e.save(),e.strokeStyle="rgba(248, 250, 252, 0.22)",e.setLineDash([6,8]),e.lineWidth=1.1,e.beginPath(),e.moveTo(0,i*.5),e.lineTo(t,i*.5),e.stroke(),e.restore();for(let r of this.geoList){let o=this.countryByIso.get(r.iso2),l=Number(o?.utcOffset),c=Number.isFinite(l)?l:Math.round((o?.lon||0)/15),h=Math.round(c),d=Math.abs(c-h)>.12,u=y_(c),p=d?"rgba(254, 243, 199, 0.56)":"rgba(10, 18, 34, 0.30)",g=d?1.15:.75;for(let _ of r.polygons)ir(e,_,t,i,u,p,g)}this._drawDisputedTerritoriesOnLensCanvas(e,t,i)}setSunMode(e){let t=String(e||"daylight").toLowerCase(),i="daylight";t==="realtime"||t==="live"||t==="terminator"?i="realtime":t==="night"?i="night":(t==="daylight"||t==="day")&&(i="daylight"),this.sunMode=i,this._daylightBoostTarget=i==="daylight"?1:0,this._recomputeTargetSunDir()}_recomputeTargetSunDir(){if(this.sunMode==="daylight"){let e=Xt(this.camLon+34),t=ze(this.camLat*.55+22,-45,58);this._sunDirTarget.copy(et(t,e,1)).normalize()}else if(this.sunMode==="night"){let e=Xt(this.camLon+148),t=ze(-this.camLat*.4,-35,35);this._sunDirTarget.copy(et(t,e,1)).normalize()}else this._sunDirTarget.copy(Wl(new Date,"realtime",0))}setFogOfWar(e,t=null){this.fogOfWar=!!e,this._fogStrengthTarget=this.fogOfWar?1:0,t?this.updateVisitedSet(t):this.fogOfWar&&this._redrawFogCanvas()}updateVisitedSet(e){if(this.visitedSet=new Set,e)for(let t of e)t&&this.visitedSet.add(String(t).toUpperCase());this._redrawFogCanvas()}_redrawFogCanvas(){if(!this._fogCtx||!this._fogTexture)return;let e=this._fogCtx,t=this._fogCanvas.width,i=this._fogCanvas.height;e.fillStyle="#000000",e.fillRect(0,0,t,i),e.save(),e.shadowColor="#ffffff",e.shadowBlur=5;for(let n of this.visitedSet){let s=this.geoByIso.get(n);if(s)for(let o of s.polygons)ir(e,o,t,i,"#ffffff","#ffffff",1.2);let r=this.countryByIso.get(n);if(r&&(r.isMicrostate||!s)){let o=(r.lon+180)/360*t,l=(90-r.lat)/180*i,c=e.createRadialGradient(o,l,1,o,l,8);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.beginPath(),e.arc(o,l,8,0,Math.PI*2),e.fill()}}e.restore(),this._fogTexture.needsUpdate=!0}setBorderHopPath(e){if(this._clearGroup(this._borderHopGroup),!Array.isArray(e)||e.length===0)return;let t=e.map(i=>this.countryByIso.get(String(i).toUpperCase())).filter(Boolean);if(t.length!==0){for(let i=0;i<t.length;i++){let n=t[i],s=i===0||i===t.length-1,r=new qt(s?.11:.075,14,10),o=new bt({color:s?16707722:16498468,transparent:!0,opacity:.96}),l=new Qe(r,o);l.position.copy(et(n.lat,n.lon,Ge+.065)),this._borderHopGroup.add(l);let c=this._createSurfaceRing(n.lat,n.lon,s?.16:.11,s?.22:.15,16639626,.85,Ge+.055);this._borderHopGroup.add(c)}for(let i=0;i<t.length-1;i++){let n=t[i],s=t[i+1],r=nn(n.lat,n.lon,s.lat,s.lon)*gt,o=ze(.18+r*.72,.18,1.35),{geo:l}=this._buildGeodesicArcGeometry(n.lat,n.lon,s.lat,s.lon,o,44,"#f59e0b","#fef08a"),c=new $t({vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1});this._borderHopGroup.add(new ss(l,c))}}}setConstellationArcs(e){if(this._clearGroup(this._constellationGroup),!Array.isArray(e)||e.length===0)return;let t=e.map(i=>this.countryByIso.get(String(i).toUpperCase())).filter(Boolean);if(t.length!==0){for(let i of t){let n=new qt(.088,14,10),s=new bt({color:8246268,transparent:!0,opacity:.96}),r=new Qe(n,s);r.position.copy(et(i.lat,i.lon,Ge+.07)),this._constellationGroup.add(r);let o=this._createSurfaceRing(i.lat,i.lon,.13,.19,3718648,.82,Ge+.055);this._constellationGroup.add(o)}for(let i=0;i<t.length-1;i++){let n=t[i],s=t[i+1],r=nn(n.lat,n.lon,s.lat,s.lon)*gt,o=ze(.22+r*.58,.22,1.65),{geo:l}=this._buildGeodesicArcGeometry(n.lat,n.lon,s.lat,s.lon,o,56,"#38bdf8","#fbbf24"),c=new $t({vertexColors:!0,transparent:!0,opacity:.88,depthWrite:!1});this._constellationGroup.add(new ss(l,c))}}}clearQuestArcs(){this._clearGroup(this._borderHopGroup),this._clearGroup(this._constellationGroup)}setRadioSpinEnabled(e){this.radioSpinEnabled=!!e,this.radioSpinEnabled?(this.clearHover(),this._lastReticleCheckMs=0,this._sampleReticleCountry(performance.now())):this._lastReticleIso2=null}_sampleReticleCountry(e){if(!this.radioSpinEnabled||!this.containerEl||e-this._lastReticleCheckMs<180)return;this._lastReticleCheckMs=e;let t=this.containerEl.getBoundingClientRect(),i=t.left+t.width*.5-this._viewOffsetX*.5,n=t.top+t.height*.5-this._viewOffsetY*.5,s=this.pickAtScreen(i,n);if(s!==this._lastReticleIso2){this._lastReticleIso2=s;let r=s&&this.countryByIso.get(s)||null;this.onReticleCountry?.(r)}}getCameraState(){return{lat:Math.round(this.camLat*1e3)/1e3,lon:Math.round(this.camLon*1e3)/1e3,distance:Math.round(this.camDist*1e3)/1e3,lens:this.lens,sunMode:this.sunMode,fogOfWar:this.fogOfWar,fps:this.fps}}addFrameListener(e){typeof e=="function"&&this._frameListeners.add(e)}removeFrameListener(e){this._frameListeners.delete(e)}_notifyFrameListeners(){this._frameCount+=1;for(let e of this._frameListeners)try{e(this._frameCount)}catch{}}_scheduleNextFrame(){this._disposed||(this._rafId=requestAnimationFrame(e=>{this._disposed||(this._renderFrame(e),this._scheduleNextFrame())}))}_updateSunUniforms(e){this._recomputeTargetSunDir(),e>=1?(this._sunDirCurrent.copy(this._sunDirTarget),this._daylightBoostCurrent=this._daylightBoostTarget):(this._sunDirCurrent.lerp(this._sunDirTarget,e).normalize(),this._daylightBoostCurrent+=(this._daylightBoostTarget-this._daylightBoostCurrent)*e),this._earthUniforms&&(this._earthUniforms.uSunDir.value.copy(this._sunDirCurrent),this._earthUniforms.uDaylightBoost.value=this._daylightBoostCurrent),this._atmoUniforms&&(this._atmoUniforms.uSunDir.value.copy(this._sunDirCurrent),this._atmoUniforms.uDaylightBoost.value=this._daylightBoostCurrent),this._cloudUniforms&&(this._cloudUniforms.uSunDir.value.copy(this._sunDirCurrent),this._cloudUniforms.uDaylightBoost.value=this._daylightBoostCurrent)}_renderFrame(e){let t=Math.min(.05,Math.max(.001,(e-this._lastFrameMs)/1e3));this._lastFrameMs=e,this._elapsedSec+=t,this._fpsAccum+=t,this._fpsFrames+=1,this._fpsAccum>=.5&&(this.fps=Math.round(this._fpsFrames/this._fpsAccum),this._fpsAccum=0,this._fpsFrames=0);let i=!1;if(this._flyAnim){let r=this._flyAnim,o=ze((e-r.startMs)/r.durationMs,0,1),l=pd(o),c=this._tempVec;if(r.omega<1e-4)c.copy(r.endVec);else if(r.fallbackAxis)c.copy(r.startVec).applyAxisAngle(r.fallbackAxis,r.omega*l).normalize();else{let p=Math.sin(r.omega),g=Math.sin((1-l)*r.omega)/p,_=Math.sin(l*r.omega)/p;c.set(r.startVec.x*g+r.endVec.x*_,r.startVec.y*g+r.endVec.y*_,r.startVec.z*g+r.endVec.z*_).normalize()}let h=Os(c);this.camLat=ze(h.lat,-82,82),this.camLon=Xt(h.lon);let d=r.startDist+(r.targetDist-r.startDist)*l,u=Math.min(8.5,r.omega*3.8)*Math.sin(o*Math.PI);this.camDist=ze(d+u,Tn,An+4),i=!0,o>=1&&(this.camLat=r.targetLat,this.camLon=r.targetLon,this.camDist=r.targetDist,this._flyAnim=null)}else this._activePointerIds.size===0&&!this._arcballActive&&(this._flingCommitted||e-this._lastDragMs>=20)&&(Math.abs(this.velLon)>.02||Math.abs(this.velLat)>.02)&&(i=this._stepInertia(t)||i);let n=1-Math.exp(-10*t);Math.abs(this._targetViewOffsetX-this._viewOffsetX)>.25||Math.abs(this._targetViewOffsetY-this._viewOffsetY)>.25?(this._viewOffsetX+=(this._targetViewOffsetX-this._viewOffsetX)*n,this._viewOffsetY+=(this._targetViewOffsetY-this._viewOffsetY)*n,this._applyViewOffset(),i=!0):(this._viewOffsetX!==this._targetViewOffsetX||this._viewOffsetY!==this._targetViewOffsetY)&&(this._viewOffsetX=this._targetViewOffsetX,this._viewOffsetY=this._targetViewOffsetY,this._applyViewOffset(),i=!0),i&&this.clearHover(),this._applyCameraTransform();let s=1-Math.exp(-6.5*t);if(this._hasTexturesCurrent+=(this._hasTexturesTarget-this._hasTexturesCurrent)*s,this._hasCloudsCurrent+=(this._hasCloudsTarget-this._hasCloudsCurrent)*s,this._lensOpacityCurrent+=(this._lensOpacityTarget-this._lensOpacityCurrent)*s,this._fogStrengthCurrent+=(this._fogStrengthTarget-this._fogStrengthCurrent)*s,this._earthUniforms){this._earthUniforms.uHasTextures.value=this._hasTexturesCurrent,this._earthUniforms.uLensOpacity.value=this._lensOpacityCurrent,this._earthUniforms.uFogStrength.value=this._fogStrengthCurrent;let r=ze((18.5-this.camDist)/(18.5-12.8),0,1);this._earthUniforms.uCloseDetail.value=r*r*(3-2*r)}if(this._cloudUniforms){this._cloudUniforms.uTime.value=this._elapsedSec,this._cloudUniforms.uHasClouds.value=this._hasCloudsCurrent;let r=ze((this.camDist-13)/(15.5-13),0,1),o=r*r*(3-2*r),l=.34*(1-this._lensOpacityCurrent)+.1*this._lensOpacityCurrent;this._cloudUniforms.uOpacity.value=l*(1-this._fogStrengthCurrent*.45)*o}if(this._starUniforms&&(this._starUniforms.uTime.value=this._elapsedSec),this._currentPearlScale=this._computeAdaptivePearlScale(),this._pearlUniforms&&(this._pearlUniforms.uTime.value=this._elapsedSec,this._pearlUniforms.uPinScale.value=this._currentPearlScale),this._hoverGroup)for(let r of this._hoverGroup.children)r.userData?.adaptiveRing&&r.scale.setScalar(this._currentPearlScale);if(this._selectGroup)for(let r of this._selectGroup.children)r.userData?.adaptiveRing&&r.scale.setScalar(this._currentPearlScale);if(this._admin1LinesMesh?.material){let r=ze((e-this._admin1FadeStartMs)/350,0,1),o=1-Math.pow(1-r,3),l=ze((23.5-this.camDist)/3.5,.25,1);this._admin1LinesMesh.material.opacity=.48*o*l}if(this._landmarkPinItems.length>0){let r=this._computeLandmarkPinScale();this._currentLandmarkPinScale=r;let o=ze((e-this._admin1FadeStartMs)/380,0,1),l=1-Math.pow(1-o,3),c=1-Math.exp(-12*t);for(let h of this._landmarkPinItems){let d=this.selectedLandmark!==null&&(h.landmark===this.selectedLandmark||h.landmark.id&&h.landmark.id===this.selectedLandmark.id),u=this.hoveredLandmark!==null&&(h.landmark===this.hoveredLandmark||h.landmark.id&&h.landmark.id===this.hoveredLandmark.id),p=d?1.32:u?1.2:1;h.currentBoost+=(p-h.currentBoost)*c,h.group.scale.setScalar(r*h.currentBoost*(.4+.6*l)),h.stemMat.opacity=(d?.92:.72)*l,h.orbMat.opacity=.96*l,h.coreMat.opacity=.95*l;let g=this._detailIsCompact?.24:.32;h.haloMat.opacity=(d?.48:u?.4:g)*l;let _=(this._elapsedSec*.58+h.phaseOffset)%1,m=this._detailIsCompact?.68+_*1.05:.72+_*1.45;if(h.ringMesh.scale.set(m,m,m),h.ringMat.opacity=(1-_)*(this._detailIsCompact?.62:.76)*l,h.selectedRingMesh.visible=d,d){let f=this._elapsedSec*.82%1,b=.85+f*1.35;h.selectedRingMesh.scale.set(b,b,b),h.selRingMat.opacity=(1-f*.85)*.96*l}}}if(this._updateSunUniforms(1-Math.exp(-4.5*t)),this._beaconGroup&&this._beaconGroup.visible){let r=ze((this.camDist-Ge)/11.5,.42,1.35);this._beaconGroup.scale.setScalar(r),this._spireUniforms&&(this._spireUniforms.uTime.value=this._elapsedSec);for(let o of this._beaconRings){let l=(this._elapsedSec*.65+o.phaseOffset)%1,c=.55+l*2.15;o.mesh.scale.set(c,c,c),o.mesh.material.opacity=(1-l)*.85}}if(this._travelArcState){let r=this._travelArcState,o=ze((e-r.startMs)/r.durationMs,0,1),l=pd(o),c=Math.max(1,Math.round(l*r.tubularSegments)),h=c*r.indicesPerSeg;r.casingGeo.setDrawRange(0,h),r.coreGeo.setDrawRange(0,h);let u=Math.min(r.count-1,c)*3;r.comet.position.set(r.positions[u],r.positions[u+1],r.positions[u+2]);let p;if(this.camDist<=15.6)p=0;else if(this.camDist<17.2){let m=ze((this.camDist-15.6)/1.5999999999999996,0,1);p=m*m*(3-2*m)}else p=1;let g=p>.005;r.casingMat.opacity=.45*p,r.coreMat.opacity=.88*p,r.casingMesh.visible=g,r.coreMesh.visible=g;let _=o<.85?.95:(1-(o-.85)/.15)*.95;r.cometMat.opacity=_*p,r.comet.visible=o<1&&p>.01}this.radioSpinEnabled&&this._sampleReticleCountry(e),this.renderer&&this.scene&&this.camera&&this.renderer.render(this.scene,this.camera),this._notifyFrameListeners(),i&&this.onCameraChange&&this.onCameraChange(this.getCameraState())}resize(){if(this._disposed||!this.renderer||!this.camera)return;let e=this.containerEl?.getBoundingClientRect?.(),t=Math.max(1,Math.round(e?.width||window.innerWidth||1280)),i=Math.max(1,Math.round(e?.height||window.innerHeight||800));if(t===this._width&&i===this._height)return;let n=this.getDefaultDistance();this._width=t,this._height=i;let s=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(s),this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this._applyViewOffset(),this.camera.updateProjectionMatrix(),!this.selectedIso2&&!this._flyAnim&&Math.abs(this.camDist-n)<1.5&&(this.camDist=this.getDefaultDistance(),this._applyCameraTransform()),this._starUniforms&&(this._starUniforms.uPixelRatio.value=s)}dispose(){if(!this._disposed){this._disposed=!0,this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._onWindowResize&&(window.removeEventListener("resize",this._onWindowResize),this._onWindowResize=null),this._onCanvasPointerDown&&this.renderer?.domElement&&(this.renderer.domElement.removeEventListener("pointerdown",this._onCanvasPointerDown),this._onCanvasPointerDown=null),this._onCanvasPointerMove&&this.renderer?.domElement&&(this.renderer.domElement.removeEventListener("pointermove",this._onCanvasPointerMove),this._onCanvasPointerMove=null),this._onWindowPointerUp&&(window.removeEventListener("pointerup",this._onWindowPointerUp),this._onWindowPointerUp=null),this._onWindowPointerCancel&&(window.removeEventListener("pointercancel",this._onWindowPointerCancel),this._onWindowPointerCancel=null),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null),this._frameListeners.clear(),this.clearCountryDetail();for(let e of this._countryBorderGeoCache.values())e.dispose();this._countryBorderGeoCache.clear(),this.scene&&(this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}),this.scene.clear());for(let e of this._placeholderTextures)e.dispose();for(let e of this._loadedTextures)e.dispose();if(this._placeholderTextures=[],this._loadedTextures=[],this._day2kTexture=null,this._lensTexture?.dispose(),this._fogTexture?.dispose(),this.renderer){this.renderer.dispose();let e=this.renderer.domElement;e&&e.parentNode&&e.parentNode.removeChild(e),this.renderer=null}}}};var R_=[{id:"pacific_w",name:"PACIFIC OCEAN",lat:12,lon:-148},{id:"pacific_s",name:"SOUTH PACIFIC",lat:-28,lon:-124},{id:"atlantic",name:"ATLANTIC OCEAN",lat:20,lon:-39},{id:"indian",name:"INDIAN OCEAN",lat:-19,lon:78},{id:"arctic",name:"ARCTIC OCEAN",lat:80,lon:15},{id:"southern",name:"SOUTHERN OCEAN",lat:-62,lon:22}],L_=[{id:"na",name:"NORTH AMERICA",lat:46,lon:-101},{id:"sa",name:"SOUTH AMERICA",lat:-14,lon:-58},{id:"eu",name:"EUROPE",lat:52,lon:17},{id:"af",name:"AFRICA",lat:7,lon:21},{id:"as",name:"ASIA",lat:46,lon:91},{id:"oc",name:"OCEANIA",lat:-25,lon:134}],bd=new Set(["JP","GB","IS","NZ","PH","ID","CU","GR","IT","ES","FR","DE","EG","IN","CN","BR","US","CA","AU","RU","ZA","MX","PE","AR","TR","KR","TH","VN","KE","MA","NO","SE","FI","CH","SG","MV","MT","FJ","IE","PT","NL","NP","BT","LK","MG","ET","NG","CO","CL","CL","JM","CR","JO","IR","SA","AE","UA","PL"]),Bi='-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", sans-serif',I_='Georgia, "Iowan Old Style", "Palatino Linotype", "Times New Roman", serif',xd={natural:{icon:"\u{1F3D4}\uFE0F",border:"#34d399",rgb:"52, 211, 153"},heritage:{icon:"\u{1F3DB}\uFE0F",border:"#f5be58",rgb:"245, 190, 88"},city:{icon:"\u{1F3D9}\uFE0F",border:"#38bdf8",rgb:"56, 189, 248"},culture:{icon:"\u{1F3B5}",border:"#fb7185",rgb:"251, 113, 133"},wildlife:{icon:"\u{1F981}",border:"#fb923c",rgb:"251, 146, 60"}};function si(a,e,t){return a<e?e:a>t?t:a}function Ft(a,e,t){let i=si((t-a)/(e-a),0,1);return i*i*(3-2*i)}function P_(a){let e=a?.rings;if(!Array.isArray(e)||e.length===0)return 1;let t=90,i=-90,n=180,s=-180,r=0;for(let h of e)if(Array.isArray(h)){r+=h.length;for(let d=0;d<h.length;d++){let u=h[d];u&&(u[0]<n&&(n=u[0]),u[0]>s&&(s=u[0]),u[1]<t&&(t=u[1]),u[1]>i&&(i=u[1]))}}let o=Math.max(.05,i-t),l=Math.min(90,Math.max(.05,s-n)),c=Math.max(.25,Math.cos((t+i)*.5*(Math.PI/180)));return o*l*c*10+Math.sqrt(r)}function ar(a,e){let t=String(a||"").trim();return t.length<=e?t:`${t.slice(0,e-1).trimEnd()}\u2026`}function Zl(a,e,t,i,n,s){let r=Math.min(s,i*.5,n*.5);a.beginPath(),a.moveTo(e+r,t),a.lineTo(e+i-r,t),a.quadraticCurveTo(e+i,t,e+i,t+r),a.lineTo(e+i,t+n-r),a.quadraticCurveTo(e+i,t+n,e+i-r,t+n),a.lineTo(e+r,t+n),a.quadraticCurveTo(e,t+n,e,t+n-r),a.lineTo(e,t+r),a.quadraticCurveTo(e,t,e+r,t),a.closePath()}function Oi(a,e){if(!e)return 1;let t=e.position.x-a.x*Ge,i=e.position.y-a.y*Ge,n=e.position.z-a.z*Ge,s=Math.hypot(t,i,n)||1;return(a.x*t+a.y*i+a.z*n)/s}var rr=class{constructor(e,t,i){this.canvas=e,this.ctx=e?e.getContext("2d"):null,this.globe=t,this._width=1,this._height=1,this._dpr=1,this._visible=!0,this._disposed=!1,this._explicitSelectedIso2=void 0,this._explicitHoveredIso2=void 0,this._lastRenderedFrameId=-1,this._detailIso2=null,this._detailStates=[],this._detailLandmarks=[],this._explicitSelectedLandmark=void 0,this._syncedGlobeDetailVersion=-1,this._drawnLandmarkBoxes=[],this._enclavePearlBoxes=[],this._explicitSafeRect=null,this._frameSafeRect=null,this._tzOceanSlots=null,this._measureCache=new Map,this._oceans=R_.map(s=>({...s,unit:et(s.lat,s.lon,1)})),this._continents=L_.map(s=>({...s,unit:et(s.lat,s.lon,1)}));let n=Array.isArray(i)?i:Object.values(i||{});this._countryByIso=new Map,this._countries=[];for(let s of n){if(!s)continue;let r=String(s.iso2||s.code||s.cca2||s.id||"").toUpperCase();if(!r)continue;let o=Number(s.lat??s.centroidLat??0),l=Number(s.lon??s.lng??s.centroidLon??0),c=Number.isFinite(Number(s.capitalLat))?Number(s.capitalLat):o,h=Number.isFinite(Number(s.capitalLon))?Number(s.capitalLon):l,d=Number(s.area??s.areaKm2??1e4),u=!!(s.isMicrostate||d>0&&d<4500),p=bd.has(r)?1.85:1,g=Math.pow(Math.max(100,d),.52)*p,_={iso2:r,name:s.name||s.commonName||r,capital:s.capital||"",lat:Number.isFinite(o)?o:0,lon:Number.isFinite(l)?l:0,capitalLat:Number.isFinite(c)?c:o,capitalLon:Number.isFinite(h)?h:l,area:Number.isFinite(d)?d:1e4,isMicrostate:u,importance:g,unit:et(o,l,1),capUnit:et(c,h,1)};this._countries.push(_),this._countryByIso.set(r,_)}this._countries.sort((s,r)=>r.importance-s.importance),this.canvas&&this.canvas.style&&(this.canvas.style.pointerEvents="none"),this._boundFrameHook=s=>{this._disposed||s!==this._lastRenderedFrameId&&(this._lastRenderedFrameId=s,this.render())},this.globe?.addFrameListener?.(this._boundFrameHook),this._onWindowResize=()=>this.resize(),window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver<"u"&&this.canvas?.parentElement&&(this._resizeObserver=new ResizeObserver(()=>this.resize()),this._resizeObserver.observe(this.canvas.parentElement)),this.resize()}setSelected(e){let t=e?String(e).toUpperCase():null;this._explicitSelectedIso2=t,(!t||this._detailIso2&&this._detailIso2!==t)&&(this._detailIso2=null,this._detailStates=[],this._detailLandmarks=[],this._explicitSelectedLandmark=void 0,this._drawnLandmarkBoxes=[])}setHovered(e){this._explicitHoveredIso2=e?String(e).toUpperCase():null}setCountryDetail(e,t={}){let i=e?String(e).toUpperCase():null;if(!i||!t){this._detailIso2=null,this._detailStates=[],this._detailLandmarks=[],this._explicitSelectedLandmark=void 0,this._drawnLandmarkBoxes=[];return}let{admin1:n=null,landmarks:s=[],selectedLandmark:r=void 0}=t;this._detailIso2=i;let o=Array.isArray(n?.states)?n.states:Array.isArray(n)?n:[];this._detailStates=o.filter(l=>l&&l.name&&Number.isFinite(Number(l.lat))&&Number.isFinite(Number(l.lon))).map(l=>{let c=Number(l.lat),h=Number(l.lon);return{name:String(l.name).trim(),type:l.type||"Region",lat:c,lon:h,prominence:P_(l),unit:et(c,h,1)}}).sort((l,c)=>c.prominence-l.prominence),this._detailLandmarks=Array.isArray(s)?s.filter(l=>l&&l.name&&Number.isFinite(Number(l.lat))&&Number.isFinite(Number(l.lon))).map((l,c)=>{let h=Number(l.lat),d=Number(l.lon);return{...l,id:l.id||`${i}_lm_${c}`,lat:h,lon:d,kind:String(l.kind||"heritage").toLowerCase(),unit:et(h,d,1)}}):[],r!==void 0?this._explicitSelectedLandmark=r||null:this._explicitSelectedLandmark=void 0,typeof this.globe?._detailVersion=="number"&&(this._syncedGlobeDetailVersion=this.globe._detailVersion)}setSelectedLandmark(e){this._explicitSelectedLandmark=e||null}clearCountryDetail(){this.setCountryDetail(null,null)}pickLandmarkLabelAtScreen(e,t,i=null){if(!this._drawnLandmarkBoxes.length||!Number.isFinite(e)||!Number.isFinite(t))return null;let n=this.canvas?.getBoundingClientRect?.()||{left:0,top:0},s=e-n.left,r=t-n.top,o=i?.isTouch?8:4;for(let l=this._drawnLandmarkBoxes.length-1;l>=0;l--){let c=this._drawnLandmarkBoxes[l];if(s>=c.x1-o&&s<=c.x2+o&&r>=c.y1-o&&r<=c.y2+o)return c.landmark}return null}_syncDetailFromGlobeIfNeeded(){if(!this.globe||typeof this.globe.getCountryDetail!="function")return;let e=this.globe._detailVersion;if(typeof e!="number"||e===this._syncedGlobeDetailVersion)return;this._syncedGlobeDetailVersion=e;let t=this.globe.getCountryDetail();if(!t||!t.iso2){this._detailIso2!==null&&this.setCountryDetail(null);return}t.iso2!==this._detailIso2||(t.landmarks?.length||0)!==this._detailLandmarks.length||(t.admin1?.states?.length||0)!==this._detailStates.length?this.setCountryDetail(t.iso2,{admin1:t.admin1,landmarks:t.landmarks,selectedLandmark:t.selectedLandmark}):this._explicitSelectedLandmark=t.selectedLandmark||null}_ensureTimezoneOceanSlots(){if(this._tzOceanSlots)return this._tzOceanSlots;let e=[],t=(n,s)=>typeof this.globe?.isOceanAtLatLon!="function"?!0:this.globe.isOceanAtLatLon(n,s)&&this.globe.isOceanAtLatLon(n+2.4,s)&&this.globe.isOceanAtLatLon(n-2.4,s)&&this.globe.isOceanAtLatLon(n,s+2.4)&&this.globe.isOceanAtLatLon(n,s-2.4),i=[-26,24,0,-44,42,-14,14,-54];for(let n=-11;n<=12;n++){let s=n===12?179.5:n*15,r=n===0?"UTC 0":n>0?`UTC+${n}`:`UTC\u2212${Math.abs(n)}`,o=[];for(let l of i)if(!o.some(c=>Math.abs(c-l)<34)&&t(l,s)&&(o.push(l),e.push({offset:n,label:r,lat:l,lon:s,unit:et(l,s,1)}),o.length>=2))break}return this._tzOceanSlots=e,e}setVisible(e){this._visible=!!e,!this._visible&&this.ctx&&this.ctx.clearRect(0,0,this._width,this._height)}setSafeRect(e){if(!e||typeof e!="object"){this._explicitSafeRect=null;return}let t=Number.isFinite(Number(e.left))?Number(e.left):0,i=Number.isFinite(Number(e.top))?Number(e.top):0,n=Number.isFinite(Number(e.right))?Number(e.right):this._width,s=Number.isFinite(Number(e.bottom))?Number(e.bottom):this._height;this._explicitSafeRect={left:t,top:i,right:n,bottom:s}}getSafeRect(){return this._computeFrameSafeRect()}_computeFrameSafeRect(){let e=Math.max(1,this._width),t=Math.max(1,this._height);if(this._explicitSafeRect){let l=si(this._explicitSafeRect.left,0,e),c=si(this._explicitSafeRect.top,0,t),h=si(this._explicitSafeRect.right,l,e),d=si(this._explicitSafeRect.bottom,c,t);return{left:l,top:c,right:h,bottom:d}}let i=0,n=0,s=e,r=t,o=!1;if(typeof document<"u"&&this.canvas?.getBoundingClientRect){let l=document.getElementById("dossier-root")||document.querySelector(".dossier-drawer");if(l&&l.classList?.contains("is-open")){let c=l.getBoundingClientRect(),h=this.canvas.getBoundingClientRect();if(c.width>40&&c.height>40&&h.width>0&&h.height>0){let d=c.left-h.left,u=c.top-h.top,p=c.bottom-h.top;c.width<h.width*.72&&d>h.width*.3?(s=Math.min(s,Math.max(80,d-14)),o=!0):u>h.height*.16&&p>=h.height*.8&&(r=Math.min(r,Math.max(80,u-14)),o=!0)}}}if(!o&&this.globe){let l=Number(this.globe._targetViewOffsetX)||0,c=Number(this.globe._targetViewOffsetY)||0;l>20&&(s=Math.min(s,Math.max(80,e-Math.round(l*2)-14))),c>20&&(r=Math.min(r,Math.max(80,t-Math.round(c/.45)-14)))}return{left:i,top:n,right:s,bottom:r}}resize(){if(!this.canvas||!this.ctx||this._disposed)return;let t=(this.canvas.parentElement||this.canvas).getBoundingClientRect(),i=Math.max(1,Math.round(t.width||window.innerWidth||1280)),n=Math.max(1,Math.round(t.height||window.innerHeight||800)),s=Math.min(window.devicePixelRatio||1,2);(i!==this._width||n!==this._height||s!==this._dpr)&&(this._width=i,this._height=n,this._dpr=s,this.canvas.width=Math.round(i*s),this.canvas.height=Math.round(n*s),this.canvas.style.width=`${i}px`,this.canvas.style.height=`${n}px`,this.ctx.setTransform(s,0,0,s,0,0))}update(){this.render()}_measureTracked(e,t,i){let n=`${e}|${i}|${t}`,s=this._measureCache.get(n);if(s!==void 0)return s;if(this.ctx.font=e,i<=0||t.length<=1)s=this.ctx.measureText(t).width;else{let r=0;for(let o=0;o<t.length;o++)r+=this.ctx.measureText(t[o]).width,o<t.length-1&&(r+=i);s=r}return this._measureCache.size>1600&&this._measureCache.clear(),this._measureCache.set(n,s),s}_drawTrackedText(e,t,i,n,s,r,o,l){let c=this.ctx;if(c.font=n,c.textBaseline="middle",c.lineJoin="round",c.miterLimit=2,s<=0||e.length<=1){c.textAlign="center",o&&l>0&&(c.strokeStyle=o,c.lineWidth=l,c.strokeText(e,t,i)),c.fillStyle=r,c.fillText(e,t,i);return}let h=this._measureTracked(n,e,s),d=t-h*.5;c.textAlign="left";for(let u=0;u<e.length;u++){let p=e[u],g=c.measureText(p).width;o&&l>0&&(c.strokeStyle=o,c.lineWidth=l,c.strokeText(p,d,i)),c.fillStyle=r,c.fillText(p,d,i),d+=g+s}}_drawCapitalDiamond(e,t,i,n,s){let r=this.ctx;r.save(),r.beginPath(),r.moveTo(e,t-i),r.lineTo(e+i*.85,t),r.lineTo(e,t+i),r.lineTo(e-i*.85,t),r.closePath(),r.lineWidth=2,r.strokeStyle=s,r.stroke(),r.fillStyle=n,r.fill(),r.restore()}_tryReserveBox(e,t,i,n,s,r=4,o=12){let l=this._frameSafeRect,c=l?Math.max(o,l.left):o,h=l?Math.max(o,l.top):o,d=l?Math.min(this._width-o,l.right):this._width-o,u=l?Math.min(this._height-o,l.bottom):this._height-o;if(t<c||i<h||n>d||s>u)return!1;let p=t-r,g=i-r,_=n+r,m=s+r;for(let f=0;f<e.length;f++){let b=e[f];if(p<b.x2&&_>b.x1&&g<b.y2&&m>b.y1)return!1}return e.push({x1:t,y1:i,x2:n,y2:s}),!0}render(){if(this._disposed||!this.ctx||!this.globe)return;let t=(this.canvas.parentElement||this.canvas).getBoundingClientRect();if((Math.abs(t.width-this._width)>1||Math.abs(t.height-this._height)>1)&&this.resize(),this.ctx.clearRect(0,0,this._width,this._height),this._drawnLandmarkBoxes=[],this._enclavePearlBoxes=[],!this._visible)return;this._syncDetailFromGlobeIfNeeded(),this._frameSafeRect=this._computeFrameSafeRect();let s=this.globe.getCameraState().distance||24,r=this.globe.camera,o=!!this.globe.fogOfWar,l=this.globe.visitedSet,c=this._explicitSelectedIso2!==void 0?this._explicitSelectedIso2:this.globe.selectedIso2,h=this._explicitHoveredIso2!==void 0?this._explicitHoveredIso2:this.globe.hoveredIso2,d=[];if(this._renderEnclaveCalloutPearls({camera:r,selectedIso:c,hoveredIso:h,fogActive:o,visitedSet:l}),c){let y=this._countryByIso.get(c);y&&this._renderCountryLabel(y,{priority:"selected",dist:s,camera:r,boxes:d,showCapital:!0,dimmed:!1})}let u=!!this._detailIso2&&c===this._detailIso2&&s<20.5;if(u&&this._detailLandmarks.length>0&&this._renderLandmarkBadges({dist:s,camera:r,boxes:d}),h&&h!==c){let y=this._countryByIso.get(h);y&&this._renderCountryLabel(y,{priority:"hovered",dist:s,camera:r,boxes:d,showCapital:s<21,dimmed:!1})}let p=typeof this.globe.getTravelArcMeta=="function"?this.globe.getTravelArcMeta():null;p&&s>=16.5&&this._renderTravelArcPill(p,{dist:s,camera:r,boxes:d}),u&&this._detailStates.length>0&&this._renderAdmin1StateLabels({dist:s,camera:r,boxes:d});let g=Ft(13.2,17.5,s);if(g>.04){let y=s>25?12.5:11.5,A=`italic 500 ${y}px ${I_}`,M=s>25?3.8:2.8,S=typeof this.globe.getGlobeScreenBounds=="function"?this.globe.getGlobeScreenBounds():null,C=S&&S.radiusPx>0?S.radiusPx*.92:0;for(let T of this._oceans){let x=this.globe.projectLatLon(T.lat,T.lon);if(!x.visible)continue;let R=Oi(T.unit,r);if(R<=.36)continue;let I=g*Ft(.34,.55,R)*.56;if(I<.05)continue;let P=this._measureTracked(A,T.name,M),F=y+4,G=P*.5,D=F*.5;if(C>0){if(Math.hypot(x.x-S.cx,x.y-S.cy)+G>=C)continue;let z=Math.hypot(x.x-G-S.cx,x.y-D-S.cy),ie=Math.hypot(x.x+G-S.cx,x.y-D-S.cy),re=Math.hypot(x.x-G-S.cx,x.y+D-S.cy),K=Math.hypot(x.x+G-S.cx,x.y+D-S.cy);if(z>=C||ie>=C||re>=C||K>=C)continue}this._tryReserveBox(d,x.x-G,x.y-D,x.x+G,x.y+D,8,18)&&this._drawTrackedText(T.name,x.x,x.y,A,M,`rgba(165, 212, 255, ${I.toFixed(3)})`,`rgba(4, 10, 24, ${(I*.9).toFixed(3)})`,3.2)}}let _=Ft(24,26.5,s);if(_>.04){let y=`600 11.5px ${Bi}`,A=3.2;for(let M of this._continents){let S=this.globe.projectLatLon(M.lat,M.lon);if(!S.visible)continue;let C=Oi(M.unit,r),T=_*Ft(.15,.45,C)*.8;if(T<.05)continue;let x=this._measureTracked(y,M.name,A),R=15;this._tryReserveBox(d,S.x-x*.5,S.y-R*.5,S.x+x*.5,S.y+R*.5,10,18)&&this._drawTrackedText(M.name,S.x,S.y,y,A,`rgba(247, 228, 180, ${T.toFixed(3)})`,`rgba(6, 12, 26, ${(T*1.05).toFixed(3)})`,3.6)}}for(let y of this._enclavePearlBoxes)d.push({x1:y.x1,y1:y.y1,x2:y.x2,y2:y.y2});let m=0,f=95;s>27.5?(m=52e4,f=24):s>23.5?(m=14e4,f=44):s>19.5?(m=28e3,f=68):(m=0,f=120);let b=s<19,v=0;for(let y=0;y<this._countries.length&&v<f;y++){let A=this._countries[y];if(A.iso2===c||A.iso2===h||m>0&&A.area<m&&!(s<=26&&bd.has(A.iso2)&&A.area>=m*.25))continue;let M=!o||l?.has(A.iso2);if(o&&!M&&s>18.5&&A.area<45e4)continue;this._renderCountryLabel(A,{priority:"normal",dist:s,camera:r,boxes:d,showCapital:b&&M,dimmed:o&&!M})&&(v+=1)}this.globe.lens==="timezones"&&this._renderTimezoneOceanMarkers({dist:s,camera:r,boxes:d})}_renderEnclaveCalloutPearls({camera:e,selectedIso:t,hoveredIso:i,fogActive:n,visitedSet:s}){let r=typeof this.globe?.getEnclaveMicrostates=="function"?this.globe.getEnclaveMicrostates():[];if(!r||r.length===0)return;let o=this.ctx,l=this._frameSafeRect||{left:0,top:0,right:this._width,bottom:this._height};for(let c of r){let h=this.globe.getMicrostateCalloutScreenPos?.(c);if(!h||!h.visible||!h.isCallout||h.x<l.left+8||h.x>l.right-8||h.y<l.top+8||h.y>l.bottom-8)continue;let u=this._countryByIso.get(c.iso2)?.unit||et(c.lat,c.lon,1),p=Oi(u,e),g=Ft(.08,.3,p);if(g<.05)continue;let _=c.iso2===t,m=c.iso2===i;n&&!s?.has(c.iso2)&&!_&&!m&&(g*=.68);let f=_?8.4:m?8:7.5,b=h.x-h.ax,v=h.y-h.ay,y=Math.hypot(b,v)||1,A=b/y,M=v/y,S=h.x-A*(f+1.2),C=h.y-M*(f+1.2);o.save(),o.globalAlpha=g,o.lineCap="round",o.strokeStyle="rgba(4, 10, 24, 0.78)",o.lineWidth=_?3.2:2.6,o.beginPath(),o.moveTo(h.ax,h.ay),o.lineTo(S,C),o.stroke(),o.strokeStyle=_?"rgba(253, 224, 71, 0.96)":m?"rgba(254, 240, 138, 0.94)":"rgba(245, 190, 88, 0.86)",o.lineWidth=_?1.55:1.25,o.beginPath(),o.moveTo(h.ax,h.ay),o.lineTo(S,C),o.stroke(),o.beginPath(),o.arc(h.ax,h.ay,2.2,0,Math.PI*2),o.fillStyle="rgba(4, 10, 24, 0.88)",o.fill(),o.beginPath(),o.arc(h.ax,h.ay,1.35,0,Math.PI*2),o.fillStyle="#fef3c7",o.fill();let T=f*(_?2.45:m?2.25:2.05),x=o.createRadialGradient(h.x,h.y,f*.45,h.x,h.y,T);_||m?(x.addColorStop(0,"rgba(253, 224, 71, 0.65)"),x.addColorStop(.55,"rgba(56, 189, 248, 0.34)"),x.addColorStop(1,"rgba(56, 189, 248, 0)")):(x.addColorStop(0,"rgba(103, 232, 249, 0.52)"),x.addColorStop(.55,"rgba(245, 190, 88, 0.24)"),x.addColorStop(1,"rgba(56, 189, 248, 0)")),o.fillStyle=x,o.beginPath(),o.arc(h.x,h.y,T,0,Math.PI*2),o.fill(),o.beginPath(),o.arc(h.x,h.y,f+1.1,0,Math.PI*2),o.fillStyle="rgba(4, 10, 24, 0.86)",o.fill();let R=o.createRadialGradient(h.x-f*.28,h.y-f*.28,f*.12,h.x,h.y,f);_?(R.addColorStop(0,"#fffbeb"),R.addColorStop(.42,"#fde047"),R.addColorStop(.78,"#38bdf8"),R.addColorStop(1,"#0284c7")):(R.addColorStop(0,"#fffdf0"),R.addColorStop(.38,"#a5f3fc"),R.addColorStop(.74,"#38bdf8"),R.addColorStop(1,"#d97706")),o.beginPath(),o.arc(h.x,h.y,f,0,Math.PI*2),o.fillStyle=R,o.fill(),o.lineWidth=_?1.7:1.3,o.strokeStyle=_?"#fde047":"rgba(254, 243, 199, 0.94)",o.stroke(),o.beginPath(),o.arc(h.x-f*.3,h.y-f*.3,f*.22,0,Math.PI*2),o.fillStyle="rgba(255, 255, 255, 0.92)",o.fill(),o.restore(),this._enclavePearlBoxes.push({iso2:c.iso2,x1:h.x-f-2,y1:h.y-f-2,x2:h.x+f+2,y2:h.y+f+2})}}_renderLandmarkBadges({dist:e,camera:t,boxes:i}){let n=Ft(20.5,18,e);if(n<.05)return;let s=this.ctx,r=this._frameSafeRect||{left:0,top:0,right:this._width,bottom:this._height},o=Math.max(12,r.left),l=Math.max(12,r.top),c=Math.min(this._width-12,r.right),h=Math.min(this._height-12,r.bottom),d=this._explicitSelectedLandmark!==void 0?this._explicitSelectedLandmark:this.globe?.selectedLandmark||null,u=this.globe?.hoveredLandmark||null,p=(x,R)=>!!(x&&R)&&(x===R||x.id&&x.id===R.id||x.name===R.name&&Math.abs(x.lat-R.lat)<.02),g=[...this._detailLandmarks].sort((x,R)=>{let I=p(x,d)?2:p(x,u)?1:0;return(p(R,d)?2:p(R,u)?1:0)-I}),_=[];for(let x of g){let R=this.globe.projectLatLon(x.lat,x.lon);if(!R.visible||R.x<o-28||R.x>c+28||R.y<l-28||R.y>h+28)continue;let I=Oi(x.unit,t),P=n*Ft(.06,.25,I);P<.08||_.push({lm:x,pt:R,alpha:P,isSel:p(x,d),isHov:p(x,u)})}if(_.length===0)return;let m=this._detailIso2?this._countryByIso.get(this._detailIso2):null,f=!!(m&&m.area>0&&m.area<3e4),b=0;for(let x=0;x<_.length;x++)for(let R=0;R<_.length;R++){if(x===R)continue;if(Math.hypot(_[x].pt.x-_[R].pt.x,_[x].pt.y-_[R].pt.y)<90){b+=1;break}}let v=_.length>=3&&b>=Math.ceil(_.length*.65),y=(f||v)&&e>13,A=y?10:4,M=y?2:1/0,S=y?48:0,C=0,T=[];for(let x of _){let{lm:R,pt:I,alpha:P,isSel:F,isHov:G}=x;if(y&&!F&&!G&&(C>=M||T.some(xe=>Math.hypot(I.x-xe.x,I.y-xe.y)<S)))continue;let D=xd[R.kind]||xd.heritage,z=`600 ${F?11:10.2}px ${Bi}`,ie=ar(R.name,22),re=`${D.icon} ${ie}`,K=this._measureTracked(z,re,0),Q=Math.ceil(K+(F?9:7.5)*2),O=F?23:21,Y=y?5:0,ue={cx:I.x-Q*.5-(11+Y),cy:I.y-(18+Y)},se={cx:I.x-Q*.5-(13+Y),cy:I.y+4},ye={cx:I.x-Q*.5-(11+Y),cy:I.y+(22+Y)},we={cx:I.x,cy:I.y-(26+Y)},Le={cx:I.x,cy:I.y+(23+Y)},Ye={cx:I.x+Q*.5+(11+Y),cy:I.y-(18+Y)},Fe={cx:I.x+Q*.5+(13+Y),cy:I.y+4},je={cx:I.x+Q*.5+(11+Y),cy:I.y+(22+Y)},B=I.x+Q+18>c,qe=I.y+O+18>h,be;if(B&&qe?be=[ue,we,se,Ye,ye,Le]:B?be=[ue,se,ye,we,Le,Ye,Fe]:qe?be=[we,ue,Ye,se,Fe,Le]:be=[Ye,we,ue,Fe,se,Le,ye,je],c-o>=Q+4&&h-l>=O+4){let J=si(I.x,o+Q*.5+2,c-Q*.5-2),xe=si(I.y-24,l+O*.5+2,h-O*.5-2),de=si(I.y+22,l+O*.5+2,h-O*.5-2);Math.abs(J-I.x)<=Q*.72+28&&be.push({cx:J,cy:xe},{cx:J,cy:de})}let De=null;for(let J of be){let xe=J.cx-Q*.5,de=J.cy-O*.5,ve=J.cx+Q*.5,Xe=J.cy+O*.5;if(this._tryReserveBox(i,xe,de,ve,Xe,A,12)){De={x1:xe,y1:de,x2:ve,y2:Xe,cx:J.cx,cy:J.cy};break}}if(!De)continue;T.push(I),!F&&!G&&(C+=1);let{x1:Me,y1:Ke,x2:Ae,y2:L,cx:w,cy:W}=De;s.save(),s.globalAlpha=P;let te=si(I.x,Me+6,Ae-6),ne=si(I.y,Ke+4,L-4);s.strokeStyle=F?"rgba(253, 224, 71, 0.85)":`rgba(${D.rgb}, 0.65)`,s.lineWidth=F?1.5:1.1,s.beginPath(),s.moveTo(I.x,I.y),s.lineTo(te,ne),s.stroke(),(F||G)&&(s.shadowColor=F?"rgba(253, 224, 71, 0.55)":`rgba(${D.rgb}, 0.48)`,s.shadowBlur=F?12:8),Zl(s,Me,Ke,Q,O,O*.5),s.fillStyle=F?"rgba(24, 19, 10, 0.92)":G?"rgba(13, 23, 42, 0.92)":"rgba(8, 15, 30, 0.84)",s.fill(),s.shadowBlur=0,s.lineWidth=F?1.75:G?1.5:1.15,s.strokeStyle=F?"#fde047":D.border,s.stroke(),s.font=z,s.textAlign="center",s.textBaseline="middle",s.fillStyle=F?"#fef9c3":"#f8fafc",s.fillText(re,w,W+.5),s.restore(),this._drawnLandmarkBoxes.push({landmark:R,x1:Me,y1:Ke,x2:Ae,y2:L})}}_renderTravelArcPill(e,{dist:t,camera:i,boxes:n}){if(!e||t<15.2||!Number.isFinite(e.midLat)||!Number.isFinite(e.midLon))return;let s=this.globe.projectLatLon(e.midLat,e.midLon,Number.isFinite(e.midRadius)?e.midRadius:Ge);if(!s.visible)return;let r=et(e.midLat,e.midLon,1),o=Oi(r,i),c=Ft(15.2,16.4,t)*Ft(.05,.26,o)*.94;if(c<.06)return;let h=Number.isFinite(Number(e.distanceKm))?Math.round(Number(e.distanceKm)).toLocaleString("en-US"):"0",d=ar(e.fromName||e.fromCountryName||"",16),u=ar(e.toName||e.toCountryName||"",16),p=d&&u?`\u2708 ${h} km \xB7 ${d} \u2192 ${u}`:`\u2708 ${h} km`,_=`600 ${10.2}px ${Bi}`,m=this._measureTracked(_,p,0),b=Math.ceil(m+9*2),v=21,y=[{cx:s.x,cy:s.y-10},{cx:s.x,cy:s.y},{cx:s.x,cy:s.y+14},{cx:s.x-b*.5-10,cy:s.y-4},{cx:s.x+b*.5+10,cy:s.y-4}],A=null;for(let C of y){let T=C.cx-b*.5,x=C.cy-v*.5,R=C.cx+b*.5,I=C.cy+v*.5;if(this._tryReserveBox(n,T,x,R,I,6,14)){A={x1:T,y1:x,x2:R,y2:I,cx:C.cx,cy:C.cy};break}}if(!A)return;let M=this.ctx;M.save(),M.globalAlpha=c,Zl(M,A.x1,A.y1,b,v,v*.5),M.fillStyle="rgba(7, 16, 34, 0.86)",M.fill();let S=M.createLinearGradient(A.x1,A.y1,A.x2,A.y1);S.addColorStop(0,"rgba(56, 189, 248, 0.78)"),S.addColorStop(1,"rgba(253, 224, 71, 0.82)"),M.lineWidth=1.2,M.strokeStyle=S,M.stroke(),M.font=_,M.textAlign="center",M.textBaseline="middle",M.fillStyle="#fef9c3",M.fillText(p,A.cx,A.cy+.5),M.restore()}_renderAdmin1StateLabels({dist:e,camera:t,boxes:i}){let n=Ft(20.5,17.5,e)*.78;if(n<.05)return;let s=e<14.5?9.8:e<16.8?9.2:8.6,r=`italic 500 ${s}px ${Bi}`,o=e<15?1.25:.95,l=e<14.5?38:e<17?26:16,c=0;for(let h=0;h<this._detailStates.length&&c<l;h++){let d=this._detailStates[h],u=this.globe.projectLatLon(d.lat,d.lon);if(!u.visible)continue;let p=Oi(d.unit,t),g=n*Ft(.08,.3,p);if(g<.07)continue;let _=ar(d.name,20).toUpperCase(),m=this._measureTracked(r,_,o),f=s+3;this._tryReserveBox(i,u.x-m*.5,u.y-f*.5,u.x+m*.5,u.y+f*.5,5,14)&&(this._drawTrackedText(_,u.x,u.y,r,o,`rgba(233, 223, 208, ${g.toFixed(3)})`,`rgba(5, 10, 22, ${(g*.94).toFixed(3)})`,2.6),c+=1)}}_renderTimezoneOceanMarkers({dist:e,camera:t,boxes:i}){let n=this._ensureTimezoneOceanSlots();if(!n.length)return;let s=Ft(13,17,e);if(s<.05)return;let r=`600 9.5px ${Bi}`,o=this.ctx;for(let l of n){let c=this.globe.projectLatLon(l.lat,l.lon);if(!c.visible)continue;let h=Oi(l.unit,t),d=s*Ft(.18,.48,h)*.74;if(d<.08)continue;let p=this._measureTracked(r,l.label,.5)+10,g=16,_=c.x-p*.5,m=c.y-g*.5,f=c.x+p*.5,b=c.y+g*.5;if(!this._tryReserveBox(i,_,m,f,b,10,18))continue;let v=l.offset===0;o.save(),o.globalAlpha=d,Zl(o,_,m,p,g,8),o.fillStyle=v?"rgba(34, 27, 10, 0.72)":"rgba(6, 15, 32, 0.62)",o.fill(),o.lineWidth=.9,o.strokeStyle=v?"rgba(253, 224, 71, 0.65)":"rgba(186, 230, 253, 0.34)",o.stroke(),o.restore(),this._drawTrackedText(l.label,c.x,c.y+.5,r,.5,v?`rgba(254, 243, 199, ${d.toFixed(3)})`:`rgba(224, 242, 254, ${d.toFixed(3)})`,`rgba(4, 10, 22, ${(d*.9).toFixed(3)})`,2)}}_renderCountryLabel(e,{priority:t,dist:i,camera:n,boxes:s,showCapital:r,dimmed:o}){let l=this.globe.projectLatLon(e.lat,e.lon);if(!l.visible)return!1;let c=Oi(e.unit,n),h=t==="selected"?Ft(.04,.2,c):Ft(.08,.3,c);if(h<.05)return!1;let d=e.area>15e5,u,p,g,_,m,f;if(t==="selected")u=13.5,p=`600 ${u}px ${Bi}`,g=`rgba(254, 243, 199, ${h.toFixed(3)})`,_=`rgba(5, 11, 24, ${(h*.96).toFixed(3)})`,m=4.2,f=6;else if(t==="hovered")u=12.5,p=`600 ${u}px ${Bi}`,g=`rgba(224, 242, 254, ${h.toFixed(3)})`,_=`rgba(5, 11, 24, ${(h*.94).toFixed(3)})`,m=3.8,f=5;else{u=d&&i>20?11.8:10.8,p=`500 ${u}px ${Bi}`;let F=(o?.36:d?.92:.84)*h;g=`rgba(241, 245, 249, ${F.toFixed(3)})`,_=`rgba(5, 10, 22, ${(F*.95).toFixed(3)})`,m=3.2,f=i>23?8:5}let b=e.name,v=this._measureTracked(p,b,0),y=u+3,A=e.isMicrostate&&typeof this.globe?.getMicrostateCalloutScreenPos=="function"?this.globe.getMicrostateCalloutScreenPos(e):null,M=!!(A&&A.isCallout&&A.visible),S=l.x,C=l.y,T=!1;if(M){let P=A.ox<-4?-1:A.ox>4?1:0,F=A.oy<-4?-1:A.oy>4?1:0,G=[P!==0?{cx:A.x+P*(v*.5+12),cy:A.y+F*2}:{cx:A.x,cy:A.y+(F||1)*(y*.5+12)},{cx:A.x-v*.5-12,cy:A.y},{cx:A.x+v*.5+12,cy:A.y},{cx:A.x,cy:A.y+y*.5+12},{cx:A.x,cy:A.y-y*.5-12}],D=!1;for(let q of G)if(this._tryReserveBox(s,q.cx-v*.5,q.cy-y*.5,q.cx+v*.5,q.cy+y*.5,3,10)){S=q.cx,C=q.cy,D=!0;break}if(!D)return!1}else if(!this._tryReserveBox(s,S-v*.5,C-y*.5,S+v*.5,C+y*.5,f,10))if(e.isMicrostate&&(t!=="normal"||i<18.5)){let F=[{cx:l.x-v*.5-10,cy:l.y-3},{cx:l.x-v*.5-8,cy:l.y-14},{cx:l.x-v*.5-8,cy:l.y+13},{cx:l.x+v*.5+10,cy:l.y-12},{cx:l.x,cy:l.y-16},{cx:l.x,cy:l.y+16}],G=!1;for(let D of F)if(this._tryReserveBox(s,D.cx-v*.5,D.cy-y*.5,D.cx+v*.5,D.cy+y*.5,3,10)){S=D.cx,C=D.cy,T=!0,G=!0;break}if(!G)return!1}else return!1;let x=S-v*.5,R=C+y*.5;if(T){let P=this.ctx,F=si(l.x,x,S+v*.5),G=si(l.y,C-y*.5,R);P.save(),P.strokeStyle=`rgba(186, 230, 253, ${(h*.55).toFixed(3)})`,P.lineWidth=1,P.beginPath(),P.moveTo(l.x,l.y),P.lineTo(F,G),P.stroke(),P.restore()}if(this._drawTrackedText(b,S,C,p,0,g,_,m),t==="selected"){let P=this.ctx,F=Math.min(v*.42,42);P.save(),P.strokeStyle=`rgba(251, 191, 36, ${(h*.82).toFixed(3)})`,P.lineWidth=1.6,P.beginPath(),P.moveTo(S-F,R+1.5),P.lineTo(S+F,R+1.5),P.stroke(),P.restore()}let I=e.capital&&e.capital.trim().toLowerCase()===e.name.trim().toLowerCase();return r&&e.capital&&!I&&this._renderCapitalLabel(e,{x:S,y:C},R,{priority:t,camera:n,boxes:s,horizonAlpha:h}),!0}_renderCapitalLabel(e,t,i,{priority:n,camera:s,boxes:r,horizonAlpha:o}){let l=this.globe.projectLatLon(e.capitalLat,e.capitalLon);if(!l.visible)return;let c=Oi(e.capUnit,s),h=(n==="selected"?.94:.78)*Math.min(o,Ft(.06,.28,c));if(h<.08)return;let d=n==="selected"?10.5:9.8,u=`500 ${d}px ${Bi}`,p=e.capital,g=this._measureTracked(u,p,0),_=Math.hypot(l.x-t.x,l.y-t.y)<18,m=n==="selected"?3.8:3,f=n==="selected"?`rgba(253, 224, 71, ${h.toFixed(3)})`:`rgba(226, 232, 240, ${h.toFixed(3)})`,b=n==="selected"?`rgba(251, 191, 36, ${h.toFixed(3)})`:`rgba(253, 224, 71, ${(h*.88).toFixed(3)})`,v=`rgba(5, 11, 24, ${(h*.96).toFixed(3)})`;if(_){let y=m*2+5+g,A=i+(n==="selected"?10.5:8.5),M=t.x-y*.5,S=M,C=A-d*.55,T=M+y,x=A+d*.55;if(!this._tryReserveBox(r,S,C,T,x,3,10))return;this._drawCapitalDiamond(M+m,A,m,b,v),this._drawTrackedText(p,M+m*2+5+g*.5,A,u,0,f,v,3)}else{let y=d*.55,A=[{labelX:l.x+m+5+g*.5,labelY:l.y,bx1:l.x-m-1,by1:l.y-y,bx2:l.x+m+5+g,by2:l.y+y},{labelX:l.x-m-5-g*.5,labelY:l.y,bx1:l.x-m-5-g,by1:l.y-y,bx2:l.x+m+1,by2:l.y+y},{labelX:l.x,labelY:l.y+m+y+3,bx1:l.x-g*.5,by1:l.y-m,bx2:l.x+g*.5,by2:l.y+m+d+4},{labelX:l.x,labelY:l.y-m-y-3,bx1:l.x-g*.5,by1:l.y-m-d-4,bx2:l.x+g*.5,by2:l.y+m}];for(let M of A)if(this._tryReserveBox(r,M.bx1,M.by1,M.bx2,M.by2,3,10)){this._drawCapitalDiamond(l.x,l.y,m,b,v),this._drawTrackedText(p,M.labelX,M.labelY,u,0,f,v,3);return}}}dispose(){this._disposed||(this._disposed=!0,this.globe?.removeFrameListener?.(this._boundFrameHook),this._onWindowResize&&(window.removeEventListener("resize",this._onWindowResize),this._onWindowResize=null),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null),this.ctx&&this.ctx.clearRect(0,0,this._width,this._height),this._measureCache.clear(),this._drawnLandmarkBoxes=[],this._enclavePearlBoxes=[],this._explicitSafeRect=null,this._frameSafeRect=null,this._detailStates=[],this._detailLandmarks=[],this._tzOceanSlots=null)}};var jy=Math.PI*2;function We(a,e,t){return a<e?e:a>t?t:a}function k_(a,e){return Math.round(a*Math.pow(2,e/1200)*100)/100}function Kl(a){let e=a>>>0;return function(){e=e+1831565813>>>0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}var Tt={raga_yaman:{id:"raga_yaman",name:"Raga Yaman (Kalyan Thaat)",origin:"Hindustani Classical \u2014 India & South Asia",rootHz:261.63,cents:[0,200,400,600,700,900,1100,1200],labels:["Sa","Re","Ga","Ma\u266F","Pa","Dha","Ni","Sa'"],degrees:["1","2","3","\u266F4","5","6","7","8"],description:"One of the foundational evening ragas of Hindustani classical music, anchored by the luminous tivra Madhyam (raised fourth, Ma\u266F) and serene resolution onto Ga and Sa over a continuous tanpura fifth drone.",tempoBpm:92,percussionVoice:"tabla",defaultVoice:"sitar",phrase:[{pad:6,beats:.75,vel:.72,dur:1.2,perc:"bass"},{pad:1,beats:.75,vel:.78,dur:1.2,perc:null},{pad:2,beats:1,vel:.86,dur:1.5,perc:"tone"},{pad:3,beats:.75,vel:.82,dur:1.2,perc:null},{pad:4,beats:1.25,vel:.9,dur:1.7,perc:"bass"},{pad:3,beats:.5,vel:.76,dur:.9,perc:"tone"},{pad:2,beats:.75,vel:.82,dur:1.2,perc:null},{pad:5,beats:.75,vel:.84,dur:1.3,perc:"tone"},{pad:6,beats:.75,vel:.88,dur:1.4,perc:null},{pad:7,beats:1,vel:.92,dur:1.7,perc:"bass"},{pad:2,beats:.75,vel:.78,dur:1.2,perc:"tone"},{pad:0,beats:1.75,vel:.86,dur:2.3,perc:"bass"}]},raga_bhairav:{id:"raga_bhairav",name:"Raga Bhairav (Dawn Raga)",origin:"Hindustani Classical \u2014 India & South Asia",rootHz:261.63,cents:[0,100,400,500,700,800,1100,1200],labels:["Sa","re","Ga","Ma","Pa","dha","Ni","Sa'"],degrees:["1","\u266D2","3","4","5","\u266D6","7","8"],description:"A solemn, majestic early-morning raga characterized by its double harmonic symmetry \u2014 flattened komal Re and komal Dha oscillating with devotional gravity (andolan) against natural Ga and Ni.",tempoBpm:84,percussionVoice:"tabla",defaultVoice:"sitar",phrase:[{pad:0,beats:1,vel:.82,dur:1.6,perc:"bass"},{pad:2,beats:.75,vel:.78,dur:1.3,perc:null},{pad:3,beats:1,vel:.86,dur:1.5,perc:"tone"},{pad:5,beats:1.25,vel:.9,dur:1.8,perc:"bass"},{pad:4,beats:.75,vel:.8,dur:1.3,perc:null},{pad:3,beats:.75,vel:.76,dur:1.2,perc:"tone"},{pad:2,beats:1,vel:.82,dur:1.5,perc:null},{pad:1,beats:1,vel:.84,dur:1.6,perc:"tone"},{pad:0,beats:1.75,vel:.88,dur:2.4,perc:"bass"}]},maqam_hijaz:{id:"maqam_hijaz",name:"Maqam Hijaz",origin:"Arab, Turkish & Levantine Classical Tradition",rootHz:293.66,cents:[0,110,390,500,700,810,1e3,1200],labels:["Re","Mi\u266D+","Fa\u266F-","Sol","La","Si\u266D+","Do","Re'"],degrees:["1","\u266D2+","3-","4","5","\u266D6+","\u266D7","8"],description:"Iconic Middle Eastern maqam built on the Hijaz jins (tetrachord), where the narrow 280-cent augmented second between a slightly raised second (110\xA2) and lowered major third (390\xA2) gives Arabic and Turkish melodies their unmistakable yearning color.",tempoBpm:104,percussionVoice:"darbuka",defaultVoice:"oud",phrase:[{pad:0,beats:.75,vel:.84,dur:1.1,perc:"bass"},{pad:1,beats:.5,vel:.76,dur:.8,perc:"slap"},{pad:2,beats:1,vel:.88,dur:1.4,perc:"bass"},{pad:3,beats:.75,vel:.84,dur:1.1,perc:"slap"},{pad:4,beats:1,vel:.9,dur:1.5,perc:"bass"},{pad:5,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:3,beats:.75,vel:.8,dur:1.1,perc:"bass"},{pad:2,beats:.75,vel:.86,dur:1.2,perc:"slap"},{pad:1,beats:.75,vel:.78,dur:1.1,perc:null},{pad:0,beats:1.5,vel:.88,dur:2,perc:"bass"}]},maqam_bayati:{id:"maqam_bayati",name:"Maqam Bayati",origin:"Middle East, Egypt, Levant & Maghreb",rootHz:293.66,cents:[0,150,300,500,700,850,1e3,1200],labels:["Re","Mi\u2193","Fa","Sol","La","Si\u2193","Do","Re'"],degrees:["1","\u266D2\xBD","\u266D3","4","5","\u266D6\xBD","\u266D7","8"],description:"The most beloved and intimate maqam in Arab folk and classical music, defined by its neutral three-quarter-tone second (150 cents) that sits gracefully between Western minor and major seconds.",tempoBpm:98,percussionVoice:"darbuka",defaultVoice:"oud",phrase:[{pad:0,beats:.75,vel:.8,dur:1.1,perc:"bass"},{pad:1,beats:.75,vel:.84,dur:1.1,perc:"slap"},{pad:2,beats:.75,vel:.82,dur:1.1,perc:null},{pad:3,beats:1.25,vel:.9,dur:1.6,perc:"bass"},{pad:4,beats:.75,vel:.84,dur:1.2,perc:"slap"},{pad:5,beats:.5,vel:.78,dur:.9,perc:null},{pad:3,beats:.75,vel:.84,dur:1.2,perc:"bass"},{pad:2,beats:.75,vel:.8,dur:1.1,perc:"slap"},{pad:1,beats:.75,vel:.82,dur:1.2,perc:null},{pad:0,beats:1.5,vel:.86,dur:2,perc:"bass"}]},yo_pentatonic:{id:"yo_pentatonic",name:"Yo Pentatonic (Min'y\u014D)",origin:"Japanese Folk, Festival & Shinto Music",rootHz:293.66,cents:[0,200,500,700,900,1200,1400,1700],labels:["Do","Re","Fa","Sol","La","Do'","Re'","Fa'"],degrees:["1","2","4","5","6","8","9","11"],description:"Bright, open anhemitonic Japanese pentatonic scale without semitones, central to celebratory matsuri festival drumming, min\u2019y\u014D folk songs, and gagaku court melodies.",tempoBpm:102,percussionVoice:"taiko",defaultVoice:"koto",phrase:[{pad:0,beats:.75,vel:.82,dur:1.3,perc:"bass"},{pad:1,beats:.5,vel:.74,dur:1,perc:null},{pad:2,beats:1,vel:.86,dur:1.5,perc:"tone"},{pad:3,beats:.75,vel:.84,dur:1.3,perc:null},{pad:5,beats:1,vel:.9,dur:1.7,perc:"bass"},{pad:4,beats:.75,vel:.8,dur:1.2,perc:null},{pad:3,beats:.75,vel:.82,dur:1.3,perc:"slap"},{pad:2,beats:.75,vel:.78,dur:1.2,perc:null},{pad:1,beats:.5,vel:.74,dur:1,perc:null},{pad:0,beats:1.5,vel:.86,dur:2.2,perc:"bass"}]},in_pentatonic:{id:"in_pentatonic",name:"In / Hiraj\u014Dshi Pentatonic",origin:"Japanese Koto & Shakuhachi Tradition",rootHz:293.66,cents:[0,100,500,700,800,1200,1300,1700],labels:["Do","Re\u266D","Fa","Sol","La\u266D","Do'","Re\u266D'","Fa'"],degrees:["1","\u266D2","4","5","\u266D6","8","\u266D9","11"],description:"Contemplative Japanese hemitonic scale (Miyako-bushi / Hiraj\u014Dshi koto tuning) built around dramatic half-step tensions and spacious silences (ma) evocative of temple bells and cherry blossoms.",tempoBpm:76,percussionVoice:null,defaultVoice:"koto",phrase:[{pad:2,beats:1,vel:.8,dur:1.8,perc:null},{pad:2,beats:1,vel:.78,dur:1.7,perc:null},{pad:3,beats:1.5,vel:.88,dur:2.2,perc:null},{pad:4,beats:.75,vel:.82,dur:1.5,perc:null},{pad:3,beats:.75,vel:.76,dur:1.4,perc:null},{pad:2,beats:1.25,vel:.84,dur:2,perc:null},{pad:1,beats:.75,vel:.8,dur:1.5,perc:null},{pad:0,beats:1,vel:.86,dur:2,perc:null},{pad:5,beats:.75,vel:.74,dur:1.8,perc:null},{pad:0,beats:1.75,vel:.84,dur:2.5,perc:null}]},chinese_pentatonic:{id:"chinese_pentatonic",name:"Gong / Shang Pentatonic (W\u01D4sh\u0113ng)",origin:"Chinese Classical & Silk-and-Bamboo Tradition",rootHz:261.63,cents:[0,200,400,700,900,1200,1400,1600],labels:["G\u014Dng","Sh\u0101ng","Ju\xE9","Zh\u01D0","Y\u01D4","G\u014Dng'","Sh\u0101ng'","Ju\xE9'"],degrees:["1","2","3","5","6","8","9","10"],description:"The classical five-tone W\u01D4sh\u0113ng system derived from the ancient circle of pure fifths (S\u0101nf\u0113n S\u01D4ny\xEC), traditionally associated with cosmic harmony and performed on guzheng, erhu, pipa, and bamboo dizi.",tempoBpm:88,percussionVoice:null,defaultVoice:"guzheng",phrase:[{pad:3,beats:.75,vel:.82,dur:1.5,perc:null},{pad:4,beats:.5,vel:.78,dur:1.2,perc:null},{pad:5,beats:1,vel:.88,dur:1.9,perc:null},{pad:6,beats:.75,vel:.84,dur:1.5,perc:null},{pad:5,beats:.75,vel:.8,dur:1.5,perc:null},{pad:3,beats:1,vel:.84,dur:1.8,perc:null},{pad:2,beats:.75,vel:.78,dur:1.4,perc:null},{pad:1,beats:.75,vel:.76,dur:1.4,perc:null},{pad:2,beats:.5,vel:.78,dur:1.2,perc:null},{pad:0,beats:1.75,vel:.88,dur:2.4,perc:null}]},pelog:{id:"pelog",name:"Pelog (Microtonal Gamelan)",origin:"Java & Bali, Indonesia",rootHz:277.18,cents:[0,120,270,540,680,800,960,1200],labels:["Ji","Ro","Lu","Pat","Ma","Nem","Pi","Ji'"],degrees:["1","2","3","4","5","6","7","1'"],description:'Asymmetrical seven-tone Indonesian gamelan tuning with non-Western microtonal intervals (120\xA2, 270\xA2, 540\xA2, 680\xA2), paired across bronze metallophones slightly detuned to produce a shimmering acoustic beat called ombak ("waves").',tempoBpm:96,percussionVoice:null,defaultVoice:"gamelan",phrase:[{pad:0,beats:.75,vel:.84,dur:2,perc:null},{pad:1,beats:.5,vel:.76,dur:1.5,perc:null},{pad:2,beats:.75,vel:.82,dur:1.8,perc:null},{pad:4,beats:1,vel:.88,dur:2.2,perc:null},{pad:5,beats:.5,vel:.8,dur:1.6,perc:null},{pad:4,beats:.75,vel:.82,dur:1.8,perc:null},{pad:2,beats:.75,vel:.8,dur:1.7,perc:null},{pad:3,beats:.5,vel:.76,dur:1.5,perc:null},{pad:1,beats:.75,vel:.78,dur:1.7,perc:null},{pad:0,beats:1.75,vel:.9,dur:2.8,perc:null}]},slendro:{id:"slendro",name:"Slendro (Equidistant Pentatonic)",origin:"Java & Bali, Indonesia",rootHz:293.66,cents:[0,240,480,720,960,1200,1440,1680],labels:["Ji","Ro","Lu","Ma","Nem","Ji'","Ro'","Lu'"],degrees:["1","2","3","5","6","1'","2'","3'"],description:"Ancient Indonesian five-tone gamelan system dividing the octave into nearly equal ~240-cent steps, creating floating, sunlit melodic symmetry treasured in Wayang Kulit shadow puppetry.",tempoBpm:100,percussionVoice:null,defaultVoice:"gamelan",phrase:[{pad:0,beats:.75,vel:.82,dur:1.9,perc:null},{pad:2,beats:.75,vel:.8,dur:1.8,perc:null},{pad:3,beats:.5,vel:.78,dur:1.5,perc:null},{pad:4,beats:1,vel:.86,dur:2.1,perc:null},{pad:5,beats:.75,vel:.88,dur:2,perc:null},{pad:4,beats:.5,vel:.76,dur:1.6,perc:null},{pad:3,beats:.75,vel:.82,dur:1.8,perc:null},{pad:2,beats:.5,vel:.78,dur:1.6,perc:null},{pad:1,beats:.75,vel:.8,dur:1.8,perc:null},{pad:0,beats:1.5,vel:.88,dur:2.6,perc:null}]},west_african_penta:{id:"west_african_penta",name:"Mand\xE9 / Kora Pentatonic",origin:"West Africa (Mali, Senegal, Guinea & Ghana)",rootHz:261.63,cents:[0,200,400,700,900,1200,1400,1600],labels:["Do","Re","Mi","Sol","La","Do'","Re'","Mi'"],degrees:["1","2","3","5","6","8","9","10"],description:"Radiant West African griot (jali) tuning used in kora kumbengo ostinatos and balafon polyrhythms, weaving cascading 12/8 melodic cycles over interlocking djembe and talking-drum pulses.",tempoBpm:118,percussionVoice:"djembe",defaultVoice:"kora",phrase:[{pad:0,beats:.5,vel:.86,dur:1.3,perc:"bass"},{pad:2,beats:.5,vel:.78,dur:1.1,perc:null},{pad:3,beats:.5,vel:.82,dur:1.2,perc:"tone"},{pad:5,beats:.75,vel:.9,dur:1.5,perc:"slap"},{pad:4,beats:.5,vel:.8,dur:1.1,perc:null},{pad:3,beats:.5,vel:.82,dur:1.2,perc:"bass"},{pad:4,beats:.5,vel:.78,dur:1.1,perc:"tone"},{pad:2,beats:.75,vel:.84,dur:1.3,perc:"slap"},{pad:1,beats:.5,vel:.76,dur:1,perc:null},{pad:3,beats:.5,vel:.82,dur:1.2,perc:"tone"},{pad:2,beats:.5,vel:.78,dur:1.1,perc:null},{pad:0,beats:1.25,vel:.9,dur:1.9,perc:"bass"}]},mbira_hexatonic:{id:"mbira_hexatonic",name:"Shona Mbira Nyamaropa",origin:"Southern & East Africa (Zimbabwe, Mozambique & Tanzania)",rootHz:293.66,cents:[0,200,350,500,700,900,1050,1200],labels:["1","2","3\u2193","4","5","6","7\u2193","1'"],degrees:["1","2","\u266D3+","4","5","6","\u266D7+","8"],description:"Traditional Shona Nyamaropa tuning featuring warm neutral thirds (350\xA2) and sevenths (1050\xA2) that give interlocking kushaura and kutsinhira mbira cycles their hypnotic acoustic shimmer.",tempoBpm:116,percussionVoice:"djembe",defaultVoice:"mbira",phrase:[{pad:0,beats:.5,vel:.86,dur:1.4,perc:"bass"},{pad:4,beats:.5,vel:.8,dur:1.3,perc:null},{pad:2,beats:.5,vel:.82,dur:1.3,perc:"tone"},{pad:5,beats:.5,vel:.84,dur:1.4,perc:null},{pad:7,beats:.75,vel:.88,dur:1.6,perc:"slap"},{pad:6,beats:.5,vel:.8,dur:1.3,perc:null},{pad:4,beats:.5,vel:.82,dur:1.4,perc:"bass"},{pad:3,beats:.5,vel:.78,dur:1.3,perc:null},{pad:2,beats:.5,vel:.82,dur:1.3,perc:"tone"},{pad:1,beats:.5,vel:.76,dur:1.2,perc:null},{pad:0,beats:1.25,vel:.88,dur:1.9,perc:"bass"}]},celtic_dorian:{id:"celtic_dorian",name:"Celtic Dorian Mode",origin:"Ireland, Scotland, Wales & Atlantic Europe",rootHz:293.66,cents:[0,200,300,500,700,900,1e3,1200],labels:["D","E","F","G","A","B","C","D'"],degrees:["1","2","\u266D3","4","5","6","\u266D7","8"],description:"Bittersweet yet buoyant modal backbone of Irish jigs, Scottish airs, and Breton ballads \u2014 combining a wistful minor third with a lifted natural sixth over a lilting 6/8 bodhr\xE1n pulse.",tempoBpm:116,percussionVoice:"bodhran",defaultVoice:"harp",phrase:[{pad:0,beats:.67,vel:.84,dur:1.2,perc:"bass"},{pad:2,beats:.33,vel:.74,dur:.8,perc:null},{pad:3,beats:.67,vel:.82,dur:1.1,perc:"tone"},{pad:4,beats:.67,vel:.88,dur:1.3,perc:"bass"},{pad:5,beats:.33,vel:.8,dur:.9,perc:null},{pad:6,beats:.67,vel:.84,dur:1.2,perc:"tone"},{pad:7,beats:.67,vel:.9,dur:1.4,perc:"bass"},{pad:5,beats:.33,vel:.78,dur:.9,perc:null},{pad:4,beats:.67,vel:.82,dur:1.2,perc:"tone"},{pad:2,beats:.67,vel:.78,dur:1.1,perc:null},{pad:0,beats:1.34,vel:.88,dur:2,perc:"bass"}]},iberian_phrygian:{id:"iberian_phrygian",name:"Andalusian Phrygian Dominant",origin:"Iberia & Mediterranean Basin",rootHz:329.63,cents:[0,100,400,500,700,800,1e3,1200],labels:["E","F","G\u266F","A","B","C","D","E'"],degrees:["1","\u266D2","3","4","5","\u266D6","\u266D7","8"],description:"Passionate flamenco and Mediterranean mode (modo flamenco) whose signature descending Andalusian cadence (A\u2013G\u2013F\u2013E) bridges North African, Romani, Sephardic, and Iberian musical heritage.",tempoBpm:110,percussionVoice:"darbuka",defaultVoice:"guitar",phrase:[{pad:4,beats:.75,vel:.86,dur:1.2,perc:"bass"},{pad:5,beats:.5,vel:.8,dur:.9,perc:"slap"},{pad:4,beats:.5,vel:.84,dur:1,perc:null},{pad:3,beats:.75,vel:.86,dur:1.2,perc:"bass"},{pad:2,beats:.75,vel:.9,dur:1.3,perc:"slap"},{pad:3,beats:.5,vel:.8,dur:.9,perc:null},{pad:2,beats:.5,vel:.84,dur:1,perc:"slap"},{pad:1,beats:.75,vel:.88,dur:1.3,perc:"bass"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:1,beats:.5,vel:.82,dur:1,perc:"slap"},{pad:0,beats:1.5,vel:.92,dur:2.1,perc:"bass"}]},nordic_lydian:{id:"nordic_lydian",name:"Nordic Folk Lydian (Kulning)",origin:"Scandinavia, Finland & Baltic Region",rootHz:349.23,cents:[0,200,400,600,700,900,1100,1200],labels:["F","G","A","B","C","D","E","F'"],degrees:["1","2","3","\u266F4","5","6","7","8"],description:"Luminous high-latitude modal palette inspired by ancient Scandinavian herding calls (kulning), Finnish kantele rune melodies, and Swedish nyckelharpa polskas with a shimmering raised fourth.",tempoBpm:88,percussionVoice:null,defaultVoice:"kantele",phrase:[{pad:0,beats:1,vel:.8,dur:1.8,perc:null},{pad:2,beats:.75,vel:.82,dur:1.5,perc:null},{pad:3,beats:.75,vel:.86,dur:1.6,perc:null},{pad:4,beats:1.25,vel:.9,dur:2,perc:null},{pad:6,beats:.75,vel:.82,dur:1.5,perc:null},{pad:7,beats:1,vel:.88,dur:1.9,perc:null},{pad:4,beats:.75,vel:.8,dur:1.6,perc:null},{pad:3,beats:.75,vel:.78,dur:1.5,perc:null},{pad:2,beats:.75,vel:.8,dur:1.6,perc:null},{pad:0,beats:1.5,vel:.86,dur:2.4,perc:null}]},balkan_aksak:{id:"balkan_aksak",name:"Balkan / Slavic Aksak Minor",origin:"Balkans, Eastern Europe & Caucasus",rootHz:293.66,cents:[0,200,300,600,700,800,1100,1200],labels:["D","E","F","G\u266F","A","B\u266D","C\u266F","D'"],degrees:["1","2","\u266D3","\u266F4","5","\u266D6","7","8"],description:'Dramatic Southeastern European scale featuring twin augmented seconds (\u266D3\u2013\u266F4 and \u266D6\u20137), traditionally propelled by asymmetrical "limping" aksak dance meters such as 7/8 (2+2+3).',tempoBpm:128,percussionVoice:"darbuka",defaultVoice:"bouzouki",phrase:[{pad:0,beats:.5,vel:.86,dur:1,perc:"bass"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:3,beats:.5,vel:.86,dur:1,perc:"slap"},{pad:4,beats:.75,vel:.9,dur:1.3,perc:"bass"},{pad:5,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:6,beats:.5,vel:.88,dur:1,perc:null},{pad:7,beats:.75,vel:.92,dur:1.3,perc:"bass"},{pad:5,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:4,beats:.5,vel:.84,dur:1,perc:null},{pad:3,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:0,beats:1.25,vel:.9,dur:1.8,perc:"bass"}]},andean_minor:{id:"andean_minor",name:"Andean Pentatonic Minor (Huayno)",origin:"Central Andes (Peru, Bolivia & Ecuador)",rootHz:220,cents:[0,300,500,700,1e3,1200,1500,1700],labels:["La","Do","Re","Mi","Sol","La'","Do'","Re'"],degrees:["1","\u266D3","4","5","\u266D7","8","\u266D10","11"],description:"Soaring highland pentatonic mode shared by Quechua and Aymara zampo\xF1a panpipes, quena flutes, and charango lutes \u2014 rising in sweeping mountain arcs over steady bombo leg\xFCero heartbeats.",tempoBpm:96,percussionVoice:"djembe",defaultVoice:"zampona",phrase:[{pad:0,beats:.75,vel:.82,dur:1.3,perc:"bass"},{pad:1,beats:.5,vel:.78,dur:1,perc:null},{pad:2,beats:.75,vel:.84,dur:1.3,perc:"tone"},{pad:3,beats:1.25,vel:.9,dur:1.8,perc:"bass"},{pad:4,beats:.75,vel:.84,dur:1.3,perc:null},{pad:5,beats:1.25,vel:.92,dur:1.9,perc:"bass"},{pad:4,beats:.5,vel:.8,dur:1,perc:"tone"},{pad:3,beats:.75,vel:.84,dur:1.3,perc:null},{pad:2,beats:.5,vel:.78,dur:1.1,perc:"tone"},{pad:1,beats:.75,vel:.8,dur:1.2,perc:null},{pad:0,beats:1.5,vel:.88,dur:2.1,perc:"bass"}]},tango_harmonic:{id:"tango_harmonic",name:"Rioplatense Tango Harmonic Minor",origin:"Argentina, Uruguay & Southern Cone",rootHz:220,cents:[0,200,300,500,700,800,1100,1200],labels:["A","B","C","D","E","F","G\u266F","A'"],degrees:["1","2","\u266D3","4","5","\u266D6","7","8"],description:"Smoldering harmonic minor scale of Buenos Aires and Montevideo salons, driven by dramatic bandone\xF3n bellows swells, syncopated 3-3-2 habanera phrasing, and crisp leading-tone resolutions.",tempoBpm:112,percussionVoice:null,defaultVoice:"bandoneon",phrase:[{pad:0,beats:.75,vel:.88,dur:1.1,perc:null},{pad:2,beats:.75,vel:.84,dur:1,perc:null},{pad:4,beats:.5,vel:.9,dur:.9,perc:null},{pad:5,beats:1,vel:.92,dur:1.4,perc:null},{pad:4,beats:.75,vel:.82,dur:1.1,perc:null},{pad:6,beats:.75,vel:.9,dur:1.2,perc:null},{pad:7,beats:1,vel:.94,dur:1.5,perc:null},{pad:5,beats:.5,vel:.82,dur:.9,perc:null},{pad:4,beats:.75,vel:.84,dur:1.1,perc:null},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:0,beats:1.5,vel:.9,dur:1.9,perc:null}]},caribbean_major:{id:"caribbean_major",name:"Caribbean Calypso / Steelpan Major",origin:"Caribbean, Central America & Tropical Americas",rootHz:261.63,cents:[0,200,400,500,700,900,1100,1200],labels:["C","D","E","F","G","A","B","C'"],degrees:["1","2","3","4","5","6","7","8"],description:"Sun-drenched Ionian major palette animated by syncopated calypso, soca, and Afro-Caribbean clave phrasing \u2014 sparkling on Trinidadian steelpans and Central American wooden marimbas.",tempoBpm:122,percussionVoice:"djembe",defaultVoice:"steelpan",phrase:[{pad:0,beats:.5,vel:.84,dur:1,perc:"bass"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.75,vel:.88,dur:1.2,perc:"slap"},{pad:5,beats:.5,vel:.84,dur:1,perc:null},{pad:4,beats:.5,vel:.82,dur:1,perc:"tone"},{pad:2,beats:.75,vel:.86,dur:1.2,perc:"bass"},{pad:3,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.5,vel:.84,dur:1,perc:"slap"},{pad:7,beats:.75,vel:.92,dur:1.4,perc:"bass"},{pad:5,beats:.5,vel:.82,dur:1,perc:"tone"},{pad:4,beats:.5,vel:.8,dur:1,perc:null},{pad:0,beats:1.25,vel:.9,dur:1.8,perc:"bass"}]},appalachian_mixolydian:{id:"appalachian_mixolydian",name:"Appalachian Mixolydian",origin:"North America (Appalachia, Roots & Folk)",rootHz:293.66,cents:[0,200,400,500,700,900,1e3,1200],labels:["D","E","F\u266F","G","A","B","C","D'"],degrees:["1","2","3","4","5","6","\u266D7","8"],description:"Earthy North American roots mode fusing Scots-Irish balladry with African-American banjo rhythms \u2014 distinguished by its soulful lowered seventh degree.",tempoBpm:118,percussionVoice:null,defaultVoice:"banjo",phrase:[{pad:0,beats:.5,vel:.84,dur:1,perc:null},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.5,vel:.86,dur:1,perc:null},{pad:5,beats:.5,vel:.82,dur:.9,perc:null},{pad:6,beats:.75,vel:.88,dur:1.2,perc:null},{pad:4,beats:.5,vel:.82,dur:1,perc:null},{pad:3,beats:.5,vel:.8,dur:.9,perc:null},{pad:2,beats:.5,vel:.82,dur:1,perc:null},{pad:1,beats:.5,vel:.76,dur:.9,perc:null},{pad:6,beats:.5,vel:.82,dur:1,perc:null},{pad:0,beats:1.25,vel:.88,dur:1.7,perc:null}]},polynesian_major:{id:"polynesian_major",name:"Oceanic & Polynesian Major",origin:"Polynesia, Melanesia, Micronesia & Oceania",rootHz:261.63,cents:[0,200,400,700,900,1100,1200,1400],labels:["C","D","E","G","A","B","C'","D'"],degrees:["1","2","3","5","6","7","8","9"],description:"Open, sunlit Pacific modal palette pairing airy pentatonic melodies with warm major-seventh ocean horizons, resonant island pahu drums, and plucked island lutes.",tempoBpm:98,percussionVoice:"djembe",defaultVoice:"guitar",phrase:[{pad:0,beats:.75,vel:.82,dur:1.4,perc:"bass"},{pad:2,beats:.75,vel:.8,dur:1.3,perc:null},{pad:3,beats:1,vel:.86,dur:1.6,perc:"tone"},{pad:4,beats:.75,vel:.84,dur:1.4,perc:null},{pad:6,beats:1,vel:.9,dur:1.8,perc:"bass"},{pad:5,beats:.75,vel:.82,dur:1.4,perc:null},{pad:4,beats:.75,vel:.8,dur:1.3,perc:"tone"},{pad:3,beats:.75,vel:.82,dur:1.4,perc:null},{pad:2,beats:.5,vel:.78,dur:1.2,perc:null},{pad:0,beats:1.5,vel:.88,dur:2.2,perc:"bass"}]},korean_pyeongjo:{id:"korean_pyeongjo",name:"Korean Pyeongjo & Gyemyeonjo",origin:"Korean Gugak Court & Pansori Folk Tradition",rootHz:261.63,cents:[0,200,500,700,900,1200,1400,1700],labels:["Hwang","Tae","Jung","Im","Nam","Hwang'","Tae'","Jung'"],degrees:["1","2","4","5","6","8","9","11"],description:"Expressive Korean anhemitonic pentatonic mode (Pyeongjo / Gyemyeonjo) shaped by deep nonghyeon string vibrato on the gayageum and geomungo.",tempoBpm:86,percussionVoice:"taiko",defaultVoice:"koto",phrase:[{pad:0,beats:1,vel:.84,dur:1.6,perc:"bass"},{pad:2,beats:.75,vel:.8,dur:1.4,perc:null},{pad:3,beats:1.25,vel:.88,dur:1.8,perc:"tone"},{pad:4,beats:.75,vel:.82,dur:1.3,perc:null},{pad:5,beats:1,vel:.9,dur:1.8,perc:"bass"},{pad:6,beats:.75,vel:.84,dur:1.4,perc:null},{pad:5,beats:.75,vel:.82,dur:1.4,perc:"tone"},{pad:3,beats:1,vel:.86,dur:1.6,perc:null},{pad:2,beats:.75,vel:.8,dur:1.4,perc:"tone"},{pad:0,beats:1.75,vel:.88,dur:2.4,perc:"bass"}]},mongolian_pentatonic:{id:"mongolian_pentatonic",name:"Steppe Pentatonic (Urtyn Duu & K\xFCy)",origin:"Mongolian & Central Asian Steppe Tradition",rootHz:220,cents:[0,200,400,700,900,1200,1400,1600],labels:["A","B","C\u266F","E","F\u266F","A'","B'","C\u266F'"],degrees:["1","2","3","5","6","8","9","10"],description:"Wide-spanning anhemitonic steppe pentatonic scale carried by Mongolian morin khuur horsehead fiddles, Kyrgyz komuz, and Kazakh dombra k\xFCy.",tempoBpm:92,percussionVoice:null,defaultVoice:"morin_khuur",phrase:[{pad:0,beats:1,vel:.84,dur:1.8,perc:null},{pad:3,beats:1,vel:.88,dur:1.8,perc:null},{pad:4,beats:.75,vel:.82,dur:1.5,perc:null},{pad:5,beats:1.25,vel:.92,dur:2.1,perc:null},{pad:7,beats:1,vel:.88,dur:1.9,perc:null},{pad:5,beats:.75,vel:.84,dur:1.5,perc:null},{pad:4,beats:.75,vel:.8,dur:1.4,perc:null},{pad:3,beats:1,vel:.86,dur:1.8,perc:null},{pad:1,beats:.75,vel:.78,dur:1.4,perc:null},{pad:0,beats:1.75,vel:.9,dur:2.5,perc:null}]},ethiopian_qenet:{id:"ethiopian_qenet",name:"Ethiopian Qenet (Tizita / Ambassel)",origin:"Horn of Africa \u2014 Ethiopian & Eritrean Qenet",rootHz:246.94,cents:[0,200,400,700,900,1200,1400,1600],labels:["B","C\u266F","D\u266F","F\u266F","G\u266F","B'","C\u266F'","D\u266F'"],degrees:["1","2","3","5","6","8","9","10"],description:"Distinctive Horn of Africa five-tone qenet tuning system (Tizita, Bati, Ambassel, Anchihoye) woven on the krar lyre and bowed masinko.",tempoBpm:100,percussionVoice:"djembe",defaultVoice:"kora",phrase:[{pad:0,beats:.67,vel:.84,dur:1.3,perc:"bass"},{pad:2,beats:.33,vel:.76,dur:.9,perc:null},{pad:3,beats:.67,vel:.86,dur:1.4,perc:"tone"},{pad:4,beats:.67,vel:.84,dur:1.3,perc:null},{pad:5,beats:1,vel:.9,dur:1.7,perc:"bass"},{pad:4,beats:.67,vel:.82,dur:1.2,perc:"tone"},{pad:3,beats:.33,vel:.78,dur:1,perc:null},{pad:2,beats:.67,vel:.84,dur:1.3,perc:"slap"},{pad:1,beats:.67,vel:.78,dur:1.2,perc:null},{pad:0,beats:1.34,vel:.88,dur:2.1,perc:"bass"}]},malagasy_valiha:{id:"malagasy_valiha",name:"Malagasy Valiha & Indian Ocean Modal",origin:"Madagascar & Western Indian Ocean Islands",rootHz:261.63,cents:[0,200,400,500,700,900,1100,1200],labels:["Do","Re","Mi","Fa","Sol","La","Si","Do'"],degrees:["1","2","3","4","5","6","7","8"],description:"Sparkling diatonic-modal harp-zither tuning of Madagascar's tubular bamboo valiha, blending Austronesian and East African island polyrhythms.",tempoBpm:114,percussionVoice:"djembe",defaultVoice:"harp",phrase:[{pad:0,beats:.5,vel:.84,dur:1.3,perc:"bass"},{pad:2,beats:.5,vel:.78,dur:1.2,perc:null},{pad:4,beats:.5,vel:.86,dur:1.4,perc:"tone"},{pad:6,beats:.5,vel:.82,dur:1.3,perc:null},{pad:7,beats:.75,vel:.9,dur:1.6,perc:"bass"},{pad:5,beats:.5,vel:.82,dur:1.3,perc:"tone"},{pad:4,beats:.5,vel:.84,dur:1.3,perc:null},{pad:3,beats:.5,vel:.78,dur:1.2,perc:"slap"},{pad:2,beats:.5,vel:.8,dur:1.2,perc:null},{pad:1,beats:.5,vel:.76,dur:1.1,perc:"tone"},{pad:0,beats:1.25,vel:.88,dur:2,perc:"bass"}]},east_african_lyre:{id:"east_african_lyre",name:"East African Rift Valley Pentatonic",origin:"East African Great Lakes & Rift Valley",rootHz:293.66,cents:[0,200,400,700,900,1200,1400,1600],labels:["D","E","F\u266F","A","B","D'","E'","F\u266F'"],degrees:["1","2","3","5","6","8","9","10"],description:"Interlocking five-tone tuning of the Luo nyatiti lyre, Baganda endongo, and East African ngoma percussion ensembles.",tempoBpm:116,percussionVoice:"djembe",defaultVoice:"kora",phrase:[{pad:0,beats:.5,vel:.86,dur:1.2,perc:"bass"},{pad:3,beats:.5,vel:.82,dur:1.2,perc:"tone"},{pad:2,beats:.5,vel:.8,dur:1.1,perc:null},{pad:4,beats:.5,vel:.86,dur:1.3,perc:"slap"},{pad:5,beats:.75,vel:.9,dur:1.5,perc:"bass"},{pad:4,beats:.5,vel:.82,dur:1.2,perc:null},{pad:3,beats:.5,vel:.84,dur:1.2,perc:"tone"},{pad:1,beats:.5,vel:.78,dur:1.1,perc:"slap"},{pad:2,beats:.5,vel:.82,dur:1.2,perc:null},{pad:0,beats:1.25,vel:.9,dur:1.9,perc:"bass"}]}},D_=["sitar","koto","guzheng","harp","kantele","oud","kora","charango","balalaika","bouzouki","guitar","banjo","berimbau","gamelan","steelpan","mbira","marimba","shakuhachi","zampona","flute","didgeridoo","bagpipes","duduk","alphorn","erhu","nyckelharpa","morin_khuur","kamancheh","bandoneon","accordion","tabla","djembe","darbuka","taiko","bodhran"],Ad=new Set(["tabla","djembe","darbuka","taiko","bodhran"]),Sd={veena:"sitar",sarod:"oud",rubab:"oud",saz:"bouzouki",baglama:"bouzouki",dombra:"balalaika",komuz:"balalaika",pipa:"koto",shamisen:"banjo",gayageum:"koto",geomungo:"koto",krar:"harp",begena:"harp",valiha:"harp",nyatiti:"kora",endongo:"kora",dramnyen:"oud",dranyen:"oud",guitarra_portuguesa:"guitar",arpa_paraguaya:"harp",dan_tranh:"guzheng",guqin:"guzheng",santoor:"kantele",qanun:"harp",cimbalom:"kantele",dulcimer:"kantele",zither:"kantele",mandolin:"bouzouki",ukulele:"charango",cuatro:"charango",tres:"guitar",cavaquinho:"charango",lute:"oud",acoustic_guitar:"guitar",flamenco_guitar:"guitar",kalimba:"mbira",likembe:"mbira",sanza:"mbira",balafon:"marimba",xylophone:"marimba",angklung:"gamelan",gong:"gamelan",bonang:"gamelan",saron:"gamelan",handpan:"steelpan",steel_drum:"steelpan",panpipe:"zampona",pan_flute:"zampona",siku:"zampona",quena:"flute",bansuri:"flute",dizi:"flute",ney:"shakuhachi",kaval:"flute",tin_whistle:"flute",ocarina:"flute",didjeridu:"didgeridoo",uilleann_pipes:"bagpipes",gaida:"bagpipes",zurna:"bagpipes",shehnai:"duduk",oboe:"duduk",clarinet:"duduk",horn:"alphorn",vuvuzela:"alphorn",shofar:"alphorn",violin:"nyckelharpa",fiddle:"nyckelharpa",hardanger_fiddle:"nyckelharpa",sarangi:"kamancheh",rebab:"kamancheh",masenqo:"kamancheh",masinko:"kamancheh",gadulka:"kamancheh",cello:"morin_khuur",gusle:"morin_khuur",concertina:"bandoneon",harmonium:"accordion",khaen:"accordion",sheng:"accordion",talking_drum:"djembe",conga:"djembe",bongo:"djembe",pahu:"taiko",bombo:"taiko",davul:"taiko",dhol:"tabla",mridangam:"tabla",doumbek:"darbuka",bendir:"bodhran",frame_drum:"bodhran",riq:"darbuka",cajon:"djembe",ngoma:"djembe",boduberu:"djembe",pandeiro:"bodhran",maracas:"darbuka"},Jl={sitar:{pluckPos:.14,brightness:.72,decaySec:2.3,excLowpass:.72,combDepth:.78,jawari:.24,bodyFormants:[{freq:340,q:2.2,gain:3.5},{freq:1950,q:2.8,gain:6},{freq:3300,q:2,gain:3}],lowpassHz:6800,bendCents:-24,bendSec:.065,droneFifth:!0,gain:.68},koto:{pluckPos:.15,brightness:.68,decaySec:2.1,excLowpass:.66,combDepth:.75,jawari:0,bodyFormants:[{freq:420,q:1.8,gain:2.5},{freq:1650,q:2,gain:4}],lowpassHz:6400,bendCents:28,bendSec:.075,gain:.74},guzheng:{pluckPos:.18,brightness:.74,decaySec:2.4,excLowpass:.7,combDepth:.72,jawari:0,bodyFormants:[{freq:380,q:1.6,gain:2.5},{freq:2100,q:1.8,gain:3.5}],lowpassHz:7200,chorusCents:2.4,bendCents:-18,bendSec:.06,gain:.7},harp:{pluckPos:.38,brightness:.44,decaySec:2.6,excLowpass:.38,combDepth:.55,jawari:0,bodyFormants:[{freq:240,q:1.2,gain:4},{freq:880,q:1.5,gain:2}],lowpassHz:4600,gain:.8},kantele:{pluckPos:.22,brightness:.76,decaySec:2.5,excLowpass:.72,combDepth:.68,jawari:0,bodyFormants:[{freq:620,q:1.5,gain:2.5},{freq:2550,q:1.8,gain:4}],lowpassHz:7600,chorusCents:1.8,gain:.72},oud:{pluckPos:.27,brightness:.42,decaySec:1.65,excLowpass:.44,combDepth:.64,jawari:0,bodyFormants:[{freq:190,q:1.8,gain:5},{freq:540,q:2,gain:3.5},{freq:1280,q:1.6,gain:1.5}],lowpassHz:3400,chorusCents:-3.2,gain:.78},kora:{pluckPos:.33,brightness:.56,decaySec:1.85,excLowpass:.52,combDepth:.62,jawari:0,bodyFormants:[{freq:340,q:2.2,gain:5.5},{freq:1120,q:1.9,gain:3}],lowpassHz:5200,gain:.78},charango:{pluckPos:.14,brightness:.78,decaySec:1.25,excLowpass:.75,combDepth:.76,jawari:0,minOctaveShiftHz:320,bodyFormants:[{freq:720,q:2,gain:3},{freq:1850,q:2.2,gain:4.5}],lowpassHz:7400,tremoloGhostSec:.048,chorusCents:3.5,gain:.68},balalaika:{pluckPos:.12,brightness:.8,decaySec:1.05,excLowpass:.78,combDepth:.8,jawari:0,bodyFormants:[{freq:560,q:2.2,gain:2.5},{freq:1450,q:2.4,gain:5}],lowpassHz:6800,tremoloGhostSec:.042,gain:.72},bouzouki:{pluckPos:.16,brightness:.74,decaySec:1.55,excLowpass:.72,combDepth:.74,jawari:0,bodyFormants:[{freq:440,q:1.8,gain:3},{freq:1380,q:2,gain:4.5},{freq:2700,q:1.6,gain:3}],lowpassHz:6800,chorusCents:5.2,gain:.7},guitar:{pluckPos:.25,brightness:.5,decaySec:1.9,excLowpass:.5,combDepth:.62,jawari:0,bodyFormants:[{freq:115,q:1.8,gain:4},{freq:260,q:1.6,gain:3.5},{freq:680,q:1.5,gain:2}],lowpassHz:4600,gain:.78},banjo:{pluckPos:.11,brightness:.84,decaySec:.92,excLowpass:.82,combDepth:.84,jawari:.06,bodyFormants:[{freq:310,q:2.4,gain:3},{freq:1750,q:2.6,gain:6.5},{freq:2950,q:2.2,gain:4}],lowpassHz:7200,skinClick:!0,gain:.7},berimbau:{pluckPos:.13,brightness:.7,decaySec:1.45,excLowpass:.76,combDepth:.74,jawari:.28,maxHz:240,gourdSweep:!0,bodyFormants:[{freq:520,q:3.2,gain:5.5},{freq:1320,q:2.8,gain:4}],lowpassHz:5200,gain:.72}};function an(a,e="harp"){if(!a||typeof a!="string")return e;let t=a.trim().toLowerCase().replace(/[\s-]+/g,"_");return D_.includes(t)?t:Sd[t]?Sd[t]:t.includes("drum")||t.includes("perc")||t.includes("tamb")?"djembe":t.includes("flut")||t.includes("pipe")||t.includes("whist")?"flute":t.includes("horn")||t.includes("trump")||t.includes("brass")?"alphorn":t.includes("fiddl")||t.includes("viol")||t.includes("bow")?"erhu":t.includes("bell")||t.includes("gong")||t.includes("metal")?"gamelan":t.includes("xylo")||t.includes("marim")||t.includes("wood")?"marimba":t.includes("accord")||t.includes("reed")||t.includes("organ")?"accordion":t.includes("guit")||t.includes("lute")||t.includes("string")?"guitar":t.includes("harp")||t.includes("zith")||t.includes("lyre")?"harp":e}function wn(a){if(!a)return"chinese_pentatonic";if(typeof a=="string")return Tt[a]?a:"chinese_pentatonic";let e=a.scaleId||a.scale||a.music?.scaleId||a.music?.scale;if(e&&Tt[e])return e;let t=String(a.subregion||a.region||"").toLowerCase();return t.includes("south asia")||t.includes("india")?"raga_yaman":t.includes("middle east")||t.includes("west asia")||t.includes("north africa")?"maqam_hijaz":t.includes("east asia")?"chinese_pentatonic":t.includes("south-eastern asia")||t.includes("southeast asia")?"pelog":t.includes("west africa")?"west_african_penta":t.includes("africa")?"mbira_hexatonic":t.includes("northern europe")?"nordic_lydian":t.includes("eastern europe")||t.includes("balkan")?"balkan_aksak":t.includes("southern europe")?"iberian_phrygian":t.includes("europe")?"celtic_dorian":t.includes("caribbean")||t.includes("central america")?"caribbean_major":t.includes("south america")?"andean_minor":t.includes("north america")?"appalachian_mixolydian":t.includes("oceania")||t.includes("pacific")?"polynesian_major":"chinese_pentatonic"}function Md(a,e=0,t="chinese_pentatonic"){let n=(Tt[t]||Tt.chinese_pentatonic).defaultVoice||"harp",s=a&&typeof a=="object"?a.instruments||a.music?.instruments||[]:[];if(typeof e=="string"&&e.trim()){let h=e.trim().toLowerCase();if(Array.isArray(s)){let d=s.find(u=>typeof u=="string"?u.toLowerCase()===h:String(u?.id||"").toLowerCase()===h||String(u?.voiceType||"").toLowerCase()===h||String(u?.name||"").toLowerCase()===h);if(d){let u=typeof d=="string"?d:d.voiceType||d.voice||d.id||d.name;return an(u,n)}}return an(h,n)}if(!Array.isArray(s)||s.length===0)return n;let o=((Number.isFinite(e)?Math.floor(e):0)%s.length+s.length)%s.length,l=s[o];if(typeof l=="string")return an(l,n);let c=l?.voiceType||l?.voice||l?.type||l?.id||l?.name;return an(c,n)}function N_(a,e){let t=a?.instruments||a?.music?.instruments||[];if(Array.isArray(t))for(let i of t){let n=typeof i=="string"?i:i?.voiceType||i?.voice||i?.type||i?.name,s=an(n,"");if(Ad.has(s))return s}return Tt[e]?.percussionVoice||null}var lr={sitar_raga:{title:"Raga Bag Bhim \u2014 Classical Hindustani Sitar & Tabla",region:"South Asia",authenticity:"field_recording",originCountries:["IN"],durationSec:20},tabla_rhythm:{title:"Hindustani Tabla \u2014 Classical Percussion Demo",region:"South Asia",authenticity:"studio_demo",originCountries:["IN"],durationSec:20},nepali_sarangi:{title:"Nepali Gandarbha Sarangi \u2014 Mountain Folk Strings",region:"Nepal & Central Himalayas",authenticity:"field_recording",originCountries:["NP"],durationSec:20},himalayan_folk:{title:"Gyuto Monastery Chanting \u2014 Himalayan Buddhist Tradition",region:"Eastern Himalayas (Bhutan & Tibet)",authenticity:"regional_standin",originCountries:[],durationSec:20},indian_ocean_percussion:{title:"Pandi Melam \u2014 South Asian Coastal Indian Ocean Percussion",region:"Indian Ocean & South Asian Coast",authenticity:"regional_standin",originCountries:["IN"],durationSec:20},koto_japan:{title:"Koto \u2014 Traditional Japanese 13-String Zither",region:"East Asia",authenticity:"field_recording",originCountries:["JP"],durationSec:20},shakuhachi_japan:{title:"Shika no T\u014Dne \u2014 Honkyoku Bamboo Shakuhachi Flute",region:"East Asia",authenticity:"field_recording",originCountries:["JP"],durationSec:20},guzheng_china:{title:"Yangguan Sandie \u2014 Classical Chinese Guqin Studio Performance",region:"East Asia",authenticity:"studio_demo",originCountries:["CN"],durationSec:20},erhu_china:{title:"Erquan Yingyue \u2014 Expressive Chinese Erhu",region:"East Asia",authenticity:"field_recording",originCountries:["CN"],durationSec:20},gayageum_korea:{title:"Traditional Gayageum \u2014 Korean 12-String Zither Demo",region:"East Asia",authenticity:"studio_demo",originCountries:[],durationSec:20},morin_khuur_mongolia:{title:"Tuvan Sygyt Overtone Singing \u2014 Steppe Khoomei Demo",region:"Inner Asia",authenticity:"studio_demo",originCountries:[],durationSec:20},oud_arabic:{title:"Solo Arabic Oud \u2014 Maqam Improvisation",region:"Middle East & North Africa",authenticity:"studio_demo",originCountries:[],durationSec:20},darbuka_middle_east:{title:"Egyptian Darbuka \u2014 Middle Eastern Goblet Drum Demo",region:"Middle East & North Africa",authenticity:"studio_demo",originCountries:["EG"],durationSec:16.6},santoor_persia:{title:"Concertino for Santur \u2014 Persian Hammered Dulcimer",region:"Persia & Iranian Plateau",authenticity:"field_recording",originCountries:["IR"],durationSec:20},duduk_armenia:{title:"Apricot-Wood Duduk \u2014 Armenian Double-Reed Demo",region:"Caucasus",authenticity:"studio_demo",originCountries:[],durationSec:20},saz_turkey:{title:"H\xFCseyni Saz Semaisi \u2014 Archival Turkish Classical Ensemble",region:"Anatolia",authenticity:"field_recording",originCountries:["TR"],durationSec:20},komuz_central_asia:{title:"Uzbek Traditional Folk Ensemble \u2014 Central Asian Silk Road",region:"Central Asia",authenticity:"field_recording",originCountries:["UZ"],durationSec:20},gamelan_indonesia:{title:"Kraton Ngayogyakarta Gamelan \u2014 Royal Javanese Court Ensemble",region:"Southeast Asia",authenticity:"field_recording",originCountries:["ID"],durationSec:20},khaen_southeast_asia:{title:"Piphat Temple Ensemble \u2014 Wat Khung Taphao, Thailand",region:"Southeast Asia",authenticity:"field_recording",originCountries:["TH"],durationSec:20},dan_bau_vietnam:{title:"L\xEAn Ng\xE0n \u2014 Vietnamese \u0110\xE0n B\u1EA7u Monochord",region:"Southeast Asia",authenticity:"field_recording",originCountries:["VN"],durationSec:20},kora_west_africa:{title:"West African Kora & Calabash \u2014 Live Performance",region:"West Africa",authenticity:"regional_standin",originCountries:[],durationSec:20},djembe_balafon_africa:{title:"S\xE9noufo Balafon & Djembe \u2014 West African Polyrhythm",region:"West Africa",authenticity:"field_recording",originCountries:["CI"],durationSec:20},east_african_ngoma:{title:"Swahili Coast Ngoma \u2014 Traditional Tanzanian Dance Song",region:"East Africa & Great Lakes",authenticity:"field_recording",originCountries:["TZ"],durationSec:20},central_african_folk:{title:"Toi Carre et la Rumba \u2014 Traditional Congolese Lari Ensemble",region:"Central Africa & Congo Basin",authenticity:"field_recording",originCountries:["CG","CD"],durationSec:20},mbira_southern_africa:{title:"Kalimba (Lamellophone) \u2014 Acoustic Tuning Sample",region:"Southern Africa",authenticity:"studio_demo",originCountries:["ZW"],durationSec:13.5},krar_ethiopia:{title:"Ethiopian Begena Lyre \u2014 Plucked Scale Demonstration",region:"Horn of Africa",authenticity:"studio_demo",originCountries:["ET"],durationSec:20},valiha_madagascar:{title:"Iny Hono Izy Ravorona \u2014 Malagasy Bamboo Valiha",region:"Madagascar & Western Indian Ocean",authenticity:"field_recording",originCountries:["MG"],durationSec:20},bagpipes_celtic:{title:"Skye Boat Song \u2014 Scottish Highland Bagpipes",region:"Celtic & British Isles",authenticity:"field_recording",originCountries:["GB"],durationSec:20},celtic_harp:{title:"Ar C'hrao\xF1v Kelvez \u2014 Traditional Breton Celtic Harp",region:"Atlantic Celtic Europe",authenticity:"field_recording",originCountries:["FR"],durationSec:20},flamenco_guitar:{title:"Tango de Triana \u2014 Home Acoustic Flamenco Demonstration",region:"Spain & Iberia",authenticity:"studio_demo",originCountries:["ES"],durationSec:20},italian_folk:{title:"Celebre Tarantella \u2014 Traditional Neapolitan Ensemble",region:"Italy & Central Mediterranean",authenticity:"field_recording",originCountries:["IT"],durationSec:20},portuguese_fado:{title:"Tic Tac Fado \u2014 Portuguese Guitarra & Fado Ensemble",region:"Portugal & Lusophone Atlantic",authenticity:"field_recording",originCountries:["PT"],durationSec:20},nyckelharpa_nordic:{title:"Swedish Nyckelharpa \u2014 Museum Acoustic Sound Example",region:"Scandinavia & North Atlantic",authenticity:"studio_demo",originCountries:["SE"],durationSec:20},kantele_nordic:{title:"5-String Kantele \u2014 Plucked Acoustic Sample",region:"Finland & Baltic Finnic Europe",authenticity:"studio_demo",originCountries:["FI"],durationSec:20},german_folk:{title:"Solang der alte Peter (1929) \u2014 Bavarian Tegernseer L\xE4ndler",region:"Germany & Bavarian Alps",authenticity:"field_recording",originCountries:["DE"],durationSec:20},alphorn_alpine:{title:"Swiss Alphorn Ensemble at Walensee \u2014 Alpine Horn",region:"Alpine Europe (Switzerland, Austria & Liechtenstein)",authenticity:"field_recording",originCountries:["CH"],durationSec:20},accordion_musette:{title:"Joinville-Musette (1935) \u2014 French Bal-Musette Accordion",region:"Western Europe (France & Benelux)",authenticity:"field_recording",originCountries:["FR"],durationSec:20},central_europe_folk:{title:"Cs\xE1rd\xE1s (Monti) \u2014 Concert Band Arrangement",region:"Central Europe (Hungary, Czechia & Slovakia)",authenticity:"studio_demo",originCountries:[],durationSec:20},polish_baltic_folk:{title:"Zakuka\u0142a Kukoveczka (1946) \u2014 Traditional Polish Folk Song",region:"Poland & Baltic Europe",authenticity:"field_recording",originCountries:["PL"],durationSec:20},balalaika_slavic:{title:"Dudochka \u2014 Traditional Ukrainian Bandura Dance",region:"Ukraine",authenticity:"field_recording",originCountries:["UA"],durationSec:20},russian_balalaika:{title:"Kalinka \u2014 Archival Russian Folk Song",region:"Russia & East Slavic Tradition",authenticity:"field_recording",originCountries:["RU"],durationSec:20},bouzouki_greek:{title:"Tha Se Klepso \u2014 Greek Rebetiko Bouzouki",region:"Greece & Eastern Mediterranean",authenticity:"field_recording",originCountries:["GR"],durationSec:20},balkan_folk:{title:"Oj Javore i Kolo (1904) \u2014 Traditional Serbian Kolo",region:"Balkans & Southeastern Europe",authenticity:"field_recording",originCountries:["RS"],durationSec:20},bandoneon_tango:{title:"La Gaucha Manuela (1912) \u2014 Buenos Aires Bandone\xF3n Tango Quartet",region:"Southern Cone (Argentina & Uruguay)",authenticity:"field_recording",originCountries:["AR"],durationSec:20},paraguayan_harp:{title:"Alma Llanera \u2014 South American Diatonic Folk Harp",region:"Paraguay & South American Folk Harp",authenticity:"regional_standin",originCountries:["VE"],durationSec:20},zampona_andean:{title:"Sikus Malta (Ira & Arka) \u2014 Andean Zampo\xF1a Panpipe Ensemble",region:"Central Andes",authenticity:"field_recording",originCountries:["PE"],durationSec:20},charango_andean:{title:"Peras Peras \u2014 Cusco Andean Folk Harp (Arpa Cusque\xF1a)",region:"Andean Highlands",authenticity:"field_recording",originCountries:["PE"],durationSec:20},samba_brazil:{title:"Samba de Fato (1932) \u2014 Traditional Rio de Janeiro Samba",region:"Brazil",authenticity:"field_recording",originCountries:["BR"],durationSec:20},marimba_latin:{title:"Las Chiapanecas \u2014 Chiapas Wooden Marimba",region:"Mesoamerica & Central America",authenticity:"field_recording",originCountries:["MX"],durationSec:20},steelpan_caribbean:{title:"Court House Scandal (1957) \u2014 Bahamian Calypso",region:"Caribbean",authenticity:"field_recording",originCountries:["BS"],durationSec:20},banjo_north_america:{title:"Don't Let Your Deal Go Down \u2014 Appalachian Banjo",region:"North America",authenticity:"field_recording",originCountries:["US"],durationSec:20},didgeridoo_australia:{title:"Eucalyptus Didgeridoo \u2014 Studio Acoustic Demonstration",region:"Australia",authenticity:"studio_demo",originCountries:[],durationSec:20},polynesian_pacific:{title:"M\u0101ori Waiata \u2014 Waiheke Island Kapa Haka Ensemble",region:"Polynesia & Pacific Islands",authenticity:"field_recording",originCountries:["NZ"],durationSec:20}},cr={NP:"nepali_sarangi",TZ:"east_african_ngoma",KE:"east_african_ngoma",UG:"east_african_ngoma",RW:"east_african_ngoma",BI:"east_african_ngoma",SS:"east_african_ngoma",CD:"central_african_folk",CG:"central_african_folk",AO:"central_african_folk",CF:"central_african_folk",GA:"central_african_folk",GQ:"central_african_folk",CM:"central_african_folk",SO:"krar_ethiopia",DE:"german_folk",RU:"russian_balalaika",BY:"russian_balalaika",PL:"polish_baltic_folk",LT:"polish_baltic_folk",LV:"polish_baltic_folk"},or={IN:"sitar_raga",BD:"sitar_raga",PK:"tabla_rhythm",LK:"tabla_rhythm",NP:"nepali_sarangi",BT:"himalayan_folk",MV:"indian_ocean_percussion",JP:"koto_japan",CN:"guzheng_china",SG:"guzheng_china",TW:"erhu_china",KR:"gayageum_korea",KP:"gayageum_korea",MN:"morin_khuur_mongolia",IR:"santoor_persia",AF:"santoor_persia",AZ:"santoor_persia",TJ:"santoor_persia",AM:"duduk_armenia",GE:"duduk_armenia",TR:"saz_turkey",KZ:"komuz_central_asia",KG:"komuz_central_asia",UZ:"komuz_central_asia",TM:"komuz_central_asia",BH:"darbuka_middle_east",LB:"darbuka_middle_east",LY:"darbuka_middle_east",QA:"darbuka_middle_east",EG:"oud_arabic",SA:"oud_arabic",MA:"oud_arabic",DZ:"oud_arabic",TN:"oud_arabic",JO:"oud_arabic",SY:"oud_arabic",IQ:"oud_arabic",KW:"oud_arabic",AE:"oud_arabic",OM:"oud_arabic",YE:"oud_arabic",PS:"oud_arabic",IL:"oud_arabic",SD:"oud_arabic",MR:"oud_arabic",ID:"gamelan_indonesia",MY:"gamelan_indonesia",BN:"gamelan_indonesia",TL:"gamelan_indonesia",PH:"gamelan_indonesia",TH:"khaen_southeast_asia",LA:"khaen_southeast_asia",KH:"khaen_southeast_asia",MM:"khaen_southeast_asia",VN:"dan_bau_vietnam",ML:"kora_west_africa",SN:"kora_west_africa",GM:"kora_west_africa",GN:"kora_west_africa",GW:"kora_west_africa",CV:"kora_west_africa",NE:"kora_west_africa",CI:"djembe_balafon_africa",BF:"djembe_balafon_africa",GH:"djembe_balafon_africa",NG:"djembe_balafon_africa",TG:"djembe_balafon_africa",BJ:"djembe_balafon_africa",SL:"djembe_balafon_africa",LR:"djembe_balafon_africa",TD:"djembe_balafon_africa",ST:"djembe_balafon_africa",TZ:"east_african_ngoma",KE:"east_african_ngoma",UG:"east_african_ngoma",RW:"east_african_ngoma",BI:"east_african_ngoma",SS:"east_african_ngoma",CD:"central_african_folk",CG:"central_african_folk",AO:"central_african_folk",CF:"central_african_folk",GA:"central_african_folk",GQ:"central_african_folk",CM:"central_african_folk",ET:"krar_ethiopia",ER:"krar_ethiopia",DJ:"krar_ethiopia",SO:"krar_ethiopia",MG:"valiha_madagascar",KM:"valiha_madagascar",MU:"valiha_madagascar",SC:"valiha_madagascar",ZW:"mbira_southern_africa",ZM:"mbira_southern_africa",MW:"mbira_southern_africa",MZ:"mbira_southern_africa",ZA:"mbira_southern_africa",BW:"mbira_southern_africa",NA:"mbira_southern_africa",LS:"mbira_southern_africa",SZ:"mbira_southern_africa",GB:"bagpipes_celtic",IE:"celtic_harp",ES:"flamenco_guitar",PT:"portuguese_fado",IT:"italian_folk",SM:"italian_folk",VA:"italian_folk",MT:"italian_folk",GR:"bouzouki_greek",CY:"bouzouki_greek",SE:"nyckelharpa_nordic",NO:"nyckelharpa_nordic",IS:"nyckelharpa_nordic",DK:"nyckelharpa_nordic",FI:"kantele_nordic",EE:"kantele_nordic",CH:"alphorn_alpine",AT:"alphorn_alpine",LI:"alphorn_alpine",DE:"german_folk",FR:"accordion_musette",BE:"accordion_musette",NL:"accordion_musette",LU:"accordion_musette",MC:"accordion_musette",AD:"accordion_musette",HU:"central_europe_folk",CZ:"central_europe_folk",SK:"central_europe_folk",PL:"polish_baltic_folk",LT:"polish_baltic_folk",LV:"polish_baltic_folk",UA:"balalaika_slavic",RU:"russian_balalaika",BY:"russian_balalaika",RS:"balkan_folk",HR:"balkan_folk",BA:"balkan_folk",ME:"balkan_folk",MK:"balkan_folk",AL:"balkan_folk",BG:"balkan_folk",RO:"balkan_folk",SI:"balkan_folk",XK:"balkan_folk",MD:"balkan_folk",AR:"bandoneon_tango",UY:"bandoneon_tango",PY:"paraguayan_harp",PE:"zampona_andean",EC:"zampona_andean",CL:"zampona_andean",BO:"charango_andean",BR:"samba_brazil",MX:"marimba_latin",GT:"marimba_latin",BZ:"marimba_latin",HN:"marimba_latin",SV:"marimba_latin",NI:"marimba_latin",CR:"marimba_latin",PA:"marimba_latin",CO:"marimba_latin",CU:"marimba_latin",DO:"marimba_latin",VE:"marimba_latin",TT:"steelpan_caribbean",JM:"steelpan_caribbean",BB:"steelpan_caribbean",BS:"steelpan_caribbean",HT:"steelpan_caribbean",AG:"steelpan_caribbean",DM:"steelpan_caribbean",GD:"steelpan_caribbean",KN:"steelpan_caribbean",LC:"steelpan_caribbean",VC:"steelpan_caribbean",GY:"steelpan_caribbean",SR:"steelpan_caribbean",US:"banjo_north_america",CA:"banjo_north_america",AU:"didgeridoo_australia",NZ:"polynesian_pacific",FJ:"polynesian_pacific",WS:"polynesian_pacific",TO:"polynesian_pacific",PG:"polynesian_pacific",VU:"polynesian_pacific",SB:"polynesian_pacific",KI:"polynesian_pacific",MH:"polynesian_pacific",FM:"polynesian_pacific",NR:"polynesian_pacific",PW:"polynesian_pacific",TV:"polynesian_pacific"},cs={sitar:"sitar_raga",tabla:"tabla_rhythm",sarangi:"nepali_sarangi",dramnyen:"himalayan_folk",boduberu:"indian_ocean_percussion",koto:"koto_japan",shakuhachi:"shakuhachi_japan",guzheng:"guzheng_china",erhu:"erhu_china",gayageum:"gayageum_korea",morin_khuur:"morin_khuur_mongolia",oud:"oud_arabic",darbuka:"darbuka_middle_east",santoor:"santoor_persia",duduk:"duduk_armenia",saz:"saz_turkey",komuz:"komuz_central_asia",gamelan:"gamelan_indonesia",khaen:"khaen_southeast_asia",kora:"kora_west_africa",djembe:"djembe_balafon_africa",ngoma:"east_african_ngoma",nyatiti:"east_african_ngoma",endongo:"east_african_ngoma",likembe:"central_african_folk",sanza:"central_african_folk",mbira:"mbira_southern_africa",krar:"krar_ethiopia",begena:"krar_ethiopia",valiha:"valiha_madagascar",bagpipes:"bagpipes_celtic",harp:"celtic_harp",guitar:"flamenco_guitar",mandolin:"italian_folk",guitarra_portuguesa:"portuguese_fado",arpa_paraguaya:"paraguayan_harp",nyckelharpa:"nyckelharpa_nordic",kantele:"kantele_nordic",cimbalom:"central_europe_folk",kankles:"polish_baltic_folk",alphorn:"alphorn_alpine",accordion:"accordion_musette",bandura:"balalaika_slavic",balalaika:"russian_balalaika",domra:"russian_balalaika",bouzouki:"bouzouki_greek",bandoneon:"bandoneon_tango",zampona:"zampona_andean",charango:"charango_andean",berimbau:"samba_brazil",marimba:"marimba_latin",steelpan:"steelpan_caribbean",banjo:"banjo_north_america",didgeridoo:"didgeridoo_australia"},F_={raga_yaman:"sitar_raga",raga_bhairav:"sitar_raga",maqam_hijaz:"oud_arabic",maqam_bayati:"oud_arabic",yo_pentatonic:"koto_japan",in_pentatonic:"shakuhachi_japan",chinese_pentatonic:"guzheng_china",korean_pyeongjo:"gayageum_korea",mongolian_pentatonic:"morin_khuur_mongolia",ethiopian_qenet:"krar_ethiopia",malagasy_valiha:"valiha_madagascar",east_african_lyre:"east_african_ngoma",pelog:"gamelan_indonesia",slendro:"gamelan_indonesia",west_african_penta:"kora_west_africa",mbira_hexatonic:"mbira_southern_africa",celtic_dorian:"celtic_harp",iberian_phrygian:"flamenco_guitar",nordic_lydian:"nyckelharpa_nordic",balkan_aksak:"balkan_folk",andean_minor:"zampona_andean",tango_harmonic:"bandoneon_tango",caribbean_major:"steelpan_caribbean",appalachian_mixolydian:"banjo_north_america",polynesian_major:"polynesian_pacific"};function U_(a){if(!a||typeof a!="string")return"";let e=a.trim();return/^(https?:|data:|blob:|\/|\.\.?\/)/i.test(e)?e:`./${e}`}function Td(a,e=null){if(!a)return"koto_japan";if(typeof a=="string"){if(lr[a])return a;let o=a.trim().toUpperCase();return or[o]?or[o]:"koto_japan"}let t=a.instruments||a.music?.instruments||[];if(e!=null&&e!==0){let o=null;if(typeof e=="number"&&Array.isArray(t)&&t[e]){let l=t[e];o=typeof l=="string"?l:l.voiceType||l.id||l.name}else typeof e=="string"&&e.trim()&&(o=e.trim());if(o){let l=o.toLowerCase().replace(/[\s-]+/g,"_");if(lr[l])return l;if(cs[l])return cs[l];let c=an(l,"");if(c&&cs[c])return cs[c]}}let i=String(a.iso2||a.cca2||a.code||"").toUpperCase();if(i&&cr[i])return cr[i];let n=a.musicTrackId||a.musicTrack?.trackId||a.musicTrack?.id||a.music?.trackId;if(n&&lr[n])return n;if(i&&or[i])return or[i];let s=Array.isArray(t)&&t[0]?typeof t[0]=="string"?t[0]:t[0].voiceType||t[0].id||t[0].name:null;if(s){let o=an(s,"");if(o&&cs[o])return cs[o]}let r=wn(a);return F_[r]||"sitar_raga"}var hr=class{constructor(){this.ctx=null,this.melodicBus=null,this.directBus=null,this.percBus=null,this.reverbNode=null,this.compressor=null,this.analyser=null,this.masterGain=null,this._whiteNoiseBuf=null,this._pinkNoiseBuf=null,this._jawariCurve=null,this._ksCache=new Map,this._musicManifest={},this._manifestPromise=null,this._audioBufCache=new Map,this._audioFetchPromises=new Map,this._unlocked=!1,this._muted=!1,this._notesPlayed=0,this._lastVoice=null,this._lastScale=null,this._lastActivityUntil=0,this._lastFreqHz=330,this._activeEnergy=0,this._audioSource="idle",this._currentTrackId=null,this._currentTrackTitle=null,this._currentTrackPerformer=null,this._currentTrackLicense=null,this._currentTrackSourceFile=null,this._currentTrackAuthenticity=null,this._loopEnabled=!0,this._sessionLoop=!0,this._playbackStartCtxTime=0,this._playbackStartWallMs=0,this._playbackDurationSec=0,this._loopOverlapSec=.85,this._activeTrackBuffer=null,this._activeTrackVolume=.94,this._activeLoopSources=[],this._loopScheduleTimer=null,this._melodyToken=0,this._melodyTimers=[],this._melodyPlaying=!1,this._melodyOnEnd=null,this._activeDroneStop=null,this._activeTrackSource=null,this._activeTrackGain=null,this._activeHtmlAudio=null,this._padPulseInterval=null,this._lastRadioTime=0,this._lastRadioIso=null,this._radioToken=0,this._radioTimers=[],this._radioSource=null,this._radioGain=null,this._radioHtmlAudio=null,this._analyserBuf=new Uint8Array(64),this._padAnalysisBuf=new Uint8Array(64)}async loadManifests(e="./assets/audio/music/manifest.json"){return e&&typeof e=="object"?(this._musicManifest={...this._musicManifest,...e},this._musicManifest):typeof e=="string"&&typeof fetch=="function"?(this._manifestPromise||(this._manifestPromise=fetch(e).then(t=>t.ok?t.json():{}).then(t=>(t&&typeof t=="object"&&(this._musicManifest={...this._musicManifest,...t}),this._musicManifest)).catch(()=>this._musicManifest)),this._manifestPromise):this._musicManifest}_ensureManifestLazy(){Object.keys(this._musicManifest).length===0&&!this._manifestPromise&&typeof window<"u"&&typeof fetch=="function"&&this.loadManifests("./assets/audio/music/manifest.json")}getTrackInfo(e,t=null){this._ensureManifestLazy();let i=typeof e=="string"?e.trim().length===2?e.trim().toUpperCase():"":String(e?.iso2||e?.cca2||e?.code||"").trim().toUpperCase(),n=t==null||t===0,s=e&&typeof e=="object"&&e.musicTrack&&typeof e.musicTrack=="object"?e.musicTrack:null,r=s&&(s.trackId||s.id||e.musicTrackId)||"",o;n&&i&&cr[i]?o=cr[i]:n&&s&&s.file?o=r||Td(e):o=Td(e,t);let l=this._musicManifest[o]||{},c=lr[o]||{},h=n&&s&&r===o?s:null,d=l.file||h?.file||`assets/audio/music/${o}.m4a`,u=Array.isArray(l.originCountries)?l.originCountries:Array.isArray(c.originCountries)?c.originCountries:Array.isArray(h?.originCountries)?h.originCountries:[],p=l.authenticity||c.authenticity||h?.authenticity||"studio_demo";return(p==="field_recording"&&(!Array.isArray(u)||u.length===0||i&&!u.includes(i))||p==="studio_demo"&&i&&Array.isArray(u)&&u.length>0&&!u.includes(i))&&(p="regional_standin"),{trackId:o,file:d,url:U_(d),title:l.title||c.title||h?.title||"Traditional World Music",performer:l.performer||h?.performer||"Wikimedia Commons Recording",sourceFile:l.sourceFile||h?.sourceFile||"",license:l.license||h?.license||"CC BY-SA / Public Domain",authenticity:p,originCountries:u,region:l.region||c.region||h?.region||e?.musicRegionLabel||"",durationSec:l.durationSec||c.durationSec||h?.durationSec||20}}setLoop(e){if(this._loopEnabled=!!e,this._sessionLoop=this._loopEnabled,this._activeHtmlAudio)try{this._activeHtmlAudio.loop=this._loopEnabled}catch{}if(this._melodyPlaying&&this._activeTrackBuffer&&this.ctx)if(this._loopEnabled){if(!this._loopScheduleTimer&&this._activeLoopSources.length>0){let t=this._activeLoopSources[this._activeLoopSources.length-1],i=this._activeTrackBuffer.duration||this._playbackDurationSec||20,n=i>=4?.85:Math.min(.35,i*.2),s=Math.max(this.ctx.currentTime+.05,t.endCtxTime-n);this._scheduleNextLoopPass(this._melodyToken,this._activeTrackBuffer,this._activeTrackVolume,s,n)}}else{this._loopScheduleTimer&&(clearTimeout(this._loopScheduleTimer),this._loopScheduleTimer=null);let t=this.ctx.currentTime,i=[];for(let n of this._activeLoopSources)if(n.startCtxTime>t+.05)try{n.src.onended=null,n.src.stop()}catch{}else i.push(n);this._activeLoopSources=i}return this._loopEnabled}isLoopEnabled(){return!!this._loopEnabled}getPlaybackProgress(){let e=Math.round((this._playbackDurationSec||0)*100)/100,t=!!(this._melodyPlaying?this._sessionLoop:this._loopEnabled);if(!this._melodyPlaying)return{currentTime:0,duration:e,ratio:0,looping:t};if(this._activeHtmlAudio){let o=Number.isFinite(this._activeHtmlAudio.duration)&&this._activeHtmlAudio.duration>0?this._activeHtmlAudio.duration:e||20,l=Number.isFinite(this._activeHtmlAudio.currentTime)?We(this._activeHtmlAudio.currentTime,0,o):0,c=o>0?We(l/o,0,1):0;return{currentTime:Math.round(l*100)/100,duration:Math.round(o*100)/100,ratio:Math.round(c*1e4)/1e4,looping:t}}let i=e>0?e:20,n=0;this.ctx&&this._playbackStartCtxTime>0?n=Math.max(0,this.ctx.currentTime-this._playbackStartCtxTime):this._playbackStartWallMs>0&&(n=Math.max(0,(performance.now()-this._playbackStartWallMs)/1e3));let s=t?n%i:We(n,0,i),r=i>0?We(s/i,0,1):0;return{currentTime:Math.round(s*100)/100,duration:Math.round(i*100)/100,ratio:Math.round(r*1e4)/1e4,looping:t}}async _loadAudioBuffer(e){if(!e||!this.ctx||typeof fetch!="function")return null;if(this._audioBufCache.has(e))return this._audioBufCache.get(e);if(this._audioFetchPromises.has(e))return this._audioFetchPromises.get(e);let t=fetch(e).then(i=>{if(!i.ok)throw new Error(`HTTP ${i.status} for ${e}`);return i.arrayBuffer()}).then(i=>this.ctx?this.ctx.decodeAudioData(i.slice(0)):null).then(i=>{if(this._audioFetchPromises.delete(e),i){if(this._audioBufCache.size>=28){let n=this._audioBufCache.keys().next().value;this._audioBufCache.delete(n)}this._audioBufCache.set(e,i)}return i}).catch(i=>{throw this._audioFetchPromises.delete(e),i});return this._audioFetchPromises.set(e,t),t}unlock(){if(typeof window>"u")return!1;let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;try{if(this.ctx||(this.ctx=new e,this._buildMasterChain()),this.ctx.state==="suspended"){let t=this.ctx.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}if(!this._unlocked&&this.ctx){let t=this.ctx.createBuffer(1,1,this.ctx.sampleRate),i=this.ctx.createBufferSource();i.buffer=t,i.connect(this.ctx.destination),i.start(0),this._unlocked=!0}return!0}catch{return!1}}_buildMasterChain(){let e=this.ctx;this.melodicBus=e.createGain(),this.melodicBus.gain.value=.9,this.directBus=e.createGain(),this.directBus.gain.value=.96,this.percBus=e.createGain(),this.percBus.gain.value=.86;let t=e.createGain();t.gain.value=.34;let i=e.createGain();i.gain.value=.14,this.reverbNode=e.createConvolver(),this.reverbNode.buffer=this._createWarmHallImpulse(e);let n=e.createBiquadFilter();n.type="highpass",n.frequency.value=120;let s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=3900,this.compressor=e.createDynamicsCompressor(),this.compressor.threshold.value=-14,this.compressor.knee.value=18,this.compressor.ratio.value=3.8,this.compressor.attack.value=.004,this.compressor.release.value=.16,this.analyser=e.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.analyser.minDecibels=-86,this.analyser.maxDecibels=-12,this.masterGain=e.createGain(),this.masterGain.gain.value=this._muted?0:.88,this.melodicBus.connect(this.compressor),this.directBus.connect(this.compressor),this.percBus.connect(this.compressor),this.melodicBus.connect(t),this.percBus.connect(i),t.connect(this.reverbNode),i.connect(this.reverbNode),this.reverbNode.connect(n),n.connect(s),s.connect(this.compressor),this.compressor.connect(this.analyser),this.analyser.connect(this.masterGain),this.masterGain.connect(e.destination),this._whiteNoiseBuf=this._createNoiseBuffer(e,1.8,!1),this._pinkNoiseBuf=this._createNoiseBuffer(e,1.8,!0),this._jawariCurve=this._createJawariCurve()}_createWarmHallImpulse(e){let t=e.sampleRate,n=Math.floor(t*1.75),s=e.createBuffer(2,n,t),r=Kl(421987),o=[{ms:13,gainL:.42,gainR:.24},{ms:21,gainL:.22,gainR:.38},{ms:33,gainL:.3,gainR:.2},{ms:46,gainL:.18,gainR:.28},{ms:61,gainL:.2,gainR:.16}];for(let l=0;l<2;l++){let c=s.getChannelData(l),h=Math.floor(t*(.011+l*.0018));for(let p of o){let g=Math.floor(p.ms/1e3*t);g<n&&(c[g]+=(l===0?p.gainL:p.gainR)*.55)}let d=0,u=0;for(let p=h;p<n;p++){let g=(p-h)/(n-h),_=Math.pow(1-g,2.75)*(1-Math.exp(-g*28)),m=r()*2-1,f=.24+.58*g;d=d+(1-f)*(m-d),u=u+(1-f*.85)*(d-u),c[p]+=u*_*.65}}return s}_createNoiseBuffer(e,t,i){let n=Math.floor(e.sampleRate*t),s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0),o=Kl(i?99123:55117);if(!i){for(let _=0;_<n;_++)r[_]=o()*2-1;return s}let l=0,c=0,h=0,d=0,u=0,p=0,g=0;for(let _=0;_<n;_++){let m=o()*2-1;l=.99886*l+m*.0555179,c=.99332*c+m*.0750759,h=.969*h+m*.153852,d=.8665*d+m*.3104856,u=.55*u+m*.5329522,p=-.7616*p-m*.016898,r[_]=(l+c+h+d+u+p+g+m*.5362)*.11,g=m*.115926}return s}_createJawariCurve(){let t=new Float32Array(512);for(let i=0;i<512;i++){let n=i*2/511-1,s=n>0?Math.tanh(n*2.4):Math.tanh(n*1.45);t[i]=We(n*.72+s*.32,-1,1)}return t}getContext(){return this.unlock(),this.ctx}getMelodicBus(){return this.unlock(),this.melodicBus||this.masterGain||null}getDirectBus(){return this.unlock(),this.directBus||this.melodicBus||this.masterGain||null}notifyExternalAudioActivity(e=600,t=240){let i=performance.now();this._lastActivityUntil=Math.max(this._lastActivityUntil,i+e),this._lastFreqHz=We(t||240,80,2400),this._activeEnergy=Math.max(this._activeEnergy,.75)}getScaleNotes(e){let t=wn(e),i=Tt[t]||Tt.chinese_pentatonic;return i.cents.slice(0,8).map((n,s)=>({index:s,label:i.labels[s]||String(s+1),degree:i.degrees[s]||String(s+1),freqHz:k_(i.rootHz,n),cents:n}))}getScaleInfo(e){let t=wn(e),i=Tt[t]||Tt.chinese_pentatonic,n=this.getScaleNotes(t);return{id:i.id,name:i.name,origin:i.origin,rootHz:i.rootHz,cents:[...i.cents],intervals:i.cents.map(s=>`${s}\xA2`).join(" \xB7 "),labels:[...i.labels],degrees:[...i.degrees],description:i.description,scholarNote:`${i.description} (${i.origin}; intervals: ${i.cents.map(s=>`${s}\xA2`).join(", ")})`,notes:n}}playNote(e,t,{velocity:i=.78,duration:n=1.4}={}){this.unlock();let s=an(e,"harp"),r=Number.isFinite(t)?We(t,28,12e3):261.63,o=We(Number.isFinite(i)?i:.78,.03,1),l=We(Number.isFinite(n)?n:1.4,.08,7);if(this._notesPlayed+=1,this._lastVoice=s,this._lastFreqHz=r,this._activeEnergy=Math.max(this._activeEnergy,o),this._lastActivityUntil=Math.max(this._lastActivityUntil,performance.now()+Math.min(l*1e3,2400)),!this.ctx||!this.melodicBus)return;let c=this.ctx.currentTime+.004;Jl[s]?this._playKarplusString(s,r,o,l,c):s==="gamelan"||s==="steelpan"||s==="mbira"||s==="marimba"?this._playIdiophone(s,r,o,l,c):s==="shakuhachi"||s==="zampona"||s==="flute"||s==="didgeridoo"||s==="bagpipes"||s==="duduk"||s==="alphorn"?this._playAerophone(s,r,o,l,c):s==="erhu"||s==="nyckelharpa"||s==="morin_khuur"||s==="kamancheh"||s==="bandoneon"||s==="accordion"?this._playBowedOrReed(s,r,o,l,c):this._playMembranophone(s,r,o,l,c)}_getKarplusBuffer(e,t,i){let n=Jl[e],s=this.ctx.sampleRate,r=`${e}:${Math.round(t*10)}:${Math.round(i*10)}`;if(this._ksCache.has(r))return this._ksCache.get(r);let o=We(i,.6,3),l=Math.floor(s*o),c=this.ctx.createBuffer(1,l,s),h=c.getChannelData(0),u=.5*(1-n.brightness*.65),p=s/t,g=Math.max(2.1,p-u),_=Math.floor(g),m=g-_,f=(1-m)/(1+m),b=Math.max(8,o*t),v=We(Math.pow(.001,1/b),.94,.99965),y=Kl(Math.round(t*131)^e.charCodeAt(0)*997),A=new Float32Array(_),M=0,S=0;for(let Q=0;Q<_;Q++){let O=y()*2-1;M=M+n.excLowpass*(O-M),A[Q]=M,S+=M}let C=S/_;for(let Q=0;Q<_;Q++)A[Q]-=C;let T=Math.max(1,Math.min(_-1,Math.round(_*n.pluckPos))),x=n.combDepth||.65,R=new Float32Array(A);for(let Q=0;Q<_;Q++){let O=Q>=T?R[Q-T]:0;A[Q]=R[Q]-x*O}let I=0,P=A[_-1],F=0,G=0,D=0,q=0,z=1e-4,ie=n.jawari||0;for(let Q=0;Q<l;Q++){let O=A[I],Y=(1-u)*O+u*P;P=O;let ue=f*Y+F-f*G;F=Y,G=ue;let se=ue*v;if(ie>0&&Q<l*.55){let Le=Math.tanh(se*2.8)-se;se=se+ie*.14*Le}A[I]=se,I+=1,I>=_&&(I=0);let ye=O-D+.996*q;D=O,q=ye,h[Q]=ye;let we=ye<0?-ye:ye;we>z&&(z=we)}let re=.86/z,K=Math.min(Math.floor(s*.0025),l),fe=Math.min(Math.floor(s*.035),l);for(let Q=0;Q<l;Q++){let O=h[Q]*re;Q<K&&(O*=.5-.5*Math.cos(Math.PI*Q/K));let Y=l-1-Q;Y<fe&&(O*=.5-.5*Math.cos(Math.PI*Y/fe)),h[Q]=O}if(this._ksCache.size>=120){let Q=this._ksCache.keys().next().value;this._ksCache.delete(Q)}return this._ksCache.set(r,c),c}_playKarplusString(e,t,i,n,s){let r=this.ctx,o=Jl[e],l=t;if(o.minOctaveShiftHz&&l<o.minOctaveShiftHz&&(l*=2),o.maxHz&&l>o.maxHz)for(;l>o.maxHz;)l*=.5;let c=Math.max(n,o.decaySec*.85),h=this._getKarplusBuffer(e,l,o.decaySec),d=(u,p,g=0)=>{let _=r.createBufferSource();_.buffer=h;let m=(Math.random()-.5)*2.8+g;if(o.bendCents&&p>.5){let S=Math.pow(2,(o.bendCents+m)/1200),C=Math.pow(2,m/1200);_.playbackRate.setValueAtTime(S,u),_.playbackRate.exponentialRampToValueAtTime(C,u+(o.bendSec||.065))}else _.playbackRate.setValueAtTime(Math.pow(2,m/1200),u);let f=_;if(o.jawari>.1&&this._jawariCurve){let S=r.createWaveShaper();S.curve=this._jawariCurve,S.oversample="2x",f.connect(S),f=S}if(o.gourdSweep){let S=r.createBiquadFilter();S.type="bandpass",S.Q.value=3.2,S.frequency.setValueAtTime(420,u),S.frequency.exponentialRampToValueAtTime(1420,u+.16),S.frequency.exponentialRampToValueAtTime(620,u+Math.min(c,.9)),f.connect(S),f=S}if(o.bodyFormants)for(let S of o.bodyFormants){let C=r.createBiquadFilter();C.type="peaking",C.frequency.value=S.freq,C.Q.value=S.q,C.gain.value=S.gain,f.connect(C),f=C}let b=r.createBiquadFilter();b.type="lowpass";let v=We(o.lowpassHz*(.58+.52*i),900,12e3);b.frequency.setValueAtTime(v,u),f.connect(b);let y=r.createGain(),A=o.gain*i*p;y.gain.setValueAtTime(A,u);let M=u+Math.min(h.duration,c+.35);y.gain.setValueAtTime(A,Math.max(u+.04,M-.18)),y.gain.linearRampToValueAtTime(1e-4,M),b.connect(y),y.connect(this.melodicBus),_.start(u),_.stop(M+.02)};if(d(s,1,0),o.chorusCents&&d(s+.008,.42,o.chorusCents),o.tremoloGhostSec&&d(s+o.tremoloGhostSec,.34,2),o.skinClick){let u=r.createOscillator(),p=r.createGain();u.type="triangle",u.frequency.setValueAtTime(290,s),u.frequency.exponentialRampToValueAtTime(145,s+.045),p.gain.setValueAtTime(.11*i,s),p.gain.exponentialRampToValueAtTime(1e-4,s+.055),u.connect(p),p.connect(this.melodicBus),u.start(s),u.stop(s+.06)}if(o.droneFifth){let u=l>360?l*.5:l,p=[u*.5,u*.75];for(let g of p){let _=r.createOscillator(),m=r.createBiquadFilter(),f=r.createGain();_.type="sawtooth",_.frequency.setValueAtTime(g,s),m.type="bandpass",m.frequency.setValueAtTime(g*3.1,s),m.Q.value=2.8,f.gain.setValueAtTime(1e-4,s),f.gain.linearRampToValueAtTime(.045*i,s+.14),f.gain.exponentialRampToValueAtTime(1e-4,s+c*.95),_.connect(m),m.connect(f),f.connect(this.melodicBus),_.start(s),_.stop(s+c)}}}_playIdiophone(e,t,i,n,s){let r=this.ctx;if(e==="gamelan"){let c=Math.max(n,2.2),h=[{ratio:.5,amp:.16,decay:c*1.05,beatHz:.6},{ratio:1,amp:.54,decay:c,beatHz:2.1},{ratio:2.756,amp:.24,decay:c*.48,beatHz:2.8},{ratio:5.404,amp:.1,decay:c*.22,beatHz:0}];for(let d of h){let u=We(t*d.ratio,40,11e3),p=d.beatHz>0?[-d.beatHz,d.beatHz]:[0];for(let g of p){let _=r.createOscillator(),m=r.createGain();_.type="sine",_.frequency.setValueAtTime(We(u+g,40,11500),s);let f=d.amp/p.length*i*.72;m.gain.setValueAtTime(1e-4,s),m.gain.linearRampToValueAtTime(f,s+.006),m.gain.exponentialRampToValueAtTime(1e-4,s+d.decay),_.connect(m),m.connect(this.melodicBus),_.start(s),_.stop(s+d.decay+.03)}}this._playNoiseBurst(s,.022,1450,2.2,.14*i,this.melodicBus);return}if(e==="steelpan"){let c=Math.max(n*.9,1.35),h=[{ratio:1,amp:.55,decay:c},{ratio:2,amp:.34,decay:c*.68},{ratio:3.01,amp:.16,decay:c*.36},{ratio:4.04,amp:.07,decay:c*.18}];for(let d of h){let u=r.createOscillator(),p=r.createGain();u.type="sine";let g=We(t*d.ratio,60,12e3);u.frequency.setValueAtTime(g*1.008,s),u.frequency.exponentialRampToValueAtTime(g,s+.032),p.gain.setValueAtTime(1e-4,s),p.gain.linearRampToValueAtTime(d.amp*i*.68,s+.004),p.gain.exponentialRampToValueAtTime(1e-4,s+d.decay),u.connect(p),p.connect(this.melodicBus),u.start(s),u.stop(s+d.decay+.03)}this._playNoiseBurst(s,.016,2600,2.5,.13*i,this.melodicBus);return}if(e==="mbira"){let c=Math.max(n,1.65),h=[{ratio:1,amp:.58,decay:c},{ratio:2.92,amp:.22,decay:c*.42},{ratio:6.18,amp:.09,decay:c*.16}];for(let d of h){let u=r.createOscillator(),p=r.createGain();u.type="sine",u.frequency.setValueAtTime(We(t*d.ratio,60,12e3),s),p.gain.setValueAtTime(1e-4,s),p.gain.linearRampToValueAtTime(d.amp*i*.72,s+.003),p.gain.exponentialRampToValueAtTime(1e-4,s+d.decay),u.connect(p),p.connect(this.melodicBus),u.start(s),u.stop(s+d.decay+.03)}this._playNoiseBurst(s,Math.min(c*.45,.42),4600,1.4,.055*i,this.melodicBus);return}let o=Math.max(n*.78,.95),l=[{ratio:1,amp:.72,decay:o},{ratio:3.98,amp:.24,decay:o*.22},{ratio:9.6,amp:.05,decay:.055}];for(let c of l){let h=r.createOscillator(),d=r.createGain();h.type="sine",h.frequency.setValueAtTime(We(t*c.ratio,50,11e3),s),d.gain.setValueAtTime(1e-4,s),d.gain.linearRampToValueAtTime(c.amp*i*.74,s+.004),d.gain.exponentialRampToValueAtTime(1e-4,s+c.decay),h.connect(d),d.connect(this.melodicBus),h.start(s),h.stop(s+c.decay+.03)}this._playNoiseBurst(s,.018,720,1.8,.12*i,this.melodicBus)}_playAerophone(e,t,i,n,s){let r=this.ctx,o=Math.max(n,1.05);if(e==="didgeridoo"){let y=t;for(;y>110;)y*=.5;for(;y<62;)y*=2;let A=Math.max(o,1.55),M=r.createOscillator(),S=r.createOscillator();M.type="sawtooth",S.type="triangle",M.frequency.setValueAtTime(y,s),S.frequency.setValueAtTime(y*2,s);let C=r.createGain();C.gain.value=.7;let T=r.createGain();T.gain.value=.45,M.connect(C),S.connect(T),T.connect(C);let x=r.createBiquadFilter();x.type="bandpass",x.Q.value=4.2,x.frequency.setValueAtTime(360,s),x.frequency.exponentialRampToValueAtTime(640,s+A*.45),x.frequency.exponentialRampToValueAtTime(410,s+A);let R=r.createBiquadFilter();R.type="bandpass",R.Q.value=5,R.frequency.setValueAtTime(980,s),R.frequency.exponentialRampToValueAtTime(1750,s+A*.55),R.frequency.exponentialRampToValueAtTime(1120,s+A);let I=r.createOscillator(),P=r.createGain();I.frequency.value=5.2,P.gain.value=260,I.connect(P),P.connect(R.frequency);let F=r.createBiquadFilter();F.type="lowpass",F.frequency.value=2600;let G=r.createGain();G.gain.setValueAtTime(1e-4,s),G.gain.linearRampToValueAtTime(.68*i,s+.09),G.gain.setValueAtTime(.62*i,Math.max(s+.12,s+A-.22)),G.gain.exponentialRampToValueAtTime(1e-4,s+A),C.connect(x),C.connect(R);let D=r.createBiquadFilter();D.type="lowpass",D.frequency.value=210;let q=r.createGain();q.gain.value=.55,C.connect(D),D.connect(q),x.connect(F),R.connect(F),q.connect(F),F.connect(G),G.connect(this.melodicBus),M.start(s),S.start(s),I.start(s),M.stop(s+A+.04),S.stop(s+A+.04),I.stop(s+A+.04);return}if(e==="shakuhachi"||e==="zampona"||e==="flute"){let y=e==="shakuhachi",A=e==="zampona",M=r.createOscillator(),S=r.createOscillator();M.type="sine",S.type=A?"triangle":"sine",y?(M.frequency.setValueAtTime(t*.985,s),M.frequency.exponentialRampToValueAtTime(t,s+.11)):M.frequency.setValueAtTime(t,s),S.frequency.setValueAtTime(t*(A?3:2),s);let C=r.createOscillator(),T=r.createGain();C.frequency.value=y?5.1:5.5,T.gain.setValueAtTime(1e-4,s),T.gain.linearRampToValueAtTime(t*(y?.011:.008),s+.25),C.connect(T),T.connect(M.frequency);let x=r.createGain();x.gain.value=A?.16:y?.22:.14;let R=r.createGain();R.gain.value=1,M.connect(R),S.connect(x),x.connect(R);let I=r.createBiquadFilter();I.type="lowpass",I.frequency.value=y?3200:A?3800:4400;let P=r.createGain(),F=y?.095:A?.038:.055,G=(y?.56:A?.52:.54)*i;if(P.gain.setValueAtTime(1e-4,s),P.gain.linearRampToValueAtTime(G,s+F),P.gain.setValueAtTime(G*.85,Math.max(s+F+.05,s+o*.72)),P.gain.exponentialRampToValueAtTime(1e-4,s+o),R.connect(I),I.connect(P),P.connect(this.melodicBus),this._pinkNoiseBuf){let D=r.createBufferSource();D.buffer=this._pinkNoiseBuf,D.loop=!0;let q=r.createBiquadFilter();q.type="bandpass",q.frequency.value=We(t*(y?2.4:2),600,5200),q.Q.value=A?2.6:1.9;let z=r.createGain(),ie=(y?.26:A?.24:.14)*i;z.gain.setValueAtTime(1e-4,s),z.gain.linearRampToValueAtTime(ie,s+.025),z.gain.exponentialRampToValueAtTime(ie*.26,s+.15),z.gain.exponentialRampToValueAtTime(1e-4,s+o*.92),D.connect(q),q.connect(z),z.connect(this.melodicBus),D.start(s,Math.random()*.5),D.stop(s+o)}M.start(s),S.start(s),C.start(s),M.stop(s+o+.04),S.stop(s+o+.04),C.stop(s+o+.04);return}let l=e==="bagpipes",c=e==="duduk",h=t;e==="alphorn"&&h>330&&(h*=.5);let d=r.createOscillator();d.type="sawtooth",l?(d.frequency.setValueAtTime(h*1.122,s),d.frequency.setValueAtTime(h,s+.026)):c?(d.frequency.setValueAtTime(h*.985,s),d.frequency.exponentialRampToValueAtTime(h,s+.09)):d.frequency.setValueAtTime(h,s);let u=r.createOscillator(),p=r.createGain();u.frequency.value=c?4.8:4.2,p.gain.setValueAtTime(1e-4,s),p.gain.linearRampToValueAtTime(l?1e-4:h*(c?.014:.005),s+.22),u.connect(p),p.connect(d.frequency);let g=r.createBiquadFilter();g.type="peaking",g.frequency.value=l?980:c?540:420,g.Q.value=l?3:c?2.6:2,g.gain.value=l?7.5:c?6.5:5;let _=r.createBiquadFilter();_.type="peaking",_.frequency.value=l?2150:c?1180:940,_.Q.value=2.6,_.gain.value=l?6:c?3.5:3;let m=r.createBiquadFilter();m.type="lowpass",e==="alphorn"?(m.frequency.setValueAtTime(380,s),m.frequency.exponentialRampToValueAtTime(2100,s+.14),m.frequency.exponentialRampToValueAtTime(1200,s+o)):m.frequency.value=l?3600:1850;let f=r.createGain(),b=l?.018:c?.11:.085,v=(l?.34:c?.44:.48)*i;if(f.gain.setValueAtTime(1e-4,s),f.gain.linearRampToValueAtTime(v,s+b),f.gain.setValueAtTime(v*.9,Math.max(s+b+.04,s+o*.78)),f.gain.exponentialRampToValueAtTime(1e-4,s+o),d.connect(g),g.connect(_),_.connect(m),m.connect(f),f.connect(this.melodicBus),d.start(s),u.start(s),d.stop(s+o+.04),u.stop(s+o+.04),l){let y=h>340?h*.25:h*.5;for(let A of[1,1.5]){let M=r.createOscillator(),S=r.createBiquadFilter(),C=r.createGain();M.type="sawtooth",M.frequency.value=We(y*A,70,500),S.type="lowpass",S.frequency.value=950,C.gain.setValueAtTime(1e-4,s),C.gain.linearRampToValueAtTime(.085*i,s+.08),C.gain.exponentialRampToValueAtTime(1e-4,s+o*1.05),M.connect(S),S.connect(C),C.connect(this.melodicBus),M.start(s),M.stop(s+o*1.08)}}}_playBowedOrReed(e,t,i,n,s){let r=this.ctx,o=Math.max(n,1.05);if(e==="bandoneon"||e==="accordion"){let v=e==="bandoneon",y=v?[0,4.8]:[-7.2,0,7.2],A=r.createBiquadFilter();A.type="peaking",A.frequency.value=v?1150:1450,A.Q.value=1.6,A.gain.value=4.5;let M=r.createBiquadFilter();M.type="lowpass",M.frequency.setValueAtTime(v?1200:1900,s),M.frequency.exponentialRampToValueAtTime(v?2900:3400,s+o*.42),M.frequency.exponentialRampToValueAtTime(v?1500:2100,s+o);let S=r.createGain(),C=(v?.36:.34)*i;S.gain.setValueAtTime(1e-4,s),S.gain.linearRampToValueAtTime(C*.72,s+.032),S.gain.linearRampToValueAtTime(C,s+o*.42),S.gain.exponentialRampToValueAtTime(1e-4,s+o),A.connect(M),M.connect(S),S.connect(this.melodicBus);for(let T of y){let x=r.createOscillator();x.type=v&&T!==0?"square":"sawtooth",x.frequency.setValueAtTime(t*Math.pow(2,T/1200),s);let R=r.createGain();R.gain.value=(v&&T!==0?.45:1)/y.length,x.connect(R),R.connect(A),x.start(s),x.stop(s+o+.04)}return}let l=t;e==="morin_khuur"&&l>360&&(l*=.5);let c={erhu:{f1:840,f2:1950,lp:4200,vibHz:5.8,vibDepth:.017,slide:.963,slideSec:.095,attack:.085},nyckelharpa:{f1:470,f2:1380,lp:4600,vibHz:5.2,vibDepth:.009,slide:.992,slideSec:.045,attack:.055},morin_khuur:{f1:290,f2:820,lp:2800,vibHz:4.6,vibDepth:.014,slide:.975,slideSec:.085,attack:.095},kamancheh:{f1:680,f2:1760,lp:4500,vibHz:6,vibDepth:.016,slide:.972,slideSec:.075,attack:.07}},h=c[e]||c.erhu,d=r.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(l*h.slide,s),d.frequency.exponentialRampToValueAtTime(l,s+h.slideSec);let u=r.createOscillator(),p=r.createGain();u.frequency.value=h.vibHz,p.gain.setValueAtTime(1e-4,s),p.gain.linearRampToValueAtTime(l*h.vibDepth,s+.24),u.connect(p),p.connect(d.frequency);let g=r.createBiquadFilter();g.type="peaking",g.frequency.value=h.f1,g.Q.value=2.6,g.gain.value=6.5;let _=r.createBiquadFilter();_.type="peaking",_.frequency.value=h.f2,_.Q.value=2.4,_.gain.value=4.5;let m=r.createBiquadFilter();m.type="lowpass",m.frequency.value=h.lp;let f=r.createGain(),b=.4*i;if(f.gain.setValueAtTime(1e-4,s),f.gain.linearRampToValueAtTime(b,s+h.attack),f.gain.setValueAtTime(b*.88,Math.max(s+h.attack+.05,s+o*.72)),f.gain.exponentialRampToValueAtTime(1e-4,s+o),d.connect(g),g.connect(_),_.connect(m),m.connect(f),f.connect(this.melodicBus),d.start(s),u.start(s),d.stop(s+o+.04),u.stop(s+o+.04),this._playNoiseBurst(s,Math.min(o*.75,.7),h.f2*1.1,2.5,.038*i,this.melodicBus),e==="nyckelharpa"){let v=r.createOscillator(),y=r.createGain();v.type="triangle",v.frequency.setValueAtTime(We(l*2,120,6e3),s),y.gain.setValueAtTime(1e-4,s),y.gain.linearRampToValueAtTime(.065*i,s+.14),y.gain.exponentialRampToValueAtTime(1e-4,s+o*1.35),v.connect(y),y.connect(this.melodicBus),v.start(s),v.stop(s+o*1.38)}}_playMembranophone(e,t,i,n,s){let r=this.ctx,o=this.percBus||this.melodicBus;if(e==="tabla"){let _=We(t,180,620),m=t<340,f=[{ratio:1,amp:.62,decay:.52},{ratio:1.5,amp:.24,decay:.28},{ratio:2,amp:.28,decay:.34}];for(let b of f){let v=r.createOscillator(),y=r.createGain();v.type="sine",v.frequency.setValueAtTime(_*b.ratio*1.04,s),v.frequency.exponentialRampToValueAtTime(_*b.ratio,s+.04),y.gain.setValueAtTime(1e-4,s),y.gain.linearRampToValueAtTime(b.amp*i*.72,s+.003),y.gain.exponentialRampToValueAtTime(1e-4,s+b.decay),v.connect(y),y.connect(o),v.start(s),v.stop(s+b.decay+.02)}if(m){let b=We(t*.34,72,132),v=r.createOscillator(),y=r.createGain();v.type="sine",v.frequency.setValueAtTime(b,s),v.frequency.exponentialRampToValueAtTime(b*1.38,s+.14),v.frequency.exponentialRampToValueAtTime(b*1.12,s+.38),y.gain.setValueAtTime(1e-4,s),y.gain.linearRampToValueAtTime(.62*i,s+.007),y.gain.exponentialRampToValueAtTime(1e-4,s+.45),v.connect(y),y.connect(o),v.start(s),v.stop(s+.48)}this._playNoiseBurst(s,.02,3200,2.5,.16*i,o);return}if(e==="taiko"){let _=We(t*.27,54,128),m=r.createOscillator(),f=r.createOscillator(),b=r.createGain();m.type="triangle",f.type="sine",m.frequency.setValueAtTime(_*1.6,s),m.frequency.exponentialRampToValueAtTime(_,s+.11),f.frequency.setValueAtTime(_*1.25,s),f.frequency.exponentialRampToValueAtTime(_*.72,s+.16);let v=r.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(620,s),v.frequency.exponentialRampToValueAtTime(180,s+.55),b.gain.setValueAtTime(1e-4,s),b.gain.linearRampToValueAtTime(.92*i,s+.005),b.gain.exponentialRampToValueAtTime(1e-4,s+.76),m.connect(v),f.connect(v),v.connect(b),b.connect(o),m.start(s),f.start(s),m.stop(s+.8),f.stop(s+.8);let y=t>480;this._playNoiseBurst(s,y?.032:.048,y?2600:580,y?3.5:1.4,(y?.34:.28)*i,o);return}if(e==="darbuka"){let _=t>=380,m=_?We(t*.78,260,560):We(t*.42,90,175),f=_?.14:.38,b=r.createOscillator(),v=r.createGain();b.type=_?"triangle":"sine",b.frequency.setValueAtTime(m*(_?1.35:1.55),s),b.frequency.exponentialRampToValueAtTime(m,s+(_?.032:.075)),v.gain.setValueAtTime(1e-4,s),v.gain.linearRampToValueAtTime((_?.58:.78)*i,s+.003),v.gain.exponentialRampToValueAtTime(1e-4,s+f),b.connect(v),v.connect(o),b.start(s),b.stop(s+f+.02),this._playNoiseBurst(s,_?.042:.024,_?3500:1200,_?2.4:1.6,(_?.36:.14)*i,o);return}if(e==="bodhran"){let _=We(t*.34,78,170),m=r.createOscillator(),f=r.createGain();m.type="sine",m.frequency.setValueAtTime(_*1.25,s),m.frequency.exponentialRampToValueAtTime(_,s+.07),m.frequency.exponentialRampToValueAtTime(_*1.14,s+.24);let b=r.createBiquadFilter();b.type="peaking",b.frequency.value=320,b.Q.value=1.8,b.gain.value=4.5,f.gain.setValueAtTime(1e-4,s),f.gain.linearRampToValueAtTime(.76*i,s+.008),f.gain.exponentialRampToValueAtTime(1e-4,s+.42),m.connect(b),b.connect(f),f.connect(o),m.start(s),m.stop(s+.45),this._playNoiseBurst(s,.035,950,1.5,.18*i,o);return}let l=t>=430,c=t<290,h=c?We(t*.38,76,130):l?We(t*.65,240,420):We(t*.54,155,250),d=c?.44:l?.18:.32,u=r.createOscillator(),p=r.createGain();u.type=l?"triangle":"sine",u.frequency.setValueAtTime(h*1.52,s),u.frequency.exponentialRampToValueAtTime(h,s+.068);let g=r.createBiquadFilter();g.type="peaking",g.frequency.value=250,g.Q.value=1.8,g.gain.value=c?5:2.5,p.gain.setValueAtTime(1e-4,s),p.gain.linearRampToValueAtTime((l?.6:.8)*i,s+.004),p.gain.exponentialRampToValueAtTime(1e-4,s+d),u.connect(g),g.connect(p),p.connect(o),u.start(s),u.stop(s+d+.02),this._playNoiseBurst(s,l?.045:.025,l?2100:1050,l?2:1.5,(l?.38:.16)*i,o)}_playNoiseBurst(e,t,i,n,s,r){if(!this.ctx||!this._whiteNoiseBuf)return;let o=this.ctx,l=o.createBufferSource();l.buffer=this._whiteNoiseBuf;let c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=We(i,120,1e4),c.Q.value=n;let h=o.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(s,e+Math.min(.004,t*.2)),h.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(c),c.connect(h),h.connect(r),l.start(e,Math.random()*.4),l.stop(e+t+.02)}playScalePad(e,t,i=0){this.unlock();let n=wn(e),s=this.getScaleNotes(n),r=(Math.floor(t||0)%s.length+s.length)%s.length,o=s[r],l=Md(e,i,n);return this._lastScale=n,this.playNote(l,o.freqHz,{velocity:.82,duration:1.5}),{index:o.index,label:o.label,degree:o.degree,freqHz:o.freqHz,cents:o.cents,voiceType:l,scaleId:n}}playScaleNote(e,t,i=0){return this.playScalePad(e,t,i)}playTraditionalMelody(e,t={}){this.unlock(),this.stopMelody(),this._stopRadioWhisper(!0);let i=0,n=null,s=null,r=1,o=null;typeof t=="string"||typeof t=="number"?i=t:t&&typeof t=="object"&&(i=t.voiceType??t.instrumentId??t.instrumentIndex??0,n=t.onNote||null,s=t.onEnd||null,typeof t.loop=="boolean"&&(o=t.loop),typeof t.volume=="number"&&Number.isFinite(t.volume)?r=We(t.volume,.15,1):t.soft&&(r=.52));let l=wn(e),c=this.getScaleNotes(l),h=this.getTrackInfo(e,i);this._lastScale=l,this._notesPlayed+=1,this._melodyToken+=1;let d=this._melodyToken;this._melodyPlaying=!0,this._melodyOnEnd=typeof s=="function"?s:null,this._sessionLoop=o!==null?o:this._loopEnabled,this._audioSource="recorded",this._currentTrackId=h.trackId,this._currentTrackTitle=h.title,this._currentTrackPerformer=h.performer,this._currentTrackLicense=h.license,this._currentTrackSourceFile=h.sourceFile||null,this._currentTrackAuthenticity=h.authenticity||"field_recording",this._playbackDurationSec=h.durationSec||20,this._playbackStartCtxTime=this.ctx?this.ctx.currentTime:0,this._playbackStartWallMs=performance.now(),this._lastVoice=h.trackId,this.notifyExternalAudioActivity((h.durationSec||20)*1e3,380),this._startRecordedPlayback({token:d,country:e,trackInfo:h,notes:c,scaleId:l,instrumentSpec:i,volumeScale:r,onNote:n})}_finishMelodySession(e){if(e!==this._melodyToken)return;this._padPulseInterval&&(clearInterval(this._padPulseInterval),this._padPulseInterval=null),this._loopScheduleTimer&&(clearTimeout(this._loopScheduleTimer),this._loopScheduleTimer=null);for(let i of this._melodyTimers)clearTimeout(i);this._melodyTimers=[],this._activeLoopSources=[],this._activeTrackBuffer=null,this._activeTrackSource=null,this._activeTrackGain=null,this._activeHtmlAudio=null,this._melodyPlaying=!1;let t=this._melodyOnEnd;if(this._melodyOnEnd=null,typeof t=="function")try{t()}catch{}}_startPadEnergyPulses(e,t,i,n,s){if(this._padPulseInterval&&(clearInterval(this._padPulseInterval),this._padPulseInterval=null),typeof s!="function"||!t||!t.length)return;let r=0,o=0,l=0,c=[0,2,4,3,5,4,2,1];this._padPulseInterval=setInterval(()=>{if(e!==this._melodyToken||!this._melodyPlaying){clearInterval(this._padPulseInterval),this._padPulseInterval=null;return}let h=performance.now(),d=0,u=0,p=0;if(this.analyser){this.analyser.getByteFrequencyData(this._padAnalysisBuf);for(let m=1;m<42;m++){let f=this._padAnalysisBuf[m];d+=f*f,u+=m*f,p+=f}d=Math.sqrt(d/41)}let g=d>22&&(d-r>5.5||h-o>460),_=d<=4&&h-o>440;if(r=d*.72+r*.28,(g||_)&&h-o>240){o=h;let m;if(p>60){let b=u/p;m=We(Math.round((b-3)/18*(t.length-1)),0,t.length-1)}else m=c[l%c.length]%t.length,l+=1;let f=t[m]||t[0];this._lastFreqHz=f.freqHz||330,this._activeEnergy=We(d>4?d/130:.78,.35,1);try{s(m,{...f,scaleId:i,audioSource:this._audioSource,trackId:n.trackId,trackTitle:n.title,trackPerformer:n.performer})}catch{}}},110)}_launchBufferPass(e,t,i,n,s,r){if(e!==this._melodyToken||!this.ctx||!this.directBus)return;let o=this.ctx,l=Math.max(.5,t.duration),c=Math.max(o.currentTime+.005,n),h=s?.15:Math.min(r,l*.25),d=o.createBufferSource();d.buffer=t;let u=o.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(i,c+h);let p=Math.max(c+h+.05,c+l-r);u.gain.setValueAtTime(i,p),u.gain.linearRampToValueAtTime(1e-4,c+l),d.connect(u),u.connect(this.directBus);let g={src:d,gain:u,startCtxTime:c,endCtxTime:c+l};this._activeLoopSources.push(g),this._activeTrackSource=d,this._activeTrackGain=u,this._playbackDurationSec=l,this._playbackStartCtxTime=c,this._playbackStartWallMs=performance.now()+Math.max(0,(c-o.currentTime)*1e3);let _=Math.round(l*1e3);if(this.notifyExternalAudioActivity(_+450,380),d.onended=()=>{this._activeLoopSources=this._activeLoopSources.filter(m=>m!==g),e===this._melodyToken&&!this._sessionLoop&&this._activeLoopSources.length===0&&this._finishMelodySession(e)},d.start(c),this._sessionLoop){let m=c+Math.max(.5,l-r);this._scheduleNextLoopPass(e,t,i,m,r)}else{let m=setTimeout(()=>{e===this._melodyToken&&!this._sessionLoop&&this._finishMelodySession(e)},_+750);this._melodyTimers.push(m)}}_scheduleNextLoopPass(e,t,i,n,s){if(this._loopScheduleTimer&&(clearTimeout(this._loopScheduleTimer),this._loopScheduleTimer=null),!this.ctx)return;let o=Math.max(40,Math.round((n-this.ctx.currentTime-.45)*1e3));this._loopScheduleTimer=setTimeout(()=>{this._loopScheduleTimer=null,!(e!==this._melodyToken||!this._melodyPlaying||!this._sessionLoop||!this.ctx)&&this._launchBufferPass(e,t,i,n,!1,s)},o)}async _startRecordedPlayback({token:e,country:t,trackInfo:i,notes:n,scaleId:s,instrumentSpec:r,volumeScale:o,onNote:l}){let c=i.url;if(c&&this.ctx&&this.directBus)try{let h=await this._loadAudioBuffer(c);if(e!==this._melodyToken)return;if(h){let d=this.ctx;if(d.state==="suspended")try{await d.resume()}catch{}if(e!==this._melodyToken)return;let u=We(o*.94,.08,1),p=h.duration>=4?this._loopOverlapSec:Math.min(.35,h.duration*.2);this._activeTrackBuffer=h,this._activeTrackVolume=u,this._audioSource="recorded",this._startPadEnergyPulses(e,n,s,i,l),this._launchBufferPass(e,h,u,d.currentTime+.005,!0,p);return}}catch{}if(e===this._melodyToken){if(c&&typeof Audio<"u")try{if(await this._playTrackViaHtmlAudio(e,c,o,n,s,i,l)||e!==this._melodyToken)return}catch{}e===this._melodyToken&&this._playSynthMelodyFallback(e,t,r,s,o,l)}}_playTrackViaHtmlAudio(e,t,i,n,s,r,o){return new Promise(l=>{if(e!==this._melodyToken){l(!1);return}let c=new Audio;c.preload="auto",c.crossOrigin="anonymous",c.src=t,c.loop=!!this._sessionLoop,c.muted=this._muted,c.volume=We(i*.86,.05,1);let h=!1,d=p=>{h||(h=!0,l(p))};c.onended=()=>{c.loop||this._finishMelodySession(e)},c.onerror=()=>{this._activeHtmlAudio===c&&(this._activeHtmlAudio=null),d(!1)},this._activeHtmlAudio=c;let u=c.play();u&&typeof u.then=="function"?u.then(()=>{if(e!==this._melodyToken){try{c.pause()}catch{}d(!1);return}this._audioSource="recorded-html5";let p=(Number.isFinite(c.duration)&&c.duration>1?c.duration:r.durationSec)||20;this._playbackDurationSec=p,this._playbackStartWallMs=performance.now();let g=Math.round(p*1e3);if(this.notifyExternalAudioActivity(g+250,380),this._startPadEnergyPulses(e,n,s,r,o),!this._sessionLoop){let _=setTimeout(()=>{this._sessionLoop||this._finishMelodySession(e)},g+800);this._melodyTimers.push(_)}d(!0)}).catch(()=>{this._activeHtmlAudio===c&&(this._activeHtmlAudio=null),d(!1)}):(this._audioSource="recorded-html5",this.notifyExternalAudioActivity(12500,380),this._startPadEnergyPulses(e,n,s,r,o),d(!0))})}_playSynthMelodyFallback(e,t,i,n,s,r){if(e!==this._melodyToken)return;this._audioSource="synth-fallback";let o=Tt[n]||Tt.chinese_pentatonic,l=this.getScaleNotes(n),c=Md(t,i,n),h=Ad.has(c)?null:N_(t,n),d=6e4/(o.tempoBpm||100),u=o.phrase||[],p=20;u.forEach((_,m)=>{let f=We(_.pad,0,l.length-1),b=l[f],v=m===0?0:Math.round((Math.random()-.5)*10),y=Math.max(0,Math.round(p+v)),A=setTimeout(()=>{if(e===this._melodyToken){if(this.playNote(c,b.freqHz,{velocity:We((_.vel??.82)*s,.08,1),duration:_.dur??1.35}),h&&_.perc){let M=_.perc==="bass"?o.rootHz*.85:_.perc==="slap"?o.rootHz*1.75:o.rootHz*1.25;this.playNote(h,M,{velocity:We((_.perc==="bass"?.34:.28)*s,.06,.75),duration:.45})}if(typeof r=="function")try{r(f,{...b,voiceType:c,scaleId:n,stepIndex:m,totalSteps:u.length,audioSource:"synth-fallback"})}catch{}}},y);this._melodyTimers.push(A),p+=(_.beats||.75)*d});let g=setTimeout(()=>{this._finishMelodySession(e)},Math.round(p+420));this._melodyTimers.push(g)}stop(){this.stopMelody(),this._stopRadioWhisper(!0)}isPlaying(){return this._melodyPlaying||performance.now()<this._lastActivityUntil}stopMelody(){this._melodyToken+=1,this._padPulseInterval&&(clearInterval(this._padPulseInterval),this._padPulseInterval=null),this._loopScheduleTimer&&(clearTimeout(this._loopScheduleTimer),this._loopScheduleTimer=null);for(let n of this._melodyTimers)clearTimeout(n);this._melodyTimers=[];let e=this._activeLoopSources.length>0?this._activeLoopSources:this._activeTrackSource?[{src:this._activeTrackSource,gain:this._activeTrackGain}]:[];this._activeLoopSources=[],this._activeTrackBuffer=null,this._activeTrackSource=null,this._activeTrackGain=null;for(let n of e){let{src:s,gain:r}=n;if(s){s.onended=null;try{if(this.ctx&&r){let o=this.ctx.currentTime;r.gain.cancelScheduledValues(o),r.gain.setValueAtTime(Math.max(1e-4,r.gain.value),o),r.gain.linearRampToValueAtTime(1e-4,o+.06),s.stop(o+.07)}else s.stop()}catch{}}}if(this._activeHtmlAudio){let n=this._activeHtmlAudio;this._activeHtmlAudio=null,n.onended=null,n.onerror=null;try{n.pause(),n.currentTime=0}catch{}}if(this._activeDroneStop){try{this._activeDroneStop()}catch{}this._activeDroneStop=null}let t=this._melodyPlaying;this._melodyPlaying=!1;let i=this._melodyOnEnd;if(this._melodyOnEnd=null,t&&typeof i=="function")try{i()}catch{}}_stopRadioWhisper(e=!1){this._radioToken+=1;for(let t of this._radioTimers)clearTimeout(t);if(this._radioTimers=[],this._radioSource){let t=this._radioSource,i=this._radioGain;this._radioSource=null,this._radioGain=null;try{if(this.ctx&&i){let n=this.ctx.currentTime,s=e?.08:.35;i.gain.cancelScheduledValues(n),i.gain.setValueAtTime(Math.max(1e-4,i.gain.value),n),i.gain.linearRampToValueAtTime(1e-4,n+s),t.stop(n+s+.02)}else t.stop()}catch{}}if(this._radioHtmlAudio){let t=this._radioHtmlAudio;this._radioHtmlAudio=null;try{t.pause(),t.currentTime=0}catch{}}}playSelectionChime(e){this.unlock();let t=wn(e),i=this.getScaleNotes(t);this._lastScale=t,this.playNote("harp",i[0].freqHz,{velocity:.24,duration:.95});let n=i[4]||i[2]||i[1];setTimeout(()=>{this._muted||this.playNote("kantele",n.freqHz,{velocity:.18,duration:1.1})},90)}playStampSound(){if(this.unlock(),!this.ctx||!this.percBus)return;let e=this.ctx,t=e.currentTime+.004,i=e.createOscillator(),n=e.createGain();i.type="sine",i.frequency.setValueAtTime(165,t),i.frequency.exponentialRampToValueAtTime(58,t+.085),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.65,t+.004),n.gain.exponentialRampToValueAtTime(1e-4,t+.13),i.connect(n),n.connect(this.percBus),i.start(t),i.stop(t+.15),this._playNoiseBurst(t,.032,1350,1.5,.22,this.percBus),setTimeout(()=>{this.playNote("kantele",523.25,{velocity:.42,duration:.9})},60),setTimeout(()=>{this.playNote("kantele",783.99,{velocity:.46,duration:1.3})},145)}playQuestSuccess(){this.unlock();let e=[261.63,329.63,392,523.25,659.25];e.forEach((t,i)=>{setTimeout(()=>{this.playNote(i===e.length-1?"kantele":"harp",t,{velocity:.56+i*.05,duration:i===e.length-1?1.9:1.15})},i*85)})}playQuestHint(){if(this.unlock(),!this.ctx||!this.melodicBus)return;let e=this.ctx,t=e.currentTime+.004,i=(n,s,r)=>{let o=t+n,l=e.createOscillator(),c=e.createGain();l.type="sine",l.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(r,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+.65),l.connect(c),c.connect(this.melodicBus),l.start(o),l.stop(o+.68)};i(0,698.46,.34),i(.14,1046.5,.24),this._notesPlayed+=1,this._lastVoice="harp",this.notifyExternalAudioActivity(750,880)}playRadioWhisper(e){if(this._muted||!e)return;let t=performance.now(),i=e.iso2||e.cca2||e.code||e.name||"";if(t-this._lastRadioTime<950||i&&i===this._lastRadioIso&&t-this._lastRadioTime<3e3)return;this._lastRadioTime=t,this._lastRadioIso=i,this.unlock(),this._stopRadioWhisper(!1);let n=this._radioToken,s=wn(e),r=this.getTrackInfo(e);this._lastScale=s,this._currentTrackId=r.trackId,this._currentTrackTitle=r.title,this._currentTrackPerformer=r.performer,this._currentTrackLicense=r.license,this._currentTrackSourceFile=r.sourceFile||null,this._currentTrackAuthenticity=r.authenticity||"field_recording",this._audioSource="recorded",(async()=>{if(!r.url||!this.ctx||!this.directBus)return!1;try{let l=await this._loadAudioBuffer(r.url);if(n!==this._radioToken||this._muted||!l||!this.ctx)return!0;let c=this.ctx;if(c.state==="suspended")try{await c.resume()}catch{}if(n!==this._radioToken||this._muted)return!0;let h=Math.min(5,Math.max(2.5,l.duration)),d=Math.max(0,l.duration-h-.4),u=d>.8?Math.min(3,d*.55):0,p=c.createBufferSource();p.buffer=l;let g=c.createGain(),_=c.currentTime+.008,m=.28,f=.45,b=1;return g.gain.setValueAtTime(1e-4,_),g.gain.linearRampToValueAtTime(m,_+f),g.gain.setValueAtTime(m,Math.max(_+f+.1,_+h-b)),g.gain.linearRampToValueAtTime(1e-4,_+h),p.connect(g),g.connect(this.directBus),this._radioSource=p,this._radioGain=g,this.notifyExternalAudioActivity(h*1e3,360),p.onended=()=>{this._radioSource===p&&(this._radioSource=null,this._radioGain=null)},p.start(_,u,h+.05),!0}catch{return!1}})().then(l=>{if(!(l||n!==this._radioToken||this._muted)&&r.url&&typeof Audio<"u"){let c=new Audio(r.url);c.volume=.26,c.muted=this._muted,this._radioHtmlAudio=c,c.play().catch(()=>{});let h=setTimeout(()=>{if(this._radioHtmlAudio===c){try{c.pause()}catch{}this._radioHtmlAudio=null}},5e3);this._radioTimers.push(h)}})}setMuted(e){if(this._muted=!!e,this.ctx&&this.masterGain){let t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this._muted?0:.88,t,.02)}this._activeHtmlAudio&&(this._activeHtmlAudio.muted=this._muted),this._radioHtmlAudio&&(this._radioHtmlAudio.muted=this._muted),this._muted&&this._stopRadioWhisper(!0)}isMuted(){return this._muted}getAnalyserData(){let e=this._analyserBuf;if(this._muted)return e.fill(0),e;let t=0;if(this.analyser){this.analyser.getByteFrequencyData(e);for(let s=0;s<e.length;s++)e[s]>t&&(t=e[s])}let i=performance.now(),n=this._melodyPlaying||i<this._lastActivityUntil;if(t<4&&n){let s=i*.008,r=this._melodyPlaying?.85:We((this._lastActivityUntil-i)/1100,.08,1),o=We(Math.round(this._lastFreqHz/2200*28)+4,3,40);for(let l=0;l<e.length;l++){let c=(l-o)/4.2,h=(l-Math.min(58,o*2))/6.5,d=Math.exp(-.5*c*c),u=.45*Math.exp(-.5*h*h),p=.72+.28*Math.sin(s+l*.55),g=(d+u)*p*r*this._activeEnergy*215;e[l]=We(Math.round(g),0,255)}this._activeEnergy=Math.max(.25,this._activeEnergy*.985)}else!n&&t<4&&e.fill(0);return e}getFrequencyData(e=null){let t=this.getAnalyserData();if(e&&typeof e.length=="number"){let i=Math.min(e.length,t.length);for(let n=0;n<i;n++)e[n]=t[n];return e}return t}getStatus(){let e=this._melodyPlaying||performance.now()<this._lastActivityUntil;return{unlocked:this._unlocked,contextState:this.ctx?this.ctx.state:"uninitialized",muted:this._muted,isPlaying:e,playingMelody:this._melodyPlaying,notesPlayed:this._notesPlayed,lastVoice:this._lastVoice,lastScale:this._lastScale,audioSource:this._audioSource,looping:!!this._loopEnabled,currentTrackId:this._currentTrackId,currentTrackTitle:this._currentTrackTitle,currentTrackPerformer:this._currentTrackPerformer,currentTrackLicense:this._currentTrackLicense,currentTrackSourceFile:this._currentTrackSourceFile,currentTrackAuthenticity:this._currentTrackAuthenticity,progress:this.getPlaybackProgress(),manifestLoaded:Object.keys(this._musicManifest).length>0,trackCount:Object.keys(this._musicManifest).length,scaleCount:Object.keys(Tt).length}}};function Ed(a,e,t){return a<e?e:a>t?t:a}function hs(a){return!a||typeof a!="string"?"en-US":a.trim().replace(/_/g,"-")}function B_(a){if(!a||typeof a!="string")return"";let e=a.trim();return/^(https?:|data:|blob:|\/|\.\.?\/)/i.test(e)?e:`./${e}`}function wd(a){if(!a)return{iso2:"",nativeText:"Hello",romanizedText:"Hello",langTag:"en-US",words:["Hello"],displayWordCount:1,greetingAudio:null};if(typeof a=="string"){let h=a.trim()||"Hello",d=h.split(/\s+/).filter(Boolean);return{iso2:"",nativeText:h,romanizedText:h,langTag:"en-US",words:d.length?d:["Hello"],displayWordCount:Math.max(1,d.length),greetingAudio:null}}let e=String(a.iso2||a.cca2||a.code||"").trim().toUpperCase(),t=a.greeting,i=t&&typeof t=="object"?t:null,n=String(i?.native||i?.text||i?.script||i?.phrase||(typeof t=="string"?t:"")||a.greetingNative||a.nativeGreeting||"").trim(),s=String(i?.romanized||i?.romanization||i?.phonetic||i?.pronunciation||i?.latin||a.greetingRomanized||a.greetingPhonetic||a.romanizedGreeting||"").trim(),r=String(i?.english||i?.meaning||i?.translation||a.greetingMeaning||"Hello").trim(),o=hs(a.greetingAudio?.langTag||i?.langTag||i?.bcp47||i?.locale||i?.lang||a.langTag||a.bcp47||a.languageTag||a.locale||"en-US"),c=(n||s||r||"Hello").split(/\s+/).filter(Boolean);return{iso2:e,nativeText:n||s||r,romanizedText:s||n||r,langTag:o,words:c.length?c:["Hello"],displayWordCount:Math.max(1,c.length),greetingAudio:a.greetingAudio||i?.audio||null}}function Ql(a){let e=String(a||"").trim();return e?/^native studio voice$/i.test(e)?"Synthesized Voice (Apple TTS)":/^phonetic voice guide$/i.test(e)?"Phonetic Guide (Apple TTS)":e:null}function dr(a,e=!1){if(e)return"greeting";let t=String(a||"").trim();if(!t)return"greeting";if(t.split(/\s+/).filter(s=>/[\p{L}\p{N}]/u.test(s)).length>=4)return"phrase";let n=t.split(/[!?।.]+/).map(s=>s.trim().split(/\s+/).filter(r=>/[\p{L}\p{N}]/u.test(r))).filter(s=>s.length>0);return n.length>=2&&n.some(s=>s.length>=2)?"phrase":"greeting"}function O_(a,e,t){if(t<=1||!a||e<=0)return 0;let i=a.slice(0,Math.min(e,a.length)).trim();if(!i)return 0;let n=i.split(/\s+/).length-(/\s$/.test(a.slice(0,e))?0:1);return Ed(n,0,t-1)}var ur=class{constructor(e=null){this.ethnoAudio=e||null,this._fallbackCtx=null,this._manifest={},this._manifestPromise=null,this._bufferCache=new Map,this._fetchPromises=new Map,this._muted=!1,this._speechCalls=0,this._lastLang=null,this._lastMode="idle",this._lastVoiceLabel=null,this._lastVoiceSource=null,this._lastSpeaker=null,this._lastSourceFile=null,this._lastLicense=null,this._lastSpokenText=null,this._lastClipScope=null,this._isSpeaking=!1,this._voices=[],this._sessionId=0,this._timers=[],this._activeOnEnd=null,this._activeSource=null,this._activeGain=null,this._activeHtmlAudio=null,this._activeUtterance=null,this._initVoices()}async setManifest(e="./assets/audio/greetings/manifest.json"){return e&&typeof e=="object"?(this._manifest={...this._manifest,...e},this._manifest):typeof e=="string"&&typeof fetch=="function"?(this._manifestPromise||(this._manifestPromise=fetch(e).then(t=>t.ok?t.json():{}).then(t=>(t&&typeof t=="object"&&(this._manifest={...this._manifest,...t}),this._manifest)).catch(()=>this._manifest)),this._manifestPromise):this._manifest}async _ensureManifestReady(){return Object.keys(this._manifest).length>0?this._manifest:typeof window<"u"&&typeof fetch=="function"?this.setManifest("./assets/audio/greetings/manifest.json"):this._manifest}getGreetingInfo(e){let t=wd(e),i=t.iso2&&this._manifest[t.iso2]||null,n=t.greetingAudio&&typeof t.greetingAudio=="object"?t.greetingAudio:null,s=i&&i.file?i:n||i||null,r=Ql(s?.voiceSource),o=!!(r&&/human|lingua\s*libre|wikimedia\s*commons/i.test(r)),l=!!(!o&&r&&/kokoro|neural/i.test(r)),c=s?.spokenText||t.nativeText,h=String(s?.clipScope||"").trim().toLowerCase(),d=h==="greeting"||h==="phrase"?h:dr(c,o);return{...t,file:s?.file||null,voiceLabel:s?.voiceLabel||null,voiceSource:r,speaker:s?.speaker||null,sourceFile:s?.sourceFile||null,license:s?.license||null,isHuman:o,isNeural:l,durationSec:s?.durationSec||null,spokenText:c,clipScope:d}}_initVoices(){if(!(typeof window>"u"||!window.speechSynthesis))try{let e=()=>{try{let t=window.speechSynthesis.getVoices();Array.isArray(t)&&(this._voices=t)}catch{}};e(),typeof window.speechSynthesis.addEventListener=="function"?window.speechSynthesis.addEventListener("voiceschanged",e):window.speechSynthesis.onvoiceschanged=e}catch{}}_getVoices(){if(typeof window<"u"&&window.speechSynthesis)try{let e=window.speechSynthesis.getVoices();Array.isArray(e)&&e.length>0&&(this._voices=e)}catch{}return this._voices}_selectOsVoice(e){let t=this._getVoices();if(!t||t.length===0)return{voice:null,matchType:"none"};let i=hs(e).toLowerCase(),n=i.split("-")[0],s=t.filter(l=>hs(l.lang).toLowerCase()===i);if(s.length>0)return{voice:s.find(c=>c.localService)||s[0],matchType:"exact"};let r=t.filter(l=>hs(l.lang).toLowerCase().split("-")[0]===n);if(r.length>0)return{voice:r.find(c=>c.localService)||r[0],matchType:"prefix"};let o=t.filter(l=>hs(l.lang).toLowerCase().startsWith("en"));return o.length>0?{voice:o.find(c=>hs(c.lang).toLowerCase()==="en-us"&&c.localService)||o.find(c=>c.localService)||o[0],matchType:"romanized-english"}:{voice:null,matchType:"none"}}speak(e,t={}){return this.speakGreeting(e,t)}speakGreeting(e,{slow:t=!1,onWord:i=null,onEnd:n=null}={}){this.stop();let s=wd(e);this._sessionId+=1;let r=this._sessionId;if(this._speechCalls+=1,this._lastLang=s.langTag,this._muted||!!(this.ethnoAudio&&typeof this.ethnoAudio.isMuted=="function"&&this.ethnoAudio.isMuted())){if(this._lastMode="muted",this._isSpeaking=!1,typeof n=="function"){let h=setTimeout(()=>{try{n()}catch{}},0);this._timers.push(h)}return}this._ensureAudioReady(),this._isSpeaking=!0,this._activeOnEnd=typeof n=="function"?n:null;let l=s.iso2&&this._manifest[s.iso2]||null,c=l?.file?l:s.greetingAudio?.file?s.greetingAudio:null;if(c?.file){let h=Ql(c.voiceSource)||"Neural Voice (Kokoro-82M)",d=/human|lingua\s*libre|wikimedia\s*commons/i.test(h),u=c.spokenText||s.nativeText;this._lastMode="recorded-voice",this._lastVoiceLabel=c.voiceLabel||"Kokoro-82M Neural Voice",this._lastVoiceSource=h,this._lastSpeaker=c.speaker||null,this._lastSourceFile=c.sourceFile||null,this._lastLicense=c.license||null,this._lastSpokenText=u,this._lastClipScope=c.clipScope==="greeting"||c.clipScope==="phrase"?c.clipScope:dr(u,d)}this._runRecordedSpeechPipeline(r,s,c,{slow:t,onWord:i})}async _runRecordedSpeechPipeline(e,t,i,{slow:n,onWord:s}){let r=i;if(t.iso2&&Object.keys(this._manifest).length===0){let o=await this._ensureManifestReady();if(e!==this._sessionId)return;o?.[t.iso2]?.file&&(r=o[t.iso2])}else if(!r?.file&&t.iso2){let o=await this._ensureManifestReady();if(e!==this._sessionId)return;r=o?.[t.iso2]||null}if(r?.file){let o=B_(r.file),l=Ql(r.voiceSource)||"Neural Voice (Kokoro-82M)",c=/human|lingua\s*libre|wikimedia\s*commons/i.test(l),h=r.spokenText||t.nativeText;if(this._lastMode="recorded-voice",this._lastVoiceLabel=r.voiceLabel||"Kokoro-82M Neural Voice",this._lastVoiceSource=l,this._lastSpeaker=r.speaker||null,this._lastSourceFile=r.sourceFile||null,this._lastLicense=r.license||null,this._lastSpokenText=h,this._lastClipScope=r.clipScope==="greeting"||r.clipScope==="phrase"?r.clipScope:dr(h,c),await this._playClipViaWebAudio(e,o,t,r,{slow:n,onWord:s})||e!==this._sessionId||await this._playClipViaHtmlAudio(e,o,t,r,{slow:n,onWord:s})||e!==this._sessionId)return}e===this._sessionId&&this._playViaOsSpeechSynthesis(e,t,{slow:n,onWord:s})}_scheduleWordHighlights(e,t,i,n){let s=Math.max(1,t||1),r=Math.max(350,Math.round(i*1e3));if(typeof n=="function")try{n(0)}catch{}if(s<=1)return;let l=Math.max(250,r*.88)/s;for(let c=1;c<s;c++){let h=Math.round(c*l),d=setTimeout(()=>{if(e===this._sessionId){if(typeof n=="function")try{n(c)}catch{}this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(Math.max(260,Math.round(l+140)),240+c%3*40)}},h);this._timers.push(d)}}async _loadClipBuffer(e,t){if(!e||!t||typeof fetch!="function")return null;if(this._bufferCache.has(e))return this._bufferCache.get(e);if(this._fetchPromises.has(e))return this._fetchPromises.get(e);let i=fetch(e).then(n=>{if(!n.ok)throw new Error(`HTTP ${n.status} for ${e}`);return n.arrayBuffer()}).then(n=>t.decodeAudioData(n.slice(0))).then(n=>{if(this._fetchPromises.delete(e),n){if(this._bufferCache.size>=48){let s=this._bufferCache.keys().next().value;this._bufferCache.delete(s)}this._bufferCache.set(e,n)}return n}).catch(n=>{throw this._fetchPromises.delete(e),n});return this._fetchPromises.set(e,i),i}async _playClipViaWebAudio(e,t,i,n,{slow:s,onWord:r}){let o=this._ensureAudioReady(),l=this._getOutputDestination(o);if(!o||!l)return!1;try{let c=await this._loadClipBuffer(t,o);if(e!==this._sessionId)return!0;if(!c)return!1;if(o.state==="suspended")try{await o.resume()}catch{}if(e!==this._sessionId)return!0;let h=s?.78:1,d=Math.max(.35,c.duration/h),u=o.createBufferSource();u.buffer=c,u.playbackRate.value=h;let p=o.createGain(),g=o.currentTime+.004;p.gain.setValueAtTime(1e-4,g),p.gain.linearRampToValueAtTime(1,g+.018),u.connect(p),p.connect(l),this._activeSource=u,this._activeGain=p,this._lastMode="recorded-voice",this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(Math.round(d*1e3)+180,265),this._scheduleWordHighlights(e,i.displayWordCount,d,r),u.onended=()=>{this._finishSession(e)};let _=setTimeout(()=>{this._finishSession(e)},Math.round(d*1e3)+550);return this._timers.push(_),u.start(g),!0}catch{return!1}}_playClipViaHtmlAudio(e,t,i,n,{slow:s,onWord:r}){return typeof Audio>"u"?Promise.resolve(!1):new Promise(o=>{if(e!==this._sessionId){o(!0);return}let l=new Audio;l.preload="auto",l.src=t;let c=s?.78:1;l.playbackRate=c,"preservesPitch"in l&&(l.preservesPitch=!0),"webkitPreservesPitch"in l&&(l.webkitPreservesPitch=!0),l.muted=this._muted,l.volume=.96;let h=!1,d=g=>{h||(h=!0,o(g))};l.onended=()=>{this._finishSession(e)},l.onerror=()=>{this._activeHtmlAudio===l&&(this._activeHtmlAudio=null),d(!1)},this._activeHtmlAudio=l;let u=l.play(),p=()=>{if(e!==this._sessionId){try{l.pause()}catch{}d(!0);return}this._lastMode="recorded-voice";let g=Number.isFinite(l.duration)&&l.duration>.2?l.duration:Number(n?.durationSec)||1.8,_=Math.max(.4,g/c);this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(Math.round(_*1e3)+200,265),this._scheduleWordHighlights(e,i.displayWordCount,_,r);let m=setTimeout(()=>this._finishSession(e),Math.round(_*1e3)+700);this._timers.push(m),d(!0)};u&&typeof u.then=="function"?u.then(p).catch(()=>{this._activeHtmlAudio===l&&(this._activeHtmlAudio=null),d(!1)}):p()})}_playViaOsSpeechSynthesis(e,t,{slow:i,onWord:n}){if(e!==this._sessionId)return;let s=typeof window<"u"&&typeof window.speechSynthesis<"u"&&typeof SpeechSynthesisUtterance<"u",{voice:r,matchType:o}=s?this._selectOsVoice(t.langTag):{voice:null,matchType:"none"};if(!s||!r||o==="none"){this._lastMode="unavailable",this._lastVoiceLabel=null,this._lastVoiceSource=null,this._lastSpeaker=null,this._lastSourceFile=null,this._lastLicense=null,this._lastSpokenText=null,this._lastClipScope=null,this._scheduleWordHighlights(e,t.displayWordCount,i?1.6:1.1,n);let h=setTimeout(()=>this._finishSession(e),i?1700:1200);this._timers.push(h);return}let l=o==="romanized-english",c=l?t.romanizedText:t.nativeText;this._lastMode=l?"speech-synthesis-romanized":"speech-synthesis",this._lastVoiceLabel=r.name||t.langTag,this._lastVoiceSource=l?"Phonetic Guide (Browser TTS)":"Synthesized Voice (Browser TTS)",this._lastSpeaker=null,this._lastSourceFile=null,this._lastLicense=null,this._lastSpokenText=c,this._lastClipScope=dr(c,!1);try{let h=new SpeechSynthesisUtterance(c);h.voice=r,h.lang=r.lang||t.langTag,h.rate=i?.72:.96,h.pitch=1,h.volume=1,this._activeUtterance=h;let d=!1,u=-1,p=[],g=b=>{if(e!==this._sessionId)return;let v=Ed(b,0,t.words.length-1);if(v!==u&&(u=v,typeof n=="function"))try{n(v)}catch{}},_=()=>{for(let b of p)clearTimeout(b);p.length=0},m=Math.max(4200,t.words.length*(i?1200:800)+1800),f=setTimeout(()=>{e===this._sessionId&&(_(),this._finishSession(e))},m);this._timers.push(f),h.onstart=()=>{if(e!==this._sessionId)return;g(0);let b=i?520:340;this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(Math.max(650,t.words.length*b+250),250),t.words.forEach((v,y)=>{if(y===0)return;let A=setTimeout(()=>{e!==this._sessionId||d||g(y)},y*b);p.push(A),this._timers.push(A)})},h.onboundary=b=>{e===this._sessionId&&b&&(b.name==="word"||typeof b.charIndex=="number")&&(d=!0,_(),g(O_(c,b.charIndex||0,t.words.length)))},h.onerror=()=>{clearTimeout(f),_(),this._finishSession(e)},h.onend=()=>{clearTimeout(f),_(),this._finishSession(e)},window.speechSynthesis.cancel(),window.speechSynthesis.speak(h)}catch{this._finishSession(e)}}_ensureAudioReady(){if(this.ethnoAudio&&typeof this.ethnoAudio.getContext=="function"){let t=this.ethnoAudio.getContext();if(t)return t}if(typeof window>"u")return null;let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;try{if(this._fallbackCtx||(this._fallbackCtx=new e),this._fallbackCtx.state==="suspended"){let t=this._fallbackCtx.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}return this._fallbackCtx}catch{return null}}_getOutputDestination(e){if(this.ethnoAudio&&typeof this.ethnoAudio.getDirectBus=="function"){let t=this.ethnoAudio.getDirectBus();if(t)return t}if(this.ethnoAudio&&typeof this.ethnoAudio.getMelodicBus=="function"){let t=this.ethnoAudio.getMelodicBus();if(t)return t}return e?e.destination:null}_finishSession(e){if(e!==this._sessionId)return;for(let i of this._timers)clearTimeout(i);this._timers=[],this._activeSource=null,this._activeGain=null,this._activeHtmlAudio=null,this._activeUtterance=null,this._isSpeaking=!1;let t=this._activeOnEnd;if(this._activeOnEnd=null,typeof t=="function")try{t()}catch{}}stop(){this._sessionId+=1;for(let i of this._timers)clearTimeout(i);if(this._timers=[],this._activeUtterance=null,this._activeSource){let i=this._activeSource,n=this._activeGain;this._activeSource=null,this._activeGain=null,i.onended=null;try{let s=this.ethnoAudio?.ctx||this._fallbackCtx;if(s&&n){let r=s.currentTime;n.gain.cancelScheduledValues(r),n.gain.setValueAtTime(Math.max(1e-4,n.gain.value),r),n.gain.linearRampToValueAtTime(1e-4,r+.03),i.stop(r+.04)}else i.stop()}catch{}}if(this._activeHtmlAudio){let i=this._activeHtmlAudio;this._activeHtmlAudio=null,i.onended=null,i.onerror=null;try{i.pause(),i.currentTime=0}catch{}}if(typeof window<"u"&&window.speechSynthesis)try{window.speechSynthesis.cancel()}catch{}let e=this._isSpeaking;this._isSpeaking=!1;let t=this._activeOnEnd;if(this._activeOnEnd=null,e&&typeof t=="function")try{t()}catch{}}setMuted(e){this._muted=!!e,this._activeHtmlAudio&&(this._activeHtmlAudio.muted=this._muted),this._muted&&this.stop()}getStatus(){let e=this._getVoices();return{speechCalls:this._speechCalls,lastLang:this._lastLang,lastMode:this._lastMode,lastVoiceLabel:this._lastVoiceLabel,lastVoiceSource:this._lastVoiceSource,voiceSource:this._lastVoiceSource,speaker:this._lastSpeaker,sourceFile:this._lastSourceFile,license:this._lastLicense,spokenText:this._lastSpokenText,clipScope:this._lastClipScope,isSpeaking:this._isSpeaking,availableVoices:Array.isArray(e)?e.length:0,manifestCount:Object.keys(this._manifest).length}}};var En={tropical:{label:"Tropical Rainforest",skyTop:"#082032",skyMid:"#145a5e",skyBot:"#f0b86e",sun:"#ffe39f",hillBack:"#0f3d3e",hillMid:"#185449",hillFront:"#0b2926",accent:"#38d9c0",motif:"tropical",photo:"assets/photos/biome_tropical.jpg",caption:"Emerald rainforest canopy and misty tropical river valleys"},desert:{label:"Arid Desert & Oasis",skyTop:"#161b33",skyMid:"#6e3b46",skyBot:"#e8a25d",sun:"#ffdfa0",hillBack:"#8f4c36",hillMid:"#b56a3c",hillFront:"#5c2d20",accent:"#e5b869",motif:"desert",photo:"assets/photos/biome_desert.jpg",caption:"Sculpted wind-swept dunes and ancient desert horizons"},alpine:{label:"High Alpine Peaks",skyTop:"#0a162b",skyMid:"#234268",skyBot:"#9dc5df",sun:"#f7f1de",hillBack:"#2f4b6e",hillMid:"#1d324d",hillFront:"#101d30",accent:"#8ecae6",motif:"alpine",photo:"assets/photos/biome_alpine.jpg",caption:"Glaciated granite summits and crisp high-altitude valleys"},savanna:{label:"Golden Savanna",skyTop:"#191930",skyMid:"#7d4438",skyBot:"#f3b75c",sun:"#ffe08a",hillBack:"#663c28",hillMid:"#4c2d1e",hillFront:"#291711",accent:"#f2b863",motif:"savanna",photo:"assets/photos/biome_savanna.jpg",caption:"Sun-warmed acacia grasslands and sweeping horizon plains"},mediterranean:{label:"Mediterranean Coast",skyTop:"#0c2340",skyMid:"#28668a",skyBot:"#f2c17d",sun:"#fff0b8",hillBack:"#214e6b",hillMid:"#1c3e52",hillFront:"#122634",accent:"#56cfe1",motif:"coastal",photo:"assets/photos/biome_mediterranean.jpg",caption:"Sunlit limestone cliffs overlooking azure coastal waters"},temperate:{label:"Temperate Highlands & Forests",skyTop:"#0b1c30",skyMid:"#285270",skyBot:"#d9b584",sun:"#ffebb7",hillBack:"#1f4552",hillMid:"#17363d",hillFront:"#0d2026",accent:"#5ad1b6",motif:"temperate",photo:"assets/photos/biome_temperate.jpg",caption:"Lush emerald lakes, seasonal forests, and fertile valleys"},boreal:{label:"Boreal Taiga",skyTop:"#071424",skyMid:"#16384d",skyBot:"#5aa69d",sun:"#d9f7ee",hillBack:"#133140",hillMid:"#0e2633",hillFront:"#081822",accent:"#4de1c1",motif:"boreal",photo:"assets/photos/biome_boreal.jpg",caption:"Northern evergreen taiga forests and glacial rivers"},arctic:{label:"Polar & Sub-Arctic",skyTop:"#050e1d",skyMid:"#143354",skyBot:"#52b8b8",sun:"#e3f9ff",hillBack:"#234c6b",hillMid:"#16354d",hillFront:"#0c2033",accent:"#64dfdf",motif:"arctic",photo:"assets/photos/biome_arctic.jpg",caption:"Sculpted polar icefjords beneath luminous northern skies"},steppe:{label:"Continental Steppe",skyTop:"#101d34",skyMid:"#485d7a",skyBot:"#dfb57b",sun:"#ffebba",hillBack:"#565548",hillMid:"#3d3e34",hillFront:"#22241f",accent:"#e5b869",motif:"steppe",photo:"assets/photos/biome_steppe.jpg",caption:"Vast rolling grasslands stretching beneath endless skies"},island:{label:"Oceanic Island & Reef",skyTop:"#061c33",skyMid:"#106680",skyBot:"#74d6c4",sun:"#fff1b5",hillBack:"#0d4f63",hillMid:"#123e52",hillFront:"#072736",accent:"#38d9c0",motif:"island",photo:"assets/photos/biome_island.jpg",caption:"Turquoise coral lagoons and volcanic island silhouettes"}};function _i(a){return String(a??"").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function Si(a,e){let t=String(a??"").trim();return t.length<=e?t:t.slice(0,Math.max(1,e-1)).trimEnd()+"\u2026"}function ec(a){let e=String(a?.biome||a?.biomeKey||"").toLowerCase();if(En[e])return e;for(let i of Object.keys(En))if(e.includes(i))return i;let t=Math.abs(Number(a?.lat??0));return t>=62?"arctic":t>=52?"boreal":a?.isIsland||Array.isArray(a?.borders)&&a.borders.length===0&&Number(a?.area||0)<25e4?"island":t<=20?"tropical":"temperate"}function z_(a,e){let t=Number(a),i=Number(e);if(!Number.isFinite(t)||!Number.isFinite(i))return"GLOBAL ATLAS EDITION";let n=t>=0?"N":"S",s=i>=0?"E":"W";return`${Math.abs(t).toFixed(1)}\xB0 ${n}  \xB7  ${Math.abs(i).toFixed(1)}\xB0 ${s}`}function H_(a){let e=a?.polygons||a?.rings||a?.geometry?.coordinates;if(!Array.isArray(e)||e.length===0)return[];let t=[];for(let i of e){if(!Array.isArray(i)||i.length===0)continue;let n=i[0];if(Array.isArray(n)&&typeof n[0]=="number"&&typeof n[1]=="number")i.length>=3&&t.push(i);else if(Array.isArray(n)&&Array.isArray(n[0])&&typeof n[0][0]=="number")for(let s of i)Array.isArray(s)&&s.length>=3&&Array.isArray(s[0])&&typeof s[0][0]=="number"&&t.push(s)}return t}function V_(a,e,t){let c=Number.isFinite(Number(e?.centroid?.[0]))?Number(e.centroid[0]):Number.isFinite(Number(a?.lon??a?.lng))?Number(a.lon??a.lng):0,h=Number.isFinite(Number(e?.centroid?.[1]))?Number(e.centroid[1]):Number.isFinite(Number(a?.lat))?Number(a.lat):0,d=Number.isFinite(Number(a?.capitalLat))?Number(a.capitalLat):h,u=Number.isFinite(Number(a?.capitalLon))?Number(a.capitalLon):c,p=H_(e),g=Math.max(.28,Math.cos(h*Math.PI/180)),_=G=>{let D=G-c;for(;D>180;)D-=360;for(;D<-180;)D+=360;return c+D},m=1/0,f=-1/0,b=1/0,v=-1/0,y=[];for(let G of p){let D=[],q=G.length>260?Math.ceil(G.length/220):1;for(let z=0;z<G.length;z+=q){let ie=G[z];if(!Array.isArray(ie)||ie.length<2)continue;let re=(_(Number(ie[0]))-c)*g,K=Number(ie[1]);!Number.isFinite(re)||!Number.isFinite(K)||(re<m&&(m=re),re>f&&(f=re),K<b&&(b=K),K>v&&(v=K),D.push([re,K]))}D.length>=3&&y.push(D)}let A=(_(u)-c)*g,M=d,S=y.length>0&&Number.isFinite(m)&&(f-m>1e-4||v-b>1e-4),C="",T=604,x=206;if(S){let G=Math.max(f-m,.25),D=Math.max(v-b,.25),q=28,z=Math.min((292-q*2)/G,(264-q*2)/D),ie=(m+f)/2,re=(b+v)/2,K=(ue,se)=>[604+(ue-ie)*z,206-(se-re)*z],fe=[];for(let ue of y){let se="";for(let ye=0;ye<ue.length;ye++){let[we,Le]=K(ue[ye][0],ue[ye][1]);se+=(ye===0?"M":"L")+we.toFixed(1)+","+Le.toFixed(1)}se+="Z",fe.push(se)}let Q=fe.join(" ");C=`
      <path d="${Q}" fill="url(#landGold)" fill-opacity="0.28" stroke="${t.accent}" stroke-width="4.5" stroke-opacity="0.22" stroke-linejoin="round" />
      <path d="${Q}" fill="url(#landGold)" fill-opacity="0.86" stroke="#fff3d1" stroke-width="1.5" stroke-linejoin="round" />
    `;let[O,Y]=K(A,M);O>=470&&O<=738&&Y>=86&&Y<=326&&(T=O,x=Y)}else C=`
      <circle cx="604" cy="206" r="66" fill="url(#landGold)" fill-opacity="0.16" stroke="#e5b869" stroke-width="1.2" stroke-dasharray="4 4" />
      <circle cx="604" cy="206" r="36" fill="url(#landGold)" fill-opacity="0.32" stroke="#fff3d1" stroke-width="1.4" />
      <circle cx="604" cy="206" r="14" fill="#e5b869" fill-opacity="0.85" />
    `;let R=Si(Array.isArray(a?.capital)?a.capital[0]:a?.capital||"",18),I=[];for(let G=0;G<10;G++){let D=-Math.PI/2+G*Math.PI/5,q=G%2===0?7.2:3.2;I.push(`${(T+Math.cos(D)*q).toFixed(1)},${(x+Math.sin(D)*q).toFixed(1)}`)}let F=x<302?x+21:x-14;return`
    <g>
      <rect x="458" y="74" width="292" height="264" rx="18" fill="rgba(6, 14, 28, 0.56)" stroke="rgba(229, 184, 105, 0.36)" stroke-width="1.2" />
      <line x1="458" y1="206" x2="750" y2="206" stroke="rgba(244, 239, 230, 0.08)" stroke-dasharray="3 5" />
      <line x1="604" y1="74" x2="604" y2="338" stroke="rgba(244, 239, 230, 0.08)" stroke-dasharray="3 5" />
      <circle cx="604" cy="206" r="110" fill="none" stroke="rgba(229, 184, 105, 0.1)" stroke-width="1" />
      ${C}
      <circle cx="${T.toFixed(1)}" cy="${x.toFixed(1)}" r="13" fill="rgba(240, 109, 91, 0.25)" stroke="#f06d5b" stroke-width="1" stroke-opacity="0.7" />
      <polygon points="${I.join(" ")}" fill="#f06d5b" stroke="#fff7e2" stroke-width="1" />
      ${R?`<text x="${T.toFixed(1)}" y="${F.toFixed(1)}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" letter-spacing="0.8" fill="#fff3d1">${_i(R.toUpperCase())}</text>`:""}
    </g>
  `}function G_(a){switch(a.motif){case"desert":return`
        <path d="M0,360 Q140,315 290,348 T600,330 T800,352 L800,520 L0,520 Z" fill="${a.hillBack}" opacity="0.82" />
        <path d="M0,392 Q210,340 410,388 T800,374 L800,520 L0,520 Z" fill="${a.hillMid}" opacity="0.9" />
        <path d="M0,432 Q180,398 380,430 T800,418 L800,520 L0,520 Z" fill="${a.hillFront}" />
      `;case"alpine":case"arctic":return`
        <path d="M0,375 L95,280 L178,342 L265,250 L360,335 L468,268 L575,340 L675,272 L800,350 L800,520 L0,520 Z" fill="${a.hillBack}" opacity="0.85" />
        <path d="M0,405 L125,328 L215,382 L322,302 L432,386 L552,320 L665,378 L800,334 L800,520 L0,520 Z" fill="${a.hillMid}" opacity="0.92" />
        <path d="M0,438 Q220,412 430,436 T800,425 L800,520 L0,520 Z" fill="${a.hillFront}" />
      `;case"island":case"coastal":return`
        <path d="M0,368 Q160,330 300,364 Q440,382 590,352 Q705,332 800,360 L800,520 L0,520 Z" fill="${a.hillBack}" opacity="0.8" />
        <path d="M0,398 Q200,384 400,398 T800,395 L800,520 L0,520 Z" fill="${a.hillMid}" opacity="0.9" />
        <path d="M0,426 Q140,416 280,426 T560,426 T800,424 L800,520 L0,520 Z" fill="${a.hillFront}" />
        <path d="M60,412 Q180,405 310,412" stroke="${a.accent}" stroke-width="1.4" stroke-opacity="0.45" fill="none" />
        <path d="M460,422 Q610,414 750,421" stroke="${a.accent}" stroke-width="1.2" stroke-opacity="0.35" fill="none" />
      `;default:return`
        <path d="M0,365 Q125,310 260,348 Q390,380 520,322 Q660,285 800,345 L800,520 L0,520 Z" fill="${a.hillBack}" opacity="0.82" />
        <path d="M0,398 Q170,352 340,386 Q510,412 680,362 L800,380 L800,520 L0,520 Z" fill="${a.hillMid}" opacity="0.92" />
        <path d="M0,434 Q240,410 490,432 T800,422 L800,520 L0,520 Z" fill="${a.hillFront}" />
      `}}function Qt(a,e,t=""){if(!a)return t;for(let i of e){let n=i.split("."),s=a;for(let r of n)s=s?.[r];if(typeof s=="string"&&s.trim())return s.trim();if(s&&typeof s=="object"&&typeof s.name=="string"&&s.name.trim())return s.name.trim();if(Array.isArray(s)&&s.length>0&&typeof s[0]=="string"&&s[0].trim())return s[0].trim()}return t}function W_(a,e){let t=ec(a),i=En[t]||En.temperate,n=a?.name||"World Atlas",s=a?.nativeName||a?.endonym||"",r=a?.subregion||a?.continent||a?.region||"World Heritage",o=Qt(a,["capital"],"Capital"),l=Qt(a,["wonder.animal","wonders.animal","wildlife.name","wildlife","nationalAnimal","animal","wonders.wildlife","explorer.wildlife","navigator.wildlife"],i.label),c=Qt(a,["wonder.landmark","media.photoTitle","landmark.name","landmark","wonders.landmark","wonder.unesco","unesco.name","unesco","navigator.landmark"],r),h=n.length>22?30:n.length>15?36:44,d=z_(a?.lat,a?.lon??a?.lng),u=V_(a,e,i),p=G_(i),g=Si(o,20),_=Si(l,22),m=Si(c,24),f=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="800" height="520" role="img" aria-label="${_i(n)} Cartographic Travel Postcard">
  <defs>
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${i.skyTop}" />
      <stop offset="56%" stop-color="${i.skyMid}" />
      <stop offset="100%" stop-color="${i.skyBot}" />
    </linearGradient>
    <radialGradient id="sunGlow" cx="28%" cy="56%" r="36%">
      <stop offset="0%" stop-color="${i.sun}" stop-opacity="0.88" />
      <stop offset="42%" stop-color="${i.sun}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="${i.sun}" stop-opacity="0" />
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
  <circle cx="222" cy="285" r="46" fill="${i.sun}" opacity="0.84" />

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
  <text x="50" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="700" letter-spacing="2.6" fill="#e5b869">${_i(r.toUpperCase())}</text>
  <line x1="50" y1="88" x2="178" y2="88" stroke="#e5b869" stroke-width="1.5" stroke-opacity="0.7" />
  <text x="50" y="144" font-family="Georgia, 'Times New Roman', serif" font-size="${h}" font-weight="700" fill="#f9f5ec">${_i(Si(n,26))}</text>
  ${s&&s!==n?`<text x="50" y="178" font-family="Georgia, system-ui, serif" font-size="21" fill="rgba(244, 239, 230, 0.86)">${_i(Si(s,28))}</text>`:""}
  <text x="50" y="${s&&s!==n?212:182}" font-family="ui-monospace, Menlo, monospace" font-size="11.5" letter-spacing="1.4" fill="rgba(244, 239, 230, 0.68)">${_i(d)}</text>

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
  ${u}

  <!-- Bottom Vintage Callout Badges -->
  <g transform="translate(48, 418)">
    <rect x="0" y="0" width="218" height="54" rx="10" fill="rgba(8, 16, 30, 0.78)" stroke="rgba(229, 184, 105, 0.34)" stroke-width="1" />
    <text x="14" y="20" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#e5b869">CAPITAL</text>
    <text x="14" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${_i(g)}</text>

    <rect x="234" y="0" width="228" height="54" rx="10" fill="rgba(8, 16, 30, 0.78)" stroke="rgba(56, 217, 192, 0.32)" stroke-width="1" />
    <text x="248" y="20" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#38d9c0">WILDLIFE &amp; BIOME</text>
    <text x="248" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${_i(_)}</text>

    <rect x="478" y="0" width="226" height="54" rx="10" fill="rgba(8, 16, 30, 0.78)" stroke="rgba(229, 184, 105, 0.34)" stroke-width="1" />
    <text x="492" y="20" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#e5b869">ICONIC WONDER</text>
    <text x="492" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${_i(m)}</text>
  </g>
</svg>`;return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(f)}function $_(a){let e=a?.music?.scaleName||a?.scaleName;if(e&&typeof e=="string"&&!e.includes("_"))return e.trim();let t=a?.scaleId||a?.scale||a?.music?.scaleId||a?.music?.scale;if(t&&Tt?.[t]?.name)return Tt[t].name;let i=a?.musicRegionLabel||a?.music?.regionLabel;return i?`${i} modes`:"traditional modal scales"}function q_(a){let e=String(a||"").toLowerCase();return e.includes("natural")||e.includes("mountain")||e.includes("peak")||e.includes("park")||e.includes("reef")||e.includes("fall")||e.includes("desert")?"\u{1F3D4}":e.includes("sacred")||e.includes("temple")||e.includes("shrine")||e.includes("mosque")||e.includes("church")?"\u{1F54C}":e.includes("ancient")||e.includes("ruin")||e.includes("archaeo")||e.includes("pyramid")?"\u{1F3FA}":e.includes("modern")||e.includes("bridge")||e.includes("tower")||e.includes("engineer")?"\u{1F309}":e.includes("palace")||e.includes("castle")||e.includes("fort")?"\u{1F3F0}":"\u{1F3DB}"}function X_(a,e,t){let i=a?.name||"this nation",n=Qt(a,["capital"],"its capital"),s=a?.subregion||a?.continent||"this region",r=ec(a),o=a?.biomeLabel||En[r]?.label||"distinctive landscapes",l=a?.wonder||a?.wonders||{},c=Qt(a,["wonder.animal","wonders.animal","wildlife.name","wildlife","nationalAnimal","animal"],`${o.toLowerCase()} fauna`),h=Qt(a,["wonder.dish","wonders.dish","cuisine.name","cuisine","dish","food"],`${i} culinary heritage`),d=Qt(a,["wonder.landmark","wonders.landmark","media.photoTitle","landmark.name","landmark"],e[0]?.title||i),u=Qt(a,["wonder.festival","wonders.festival","festival"],""),p=Qt(a,["wonder.explorerFact","wonders.explorerFact","didYouKnow","funFact"],""),g=Qt(a,["wonder.navigatorSummary","wonders.navigatorSummary","summary"],""),_=Qt(a,["wonder.scholarNote","wonders.scholarNote","scholar.summary"],""),m=Qt(a,["wonder.unesco","wonders.unesco","unesco"],""),f=$_(a),b=Array.isArray(a?.instruments)&&a.instruments.length?a.instruments:Array.isArray(a?.music?.instruments)?a.music.instruments:[],v=typeof b[0]=="string"?b[0]:b[0]?.name||"traditional acoustic ensembles";if(t==="explorer")return[{label:"I. Wonder",caption:p?`${Si(p,165)}`:`Welcome to ${i}! Explore ${d} \u2014 one of the most unforgettable sights in ${s}.`},{label:"II. Wildlife & Taste",caption:`Across ${i}'s ${o.toLowerCase()}, watch for ${c} and taste favorites like ${h}!`},{label:"III. Music & Map",caption:u?`From ${n} to ${u}, hear the ${v} carry ${i}'s joyful sound.`:`From the capital of ${n}, listen as the ${v} brings ${i}'s story to life.`}];if(t==="scholar"){let y=Number(a?.area||0),A=Number(a?.population||0),M=y>0&&A>0?Math.round(A/y):null,S=M?` (${M.toLocaleString()} inhabitants/km\xB2)`:"",C=a?.languageFamily?` within the ${a.languageFamily} linguistic sphere`:"";return[{label:"I. Monograph",caption:_?Si(_,185):`${d} anchors the architectural and cultural landscape of ${i} in ${s}${m?`, recognized via ${m}`:""}.`},{label:"II. Biogeography",caption:`Shaped by ${o.toLowerCase()}, ${i} sustains ${c} alongside gastronomic lineages exemplified by ${h}${u?` and seasonal rites such as ${u}`:""}.`},{label:"III. Ethnomusicology",caption:`Administered from ${n}${S}${C}, its sonic tradition revolves around ${f} voiced on ${v}.`}]}return[{label:"I. Landmark",caption:g?Si(g,175):`Journey into ${i}: ${d} stands as a defining landmark across ${s}.`},{label:"II. Culture & Nature",caption:u?`Home to ${c}, celebrated dishes like ${h}, and vibrant traditions such as ${u}.`:`Shaped by ${o.toLowerCase()}, ${i} is celebrated for ${c} and iconic flavors like ${h}.`},{label:"III. Soundscape",caption:`Centered on ${n}, ${i}'s musical heritage resonates through ${v} tuned in ${f}.`}]}var pr=class{constructor({ethnoAudio:e=null,onSelectLandmark:t=null}={}){this.ethnoAudio=e,this.onSelectLandmark=t,this._timerId=null,this._rafId=null,this._playing=!1,this._elapsedMs=0,this._durationMs=18e3,this._lastTick=0,this._activeSlideIndex=0,this._slides=[],this._chapters=[],this._country=null,this._postcardUrl="",this._container=null,this._lightboxEl=null,this._keyHandler=null}stop(){this._playing=!1,this._timerId&&(clearInterval(this._timerId),this._timerId=null),this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._closeLightbox()}renderInto(e,t,i,n="navigator",s={}){if(this.stop(),!e||!t)return;let r=s.onSelectLandmark||this.onSelectLandmark;this._container=e,this._country=t,this._elapsedMs=0,this._activeSlideIndex=0;let o=ec(t),l=En[o]||En.temperate,c=W_(t,i);this._postcardUrl=c;let h=t.media?.photoFile||t.media?.photo?.file||l.photo||c,d=t.media?.photoTitle||t.media?.photo?.title||Qt(t,["wonder.landmark","landmark.name","landmark"],t.name),u=t.media?.photoCaption||t.media?.photo?.caption||`Iconic cultural and natural landmark of ${t.name}`,p=t.media?.photoArtist||t.media?.photoCredit||t.media?.photo?.artist||"Wikimedia Commons / NASA",g=t.media?.photoLicense||t.media?.photo?.license||"Open License",_=t.media?.secondaryBiomePhoto||t.media?.biome?.file||l.photo||c,m=t.media?.biomeTitle||l.label,f=t.media?.biomeCaption||l.caption,b=t.media?.biomeCredit||t.media?.biomeArtist||"Wikimedia Commons \xB7 CC BY-SA";this._slides=[{id:"hero",shortLabel:"Landmark",badge:"LANDMARK PHOTO",src:h,title:d,caption:u,credit:`${p} \xB7 ${g}`,kbClass:"kb-pan-right"},{id:"biome",shortLabel:"Biome",badge:"REGIONAL BIOME",src:_,title:m,caption:f,credit:b,kbClass:"kb-zoom-in"},{id:"postcard",shortLabel:"Postcard",badge:"CARTOGRAPHIC POSTCARD",src:c,title:`${t.name} \u2014 Atlas Edition`,caption:`Vintage cartographic silhouette of ${t.name} featuring its Natural Earth border and capital locator.`,credit:"Living World Atlas \xB7 Natural Earth Vector Edition",kbClass:"kb-pan-left"}],this._chapters=X_(t,this._slides,n),e.innerHTML="";let v=document.createElement("div");v.className="media-theater";let y=document.createElement("div");y.className="media-stage";let A=document.createElement("img");A.className="media-stage-img",A.alt=this._slides[0].title,A.decoding="async",A.src=this._slides[0].src,this._attachSafeFallback(A);let M=document.createElement("div");M.className="media-stage-badge",M.textContent=`1 / 3 \xB7 ${this._slides[0].badge}`;let S=document.createElement("button");S.type="button",S.className="media-zoom-btn",S.title="Expand photograph",S.setAttribute("aria-label","Expand photograph"),S.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',S.addEventListener("click",()=>this._openLightbox(this._activeSlideIndex));let C=document.createElement("div");C.className="filmstrip-subtitle-overlay",C.hidden=!0;let T=document.createElement("span");T.className="filmstrip-chapter-tag";let x=document.createElement("p");x.className="filmstrip-subtitle-text",C.append(T,x),y.append(A,M,S,C);let R=document.createElement("div");R.className="media-caption-bar";let I=document.createElement("div");I.className="media-caption-title";let P=document.createElement("div");P.className="media-caption-desc";let F=document.createElement("div");F.className="media-caption-credit",R.append(I,P,F);let G=document.createElement("div");G.className="media-thumbs-row";let D=this._slides.map((je,B)=>{let qe=document.createElement("button");qe.type="button",qe.className="media-thumb-btn"+(B===0?" is-active":""),qe.dataset.slideIndex=String(B);let be=document.createElement("img");be.className="media-thumb-img",be.alt=je.shortLabel,be.src=je.src,this._attachSafeFallback(be);let De=document.createElement("span");return De.className="media-thumb-label",De.textContent=je.shortLabel,qe.append(be,De),qe.addEventListener("click",()=>{this._playing&&(this._elapsedMs=B*(this._durationMs/this._slides.length),this._lastTick=performance.now()),this._selectSlide(B)}),G.appendChild(qe),qe}),q=document.createElement("div");q.className="filmstrip-card";let z=document.createElement("div");z.className="filmstrip-header";let ie=document.createElement("div");ie.className="filmstrip-meta";let re=document.createElement("span");re.className="filmstrip-eyebrow",re.textContent="ATLAS FILMSTRIP \xB7 18S SHOWCASE";let K=document.createElement("div");K.className="filmstrip-title",K.textContent=`Cultural Documentary: ${t.name}`,ie.append(re,K);let fe=document.createElement("div");fe.className="filmstrip-controls";let Q=document.createElement("button");Q.type="button",Q.className="filmstrip-play-btn",Q.dataset.action="watch-showcase",Q.innerHTML='<span class="btn-icon">\u25B6</span><span>Watch Showcase</span>';let O=document.createElement("button");O.type="button",O.className="filmstrip-icon-btn",O.title="Replay Showcase",O.setAttribute("aria-label","Replay Showcase"),O.innerHTML="\u21BA",fe.append(Q,O),z.append(ie,fe);let Y=document.createElement("div");Y.className="filmstrip-progress-wrap";let ue=document.createElement("div");ue.className="filmstrip-progress-track";let se=document.createElement("div");se.className="filmstrip-progress-fill",ue.appendChild(se);let ye=document.createElement("div");ye.className="filmstrip-footer";let we=document.createElement("div");we.className="filmstrip-chapters";let Le=this._chapters.map((je,B)=>{let qe=document.createElement("span");return qe.className="filmstrip-chapter-pill"+(B===0?" is-current":""),qe.textContent=je.label,we.appendChild(qe),qe}),Ye=document.createElement("span");Ye.className="filmstrip-time",Ye.textContent="0:00 / 0:18",ye.append(we,Ye),Y.append(ue,ye),q.append(z,Y),v.append(y,R,G,q);let Fe=Array.isArray(t.landmarks)?t.landmarks:[];if(Fe.length>0&&typeof r=="function"){let je=document.createElement("div");je.className="media-landmarks-card";let B=document.createElement("div");B.className="card-header-row",B.innerHTML=`
        <span class="card-eyebrow">3D GLOBE LANDMARK PINS</span>
        <span class="card-count-badge">${Fe.length} sight${Fe.length===1?"":"s"}</span>
      `;let qe=document.createElement("div");qe.className="media-landmarks-list",Fe.forEach((be,De)=>{let Me=document.createElement("button");Me.type="button",Me.className="media-landmark-btn",Me.dataset.landmarkIndex=String(De);let Ke=be.icon||q_(be.category||be.type),Ae=n==="explorer"?be.explorerFact||be.tagline||be.region||be.category||"Tap to fly here on the 3D globe":be.region||be.era||be.category||(be.unesco?"UNESCO World Heritage":"Tap to fly to 3D pin");Me.innerHTML=`
          <span class="media-lm-icon" aria-hidden="true">${Ke}</span>
          <span class="media-lm-body">
            <span class="media-lm-name">${_i(be.name||`Landmark ${De+1}`)}${be.unesco?' <span class="lm-unesco-dot" title="UNESCO Heritage">\u2605</span>':""}</span>
            <span class="media-lm-sub">${_i(Si(Ae,64))}</span>
          </span>
          <span class="media-lm-go" aria-hidden="true">\u2197</span>
        `,Me.addEventListener("click",()=>{r(be,De)}),qe.appendChild(Me)}),je.append(B,qe),v.appendChild(je)}e.appendChild(v),this._els={img:A,badge:M,capTitle:I,capDesc:P,capCredit:F,thumbBtns:D,subtitleOverlay:C,chapterTag:T,subtitleText:x,playBtn:Q,progressFill:se,chapterDots:Le,timeEl:Ye,stage:y},this._selectSlide(0),Q.addEventListener("click",()=>{this._playing?this._pauseFilmstrip():this._startFilmstrip(this._elapsedMs>=this._durationMs)}),O.addEventListener("click",()=>{this._startFilmstrip(!0)})}_attachSafeFallback(e){e.addEventListener("error",()=>{e.dataset.fallbackApplied!=="1"&&(e.dataset.fallbackApplied="1",this._postcardUrl&&(e.src=this._postcardUrl))})}_selectSlide(e){if(!this._els||!this._slides[e])return;this._activeSlideIndex=e;let t=this._slides[e],{img:i,badge:n,capTitle:s,capDesc:r,capCredit:o,thumbBtns:l,chapterDots:c,chapterTag:h,subtitleText:d}=this._els;i.dataset.fallbackApplied=t.id==="postcard"?"1":"0",i.src=t.src,i.alt=t.title,n.textContent=`${e+1} / ${this._slides.length} \xB7 ${t.badge}`,s.textContent=t.title,r.textContent=t.caption,o.textContent=t.credit,l.forEach((p,g)=>p.classList.toggle("is-active",g===e)),c.forEach((p,g)=>p.classList.toggle("is-current",g===e));let u=this._chapters[e];u&&(h.textContent=u.label,d.textContent=u.caption),i.classList.remove("kb-pan-right","kb-zoom-in","kb-pan-left"),this._playing&&(i.offsetWidth,i.classList.add(t.kbClass))}_startFilmstrip(e=!1){if(!this._els)return;e&&(this._elapsedMs=0),this._playing=!0,this._lastTick=performance.now();let{playBtn:t,subtitleOverlay:i,stage:n,img:s}=this._els;t.innerHTML='<span class="btn-icon">\u275A\u275A</span><span>Pause</span>',t.classList.add("is-playing"),n.classList.add("is-filmstrip-active"),i.hidden=!1;let r=Math.min(this._slides.length-1,Math.floor(this._elapsedMs/this._durationMs*this._slides.length));s.style.animationPlayState="",this._selectSlide(r),s.classList.add(this._slides[r].kbClass);try{this.ethnoAudio?.playTraditionalMelody?.(this._country)}catch{}let o=l=>{if(!this._playing)return;let c=Math.min(250,Math.max(0,l-this._lastTick));this._lastTick=l,this._elapsedMs=Math.min(this._durationMs,this._elapsedMs+c);let h=this._elapsedMs/this._durationMs*100;this._els.progressFill.style.width=`${h.toFixed(2)}%`;let d=Math.floor(this._elapsedMs/1e3);this._els.timeEl.textContent=`0:${String(d).padStart(2,"0")} / 0:18`;let u=Math.min(this._slides.length-1,Math.floor(this._elapsedMs/this._durationMs*this._slides.length));if(u!==this._activeSlideIndex&&this._selectSlide(u),this._elapsedMs>=this._durationMs){this._finishFilmstrip();return}this._rafId=requestAnimationFrame(o)};this._rafId=requestAnimationFrame(o)}_pauseFilmstrip(){this._playing=!1,this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._els&&(this._els.playBtn.innerHTML='<span class="btn-icon">\u25B6</span><span>Resume</span>',this._els.playBtn.classList.remove("is-playing"),this._els.img.style.animationPlayState="paused")}_finishFilmstrip(){this._playing=!1,this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._els&&(this._els.playBtn.innerHTML='<span class="btn-icon">\u21BA</span><span>Replay Showcase</span>',this._els.playBtn.classList.remove("is-playing"),this._els.stage.classList.remove("is-filmstrip-active"),this._els.img.classList.remove("kb-pan-right","kb-zoom-in","kb-pan-left"),this._els.img.style.animationPlayState="")}_openLightbox(e){this._closeLightbox();let t=e,i=document.createElement("div");i.className="atlas-lightbox-backdrop",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true");let n=document.createElement("div");n.className="atlas-lightbox-card";let s=document.createElement("button");s.type="button",s.className="atlas-lightbox-close",s.setAttribute("aria-label","Close lightbox"),s.textContent="\xD7";let r=document.createElement("div");r.className="atlas-lightbox-img-wrap";let o=document.createElement("img");o.className="atlas-lightbox-img",this._attachSafeFallback(o),r.appendChild(o);let l=document.createElement("div");l.className="atlas-lightbox-footer";let c=document.createElement("div");c.className="atlas-lightbox-info";let h=document.createElement("div");h.className="atlas-lightbox-title";let d=document.createElement("div");d.className="atlas-lightbox-desc";let u=document.createElement("div");u.className="atlas-lightbox-credit",c.append(h,d,u);let p=document.createElement("div");p.className="atlas-lightbox-nav";let g=document.createElement("button");g.type="button",g.className="atlas-lightbox-nav-btn",g.setAttribute("aria-label","Previous slide"),g.textContent="\u2039";let _=document.createElement("button");_.type="button",_.className="atlas-lightbox-nav-btn",_.setAttribute("aria-label","Next slide"),_.textContent="\u203A",p.append(g,_),l.append(c,p),n.append(s,r,l),i.appendChild(n);let m=()=>{let f=this._slides[t];o.dataset.fallbackApplied=f.id==="postcard"?"1":"0",o.src=f.src,o.alt=f.title,h.textContent=`${f.title} (${t+1}/${this._slides.length})`,d.textContent=f.caption,u.textContent=f.credit};m(),g.addEventListener("click",()=>{t=(t-1+this._slides.length)%this._slides.length,m()}),_.addEventListener("click",()=>{t=(t+1)%this._slides.length,m()}),s.addEventListener("click",()=>this._closeLightbox()),i.addEventListener("click",f=>{f.target===i&&this._closeLightbox()}),this._keyHandler=f=>{f.key==="Escape"?this._closeLightbox():f.key==="ArrowLeft"?g.click():f.key==="ArrowRight"&&_.click()},window.addEventListener("keydown",this._keyHandler),document.body.appendChild(i),this._lightboxEl=i}_closeLightbox(){this._keyHandler&&(window.removeEventListener("keydown",this._keyHandler),this._keyHandler=null),this._lightboxEl&&(this._lightboxEl.remove(),this._lightboxEl=null)}};var Y_=typeof Intl<"u"&&typeof Intl.DisplayNames=="function"?new Intl.DisplayNames(["en"],{type:"region"}):null,Cd=typeof Intl<"u"?new Intl.NumberFormat("en-US"):null,Rd=["C4","D4","E4","G4","A4","C5","D5","E5"],Ld={south_asian_raga:"South Asian Raga",middle_east_maqam:"Middle Eastern & Maghreb Maqam",east_asian_pentatonic:"East Asian Pentatonic",southeast_asian_gamelan:"Southeast Asian Gamelan & Gong",west_african_polyrhythm:"West African Polyrhythm & Griot",east_south_african:"East & Southern African Harmony",celtic_western_europe:"Celtic & Western European Folk",mediterranean_iberian:"Mediterranean & Iberian Modal",nordic_alpine:"Nordic & Alpine Folk",slavic_balkan:"Slavic & Balkan Aksak",andean_south_america:"Andean & South American Folk",latin_caribbean:"Latin & Caribbean Rhythm",north_american_roots:"North American Roots & Folk",oceanic_polynesian:"Oceanic & Polynesian Tradition"};function Dd(a){let e=String(a||"").trim();if(!e)return"World Music";let t=e.toLowerCase();return Ld[t]?Ld[t]:/^[a-z0-9_-]+$/i.test(e)&&(e.includes("_")||e.includes("-"))?e.toLowerCase().replace(/[_-]+/g," ").replace(/\b\w/g,i=>i.toUpperCase()):e}function Vs(a){let e=Number(a);return Number.isFinite(e)?Cd?Cd.format(Math.round(e)):String(Math.round(e)):"\u2014"}function nc(a){let e=Number(a);return!Number.isFinite(e)||e<=0?"\u2014":e>=1e9?`${(e/1e9).toFixed(2)}B`:e>=1e6?`${(e/1e6).toFixed(e>=1e8?1:2)}M`:e>=1e4?`${Math.round(e/1e3).toLocaleString("en-US")}K`:Vs(e)}function vr(a){let e=Number(a);return!Number.isFinite(e)||e<=0?"\u2014":e>=1e6?`${(e/1e6).toFixed(2)}M km\xB2`:e<.05?`${e.toFixed(2)} km\xB2`:e<10?`${e.toFixed(1)} km\xB2`:`${Vs(e)} km\xB2`}function Id(a,e){let t=Number(a),i=Number(e);if(!Number.isFinite(t)||!Number.isFinite(i)||t<=0||i<=0)return"\u2014";let n=t/i;return n<10?`${n.toFixed(1)} / km\xB2`:`${Vs(n)} / km\xB2`}function fr(a,e,t=2){let i=Number(a),n=Number(e);return!Number.isFinite(i)||!Number.isFinite(n)?"\u2014":`${Math.abs(i).toFixed(t)}\xB0${i>=0?"N":"S"}, ${Math.abs(n).toFixed(t)}\xB0${n>=0?"E":"W"}`}function j_(a,e){let t=String(a||"Region").trim();if(!t)return e===1?"Region":"Regions";if(e===1)return t;let i=t.toLowerCase();return i.endsWith("s")||i.endsWith("ch")||i.endsWith("sh")||i.endsWith("x")?i.endsWith("s")&&!i.endsWith("is")?t:`${t}es`:i.endsWith("y")&&!/[aeiou]y$/i.test(i)?`${t.slice(0,-1)}ies`:`${t}s`}function tc(a,e){let t=Array.isArray(e?.states)?e.states:[],i=Number(e?.count??t.length??a?.admin1Count??0);if(!Number.isFinite(i)||i<=0)return{count:0,label:"",unit:"Regions",states:[]};let n=a?.admin1Type||"";if(!n&&t.length){let r=new Map;for(let c of t){let h=String(c?.type||"").trim();h&&r.set(h,(r.get(h)||0)+1)}let o="",l=0;for(let[c,h]of r.entries())h>l&&(o=c,l=h);n=o||"Region"}n||(n="Region");let s=j_(n,i);return{count:i,label:`${i} ${s}`,unit:s,states:t}}function Z_(a){let e=String(a||"").toLowerCase();return e.includes("natural")||e.includes("mountain")||e.includes("peak")||e.includes("park")||e.includes("reef")||e.includes("fall")||e.includes("desert")?"\u{1F3D4}":e.includes("sacred")||e.includes("temple")||e.includes("shrine")||e.includes("mosque")||e.includes("church")?"\u{1F54C}":e.includes("ancient")||e.includes("ruin")||e.includes("archaeo")||e.includes("pyramid")?"\u{1F3FA}":e.includes("modern")||e.includes("bridge")||e.includes("tower")||e.includes("engineer")?"\u{1F309}":e.includes("palace")||e.includes("castle")||e.includes("fort")?"\u{1F3F0}":"\u{1F3DB}"}function K_(a){if(a?.hornbostelSachs)return String(a.hornbostelSachs);let e=`${a?.id||""} ${a?.name||""} ${a?.family||""}`.toLowerCase();return/(koto|guzheng|gayageum|zither|kantele|cimbalom|santoor|santur|qanun|dan tranh|yangqin)/.test(e)?"312.22 \xB7 Box / Half-Tube Zither (Chordophone)":/(erhu|morin|nyckelharpa|hardanger|fiddle|violin|sarangi|kemenche|rebab|gusle|gadulka|bowed|cello|viola)/.test(e)?"321.322-71 \xB7 Bowed Lute (Chordophone)":/(kora|harp|lyre|nyatiti|krar|begena|valiha)/.test(e)?"322.1 \xB7 Bridge / Frame Harp & Lyre (Chordophone)":/(sitar|oud|pipa|bouzouki|balalaika|charango|banjo|guitar|ukulele|saz|baglama|dombra|shamisen|lute|mandolin|tres|cuatro|rubab|rabab|dotara|berimbau|plucked)/.test(e)?"321.32 \xB7 Plucked Necked Lute (Chordophone)":/(bandoneon|accordion|concertina|harmonium|sheng|khaen|free.?reed)/.test(e)?"412.132 \xB7 Free-Reed Aerophone":/(duduk|bagpipe|zurna|shehnai|suona|oboe|shawm|double.?reed|reed)/.test(e)?"422.1 \xB7 Reedpipe Aerophone":/(didgeridoo|alphorn|horn|trumpet|shofar|conch|brass|vuvuzela)/.test(e)?"423.1 \xB7 Lip-Vibrated Trumpet (Aerophone)":/(shakuhachi|ney|quena|dizi|bansuri|whistle|flute|panpipe|zampona|siku|ocarina|kaval|aerophone|wind)/.test(e)?"421.11 \xB7 Edge-Blown Flute (Aerophone)":/(mbira|kalimba|sansa|lamellophone)/.test(e)?"122.12 \xB7 Plucked Lamellophone (Idiophone)":/(gamelan|metallophone|marimba|balafon|xylophone|steelpan|gong|bell|singing bowl|idiophone)/.test(e)?"111.22 \xB7 Struck Metallophone / Plaque (Idiophone)":/(taiko|tabla|djembe|darbuka|bodhran|talking drum|dhol|mridangam|conga|bongo|cajon|drum|membranophone|percussion)/.test(e)?"211.2 \xB7 Tubular / Kettle Drum (Membranophone)":e.includes("chordophone")?"32 \xB7 Composite Chordophone":e.includes("aerophone")?"42 \xB7 Wind Aerophone":e.includes("membranophone")?"21 \xB7 Struck Membranophone":e.includes("idiophone")?"111 \xB7 Struck Idiophone":"32 / 42 \xB7 Traditional Acoustic Ensemble"}function J_(a){let e=String(a||"").toLowerCase();return e.includes("bowed")||e.includes("fiddle")||e.includes("violin")?"Bowed Strings":e.includes("zither")||e.includes("lute")||e.includes("harp")||e.includes("plucked")||e.includes("chordophone")||e.includes("string")?"Plucked Strings":e.includes("free-reed")||e.includes("accordion")?"Keys & Reeds":e.includes("flute")||e.includes("reed")||e.includes("wind")||e.includes("horn")||e.includes("aerophone")||e.includes("pipe")?"Winds & Flutes":e.includes("drum")||e.includes("membranophone")?"Drums & Beats":e.includes("idiophone")||e.includes("gong")||e.includes("bell")||e.includes("metallophone")||e.includes("marimba")||e.includes("lamellophone")?"Bells & Gongs":String(a||"Traditional").replace(/\s*\([^)]*\)/g,"").trim()||"Traditional"}function ds(a){return String(a||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"").trim()}function mr(a){let e=Number(a);if(!Number.isFinite(e)||e<0)return"0:00";let t=Math.floor(e),i=Math.floor(t/60),n=t%60;return`${i}:${String(n).padStart(2,"0")}`}function Q_(a,e,t){let i=typeof t?.getGreetingInfo=="function"?t.getGreetingInfo(a):typeof t?.getGreetingMeta=="function"?t.getGreetingMeta(a):null,n=a?.greetingAudio&&typeof a.greetingAudio=="object"?a.greetingAudio:null,s=i&&typeof i=="object"?i:null,r={...s||{},...n||{},...s?.voiceSource?{voiceSource:s.voiceSource}:{},...s?.voiceLabel?{voiceLabel:s.voiceLabel}:{},...s?.speaker?{speaker:s.speaker}:{},...s?.license?{license:s.license}:{},...s?.sourceFile?{sourceFile:s.sourceFile}:{},...s?.clipScope?{clipScope:s.clipScope}:{},...s?.spokenText?{spokenText:s.spokenText}:{}},o=String(r.voiceSource||"").trim(),l=/human|lingua\s*libre|wikimedia\s*commons/i.test(o)||r.isHuman===!0||String(r.authenticity||"").toLowerCase()==="human",c=!l&&/kokoro|neural/i.test(o),h=!l&&/phonetic/i.test(o),d=l?"\u{1F399}\uFE0F":c?"\u2728":"\u{1F50A}",u=l?/wikimedia\s*commons/i.test(o)?"Human Native Speaker (Wikimedia Commons)":"Human Native Speaker (Lingua Libre)":c?h?"Neural Phonetic Guide (Kokoro-82M)":"Neural Voice (Kokoro-82M)":h?"Phonetic Guide (TTS)":"Synthesized Voice (TTS)",p=String(r.speaker||r.recorder||r.author||r.voiceLabel||r.voiceName||"").trim(),g=String(r.license||(l?"CC BY-SA 4.0":"")).trim(),_=String(r.voiceLabel||r.voiceName||e?.language||"").trim(),m=l?[p&&!/lingua\s*libre/i.test(p)?p:"",g].filter(Boolean):[_].filter(Boolean),f=String(r.clipScope||"").trim().toLowerCase(),b=String(r.spokenText||"").trim(),v=ds(b),y=ds(e?.native||""),A=!!(l&&(f==="greeting"||!f&&v&&y&&y.length>v.length+3&&y.startsWith(v))),M=b.replace(/^[¡¿\s]+/,"").replace(/[!！?？\s]+$/,"").trim(),S=A?M?`Spoken greeting: \u201C${M}\u201D`:"Spoken greeting clip":"";return{isHuman:l,isPhoneticGuide:h,badgeIcon:d,badgeLabel:u,speaker:p,license:g,voiceLabel:_,clipScope:f,spokenText:b,clipScopeNote:S,creditText:m.join(" \xB7 "),hasRecording:!!(r.file||r.url||r.src),raw:r}}function gr(a,e){let t=typeof e?.getTrackInfo=="function"?e.getTrackInfo(a):typeof e?.getMusicTrack=="function"?e.getMusicTrack(a):typeof e?.getTrackForCountry=="function"?e.getTrackForCountry(a):null,i=a?.musicTrack&&typeof a.musicTrack=="object"?a.musicTrack:null,n=t&&typeof t=="object"?t:null;if(!i&&!n)return null;let s={...i||{},...n||{}},r=s.title||s.name||"",o=s.file||s.url||s.src||"";if(!r&&!o)return null;let l=String(n?.authenticity||i?.authenticity||"field_recording").trim().toLowerCase(),c=l==="regional_standin"||l==="studio_demo"||l==="field_recording"?l:"field_recording",h=c==="field_recording",d=c==="regional_standin",u=c==="studio_demo",p=String(s.sourceFile||i?.sourceFile||"").trim(),g=Number(n?.durationSec),_=Number(i?.durationSec),m=Number(s.durationSec),f=Number.isFinite(g)&&g>0?g:Number.isFinite(_)&&_>0?_:Number.isFinite(m)&&m>0?m:null,b=u?{tierClass:"is-demo",badgeIcon:"\u{1F3BC}",badgeLabel:"Instrument Demonstration",eyebrowIdle:"INSTRUMENT DEMONSTRATION",eyebrowPlaying:"NOW PLAYING \u2014 INSTRUMENT DEMONSTRATION",studioPlayIdle:"Play Instrument Demo",studioPlayActive:"Stop Instrument Demo"}:d?{tierClass:"is-regional",badgeIcon:"\u{1F3B5}",badgeLabel:"Regional Tradition Recording",eyebrowIdle:"REGIONAL TRADITION RECORDING",eyebrowPlaying:"NOW PLAYING \u2014 REGIONAL TRADITION RECORDING",studioPlayIdle:"Play Regional Recording",studioPlayActive:"Stop Regional Recording"}:{tierClass:"is-archive",badgeIcon:"\u{1F3A7}",badgeLabel:"Archive Field Recording",eyebrowIdle:"ARCHIVE FIELD RECORDING",eyebrowPlaying:"NOW PLAYING \u2014 ARCHIVE FIELD RECORDING",studioPlayIdle:"Play Archive Recording",studioPlayActive:"Stop Archive Recording"};return{trackId:s.trackId||"",title:r||`${a?.name||"Regional"} Traditional Performance`,performer:s.performer||s.artist||s.author||s.creator||"Traditional Ensemble",source:s.source||s.archive||"Wikimedia Commons",sourceFile:p,license:s.license||"CC BY-SA / Public Domain",authenticity:c,isFieldRecording:h,isRegionalStandin:d,isStudioDemo:u,...b,durationSec:f,file:o,pageUrl:s.pageUrl||s.wikiUrl||"",notes:s.notes||s.description||""}}function ic(a,e=42){let t=String(a||"").split(/[;—–(]/)[0].trim();return t?t.length<=e?t:t.slice(0,e-1).trimEnd()+"\u2026":"\u2014"}function Pd(a,e=0){if(typeof a=="number"&&Number.isFinite(a))return a;if(typeof a=="string"){let t=a.trim(),i=Number(t);if(Number.isFinite(i))return i;let n=t.match(/([+-])(\d{1,2})(?::?(\d{2}))?/);if(n){let s=n[1]==="-"?-1:1,r=parseInt(n[2],10),o=n[3]?parseInt(n[3],10):0;return s*(r+o/60)}}return Number.isFinite(Number(e))?Math.round(Number(e)/15):0}function Nd(a){let e=a>=0?"+":"\u2212",t=Math.abs(a),i=Math.floor(t),n=Math.round((t-i)*60);return n>0?`UTC${e}${i}:${String(n).padStart(2,"0")}`:`UTC${e}${i}`}function kd(a){let e=new Date,t=e.getTime()+e.getTimezoneOffset()*6e4,i=new Date(t+a*36e5),n=i.getHours(),s=i.getMinutes(),r=i.getSeconds(),o=n>=6&&n<19;return{timeStr:`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}`,shortStr:`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`,isDay:o,utcLabel:Nd(a)}}function Fd(a){if(!a)return"\u2014";if(typeof a=="string")return a;if(Array.isArray(a))return a.map(Fd).filter(Boolean).slice(0,2).join(", ")||"\u2014";if(typeof a=="object"){let e=a.symbol?` (${a.symbol})`:"",t=a.code?` ${a.code}`:"";return`${a.name||a.code||"Local Currency"}${e||t}`.trim()}return String(a)}function rn(a){return a?Array.isArray(a.capital)?a.capital[0]||"\u2014":a.capital||"\u2014":"\u2014"}function yr(a){let e=a?.biomeLabel||a?.biome||"Temperate";return String(e).replace(/[_-]+/g," ").replace(/\b\w/g,t=>t.toUpperCase())}function ey(a,e){if(!a||!e)return null;let t=String(e).toUpperCase();return a[t]?a[t]:a.countries?.[t]?a.countries[t]:a.byIso2?.[t]?a.byIso2[t]:Array.isArray(a)?a.find(i=>String(i.iso2||"").toUpperCase()===t)||null:Array.isArray(a.countries)&&a.countries.find(i=>String(i.iso2||"").toUpperCase()===t)||null}function _r(a,e,t=""){let i=String(e||"").toUpperCase(),n=a?.[i]||a?.[i.toLowerCase()],s=typeof n=="string"?n:n?.svg||n?.dataUrl||"";if(s.trim().startsWith("<svg"))return s;if(s.startsWith("data:image/")){let o=String(t||i).replace(/"/g,"&quot;");return`<img src="${s}" alt="${o} flag" class="flag-img-inner" />`}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" rx="3" fill="#132540"/><rect x="2" y="2" width="56" height="36" rx="2" fill="none" stroke="#e5b869" stroke-opacity="0.55"/><text x="30" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#e5b869">${i||"\u2022\u2022"}</text></svg>`}function ty(a){let e=a?.greeting||{},t=e.native||e.phrase||e.text||e.phraseNative||a?.greetingNative||`Hello from ${a?.name||""}`,i=e.phraseNative||"",n=e.romanized||e.pronunciation||e.phonetic||a?.greetingRomanized||"",s=e.english||e.translation||e.meaning||a?.greetingEnglish||"Hello / Welcome",r=e.languageName||e.language||(Array.isArray(a?.languages)?typeof a.languages[0]=="string"?a.languages[0]:a.languages[0]?.name:a?.language)||"Local Language",o=e.languageFamily||a?.languageFamily||e.family||"World Languages",l=e.langTag||e.bcp47||e.lang||a?.langCode||"en-US",c=ds(t),h=ds(i),d=ds(n),u=ds(s),p=!!(n&&d&&d!==c&&d!==h);return{native:t,phraseNative:i,romanized:n,english:s,showRomanized:p,showEnglish:!!(s&&u&&u!==c&&u!==h&&(!p||u!==d)),language:r,family:o,bcp47:l}}function iy(a,e){let t=typeof e?.getCountryInstruments=="function"?e.getCountryInstruments(a):typeof e?.getInstrumentsForCountry=="function"?e.getInstrumentsForCountry(a):null;return(Array.isArray(a?.instruments)&&a.instruments.length?a.instruments:Array.isArray(a?.music?.instruments)&&a.music.instruments.length?a.music.instruments:Array.isArray(t)&&t.length?t:["Acoustic Lute","Bamboo Flute","Frame Drum"]).slice(0,4).map((n,s)=>{if(typeof n=="string"){let l=typeof e?.getInstrumentMeta=="function"?e.getInstrumentMeta(n):null;return{index:s,id:l?.id||n.toLowerCase().replace(/[^a-z0-9]+/g,"_"),name:l?.name||n,family:l?.family||(s===0?"Chordophone":s===1?"Aerophone":"Percussion"),hornbostelSachs:l?.hornbostelSachs||"",description:l?.shortDesc||l?.description||`Traditional ${Dd(a?.musicRegionLabel||a?.music?.region||a?.subregion||"regional")} instrument.`,scholarNote:l?.scholarNote||l?.acoustics||`Integral voice in the ${a?.music?.scaleName||"regional modal"} ensemble tradition.`}}let r=n.id||n.voiceType||n.voice||n.key||String(n.name||`inst_${s}`).toLowerCase().replace(/[^a-z0-9]+/g,"_"),o=typeof e?.getInstrumentMeta=="function"?e.getInstrumentMeta(r):null;return{index:s,id:r,name:n.name||o?.name||r,family:n.family||n.category||o?.family||"Traditional",hornbostelSachs:n.hornbostelSachs||o?.hornbostelSachs||"",description:n.shortDesc||n.description||n.summary||o?.shortDesc||o?.description||`Characteristic sound of ${a?.name||"the region"}.`,scholarNote:n.scholarNote||n.ethnomusicology||n.acoustics||o?.scholarNote||""}})}function ny(a){let e=a?.scaleId||a?.scale||a?.music?.scaleId||a?.music?.scale;if(e&&Tt?.[e])return e;let t=String(a?.subregion||a?.region||a?.continent||"").toLowerCase();return t.includes("south asia")||t.includes("india")?"raga_yaman":t.includes("middle east")||t.includes("west asia")||t.includes("north africa")?"maqam_hijaz":t.includes("east asia")?"chinese_pentatonic":t.includes("south-eastern asia")||t.includes("southeast asia")?"pelog":t.includes("west africa")?"west_african_penta":t.includes("africa")?"mbira_hexatonic":t.includes("northern europe")?"nordic_lydian":t.includes("eastern europe")||t.includes("balkan")?"balkan_aksak":t.includes("southern europe")?"iberian_phrygian":t.includes("europe")?"celtic_dorian":t.includes("caribbean")||t.includes("central america")?"caribbean_major":t.includes("south america")?"andean_minor":t.includes("north america")?"appalachian_mixolydian":t.includes("oceania")||t.includes("pacific")?"polynesian_major":"chinese_pentatonic"}function sy(a,e){let t=ny(a),i=Tt?.[t]||null,n=typeof e?.getScaleNotes=="function"?e.getScaleNotes(t):null,s=a?.music?.scaleName||a?.scaleName||i?.name||`${a?.music?.region||a?.subregion||"Regional"} Modal Scale`,r=Array.isArray(n)&&n.length?n:Array.isArray(i?.labels)&&i.labels.length?i.labels.map((m,f)=>({label:m,degree:i.degrees?.[f]||String(f+1),cents:i.cents?.[f]??0})):Rd.map((m,f)=>({label:m,degree:String(f+1),cents:0})),o=[];for(let m=0;m<8;m++){let f=r[m%r.length];typeof f=="string"?o.push({label:f,degree:String(m+1),cents:0}):o.push({label:f?.label||f?.note||Rd[m],degree:f?.degree||String(m+1),cents:f?.cents??0})}let l=Array.isArray(i?.cents)?i.cents.slice(0,8).map(m=>`${m}\xA2`).join(" \xB7 "):"",c=a?.music?.intervals||l,h=a?.music?.description||a?.music?.ethnomusicology||i?.description||`Explore the signature melodic intervals and rhythmic phrasing of ${a?.name||"this region"}.`,d=a?.music?.scholarNote||a?.scholar?.music||(c?`Tuning intervals: ${c}${i?.origin?` (${i.origin})`:""}.`:`Modal organization draws from historic ${a?.music?.region||a?.continent||"regional"} tonal systems.`),u=Dd(a?.musicRegionLabel||a?.music?.regionLabel||a?.music?.region||a?.musicRegion||i?.origin||a?.subregion||a?.continent||"World Music"),p=i?.rootHz?`${i.rootHz.toFixed(1)} Hz`:"",g=Array.isArray(i?.cents)&&i.cents.length>1?i.cents.slice(1,8).map((m,f)=>`${m-i.cents[f]}\xA2`).join(" \u2013 "):"",_=`Tap any glowing pad below to play notes from ${a?.name||"this nation"}'s ${u.toLowerCase()} soundscape \u2014 every note blends together in harmony!`;return{scaleId:t,name:s,notes:o,intervals:c,stepFormula:g,rootHz:p,origin:i?.origin||u,description:h,friendlyMood:_,scholarNote:d,region:u}}function pt(a){return a?typeof a=="string"?a.trim():Array.isArray(a)?a.map(pt).filter(Boolean).join(" \xB7 "):typeof a=="object"?[a.name||a.title,a.description||a.summary||a.detail].filter(Boolean).join(" \u2014 "):String(a):""}function ay(a,e){let t=a?.name||"This nation",i=rn(a),n=a?.subregion||a?.continent||"the world",s=Number(a?.area||0),r=Number(a?.population||0),o=s>0&&r>0?Math.round(r/s):null,l=a?.wonder||a?.wonders||{},c=a?.[e]||a?.tiers?.[e]||a?.content?.[e]||{},h=typeof c=="string"?c:c.summary||c.narrative||c.overview||c.intro||"",d=pt(l.explorerFact||a?.didYouKnow||a?.funFact||l.didYouKnow||a?.explorer?.funFact||c?.funFact),u=pt(l.navigatorSummary||h||a?.summary),p=pt(l.scholarNote||a?.scholar?.summary||h),g=pt(l.flagStory||a?.flagStory||a?.explorer?.flagStory||c?.flagStory),_=d,m=pt(l.landmark||a?.landmark||a?.media?.photoCaption),f=pt(l.contribution||a?.history||a?.navigator?.history||a?.scholar?.history||c?.history),b=pt(a?.biomeLabel?`${a.biomeLabel} across ${n}`:a?.geography||a?.tectonics||c?.geography),v=pt(a?.geopolitics||a?.scholar?.geopolitics||a?.scholar?.demographics||c?.geopolitics),y=pt(l.unesco||a?.unesco||a?.scholar?.unesco);if(e==="explorer")return{editionLabel:"Explorer Edition",lead:d||h||a?.summary||`Welcome to ${t} in ${n}! Its capital city is ${i}, and it is full of amazing music, wildlife, and stories waiting to be discovered.`,highlights:[g?{label:"Flag Story",text:g}:null,l.animal?{label:"Amazing Wildlife",text:pt(l.animal)}:null,l.dish?{label:"Signature Dish",text:pt(l.dish)}:null,m?{label:"Must-See Sight",text:m}:null].filter(Boolean)};if(e==="scholar"){let A=`${Math.abs(Number(a?.lat||0)).toFixed(2)}\xB0${Number(a?.lat||0)>=0?"N":"S"}, ${Math.abs(Number(a?.lon??a?.lng??0)).toFixed(2)}\xB0${Number(a?.lon??a?.lng??0)>=0?"E":"W"}`,M=o?`Population of ${nc(r)} distributed across ${vr(s)} (~${Vs(o)} inhabitants/km\xB2), centered on ${A}.`:`Situated in ${n} at ${A}, administered from ${i}.`;return{editionLabel:"Scholar Monograph",lead:p||u||`${t} (${a?.officialName||t}) occupies a distinctive physical and cultural position within ${n}.`,highlights:[{label:"Demographics & Spatial Profile",text:v||M},f?{label:"Cultural Legacy & Innovations",text:f}:null,y?{label:"UNESCO Heritage & Recognition",text:y}:null].filter(Boolean)}}return{editionLabel:"Navigator Edition",lead:u||`${t} is a vibrant nation in ${n}, with ${i} as its capital and a rich tapestry of geography, language, and living cultural traditions.`,highlights:[m?{label:"Iconic Landmark",text:m}:null,l.festival?{label:"Signature Festival",text:pt(l.festival)}:null,g?{label:"Flag Symbolism",text:g}:null].filter(Boolean)}}function ry(a,e){let t=a?.wonder||a?.wonders||{},i=pt(t.animal||t.wildlife||a?.wildlife||a?.nationalAnimal||a?.animal),n=pt(t.dish||t.cuisine||a?.cuisine||a?.dish||a?.food),s=pt(t.landmark||a?.landmark||a?.media?.photoTitle),r=pt(t.festival||a?.festival||a?.celebration),o=pt(t.contribution||a?.contribution||a?.invention||a?.culturalContribution),l=pt(t.unesco||a?.unesco),c=pt(t.flagStory||a?.flagStory),h=pt(t.explorerFact||t.didYouKnow||a?.didYouKnow||a?.funFact);return[{icon:"\u{1F43E}",accent:"teal",label:e==="explorer"?"Amazing Animal":"National Wildlife",value:i||`Native fauna adapted to ${yr(a).toLowerCase()} habitats.`},{icon:"\u{1F372}",accent:"gold",label:e==="explorer"?"Yummy Dish":"Signature Cuisine",value:n||`Beloved regional culinary traditions of ${a?.name||"the nation"}.`},{icon:"\u{1F3DB}",accent:"gold",label:"Iconic Landmark",value:s||`Historic architecture and natural landscapes of ${a?.name||"the nation"}.`},{icon:"\u{1F389}",accent:"coral",label:"Living Festival",value:r||`Seasonal music, dance, and community celebrations across ${a?.subregion||"the region"}.`},{icon:"\u2726",accent:"teal",label:"Cultural Gift",value:o||"Enduring contributions to art, craftsmanship, storytelling, and world heritage."},{icon:"\u{1F310}",accent:"gold",label:"UNESCO Heritage",value:l||`Celebrated sites of universal cultural and natural value in ${a?.name||"the nation"}.`},{icon:"\u2691",accent:"coral",label:"Flag Story",value:c||`Colors and emblems representing the history, land, and aspirations of ${a?.name||"the nation"}.`},{icon:"\u{1F4A1}",accent:"teal",label:e==="scholar"?"Notable Distinction":"Did You Know?",value:h||`${a?.name||"This nation"} spans ${vr(a?.area)} in ${a?.subregion||a?.continent||"its region"}.`}]}var br=class{constructor(e,{flagsMap:t={},geoData:i=null,ethnoAudio:n=null,speechEngine:s=null,countries:r=null,onSelectNeighbor:o=null,onSelectLandmark:l=null,onClose:c=null,onStampClick:h=null,onExpandedChange:d=null}={}){this.rootEl=e,this.flagsMap=t||{},this.geoData=i,this.ethnoAudio=n,this.speechEngine=s,this.onSelectNeighbor=o,this.onSelectLandmark=l,this.onClose=c,this.onStampClick=h,this.onExpandedChange=d,this.mediaTheater=new pr({ethnoAudio:n,onSelectLandmark:(u,p)=>{this.onSelectLandmark?.(u,p)}}),this._country=null,this._admin1Data=null,this._activeLandmarkIndex=-1,this._depthTier="navigator",this._activeTab="overview",this._prevCountry=null,this._distanceKm=null,this._isVisited=!1,this._open=!1,this._expanded=!1,this._melodyPlaying=!1,this._melodyStartTime=0,this._currentTrackDurationSec=12,this._loopFallback=!0,this._speechActive=!1,this._selectedInstrumentId=null,this._instruments=[],this._scaleInfo=null,this._padEnergy=0,this._clockTimer=null,this._speechTimer=null,this._vizRaf=null,this._vizCanvas=null,this._vizCtx=null,this._freqBuf=new Uint8Array(64),this._melodyStopTimeout=null,this._byIso2=new Map,this._byIso3=new Map,this._allCountries=[],this._indexCountries(r,i),this._onKeyDown=this._handleKeyDown.bind(this),window.addEventListener("keydown",this._onKeyDown),this._initShell()}_indexCountries(e,t){if(Array.isArray(e)){this._allCountries=e;for(let i of e)i?.iso2&&this._byIso2.set(String(i.iso2).toUpperCase(),i),i?.iso3&&this._byIso3.set(String(i.iso3).toUpperCase(),i)}else if(e&&typeof e=="object")for(let[i,n]of Object.entries(e)){if(!n)continue;let s=String(n.iso2||i).toUpperCase();this._byIso2.set(s,n),n.iso3&&this._byIso3.set(String(n.iso3).toUpperCase(),n),this._allCountries.push(n)}if(t&&typeof t=="object"){let i=Array.isArray(t)?t:Array.isArray(t.countries)?t.countries:Object.values(t.countries||t.byIso2||t);for(let n of i){if(!n||typeof n!="object")continue;let s=n.iso2?String(n.iso2).toUpperCase():"",r=n.iso3?String(n.iso3).toUpperCase():"";s&&!this._byIso2.has(s)&&this._byIso2.set(s,n),r&&s&&!this._byIso3.has(r)&&this._byIso3.set(r,{...n,iso2:s})}}}_resolveNeighbor(e){let t=String(e||"").toUpperCase().trim();if(!t)return null;if(this._byIso2.has(t)){let i=this._byIso2.get(t);return{iso2:t,name:i.name||this._displayRegionName(t)}}if(this._byIso3.has(t)){let i=this._byIso3.get(t),n=String(i.iso2||"").toUpperCase();if(n)return{iso2:n,name:i.name||this._displayRegionName(n)}}return t.length===2?{iso2:t,name:this._displayRegionName(t)}:null}_displayRegionName(e){try{return Y_?.of(e)||e}catch{return e}}_findRegionalOceanHops(e){if(!e||!this._allCountries.length)return[];let t=Number(e.lat),i=Number(e.lon??e.lng);if(!Number.isFinite(t)||!Number.isFinite(i))return[];let n=String(e.iso2||"").toUpperCase();return this._allCountries.filter(s=>s&&String(s.iso2||"").toUpperCase()!==n&&Number.isFinite(Number(s.lat))).map(s=>{let r=Number(s.lat)-t,o=Number(s.lon??s.lng??0)-i;return o>180&&(o-=360),o<-180&&(o+=360),{c:s,d2:r*r+o*o}}).sort((s,r)=>s.d2-r.d2).slice(0,4).map(s=>({iso2:String(s.c.iso2).toUpperCase(),name:s.c.name||s.c.iso2}))}_initShell(){this.rootEl&&(this.rootEl.classList.add("dossier-drawer"),this.rootEl.setAttribute("aria-hidden","true"))}isOpen(){return this._open}getLayoutOffsets(){if(!this._open)return{dxPx:0,dyPx:0};let e=typeof window<"u"?window.innerWidth:1440,t=typeof window<"u"?window.innerHeight:900;if(e<=860){let i=this._expanded?.72:.47;return{dxPx:0,dyPx:Math.round(t*i*.45)}}return e<=1100?{dxPx:186,dyPx:-14}:{dxPx:212,dyPx:-14}}getSafeViewportRect(){let e=typeof window<"u"?window.innerWidth:1440,t=typeof window<"u"?window.innerHeight:900,i=74;if(!this._open)return{left:14,top:i,right:Math.max(14,e-14),bottom:Math.max(i,t-18)};if(e<=860){let n=this._expanded?.72:.47;return{left:12,top:i,right:Math.max(12,e-12),bottom:Math.max(i+20,Math.round(t*(1-n))-14)}}return e<=1100?{left:14,top:i,right:Math.max(14,e-384),bottom:Math.max(i,t-18)}:{left:14,top:i,right:Math.max(14,e-434),bottom:Math.max(i,t-18)}}_isLoopEnabled(){return typeof this.ethnoAudio?.isLoopEnabled=="function"?!!this.ethnoAudio.isLoopEnabled():this._loopFallback}open(e,{depthTier:t="navigator",prevCountry:i=null,distanceKm:n=null,isVisited:s=!1}={}){if(!e||!this.rootEl)return;let r=this._country?.iso2!==e.iso2;this._stopTimersAndAudio(r),this._country=e,this._depthTier=t||this._depthTier||"navigator",this._prevCountry=i,this._distanceKm=n,this._isVisited=!!s,this._open=!0,r&&(this._selectedInstrumentId=null,this._admin1Data=null,this._activeLandmarkIndex=-1),this._renderAll(),this.rootEl.dataset.tier=this._depthTier,this.rootEl.classList.add("is-open"),this.rootEl.classList.toggle("is-expanded",this._expanded),this.rootEl.setAttribute("aria-hidden","false"),document.body.classList.add("dossier-open"),document.body.classList.toggle("dossier-expanded",this._expanded)}setAdmin1Data(e,t){let i=String(e||"").toUpperCase();if(!this._country||String(this._country.iso2||"").toUpperCase()!==i)return;this._admin1Data=t||null;let n=tc(this._country,this._admin1Data),s=this.rootEl?.querySelector('[data-role="admin1-count-badge"]');s&&(n.count>0?(s.textContent=n.label,s.hidden=!1):s.hidden=!0),this.rootEl?.querySelectorAll('[data-role="scholar-admin1-value"]').forEach(o=>{o.textContent=n.count>0?n.label:"Unitary / City-State"});let r=this.rootEl?.querySelector('[data-role="admin1-states-preview"]');if(r&&n.states.length>0){let o=n.states.slice(0,6).map(c=>c.name).filter(Boolean),l=n.count>o.length?` +${n.count-o.length} more`:"";r.textContent=`${o.join(" \xB7 ")}${l}`,r.hidden=!1}}setActiveLandmark(e){this._activeLandmarkIndex=Number.isFinite(Number(e))?Number(e):-1,this.rootEl?.querySelectorAll("[data-landmark-index]").forEach(t=>{let i=Number(t.dataset.landmarkIndex);t.classList.toggle("is-active",i===this._activeLandmarkIndex)})}setVisited(e){this._isVisited=!!e;let t=this.rootEl?.querySelector('[data-action="open-stamp"]');t&&(t.classList.toggle("is-stamped",this._isVisited),t.innerHTML=this._isVisited?'<span class="stamp-dot">\u2713</span><span>Stamped</span>':'<span class="stamp-dot">\u2726</span><span>Passport</span>')}setDepthTier(e){if(!(!e||e===this._depthTier)&&(this._depthTier=e,this.rootEl&&(this.rootEl.dataset.tier=this._depthTier),this._open&&this._country)){let t=this._activeTab;this._renderAll(),this.setActiveTab(t)}}setActiveTab(e){if(!["overview","music","media","wonders"].includes(e)||(this._activeTab=e,!this.rootEl))return;this.rootEl.querySelectorAll("[data-dossier-tab]").forEach(s=>{let r=s.dataset.dossierTab===e;s.classList.toggle("is-active",r),s.setAttribute("aria-selected",r?"true":"false")}),this.rootEl.querySelectorAll("[data-dossier-panel]").forEach(s=>{let r=s.dataset.dossierPanel===e;s.hidden=!r}),e!=="media"&&this.mediaTheater.stop(),e==="music"?this._startVisualizerLoop():this._stopVisualizerLoop()}close(){this._closeInternal(!1)}_closeInternal(e){this._stopTimersAndAudio(!0),this._open=!1,this._expanded=!1,this.rootEl&&(this.rootEl.classList.remove("is-open","is-expanded"),this.rootEl.setAttribute("aria-hidden","true")),document.body.classList.remove("dossier-open","dossier-expanded"),e&&this.onClose?.()}_stopTimersAndAudio(e=!0){if(this._clockTimer&&(clearInterval(this._clockTimer),this._clockTimer=null),this._speechTimer&&(clearInterval(this._speechTimer),this._speechTimer=null),this._melodyStopTimeout&&(clearTimeout(this._melodyStopTimeout),this._melodyStopTimeout=null),this._stopVisualizerLoop(),this.mediaTheater.stop(),e){this._melodyPlaying=!1,this._speechActive=!1;try{this.ethnoAudio?.stop?.(),this.ethnoAudio?.stopMelody?.()}catch{}try{this.speechEngine?.stop?.()}catch{}}}_renderAll(){let e=this._country;if(!e||!this.rootEl)return;let t=ey(this.geoData,e.iso2),i=ty(e),n=iy(e,this.ethnoAudio),s=sy(e,this.ethnoAudio);this._instruments=n,this._scaleInfo=s,(!this._selectedInstrumentId||!n.some(v=>v.id===this._selectedInstrumentId))&&(this._selectedInstrumentId=n[0]?.id||null);let r=Pd(e.utcOffset,e.lon??e.lng),o=kd(r),l=e.nativeName||e.endonym||"",c=rn(e),h=e.subregion||e.continent||e.region||"World",d=e.continent||e.region||"",u=d&&h!==d?`${d} \xB7 ${h}`:h,p=this._prevCountry&&this._prevCountry.iso2!==e.iso2&&Number.isFinite(Number(this._distanceKm)),g=this._prevCountry?rn(this._prevCountry)!=="\u2014"?rn(this._prevCountry):this._prevCountry.name:"",_=p?`<span class="dossier-distance-pill">\u2708 ${Vs(this._distanceKm)} km from ${this._escapeHtml(g)}</span>`:"",m=_r(this.flagsMap,e.iso2,e.name),f=gr(e,this.ethnoAudio),b=this._escapeHtml(this._depthTier);this.rootEl.dataset.tier=this._depthTier,this.rootEl.innerHTML=`
      <div class="dossier-sheet-handle" aria-hidden="true"><span></span></div>

      <header class="dossier-header">
        <div class="dossier-hero-top">
          <div class="dossier-flag-crest" title="${this._escapeHtml(e.name)} Flag">
            ${m}
            <div class="dossier-flag-sheen" aria-hidden="true"></div>
          </div>

          <div class="dossier-title-block">
            <div class="dossier-region-eyebrow">${this._escapeHtml(u)}</div>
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
              <span class="action-sub">${this._escapeHtml((i.showRomanized?i.romanized:i.native)||i.native)}</span>
            </span>
            <span class="mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
          <button type="button" class="dossier-action-btn is-music" data-action="play-melody">
            <span class="action-icon" aria-hidden="true">\u{1F3B5}</span>
            <span class="action-text">
              <span class="action-title" data-role="melody-btn-label">Play Music</span>
              <span class="action-sub">${this._escapeHtml(f?.title||n[0]?.name||s.name)}</span>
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
        <section class="dossier-panel" data-dossier-panel="overview" data-tier="${b}"></section>
        <section class="dossier-panel" data-dossier-panel="music" data-tier="${b}" hidden></section>
        <section class="dossier-panel" data-dossier-panel="media" data-tier="${b}" hidden></section>
        <section class="dossier-panel" data-dossier-panel="wonders" data-tier="${b}" hidden></section>
      </div>
    `,this._renderOverviewPanel(this.rootEl.querySelector('[data-dossier-panel="overview"]'),e,i,o),this._renderMusicPanel(this.rootEl.querySelector('[data-dossier-panel="music"]'),e,n,s,f),this.mediaTheater.renderInto(this.rootEl.querySelector('[data-dossier-panel="media"]'),e,t,this._depthTier,{onSelectLandmark:(v,y)=>this.onSelectLandmark?.(v,y)}),this._renderWondersPanel(this.rootEl.querySelector('[data-dossier-panel="wonders"]'),e,i),this._bindHeaderEvents(e),this._startClock(r),this.setActiveTab(this._activeTab)}_renderOverviewPanel(e,t,i,n){if(!e)return;let s=this._depthTier,r=t?.wonder||t?.wonders||{},o=String(i.native||"").split(/\s+/).filter(Boolean),l=o.length>0?o.map((S,C)=>`<span class="karaoke-word" data-word-idx="${C}">${this._escapeHtml(S)}</span>`).join(" "):`<span class="karaoke-word" data-word-idx="0">${this._escapeHtml(i.native)}</span>`,c=Q_(t,i,this.speechEngine),h=ay(t,s),d=tc(t,this._admin1Data),u=Array.isArray(t?.landmarks)?t.landmarks:[],g=(Array.isArray(t.borders)?t.borders:[]).map(S=>this._resolveNeighbor(S)).filter(S=>S&&S.iso2!==String(t.iso2||"").toUpperCase()),_=g.length===0,m=_?this._findRegionalOceanHops(t):[],f=_?`
        <div class="island-badge">
          <span class="island-icon">\u{1F30A}</span>
          <span>Island Nation \u2014 Surrounded by Ocean</span>
        </div>
        ${m.length?`
          <div class="ocean-hops-label">Nearby Regional Hops</div>
          <div class="neighbor-chips">
            ${m.map(S=>`
              <button type="button" class="neighbor-chip is-ocean-hop" data-neighbor-iso2="${this._escapeHtml(S.iso2)}">
                <span class="neighbor-flag">${_r(this.flagsMap,S.iso2,S.name)}</span>
                <span class="neighbor-name">${this._escapeHtml(S.name)}</span>
              </button>
            `).join("")}
          </div>
        `:""}
      `:`
        <div class="neighbor-chips">
          ${g.map(S=>`
            <button type="button" class="neighbor-chip" data-neighbor-iso2="${this._escapeHtml(S.iso2)}">
              <span class="neighbor-flag">${_r(this.flagsMap,S.iso2,S.name)}</span>
              <span class="neighbor-name">${this._escapeHtml(S.name)}</span>
            </button>
          `).join("")}
        </div>
      `,b=u.length>0?`
        <div class="landmarks-chip-strip">
          ${u.map((S,C)=>{let T=S.icon||Z_(S.category||S.type);return`
              <button type="button" class="landmark-chip ${C===this._activeLandmarkIndex?"is-active":""}" data-landmark-index="${C}" title="Fly to ${this._escapeHtml(S.name||"landmark")} on 3D globe">
                <span class="landmark-chip-icon" aria-hidden="true">${T}</span>
                <span class="landmark-chip-text">
                  <span class="landmark-chip-name">${this._escapeHtml(S.name||`Sight ${C+1}`)}</span>
                  ${s==="explorer"&&(S.tagline||S.explorerFact)?`<span class="landmark-chip-teaser">${this._escapeHtml(ic(S.tagline||S.explorerFact,38))}</span>`:S.region?`<span class="landmark-chip-teaser">${this._escapeHtml(S.region)}</span>`:""}
                </span>
                ${S.unesco?'<span class="landmark-unesco-star" title="UNESCO World Heritage">\u2605</span>':""}
              </button>
            `}).join("")}
        </div>
      `:r.landmark?`<div class="landmark-fallback-note">\u{1F3DB} ${this._escapeHtml(pt(r.landmark))}</div>`:"",v=d.states.slice(0,6).map(S=>S.name).filter(Boolean),y=d.count>v.length?` +${d.count-v.length} more`:"",A=u.length>0||d.count>0||r.landmark?`
        <article class="dossier-card landmarks-map-card">
          <div class="card-header-row">
            <span class="card-eyebrow">${s==="explorer"?"PLACES TO EXPLORE ON MAP":"LANDMARKS & STATES ON MAP"}</span>
            <span class="family-pill is-gold" data-role="admin1-count-badge" ${d.count>0?"":"hidden"}>${this._escapeHtml(d.label)}</span>
          </div>
          ${b}
          <div class="admin1-states-preview" data-role="admin1-states-preview" ${v.length?"":"hidden"}>
            ${v.length?this._escapeHtml(`${v.join(" \xB7 ")}${y}`):""}
          </div>
        </article>
      `:"",M="";if(s==="explorer"){let S=pt(r.explorerFact||t?.didYouKnow||t?.funFact)||`Welcome to ${t.name}! Its capital city is ${rn(t)}, and its skies, wildlife, and music are waiting to be explored!`,C=pt(r.flagStory||t?.flagStory)||`Every stripe, star, and color on ${t.name}'s flag celebrates its people, nature, and history!`;M=`
        <!-- Explorer: Compact 3-Card Visual Fun Stats (No dense area/density numbers!) -->
        <div class="explorer-fun-stats" role="list" aria-label="Fun country facts">
          <div class="explorer-stat-card is-gold" role="listitem">
            <span class="explorer-stat-emoji" aria-hidden="true">\u{1F3DB}</span>
            <span class="explorer-stat-label">Capital City</span>
            <span class="explorer-stat-val">${this._escapeHtml(rn(t))}</span>
          </div>
          <div class="explorer-stat-card is-teal" role="listitem">
            <span class="explorer-stat-emoji" aria-hidden="true">\u{1F43E}</span>
            <span class="explorer-stat-label">Famous Animal</span>
            <span class="explorer-stat-val">${this._escapeHtml(ic(r.animal||t.nationalAnimal||yr(t),36))}</span>
          </div>
          <div class="explorer-stat-card is-coral" role="listitem">
            <span class="explorer-stat-emoji" aria-hidden="true">\u{1F372}</span>
            <span class="explorer-stat-label">Yummy Dish</span>
            <span class="explorer-stat-val">${this._escapeHtml(ic(r.dish||t.cuisine||`${t.name} Treats`,36))}</span>
          </div>
        </div>

        <!-- Explorer: Vibrant Illustrated "Did You Know?" & "Flag Story" Highlight Boxes -->
        <article class="dossier-card explorer-highlight-box is-funfact">
          <div class="card-header-row">
            <span class="card-eyebrow">\u{1F4A1} DID YOU KNOW?</span>
            <span class="tier-badge tier-explorer">Explorer Edition</span>
          </div>
          <p class="explorer-story-text">${this._escapeHtml(S)}</p>
        </article>

        <article class="dossier-card explorer-highlight-box is-flagstory">
          <div class="card-header-row">
            <span class="card-eyebrow">\u2691 FLAG STORY</span>
            <span class="explorer-mini-flag">${_r(this.flagsMap,t.iso2,t.name)}</span>
          </div>
          <p class="explorer-story-text">${this._escapeHtml(C)}</p>
        </article>

        ${A}
      `}else if(s==="scholar"){let S=Array.isArray(t.languages)?t.languages.map(F=>typeof F=="string"?F:F?.name).filter(Boolean):[],C=t.officialLanguage||S[0]||i.language||"\u2014",T=t.indigenousLanguage||(Array.isArray(t.indigenousLanguages)?t.indigenousLanguages.join(", "):"")||(S.length>1?S.slice(1).join(", "):`${i.family} regional dialects`),x=fr(t.lat,t.lon??t.lng,3),R=fr(t.capitalLat??t.lat,t.capitalLon??t.lon??t.lng,3),I=Id(t.population,t.area),P=pt(r.unesco||t.unesco||t.scholar?.unesco)||"Listed sites under UNESCO World Heritage Convention";M=`
        <!-- Scholar: Analytical Cartographic & Linguistic Monograph -->
        <article class="dossier-card scholar-monograph-card">
          <div class="card-header-row">
            <span class="card-eyebrow">CARTOGRAPHIC &amp; LINGUISTIC MONOGRAPH</span>
            <span class="tier-badge tier-scholar">Scholar \xB7 ${this._escapeHtml(t.iso2||"\u2014")}/${this._escapeHtml(t.iso3||"\u2014")}</span>
          </div>
          <dl class="scholar-mono-grid">
            <div class="mono-cell">
              <dt>Population &amp; Density</dt>
              <dd>${this._escapeHtml(nc(t.population))} \xB7 <strong>${this._escapeHtml(I)}</strong></dd>
            </div>
            <div class="mono-cell">
              <dt>Land Area &amp; Biome</dt>
              <dd>${this._escapeHtml(vr(t.area))} \xB7 ${this._escapeHtml(yr(t))}</dd>
            </div>
            <div class="mono-cell">
              <dt>Centroid Coordinates</dt>
              <dd class="is-mono">${this._escapeHtml(x)}</dd>
            </div>
            <div class="mono-cell">
              <dt>Capital (${this._escapeHtml(rn(t))})</dt>
              <dd class="is-mono">${this._escapeHtml(R)}</dd>
            </div>
            <div class="mono-cell">
              <dt>Official Language</dt>
              <dd>${this._escapeHtml(C)}</dd>
            </div>
            <div class="mono-cell">
              <dt>Indigenous / Heritage</dt>
              <dd>${this._escapeHtml(T)}</dd>
            </div>
            <div class="mono-cell">
              <dt>Linguistic Phylogeny</dt>
              <dd>${this._escapeHtml(t.languageFamily||i.family)}</dd>
            </div>
            <div class="mono-cell">
              <dt>Admin-1 Subdivisions</dt>
              <dd data-role="scholar-admin1-value">${this._escapeHtml(d.count>0?d.label:t.admin1Count?`${t.admin1Count} Subdivisions`:"Unitary / City-State")}</dd>
            </div>
          </dl>
          <div class="scholar-unesco-citation">
            <span class="scholar-note-tag">UNESCO World Heritage Citation</span>
            <p>${this._escapeHtml(P)}</p>
          </div>
        </article>

        <!-- Scholar Monograph Narrative -->
        <article class="dossier-card narrative-card is-scholar-card">
          <div class="card-header-row">
            <span class="card-eyebrow">GEOGRAPHIC &amp; HISTORICAL ANALYSIS</span>
            <span class="tier-badge tier-scholar">${this._escapeHtml(h.editionLabel)}</span>
          </div>
          <p class="narrative-lead">${this._escapeHtml(h.lead)}</p>
          ${h.highlights.length?`
            <div class="narrative-highlights">
              ${h.highlights.map(F=>`
                <div class="narrative-highlight-item">
                  <div class="highlight-label">${this._escapeHtml(F.label)}</div>
                  <p class="highlight-text">${this._escapeHtml(F.text)}</p>
                </div>
              `).join("")}
            </div>
          `:""}
        </article>

        ${A}
      `}else M=`
        <!-- Key Atlas Stats Grid -->
        <div class="atlas-stats-grid">
          <div class="atlas-stat-tile">
            <span class="stat-label">Capital</span>
            <span class="stat-value">${this._escapeHtml(rn(t))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Population</span>
            <span class="stat-value">${this._escapeHtml(nc(t.population))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Area</span>
            <span class="stat-value">${this._escapeHtml(vr(t.area))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Currency</span>
            <span class="stat-value">${this._escapeHtml(Fd(t.currency||t.currencies))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Biome</span>
            <span class="stat-value">${this._escapeHtml(yr(t))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Local Time</span>
            <span class="stat-value" data-role="stat-local-time">${n.shortStr} ${n.utcLabel}</span>
          </div>
        </div>

        ${A}

        <!-- Depth-Adapted Narrative Card -->
        <article class="dossier-card narrative-card">
          <div class="card-header-row">
            <span class="card-eyebrow">ATLAS FIELD NOTES</span>
            <span class="tier-badge tier-${this._escapeHtml(s)}">${this._escapeHtml(h.editionLabel)}</span>
          </div>
          <p class="narrative-lead">${this._escapeHtml(h.lead)}</p>
          ${h.highlights.length?`
            <div class="narrative-highlights">
              ${h.highlights.map(S=>`
                <div class="narrative-highlight-item">
                  <div class="highlight-label">${this._escapeHtml(S.label)}</div>
                  <p class="highlight-text">${this._escapeHtml(S.text)}</p>
                </div>
              `).join("")}
            </div>
          `:""}
        </article>
      `;e.innerHTML=`
      <!-- Spoken Greeting Card with Honest Voice Provenance -->
      <article class="dossier-card greeting-card">
        <div class="card-header-row">
          <span class="card-eyebrow">SPOKEN GREETING \xB7 ${this._escapeHtml(i.language.toUpperCase())}</span>
          <span class="family-pill">${this._escapeHtml(i.family)}</span>
        </div>
        <div class="greeting-provenance-row">
          <span class="audio-provenance-pill ${c.isHuman?"is-human":"is-synthesized"}" data-role="voice-provenance-badge">
            <span aria-hidden="true">${c.badgeIcon}</span>
            <span>${this._escapeHtml(c.badgeLabel)}</span>
          </span>
          ${c.creditText?`<span class="audio-provenance-credit" data-role="voice-provenance-credit">${this._escapeHtml(c.creditText)}</span>`:""}
          ${c.clipScopeNote?`<span class="audio-provenance-scope" data-role="voice-provenance-scope">${this._escapeHtml(c.clipScopeNote)}</span>`:""}
        </div>
        <div class="greeting-native" data-role="greeting-karaoke">${l}</div>
        ${i.showRomanized?`<div class="greeting-romanized">${this._escapeHtml(i.romanized)}</div>`:""}
        ${i.showEnglish?`<div class="greeting-english">\u201C${this._escapeHtml(i.english)}\u201D</div>`:""}

        <div class="speech-wave" data-role="speech-wave" aria-hidden="true">
          ${Array.from({length:14},(S,C)=>`<span style="--bar-i:${C}"></span>`).join("")}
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

      ${M}

      <!-- Bordering Neighbors -->
      <article class="dossier-card neighbors-card">
        <div class="card-header-row">
          <span class="card-eyebrow">HOP ACROSS BORDERS</span>
          <span class="card-count-badge">${_?"Island":`${g.length} border${g.length===1?"":"s"}`}</span>
        </div>
        ${f}
      </article>
    `,e.querySelector('[data-action="hear-language-card"]')?.addEventListener("click",()=>{this._triggerSpeech(!1)}),e.querySelector('[data-action="hear-language-slow"]')?.addEventListener("click",()=>{this._triggerSpeech(!0)}),e.querySelectorAll("[data-neighbor-iso2]").forEach(S=>{S.addEventListener("click",()=>{let C=S.dataset.neighborIso2;C&&this.onSelectNeighbor?.(C)})}),e.querySelectorAll("[data-landmark-index]").forEach(S=>{S.addEventListener("click",()=>{let C=Number(S.dataset.landmarkIndex),T=u[C];T&&(this.setActiveLandmark(C),this.onSelectLandmark?.(T,C))})})}_renderMusicPanel(e,t,i,n,s=null){if(!e)return;let r=this._depthTier,o=i.find(g=>g.id===this._selectedInstrumentId)||i[0],l=s||gr(t,this.ethnoAudio),c=this._isLoopEnabled();this._currentTrackDurationSec=Number.isFinite(Number(l?.durationSec))&&Number(l?.durationSec)>0?Number(l.durationSec):null;let h=l?this._melodyPlaying?l.studioPlayActive:l.studioPlayIdle:this._melodyPlaying?"Stop Traditional Melody":"Play Traditional Melody",d=this._currentTrackDurationSec?mr(this._currentTrackDurationSec):"\u2014",u=l?`
        <article class="dossier-card recording-card ${l.tierClass} ${this._melodyPlaying?"is-playing":""}" data-role="recording-card">
          <div class="card-header-row">
            <span class="card-eyebrow" data-role="recording-eyebrow">${this._escapeHtml(this._melodyPlaying?l.eyebrowPlaying:l.eyebrowIdle)}</span>
            <span class="audio-provenance-pill ${l.tierClass}" data-role="music-provenance-badge">${l.badgeIcon} ${this._escapeHtml(l.badgeLabel)}</span>
          </div>
          <div class="recording-main">
            <div class="recording-info">
              <div class="recording-title">${this._escapeHtml(l.title)}</div>
              <div class="recording-credit">${this._escapeHtml(l.performer)} \xB7 ${this._escapeHtml(l.source)}</div>
              <div class="recording-archive-meta">
                ${l.sourceFile?`<span class="recording-archive-file" title="${this._escapeHtml(l.sourceFile)}">${this._escapeHtml(l.sourceFile)}</span><span class="prov-sep">\xB7</span>`:""}
                <span class="recording-license">${this._escapeHtml(l.license)}</span>
              </div>
              ${r==="scholar"&&l.notes?`<div class="recording-scholar-note">${this._escapeHtml(l.notes)}</div>`:""}
            </div>
            <div class="recording-controls">
              <button
                type="button"
                class="recording-loop-btn ${c?"is-active":""}"
                data-action="toggle-loop"
                aria-pressed="${c?"true":"false"}"
                aria-label="${c?"Disable seamless loop":"Enable seamless loop"}"
                title="${c?"Seamless Loop: On":"Seamless Loop: Off"}"
              >
                <span aria-hidden="true">\u{1F501}</span>
                <span class="loop-btn-text">Loop</span>
              </button>
              <button type="button" class="recording-play-btn ${this._melodyPlaying?"is-playing":""}" data-action="recording-play-melody" aria-label="${this._melodyPlaying?"Stop recording":"Play recording"}">
                <span class="transport-icon">${this._melodyPlaying?"\u23F9":"\u25B6"}</span>
                <span data-role="recording-btn-label">${this._melodyPlaying?"Stop":"Play"}</span>
              </button>
            </div>
          </div>
          <div class="recording-progress-wrap ${this._melodyPlaying?"is-playing":""}" data-role="recording-progress-wrap">
            <div class="recording-progress-track" role="progressbar" aria-label="Recording playback progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-role="recording-progress-track">
              <div class="recording-progress-fill" data-role="recording-progress-fill" style="width:0%"></div>
            </div>
            <div class="recording-progress-meta">
              <span class="recording-loop-status" data-role="recording-loop-status">${c?"\u{1F501} Seamless loop":"Single play"}</span>
              <span class="recording-progress-time" data-role="recording-progress-time">${d}</span>
            </div>
          </div>
        </article>
      `:`
        <article class="dossier-card recording-card is-synth ${this._melodyPlaying?"is-playing":""}" data-role="recording-card">
          <div class="card-header-row">
            <span class="card-eyebrow" data-role="recording-eyebrow">${this._melodyPlaying?"NOW PLAYING \u2014 ACOUSTIC SYNTHESIS":"PHYSICAL-MODEL SCALE PERFORMANCE"}</span>
            <span class="audio-provenance-pill is-synthesized" data-role="music-provenance-badge">\u{1F39B} Acoustic Model</span>
          </div>
          <div class="recording-main">
            <div class="recording-info">
              <div class="recording-title">${this._escapeHtml(n.name)}</div>
              <div class="recording-credit">${this._escapeHtml(o?.name||"Traditional Ensemble")} \xB7 ${this._escapeHtml(n.region)}</div>
            </div>
            <div class="recording-controls">
              <button
                type="button"
                class="recording-loop-btn ${c?"is-active":""}"
                data-action="toggle-loop"
                aria-pressed="${c?"true":"false"}"
                aria-label="${c?"Disable seamless loop":"Enable seamless loop"}"
                title="${c?"Seamless Loop: On":"Seamless Loop: Off"}"
              >
                <span aria-hidden="true">\u{1F501}</span>
                <span class="loop-btn-text">Loop</span>
              </button>
              <button type="button" class="recording-play-btn ${this._melodyPlaying?"is-playing":""}" data-action="recording-play-melody" aria-label="${this._melodyPlaying?"Stop music":"Play music"}">
                <span class="transport-icon">${this._melodyPlaying?"\u23F9":"\u25B6"}</span>
                <span data-role="recording-btn-label">${this._melodyPlaying?"Stop":"Play"}</span>
              </button>
            </div>
          </div>
          <div class="recording-progress-wrap ${this._melodyPlaying?"is-playing":""}" data-role="recording-progress-wrap">
            <div class="recording-progress-track" role="progressbar" aria-label="Playback progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-role="recording-progress-track">
              <div class="recording-progress-fill" data-role="recording-progress-fill" style="width:0%"></div>
            </div>
            <div class="recording-progress-meta">
              <span class="recording-loop-status" data-role="recording-loop-status">${c?"\u{1F501} Seamless loop":"Single play"}</span>
              <span class="recording-progress-time" data-role="recording-progress-time">0:12</span>
            </div>
          </div>
        </article>
      `,p=r==="explorer"?`<p class="music-desc is-explorer-mood">${this._escapeHtml(n.friendlyMood)}</p>`:r==="scholar"?`
          <p class="music-desc">${this._escapeHtml(n.description)}</p>
          <div class="scholar-music-note">
            <span class="scholar-note-tag">Modal Structure &amp; Exact Cents</span>
            <div class="scholar-cents-line">${this._escapeHtml(n.intervals||n.scholarNote)}</div>
            ${n.stepFormula?`<div class="scholar-steps-line">Step intervals: ${this._escapeHtml(n.stepFormula)}${n.rootHz?` \xB7 Reference tonic ${this._escapeHtml(n.rootHz)}`:""}</div>`:""}
            <div class="scholar-origin-line">${this._escapeHtml(n.scholarNote)}</div>
          </div>
        `:`
          <p class="music-desc">${this._escapeHtml(n.description)}</p>
        `;e.innerHTML=`
      ${u}

      <!-- Scale & Ethnomusicology Card -->
      <article class="dossier-card music-scale-card">
        <div class="card-header-row">
          <span class="card-eyebrow">${r==="explorer"?"MUSICAL SOUND":"ETHNOMUSICOLOGY"} \xB7 ${this._escapeHtml(n.region.toUpperCase())}</span>
          <span class="family-pill is-gold">${this._escapeHtml(n.name)}</span>
        </div>
        ${p}
      </article>

      <!-- Traditional Instruments Selector -->
      <article class="dossier-card instruments-card">
        <div class="card-header-row">
          <span class="card-eyebrow">${r==="explorer"?"COOL INSTRUMENTS":"TRADITIONAL INSTRUMENTS"}</span>
          <span class="card-hint-text">Tap to switch voice</span>
        </div>
        <div class="instrument-grid">
          ${i.map(g=>{let _=r==="explorer"?J_(g.family):g.family,m=r==="scholar"?K_(g):"";return`
              <button type="button" class="instrument-card ${g.id===o?.id?"is-selected":""}" data-instrument-id="${this._escapeHtml(g.id)}">
                <div class="instrument-card-top">
                  <span class="instrument-name">${this._escapeHtml(g.name)}</span>
                  <span class="instrument-family">${this._escapeHtml(_)}</span>
                </div>
                ${m?`<div class="instrument-hs-badge">Hornbostel\u2013Sachs: ${this._escapeHtml(m)}</div>`:""}
                <p class="instrument-desc">${this._escapeHtml(g.description)}</p>
                ${r==="scholar"&&g.scholarNote?`<p class="instrument-scholar">${this._escapeHtml(g.scholarNote)}</p>`:""}
              </button>
            `}).join("")}
        </div>
      </article>

      <!-- Live Visualizer & Playable 8-Pad Scale Studio -->
      <article class="dossier-card studio-card">
        <div class="card-header-row">
          <span class="card-eyebrow">PLAYABLE INSTRUMENT STUDIO</span>
          <span class="studio-voice-label" data-role="active-voice-label">${this._escapeHtml(o?.name||"Ensemble")}</span>
        </div>

        <div class="audio-viz-wrap">
          <canvas class="audio-viz" width="360" height="84" aria-label="Live audio spectrum visualizer"></canvas>
        </div>

        <div class="studio-transport">
          <button type="button" class="studio-melody-btn ${this._melodyPlaying?"is-playing":""}" data-action="studio-play-melody">
            <span class="transport-icon">${this._melodyPlaying?"\u23F9":"\u25B6"}</span>
            <span data-role="studio-melody-label">${this._escapeHtml(h)}</span>
          </button>
        </div>

        <div class="scale-pads-header">
          <span>Tap pads or press keys <strong>1\u20138</strong></span>
          <span>${this._escapeHtml(n.name)}</span>
        </div>

        <div class="scale-pads-grid">
          ${n.notes.map((g,_)=>`
            <button type="button" class="scale-pad-btn" data-pad-index="${_}" aria-label="Play note ${_+1}: ${this._escapeHtml(g.label)}">
              <span class="pad-key">${_+1}</span>
              <span class="pad-note">${this._escapeHtml(g.label)}</span>
              <span class="pad-degree">${this._escapeHtml(r==="scholar"&&Number.isFinite(Number(g.cents))?`${g.cents}\xA2`:g.degree)}</span>
            </button>
          `).join("")}
        </div>
      </article>
    `,this._vizCanvas=e.querySelector(".audio-viz"),this._vizCtx=this._vizCanvas?this._vizCanvas.getContext("2d"):null,e.querySelectorAll(".instrument-card").forEach(g=>{g.addEventListener("click",()=>{let _=g.dataset.instrumentId;this._selectedInstrumentId=_,e.querySelectorAll(".instrument-card").forEach(b=>{b.classList.toggle("is-selected",b.dataset.instrumentId===_)});let m=i.find(b=>b.id===_),f=e.querySelector('[data-role="active-voice-label"]');f&&m&&(f.textContent=m.name);try{this.ethnoAudio?.setInstrument?.(_)}catch{}this._playPad(0)})}),e.querySelector('[data-action="studio-play-melody"]')?.addEventListener("click",()=>{this._toggleMelody()}),e.querySelector('[data-action="recording-play-melody"]')?.addEventListener("click",()=>{this._toggleMelody()}),e.querySelector('[data-action="toggle-loop"]')?.addEventListener("click",()=>{this._toggleLoop()}),e.querySelectorAll(".scale-pad-btn").forEach(g=>{let _=Number(g.dataset.padIndex||0);g.addEventListener("click",()=>{this._playPad(_,g)})}),this._activeTab==="music"&&this._startVisualizerLoop()}_renderWondersPanel(e,t,i){if(!e)return;let n=this._depthTier,s=ry(t,n),r=n==="explorer"?s.filter(m=>m.label!=="UNESCO Heritage"&&m.label!=="Cultural Gift"):s,o=Id(t.population,t.area),l=Number(t.lat),c=Number(t.lon??t.lng),h=fr(l,c,3),d=fr(t.capitalLat??l,t.capitalLon??c,3),u=tc(t,this._admin1Data),p=Array.isArray(t.languages)?t.languages.map(m=>typeof m=="string"?m:m?.name).filter(Boolean):[],g=t.officialLanguage||p[0]||i.language||"\u2014",_=t.indigenousLanguage||(Array.isArray(t.indigenousLanguages)?t.indigenousLanguages.join(", "):"")||(p.length>1?p.slice(1).join(", "):`${i.family} vernaculars`);e.innerHTML=`
      <div class="wonders-grid tier-${this._escapeHtml(n)}">
        ${r.map(m=>`
          <article class="wonder-card accent-${m.accent}">
            <div class="wonder-card-head">
              <span class="wonder-icon" aria-hidden="true">${m.icon}</span>
              <span class="wonder-label">${this._escapeHtml(m.label)}</span>
            </div>
            <p class="wonder-value">${this._escapeHtml(m.value)}</p>
          </article>
        `).join("")}
      </div>

      ${n==="scholar"?`
        <article class="dossier-card scholar-datasheet">
          <div class="card-header-row">
            <span class="card-eyebrow">SCHOLAR CARTOGRAPHIC DATA SHEET</span>
            <span class="family-pill is-gold">ISO ${this._escapeHtml(t.iso2||"\u2014")} / ${this._escapeHtml(t.iso3||"\u2014")}</span>
          </div>
          <dl class="datasheet-grid">
            <div><dt>Official Name</dt><dd>${this._escapeHtml(t.officialName||t.name)}</dd></div>
            <div><dt>Centroid Coordinates</dt><dd class="is-mono">${this._escapeHtml(h)}</dd></div>
            <div><dt>Capital Coordinates</dt><dd class="is-mono">${this._escapeHtml(d)}</dd></div>
            <div><dt>Population Density</dt><dd>${this._escapeHtml(o)}</dd></div>
            <div><dt>Official Language</dt><dd>${this._escapeHtml(g)}</dd></div>
            <div><dt>Indigenous / Heritage</dt><dd>${this._escapeHtml(_)}</dd></div>
            <div><dt>Language Phylogeny</dt><dd>${this._escapeHtml(t.languageFamily||i.family)}</dd></div>
            <div><dt>Admin-1 Subdivisions</dt><dd data-role="scholar-admin1-value">${this._escapeHtml(u.count>0?u.label:t.admin1Count?`${t.admin1Count} Subdivisions`:"Unitary / City-State")}</dd></div>
            <div><dt>Subregion</dt><dd>${this._escapeHtml(t.subregion||t.continent||"\u2014")}</dd></div>
            <div><dt>Time Zone</dt><dd>${this._escapeHtml(Nd(Pd(t.utcOffset,c)))}</dd></div>
          </dl>
        </article>
      `:""}
    `}_bindHeaderEvents(e){this.rootEl&&(this.rootEl.querySelector('[data-action="close-dossier"]')?.addEventListener("click",()=>{this._closeInternal(!0)}),this.rootEl.querySelector('[data-action="toggle-expand"]')?.addEventListener("click",()=>{this._expanded=!this._expanded,this.rootEl.classList.toggle("is-expanded",this._expanded),document.body.classList.toggle("dossier-expanded",this._expanded);let t=this.rootEl.querySelector('[data-action="toggle-expand"]');t&&(t.textContent=this._expanded?"\u2304":"\u2303",t.setAttribute("aria-label",this._expanded?"Compact panel":"Expand panel")),this.onExpandedChange?.(this._expanded)}),this.rootEl.querySelector('[data-action="open-stamp"]')?.addEventListener("click",()=>{this.onStampClick?.(e)}),this.rootEl.querySelector('[data-action="hear-language"]')?.addEventListener("click",()=>{this._triggerSpeech(!1)}),this.rootEl.querySelector('[data-action="play-melody"]')?.addEventListener("click",()=>{this._toggleMelody()}),this.rootEl.querySelectorAll("[data-dossier-tab]").forEach(t=>{t.addEventListener("click",()=>{this.setActiveTab(t.dataset.dossierTab)})}))}_startClock(e){this._clockTimer&&clearInterval(this._clockTimer);let t=()=>{if(!this.rootEl||!this._open)return;let i=kd(e),n=this.rootEl.querySelector('[data-role="live-clock"]');if(n){let r=n.querySelector(".clock-sky-icon"),o=n.querySelector(".clock-digits");r&&(r.textContent=i.isDay?"\u2600":"\u263E"),o&&(o.textContent=i.timeStr)}let s=this.rootEl.querySelector('[data-role="stat-local-time"]');s&&(s.textContent=`${i.shortStr} ${i.utcLabel}`)};this._clockTimer=setInterval(t,1e3)}_triggerSpeech(e=!1){if(!this._country)return;this._speechTimer&&(clearInterval(this._speechTimer),this._speechTimer=null),this._speechActive=!0;let t=this.rootEl?.querySelector('[data-action="hear-language"]'),i=this.rootEl?.querySelector('[data-role="speech-wave"]'),n=[...this.rootEl?.querySelectorAll(".karaoke-word")||[]];t?.classList.add("is-active"),i?.classList.add("is-speaking");let s=0,r=!1,o=d=>{if(!n.length)return;let u=Math.max(0,Math.min(n.length-1,Number(d)||0));n.forEach((p,g)=>p.classList.toggle("is-spoken",g===u))};o(0);let l=e?520:320;this._speechTimer=setInterval(()=>{r||(s++,s<n.length?o(s):this._finishSpeechUI())},l);let c=d=>{r=!0,o(d)},h=()=>this._finishSpeechUI();try{typeof this.speechEngine?.speakGreeting=="function"?this.speechEngine.speakGreeting(this._country,{slow:e,onWord:c,onEnd:h}):typeof this.speechEngine?.speak=="function"&&this.speechEngine.speak(this._country,{slow:e,rate:e?.65:.96,onWord:c,onEnd:h})}catch{}}_finishSpeechUI(){this._speechActive=!1,this._speechTimer&&(clearInterval(this._speechTimer),this._speechTimer=null),this.rootEl?.querySelector('[data-action="hear-language"]')?.classList.remove("is-active"),this.rootEl?.querySelector('[data-role="speech-wave"]')?.classList.remove("is-speaking"),this.rootEl?.querySelectorAll(".karaoke-word").forEach(e=>e.classList.remove("is-spoken"))}_toggleMelody(){if(!this._country)return;if(this._melodyPlaying){this._melodyPlaying=!1,this._melodyStopTimeout&&(clearTimeout(this._melodyStopTimeout),this._melodyStopTimeout=null);try{this.ethnoAudio?.stop?.(),this.ethnoAudio?.stopMelody?.()}catch{}this._syncMelodyButtons();return}this._melodyPlaying=!0,this._melodyStartTime=performance.now(),this._padEnergy=1,this._syncMelodyButtons();let e=Math.max(0,this._instruments.findIndex(t=>t.id===this._selectedInstrumentId));try{this.ethnoAudio?.playTraditionalMelody?.(this._country,{instrumentIndex:e,onNote:t=>{this._padEnergy=1,this._flashPad(t)},onEnd:()=>{this._melodyPlaying=!1,this._syncMelodyButtons()}})}catch{}if(this._melodyStopTimeout&&clearTimeout(this._melodyStopTimeout),!this._isLoopEnabled()){let t=gr(this._country,this.ethnoAudio),i=Math.max(12e3,Math.round(((t?.durationSec||12)+3)*1e3));this._melodyStopTimeout=setTimeout(()=>{let n=typeof this.ethnoAudio?.getStatus=="function"?this.ethnoAudio.getStatus():null;!!!(n?.playingMelody||n?.isPlaying)&&this._melodyPlaying&&(this._melodyPlaying=!1,this._syncMelodyButtons())},i)}}_toggleLoop(){let e=!this._isLoopEnabled();this._loopFallback=e;try{this.ethnoAudio?.setLoop?.(e)}catch{}this._syncLoopButtons()}_syncLoopButtons(){if(!this.rootEl)return;let e=this._isLoopEnabled();this.rootEl.querySelectorAll('[data-action="toggle-loop"]').forEach(i=>{i.classList.toggle("is-active",e),i.setAttribute("aria-pressed",e?"true":"false"),i.setAttribute("aria-label",e?"Disable seamless loop":"Enable seamless loop"),i.title=e?"Seamless Loop: On":"Seamless Loop: Off"});let t=this.rootEl.querySelector('[data-role="recording-loop-status"]');t&&(t.textContent=e?"\u{1F501} Seamless loop":"Single play")}_updatePlaybackProgressUI(){if(!this.rootEl)return;let e=this.rootEl.querySelector('[data-role="recording-progress-fill"]'),t=this.rootEl.querySelector('[data-role="recording-progress-track"]'),i=this.rootEl.querySelector('[data-role="recording-progress-wrap"]'),n=this.rootEl.querySelector('[data-role="recording-progress-time"]');if(!e)return;if(i?.classList.toggle("is-playing",this._melodyPlaying),!this._melodyPlaying){e.style.width="0%",t?.setAttribute("aria-valuenow","0"),n&&(n.textContent=this._currentTrackDurationSec?mr(this._currentTrackDurationSec):"\u2014");return}let s=null,r=null,o=this._currentTrackDurationSec||12;try{let c=typeof this.ethnoAudio?.getPlaybackProgress=="function"?this.ethnoAudio.getPlaybackProgress():null;if(typeof c=="number"&&Number.isFinite(c))s=Math.max(0,Math.min(1,c)),r=s*o;else if(c&&typeof c=="object"){let h=Number(c.durationSec??c.duration);Number.isFinite(h)&&h>0&&(o=h,this._currentTrackDurationSec=h);let d=Number(c.currentSec??c.elapsedSec??c.currentTime);Number.isFinite(d)&&d>=0&&(r=d);let u=Number(c.progress??c.ratio);Number.isFinite(u)?(s=Math.max(0,Math.min(1,u)),r===null&&(r=s*o)):r!==null&&o>0&&(s=Math.max(0,Math.min(1,r/o)))}}catch{}if(s===null){let c=Math.max(0,(performance.now()-(this._melodyStartTime||performance.now()))/1e3),h=this._isLoopEnabled()?c%o:Math.min(o,c);r=h,s=o>0?Math.max(0,Math.min(1,h/o)):0}let l=Math.max(0,Math.min(100,s*100));e.style.width=`${l.toFixed(1)}%`,t?.setAttribute("aria-valuenow",String(Math.round(l))),n&&(n.textContent=`${mr(r??0)} / ${mr(o)}`)}_syncMelodyButtons(){if(!this.rootEl)return;let e=gr(this._country,this.ethnoAudio),t=this.rootEl.querySelector('[data-action="play-melody"]'),i=this.rootEl.querySelector('[data-role="melody-btn-label"]'),n=this.rootEl.querySelector('[data-action="studio-play-melody"]'),s=this.rootEl.querySelector('[data-role="studio-melody-label"]'),r=n?.querySelector(".transport-icon"),o=this.rootEl.querySelector('[data-role="recording-card"]'),l=this.rootEl.querySelector('[data-role="recording-eyebrow"]'),c=this.rootEl.querySelector('[data-action="recording-play-melody"]'),h=this.rootEl.querySelector('[data-role="recording-btn-label"]'),d=c?.querySelector(".transport-icon");t?.classList.toggle("is-active",this._melodyPlaying),i&&(i.textContent=this._melodyPlaying?"Stop Music":"Play Music"),n?.classList.toggle("is-playing",this._melodyPlaying),s&&(s.textContent=e?this._melodyPlaying?e.studioPlayActive:e.studioPlayIdle:this._melodyPlaying?"Stop Traditional Melody":"Play Traditional Melody"),r&&(r.textContent=this._melodyPlaying?"\u23F9":"\u25B6"),o?.classList.toggle("is-playing",this._melodyPlaying),l&&(l.textContent=this._melodyPlaying?e?e.eyebrowPlaying:"NOW PLAYING \u2014 ACOUSTIC SYNTHESIS":e?e.eyebrowIdle:"PHYSICAL-MODEL SCALE PERFORMANCE"),c?.classList.toggle("is-playing",this._melodyPlaying),h&&(h.textContent=this._melodyPlaying?"Stop":"Play"),d&&(d.textContent=this._melodyPlaying?"\u23F9":"\u25B6"),this._syncLoopButtons(),this._updatePlaybackProgressUI()}_flashPad(e,t=null){let i=t||this.rootEl?.querySelector(`.scale-pad-btn[data-pad-index="${e}"]`);i&&(i.classList.remove("is-pressed"),i.offsetWidth,i.classList.add("is-pressed"),setTimeout(()=>i.classList.remove("is-pressed"),260))}_playPad(e,t=null){if(!this._country)return;this._flashPad(e,t),this._padEnergy=1;let i=Math.max(0,this._instruments.findIndex(n=>n.id===this._selectedInstrumentId));try{typeof this.ethnoAudio?.playScalePad=="function"?this.ethnoAudio.playScalePad(this._country,e,i):typeof this.ethnoAudio?.playScaleNote=="function"?this.ethnoAudio.playScaleNote(this._country,e,this._selectedInstrumentId):typeof this.ethnoAudio?.playPadNote=="function"?this.ethnoAudio.playPadNote(this._country,e,this._selectedInstrumentId):typeof this.ethnoAudio?.playNote=="function"&&this.ethnoAudio.playNote(this._selectedInstrumentId||"harp",261.63*Math.pow(2,e/7))}catch{}}_handleKeyDown(e){if(!this._open)return;let t=e.target?.tagName;if(!(t==="INPUT"||t==="TEXTAREA"||e.target?.isContentEditable)){if(e.key==="Escape"){!document.querySelector(".atlas-lightbox-backdrop")&&!document.querySelector(".atlas-modal-backdrop")&&!document.body.classList.contains("spotlight-open")&&this._closeInternal(!0);return}if(e.key>="1"&&e.key<="8"&&!e.metaKey&&!e.ctrlKey&&!e.altKey){let i=parseInt(e.key,10)-1;this._playPad(i)}}}_startVisualizerLoop(){this._stopVisualizerLoop();let e=t=>{!this._open||this._activeTab!=="music"||(this._drawVisualizerFrame(t),this._vizRaf=requestAnimationFrame(e))};this._vizRaf=requestAnimationFrame(e)}_stopVisualizerLoop(){this._vizRaf&&(cancelAnimationFrame(this._vizRaf),this._vizRaf=null)}_drawVisualizerFrame(e){this._updatePlaybackProgressUI();let t=this._vizCanvas,i=this._vizCtx;if(!t||!i)return;let n=t.width,s=t.height;i.clearRect(0,0,n,s),i.fillStyle="rgba(6, 13, 24, 0.72)",i.fillRect(0,0,n,s),i.strokeStyle="rgba(229, 184, 105, 0.1)",i.lineWidth=1,i.beginPath(),i.moveTo(0,s/2),i.lineTo(n,s/2),i.stroke();let r=!1,o=this._freqBuf;try{if(typeof this.ethnoAudio?.getAnalyserData=="function"){let g=this.ethnoAudio.getAnalyserData();if(g&&g.length){o=g;for(let _=0;_<Math.min(48,g.length);_++)if(g[_]>4){r=!0;break}}}else{let g=this.ethnoAudio?.getAnalyser?.()||this.ethnoAudio?.getAnalyserNode?.();if(g&&typeof g.getByteFrequencyData=="function"){this._freqBuf.length!==g.frequencyBinCount&&(this._freqBuf=new Uint8Array(g.frequencyBinCount)),g.getByteFrequencyData(this._freqBuf),o=this._freqBuf;for(let _=0;_<Math.min(32,o.length);_++)if(o[_]>4){r=!0;break}}}}catch{}this._padEnergy=Math.max(0,this._padEnergy*.94);let l=this._melodyPlaying?Math.max(.72,this._padEnergy):this._padEnergy,c=28,h=4,d=(n-h*(c+1))/c,u=e*.004,p=i.createLinearGradient(0,0,n,0);p.addColorStop(0,"#e5b869"),p.addColorStop(.55,"#64dfdf"),p.addColorStop(1,"#38d9c0"),i.fillStyle=p;for(let g=0;g<c;g++){let _;if(r){let v=Math.min(o.length-1,Math.floor(g/c*Math.min(48,o.length)));_=o[v]/255}else if(l>.03){let v=.5+.5*Math.sin(u*2.2+g*.55)*Math.cos(u*1.1-g*.25),y=Math.sin(g/(c-1)*Math.PI);_=Math.min(1,(.14+v*.78*y)*l)}else _=.07+.05*Math.sin(u*.7+g*.42);let m=Math.max(4,_*(s-14)),f=h+g*(d+h),b=(s-m)/2;i.beginPath(),i.roundRect?i.roundRect(f,b,d,m,3):i.rect(f,b,d,m),i.fill()}}_escapeHtml(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}};var sc=[{id:"satellite",label:"Satellite",icon:"\u{1F30D}",description:"Physically lit NASA Blue & Black Marble Earth with clouds and relief.",legend:[]},{id:"political",label:"Political",icon:"\u{1F5FA}",description:"Sovereign nations shaded in harmonious cartographic palettes.",legend:[{color:"#efb04a",label:"Africa"},{color:"#eb6c59",label:"Asia"},{color:"#6ca2ff",label:"Europe"},{color:"#43c89f",label:"North America"},{color:"#ee77a8",label:"South America"},{color:"#46cae8",label:"Oceania"}]},{id:"biomes",label:"Biomes",icon:"\u{1F33F}",description:"Earth\u2019s major ecological zones from tropical rainforests to polar tundra.",legend:[{color:"#1b9967",label:"Tropical Forest"},{color:"#e0a951",label:"Desert & Arid"},{color:"#c4b049",label:"Savanna & Steppe"},{color:"#58b368",label:"Temperate"},{color:"#2b7a78",label:"Boreal Taiga"},{color:"#7db7d6",label:"Alpine & Polar"},{color:"#38d9c0",label:"Island & Coastal"}]},{id:"languages",label:"Languages",icon:"\u{1F4AC}",description:"Primary linguistic macro-families spoken across sovereign nations.",legend:[{color:"#6ca2ff",label:"Indo-European"},{color:"#eb6c59",label:"Sino-Tibetan & Asian"},{color:"#efb04a",label:"Afroasiatic"},{color:"#43c89f",label:"Niger-Congo"},{color:"#46cae8",label:"Austronesian"},{color:"#c684f5",label:"Turkic, Uralic & Other"}]},{id:"music",label:"Music",icon:"\u{1F3B5}",description:"Global ethnomusicological regions, modal scales, and instrument traditions.",legend:[{color:"#f29e4c",label:"South Asian Raga"},{color:"#e76f51",label:"Middle East Maqam"},{color:"#e9c46a",label:"East Asian Pentatonic"},{color:"#2a9d8f",label:"Gamelan & Oceanic"},{color:"#f4a261",label:"African Polyrhythm"},{color:"#6ca2ff",label:"European & Celtic"},{color:"#d972a6",label:"Americas & Andean"}]},{id:"timezones",label:"Time Zones",icon:"\u{1F552}",description:"Real political country UTC offsets shaded across 15\xB0 ocean meridian bands.",legend:[{color:"#e5b869",label:"Prime Meridian (UTC 0)"},{color:"#b86b99",label:"Half-Hour Offsets (e.g. UTC+5:30)"},{color:"#4f86b5",label:"UTC \xB11 / \xB17"},{color:"#52a38a",label:"UTC \xB12 / \xB18"},{color:"#c97b63",label:"UTC \xB13 / \xB19"},{color:"#7c6fb0",label:"UTC \xB14 / \xB110"},{color:"#4998a8",label:"UTC \xB15 / \xB111"},{color:"#8aa364",label:"UTC \xB16 / \xB112"}]}],Ud={day:{icon:"\u2600",label:"Day",title:"Sun Mode: Daylight"},daylight:{icon:"\u2600",label:"Day",title:"Sun Mode: Daylight"},live:{icon:"\u25D0",label:"Live",title:"Sun Mode: Live Terminator"},terminator:{icon:"\u25D0",label:"Live",title:"Sun Mode: Live Terminator"},realtime:{icon:"\u25D0",label:"Live",title:"Sun Mode: Live Terminator"},night:{icon:"\u2726",label:"Night",title:"Sun Mode: Night Lights"}};function at(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ei(a){return String(a??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}var Bd={burma:["MM"],holland:["NL"],swaziland:["SZ"],persia:["IR"],siam:["TH"],ceylon:["LK"],zaire:["CD"],cote:["CI"],"cote d'ivoire":["CI"],"cote divoire":["CI"],ivory:["CI"],"ivory coast":["CI"],turkiye:["TR"],turkey:["TR"],uk:["GB"],"u.k.":["GB"],britain:["GB"],"great britain":["GB"],england:["GB"],scotland:["GB"],wales:["GB"],"northern ireland":["GB"],usa:["US"],"u.s.a.":["US"],"u.s.":["US"],america:["US"],"united states":["US"],uae:["AE"],dubai:["AE"],"abu dhabi":["AE"],emirates:["AE"],"czech republic":["CZ"],czechia:["CZ"],"cape verde":["CV"],"cabo verde":["CV"],"east timor":["TL"],"timor leste":["TL"],"timor-leste":["TL"],macedonia:["MK"],"north macedonia":["MK"],congo:["CD","CG"],"dr congo":["CD"],drc:["CD"],korea:["KR","KP"],"south korea":["KR"],"north korea":["KP"],vatican:["VA"],"holy see":["VA"],nippon:["JP"],nihon:["JP"],deutschland:["DE"],espana:["ES"],brasil:["BR"],hellas:["GR"],bharat:["IN"],hindustan:["IN"],misr:["EG"],zhongguo:["CN"],rossiya:["RU"],suomi:["FI"],sverige:["SE"],norge:["NO"],danmark:["DK"],schweiz:["CH"],osterreich:["AT"],polska:["PL"],formosa:["TW"],abyssinia:["ET"],rhodesia:["ZW"],eswatini:["SZ"],myanmar:["MM"]},Od={burma:"Burma",holland:"Holland",swaziland:"Swaziland",persia:"Persia",siam:"Siam",ceylon:"Ceylon",zaire:"Zaire",cote:"C\xF4te d'Ivoire","cote d'ivoire":"C\xF4te d'Ivoire","cote divoire":"C\xF4te d'Ivoire",ivory:"Ivory Coast","ivory coast":"Ivory Coast",turkiye:"T\xFCrkiye",turkey:"Turkey",uk:"UK","u.k.":"UK",britain:"Britain","great britain":"Great Britain",england:"England",scotland:"Scotland",wales:"Wales","northern ireland":"Northern Ireland",usa:"USA","u.s.a.":"USA","u.s.":"US",america:"America","united states":"United States",uae:"UAE",dubai:"Dubai","abu dhabi":"Abu Dhabi",emirates:"United Arab Emirates","czech republic":"Czech Republic",czechia:"Czechia","cape verde":"Cape Verde","cabo verde":"Cabo Verde","east timor":"East Timor","timor leste":"Timor-Leste","timor-leste":"Timor-Leste",macedonia:"Macedonia","north macedonia":"North Macedonia",congo:"Congo","dr congo":"DR Congo",drc:"DRC",korea:"Korea","south korea":"South Korea","north korea":"North Korea",vatican:"Vatican","holy see":"Holy See",nippon:"Nippon",nihon:"Nihon",deutschland:"Deutschland",espana:"Espa\xF1a",brasil:"Brasil",hellas:"Hellas",bharat:"Bharat",hindustan:"Hindustan",misr:"Misr",zhongguo:"Zh\u014Dnggu\xF3",rossiya:"Rossiya",suomi:"Suomi",sverige:"Sverige",norge:"Norge",danmark:"Danmark",schweiz:"Schweiz",osterreich:"\xD6sterreich",polska:"Polska",formosa:"Formosa",abyssinia:"Abyssinia",rhodesia:"Rhodesia",eswatini:"Eswatini",myanmar:"Myanmar"};function oy(a){let e=ei(a);return e?Od[e]?Od[e]:e.replace(/\b\w/g,t=>t.toUpperCase()):""}function ly(a){let e=String(a||"").toLowerCase();return e.includes("natural")||e.includes("mountain")||e.includes("peak")||e.includes("park")||e.includes("reef")||e.includes("fall")||e.includes("desert")?"\u{1F3D4}":e.includes("sacred")||e.includes("temple")||e.includes("shrine")||e.includes("mosque")||e.includes("church")?"\u{1F54C}":e.includes("ancient")||e.includes("ruin")||e.includes("archaeo")||e.includes("pyramid")?"\u{1F3FA}":e.includes("modern")||e.includes("bridge")||e.includes("tower")||e.includes("engineer")?"\u{1F309}":e.includes("palace")||e.includes("castle")||e.includes("fort")?"\u{1F3F0}":"\u{1F3DB}"}function cy(a,e){let t=Number(a),i=Number(e);return!Number.isFinite(t)||!Number.isFinite(i)?"":`${Math.abs(t).toFixed(2)}\xB0${t>=0?"N":"S"}, ${Math.abs(i).toFixed(2)}\xB0${i>=0?"E":"W"}`}function hy(a){let e=[],t=new Map,i=(c,h=-1,d=null)=>{let u=String(c||"").trim();if(!u)return;let p=ei(u);if(!p)return;let g=Number.isInteger(h)&&h>=0?h:-1,_=t.get(p);if(_!==void 0){e[_].landmarkIndex<0&&g>=0&&(e[_].landmarkIndex=g,d&&(e[_].label=d));return}t.set(p,e.length),e.push({label:d||u,norm:p,landmarkIndex:g})},n=[];Array.isArray(a?.landmarks)&&a.landmarks.forEach((c,h)=>{let d=c&&typeof c=="object"?String(c.name||"").trim():typeof c=="string"?c.trim():"";if(!d)return;let u=ei(d);n.push({idx:h,name:d,norm:u}),i(d,h,d),c&&typeof c=="object"&&c.altName&&i(c.altName,h,d);for(let p of d.split(/[&,;/()]+/)){let g=p.trim();g.length>=3&&i(g,h,d)}});let s=c=>{let h=ei(c);if(!h||h.length<3)return-1;for(let d of n)if(d.norm===h||d.norm.includes(h)||h.includes(d.norm))return d.idx;return-1},r=a?.wonder?.landmark||a?.wonders?.landmark;if(typeof r=="string"&&r.trim()){i(r,s(r));for(let c of r.split(/[&,;/]/)){let h=c.trim();h.length>=3&&i(h,s(h))}}let o=a?.media?.photoTitle;typeof o=="string"&&o.trim()&&i(o,s(o));let l=a?.wonder?.unesco;return typeof l=="string"&&l.trim()&&i(l,s(l)),e}function ac(a,e){let t=String(e||"").toUpperCase(),i=a?.[t]||a?.[t.toLowerCase()],n=typeof i=="string"?i:i?.svg||i?.dataUrl||"";return n.trim().startsWith("<svg")?n:n.startsWith("data:image/")?`<img src="${n}" alt="" class="flag-img-inner" />`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="2" fill="#172c4a"/><text x="15" y="13.5" text-anchor="middle" font-size="8" font-weight="700" fill="#e5b869">${at(t||"\u2022")}</text></svg>`}function dy(a){if(!a)return sc;let e=new Map(sc.map(i=>[i.id,i])),t=Array.isArray(a)?a:Object.entries(a).map(([i,n])=>({id:i,...n}));return t.length?t.map(i=>{let n=String(i.id||i.key||"satellite").toLowerCase(),s=e.get(n)||{},o=(Array.isArray(i.legend)?i.legend:s.legend||[]).map(l=>({color:l.color||l.hex||"#e5b869",label:l.label||l.name||""})).filter(l=>l.label);return{id:n,label:i.label||i.name||s.label||n,icon:i.icon||s.icon||"\u25C8",description:i.description||s.description||"",legend:o}}):sc}function zd(a){return(Array.isArray(a?.music?.instruments)?a.music.instruments:Array.isArray(a?.instruments)?a.instruments:[]).map(t=>typeof t=="string"?t:t?.name||t?.id||"").filter(Boolean)}function rc(a){return a?Array.isArray(a.capital)?a.capital[0]||"":String(a.capital||""):""}function uy(a){if(!a)return"";if(a.greeting?.languageName)return a.greeting.languageName;if(a.greeting?.language)return a.greeting.language;if(Array.isArray(a.languages)){let e=a.languages[0];return typeof e=="string"?e:e?.name||""}return String(a.language||"")}var xr=class{constructor(e,{countries:t=[],flagsMap:i={},lensConfigs:n=null,onSelectCountry:s=null,onSetLens:r=null,onSetDepth:o=null,onCycleSunMode:l=null,onToggleFog:c=null,onToggleRadioSpin:h=null,onOpenPassport:d=null,onOpenQuests:u=null,onToggleTour:p=null,onToggleMute:g=null,onZoomIn:_=null,onZoomOut:m=null,onResetView:f=null}={}){this.rootEl=e,this.countries=Array.isArray(t)?t:Object.values(t||{}),this.flagsMap=i||{},this.lensConfigs=dy(n),this.callbacks={onSelectCountry:s,onSetLens:r,onSetDepth:o,onCycleSunMode:l,onToggleFog:c,onToggleRadioSpin:h,onOpenPassport:d,onOpenQuests:u,onToggleTour:p,onToggleMute:g,onZoomIn:_,onZoomOut:m,onResetView:f},this._state={depth:"navigator",lens:"satellite",sunMode:"live",fog:!1,radio:!1,radioCountry:null,tour:!1,muted:!1,visitedCount:0,totalCount:this.countries.length||197,rankName:"Armchair Traveler"},this._searchMatches=[],this._searchActiveIdx=-1,this._lensesOpen=!1,this._toolsOpen=!1,this._spotlightState=null,this._aliasesByIso2=new Map;for(let[b,v]of Object.entries(Bd)){let y=Array.isArray(v)?v:[v];for(let A of y){let M=String(A).toUpperCase();this._aliasesByIso2.has(M)||this._aliasesByIso2.set(M,[]),this._aliasesByIso2.get(M).push(b)}}this._searchIndex=this.countries.map(b=>{let v=String(b.iso2||"").toUpperCase(),y=rc(b),A=uy(b),M=zd(b),S=b.nativeName||b.endonym||"",C=b.romanizedEndonym||"",T=this._aliasesByIso2.get(v)||[],x=hy(b);return{country:b,iso2:v,name:String(b.name||""),nameNorm:ei(b.name||""),officialNorm:ei(b.officialName||""),endonym:S,endonymNorm:ei(S),romEndonymNorm:ei(C),capital:y,capitalNorm:ei(y),lang:A,langNorm:ei(A),instruments:M,instrumentsNorm:ei(M.join(" ")),aliases:T,landmarks:x}}),this._render(),this._bindEvents(),this.setDepthUI(this._state.depth),this.setLensUI(this._state.lens),this.setSunModeUI(this._state.sunMode),this.updatePassportBadge(0,this._state.totalCount,this._state.rankName)}_render(){this.rootEl&&(this.rootEl.innerHTML=`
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
            placeholder="Search country, city, landmark\u2026"
            autocomplete="off"
            spellcheck="false"
            aria-label="Search countries, capitals, landmarks, languages, or instruments"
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
                  <button type="button" class="lens-option-btn" data-lens-id="${at(e.id)}">
                    <span class="lens-opt-icon" aria-hidden="true">${at(e.icon)}</span>
                    <span class="lens-opt-body">
                      <span class="lens-opt-name">${at(e.label)}</span>
                      <span class="lens-opt-desc">${at(e.description)}</span>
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

      <!-- Floating Interactive Landmark Spotlight Card -->
      <aside class="landmark-spotlight" data-role="landmark-spotlight" hidden role="dialog" aria-label="Landmark Spotlight"></aside>

      <!-- Bottom-Right Globe Navigation Controls -->
      <div class="atlas-nav-controls" role="group" aria-label="Globe zoom and orientation">
        <button type="button" class="nav-ctrl-btn" data-action="zoom-in" aria-label="Zoom in" title="Zoom In">+</button>
        <button type="button" class="nav-ctrl-btn" data-action="zoom-out" aria-label="Zoom out" title="Zoom Out">\u2212</button>
        <button type="button" class="nav-ctrl-btn" data-action="reset-view" aria-label="Reset globe view" title="Reset North & View">\u{1F9ED}</button>
      </div>

      <!-- Celebratory Toast Stack -->
      <div class="atlas-toast-stack" data-role="toast-stack" aria-live="polite"></div>
    `)}_bindEvents(){if(!this.rootEl)return;let e=this.rootEl.querySelector("#atlas-search"),t=this.rootEl.querySelector('[data-action="clear-search"]');e?.addEventListener("input",()=>{let i=e.value;t&&(t.hidden=!i),this._updateSearch(i)}),e?.addEventListener("focus",()=>{e.value.trim()&&this._updateSearch(e.value)}),e?.addEventListener("keydown",i=>{if(i.key==="ArrowDown")i.preventDefault(),this._searchMatches.length&&(this._searchActiveIdx=(this._searchActiveIdx+1)%this._searchMatches.length,this._highlightSearchItem());else if(i.key==="ArrowUp")i.preventDefault(),this._searchMatches.length&&(this._searchActiveIdx=(this._searchActiveIdx-1+this._searchMatches.length)%this._searchMatches.length,this._highlightSearchItem());else if(i.key==="Enter"){if(this._searchMatches.length){i.preventDefault();let n=this._searchMatches[Math.max(0,this._searchActiveIdx)];n&&this._pickSearchCountry(n.country,n.matchedLandmarkIndex)}}else i.key==="Escape"&&(this._hideSearchResults(),e.blur())}),t?.addEventListener("click",()=>{e&&(e.value="",e.focus()),t.hidden=!0,this._hideSearchResults()}),this.rootEl.querySelectorAll("[data-depth]").forEach(i=>{i.addEventListener("click",()=>{let n=i.dataset.depth;this.setDepthUI(n),this.callbacks.onSetDepth?.(n)})}),this.rootEl.querySelector('[data-action="toggle-lenses"]')?.addEventListener("click",i=>{i.stopPropagation(),this._setLensesOpen(!this._lensesOpen),this._lensesOpen&&this._setToolsOpen(!1)}),this.rootEl.querySelectorAll("[data-lens-id]").forEach(i=>{i.addEventListener("click",()=>{let n=i.dataset.lensId;this.setLensUI(n),this._setLensesOpen(!1),this.callbacks.onSetLens?.(n)})}),this.rootEl.querySelector('[data-action="toggle-tools"]')?.addEventListener("click",i=>{i.stopPropagation(),this._setToolsOpen(!this._toolsOpen),this._toolsOpen&&this._setLensesOpen(!1)}),this.rootEl.querySelectorAll('[data-action="cycle-sun"]').forEach(i=>{i.addEventListener("click",()=>this.callbacks.onCycleSunMode?.())}),this.rootEl.querySelectorAll('[data-action="toggle-fog"]').forEach(i=>{i.addEventListener("click",()=>this.callbacks.onToggleFog?.())}),this.rootEl.querySelectorAll('[data-action="toggle-radio"]').forEach(i=>{i.addEventListener("click",()=>this.callbacks.onToggleRadioSpin?.())}),this.rootEl.querySelectorAll('[data-action="toggle-tour"]').forEach(i=>{i.addEventListener("click",()=>this.callbacks.onToggleTour?.())}),this.rootEl.querySelectorAll('[data-action="toggle-mute"]').forEach(i=>{i.addEventListener("click",()=>this.callbacks.onToggleMute?.())}),this.rootEl.querySelector('[data-action="open-passport"]')?.addEventListener("click",()=>{this._closeAllPopovers(),this.callbacks.onOpenPassport?.()}),this.rootEl.querySelector('[data-action="open-quests"]')?.addEventListener("click",()=>{this._closeAllPopovers(),this.callbacks.onOpenQuests?.()}),this.rootEl.querySelector('[data-action="radio-open-dossier"]')?.addEventListener("click",()=>{this._state.radioCountry?.iso2&&this.callbacks.onSelectCountry?.(this._state.radioCountry.iso2)}),this.rootEl.querySelector('[data-action="zoom-in"]')?.addEventListener("click",()=>this.callbacks.onZoomIn?.()),this.rootEl.querySelector('[data-action="zoom-out"]')?.addEventListener("click",()=>this.callbacks.onZoomOut?.()),this.rootEl.querySelector('[data-action="reset-view"]')?.addEventListener("click",()=>this.callbacks.onResetView?.()),document.addEventListener("pointerdown",i=>{if(!this.rootEl)return;let n=i.target;n.closest?.(".atlas-search-wrap")||this._hideSearchResults(),n.closest?.(".atlas-popover-anchor")||this._closeAllPopovers()}),window.addEventListener("keydown",i=>{if(i.key==="/"&&!i.metaKey&&!i.ctrlKey&&!i.altKey){let n=i.target?.tagName;n!=="INPUT"&&n!=="TEXTAREA"&&!i.target?.isContentEditable&&(i.preventDefault(),e?.focus())}else i.key==="Escape"&&(this._closeAllPopovers(),this._hideSearchResults())})}_setLensesOpen(e){this._lensesOpen=!!e;let t=this.rootEl?.querySelector('[data-role="lens-popover"]'),i=this.rootEl?.querySelector('[data-action="toggle-lenses"]');t&&(t.hidden=!this._lensesOpen),i&&(i.setAttribute("aria-expanded",this._lensesOpen?"true":"false"),i.classList.toggle("is-open",this._lensesOpen))}_setToolsOpen(e){this._toolsOpen=!!e;let t=this.rootEl?.querySelector('[data-role="tools-popover"]'),i=this.rootEl?.querySelector('[data-action="toggle-tools"]');t&&(t.hidden=!this._toolsOpen),i&&(i.setAttribute("aria-expanded",this._toolsOpen?"true":"false"),i.classList.toggle("is-open",this._toolsOpen))}_closeAllPopovers(){this._setLensesOpen(!1),this._setToolsOpen(!1)}_updateSearch(e){let t=this.rootEl?.querySelector('[data-role="search-results"]');if(!t)return;let i=ei(e);if(!i){this._hideSearchResults();return}let n=new Set(Bd[i]||[]),s=[];for(let r of this._searchIndex){let o=0,l="",c=-1,h=null,d=0;for(let _ of r.landmarks){let m=Number.isInteger(_.landmarkIndex)&&_.landmarkIndex>=0,f=0;_.norm===i?f=m?6:3:_.norm.startsWith(i)?f=m?5:2:_.norm.includes(` ${i}`)?f=m?4:2:_.norm.includes(i)&&(f=m?3:1),f>d&&(d=f,h={..._,exact:f>=4})}let u="";n.has(r.iso2)?u=i:i.length>=3&&r.aliases.length&&(u=r.aliases.find(_=>_.startsWith(i)||i.length>=4&&_.includes(i))||"");let p=u?oy(u):"",g=p?ei(p):"";r.iso2.toLowerCase()===i?o=125:n.has(r.iso2)?(o=112,p&&g!==r.nameNorm&&!r.nameNorm.includes(i)&&(l=`Also known as: ${p}`)):r.nameNorm.startsWith(i)?o=104:r.endonymNorm&&r.endonymNorm.includes(i)?o=96:r.romEndonymNorm&&r.romEndonymNorm.includes(i)?o=94:p?(o=92,g!==r.nameNorm&&(l=`Also known as: ${p}`)):h&&h.exact?(o=90,l=`Landmark: ${h.label}`,c=h.landmarkIndex):r.capitalNorm.startsWith(i)?(o=86,l=`Capital: ${r.capital}`):r.nameNorm.includes(i)?o=80:h?(o=76,l=`Landmark: ${h.label}`,c=h.landmarkIndex):r.capitalNorm.includes(i)?(o=66,l=`Capital: ${r.capital}`):r.instrumentsNorm.includes(i)?(o=62,l=`Instrument: ${r.instruments.slice(0,2).join(", ")}`):r.langNorm.includes(i)?(o=55,l=`Language: ${r.lang}`):r.officialNorm.includes(i)&&(o=48),o>0&&s.push({...r,score:o,matchTag:l,matchedLandmarkIndex:c})}if(s.sort((r,o)=>o.score-r.score||r.name.localeCompare(o.name)),this._searchMatches=s.slice(0,8),this._searchActiveIdx=this._searchMatches.length?0:-1,!this._searchMatches.length){t.innerHTML=`<div class="search-empty">No countries, landmarks, or instruments matched \u201C${at(e)}\u201D</div>`,t.hidden=!1;return}t.innerHTML=this._searchMatches.map((r,o)=>{let l=[r.matchTag||r.capital,!r.matchTag&&r.instruments.length?r.instruments[0]:""].filter(Boolean);return`
        <button type="button" class="search-result-item ${o===0?"is-focused":""}" role="option" data-search-idx="${o}" data-landmark-index="${r.matchedLandmarkIndex}">
          <span class="search-result-flag">${ac(this.flagsMap,r.iso2)}</span>
          <span class="search-result-text">
            <span class="search-result-name">
              ${at(r.name)}
              ${r.endonym&&r.endonym!==r.name?`<span class="search-result-endonym">${at(r.endonym)}</span>`:""}
            </span>
            <span class="search-result-sub">${at(l.join(" \xB7 ")||r.country.continent||"")}</span>
          </span>
        </button>
      `}).join(""),t.querySelectorAll(".search-result-item").forEach(r=>{r.addEventListener("click",()=>{let o=Number(r.dataset.searchIdx||0),l=this._searchMatches[o],c=Number.parseInt(r.dataset.landmarkIndex??"-1",10),h=Number.isInteger(c)&&c>=0?c:Number.isInteger(l?.matchedLandmarkIndex)?l.matchedLandmarkIndex:-1;l&&this._pickSearchCountry(l.country,h)})}),t.hidden=!1}_highlightSearchItem(){this.rootEl?.querySelectorAll(".search-result-item")?.forEach((t,i)=>{t.classList.toggle("is-focused",i===this._searchActiveIdx)})}_pickSearchCountry(e,t=-1){let i=this.rootEl?.querySelector("#atlas-search"),n=this.rootEl?.querySelector('[data-action="clear-search"]');if(i&&(i.value="",i.blur()),n&&(n.hidden=!0),this._hideSearchResults(),e?.iso2){let s=Number.isInteger(t)&&t>=0?t:-1;this.callbacks.onSelectCountry?.(e.iso2,{landmarkIndex:s})}}_hideSearchResults(){let e=this.rootEl?.querySelector('[data-role="search-results"]');e&&(e.hidden=!0),this._searchMatches=[],this._searchActiveIdx=-1}setDepthUI(e){if(e&&(this._state.depth=e,this.rootEl?.querySelectorAll("[data-depth]").forEach(t=>{let i=t.dataset.depth===e;t.classList.toggle("is-active",i),t.setAttribute("aria-pressed",i?"true":"false")}),this._spotlightState)){let{landmark:t,country:i,opts:n}=this._spotlightState;this.showLandmarkSpotlight(t,i,n)}}setLensUI(e){let t=String(e||"satellite").toLowerCase();this._state.lens=t;let i=this.lensConfigs.find(l=>l.id===t)||this.lensConfigs[0],n=this.rootEl?.querySelector('[data-role="lens-btn-icon"]'),s=this.rootEl?.querySelector('[data-role="lens-btn-label"]'),r=this.rootEl?.querySelector('[data-action="toggle-lenses"]');n&&i&&(n.textContent=i.icon),s&&i&&(s.textContent=t==="satellite"?"Lenses":i.label),r?.classList.toggle("is-active",t!=="satellite"),this.rootEl?.querySelectorAll("[data-lens-id]").forEach(l=>{l.classList.toggle("is-active",l.dataset.lensId===t)});let o=this.rootEl?.querySelector('[data-role="lens-legend"]');if(o){if(!i||t==="satellite"||!i.legend?.length){o.hidden=!0,o.innerHTML="";return}o.innerHTML=`
      <div class="legend-header">
        <span class="legend-icon" aria-hidden="true">${at(i.icon)}</span>
        <div>
          <div class="legend-title">${at(i.label)} Lens</div>
          ${i.description?`<div class="legend-desc">${at(i.description)}</div>`:""}
        </div>
      </div>
      <div class="legend-swatches">
        ${i.legend.map(l=>`
          <span class="legend-swatch">
            <i class="legend-dot" style="background:${at(l.color)}"></i>
            <span>${at(l.label)}</span>
          </span>
        `).join("")}
      </div>
    `,o.hidden=!1}}setSunModeUI(e){let t=String(e||"live").toLowerCase(),i=Ud[t]||Ud.live;this._state.sunMode=t;let n=this.rootEl?.querySelector('[data-role="sun-icon"]'),s=this.rootEl?.querySelector('[data-role="sun-label"]'),r=this.rootEl?.querySelector('[data-role="sun-icon-m"]'),o=this.rootEl?.querySelector('[data-role="sun-label-m"]');n&&(n.textContent=i.icon),s&&(s.textContent=i.label),r&&(r.textContent=i.icon),o&&(o.textContent=i.label),this.rootEl?.querySelectorAll('[data-action="cycle-sun"]').forEach(l=>{l.title=i.title,l.classList.toggle("is-active",t==="night")})}setFogUI(e){let t=!!e;this._state.fog=t,this.rootEl?.querySelectorAll('[data-action="toggle-fog"]').forEach(n=>{n.classList.toggle("is-active",t),n.setAttribute("aria-pressed",t?"true":"false")});let i=this.rootEl?.querySelector('[data-role="fog-state-m"]');i&&(i.textContent=t?"On":"Off",i.classList.toggle("is-on",t))}setRadioUI(e,t=null){let i=!!e;this._state.radio=i,this._state.radioCountry=t||null,this.rootEl?.querySelectorAll('[data-action="toggle-radio"]').forEach(c=>{c.classList.toggle("is-active",i),c.setAttribute("aria-pressed",i?"true":"false")});let n=this.rootEl?.querySelector('[data-role="radio-state-m"]');n&&(n.textContent=i?"On":"Off",n.classList.toggle("is-on",i));let s=this.rootEl?.querySelector('[data-role="radio-reticle"]'),r=this.rootEl?.querySelector('[data-role="radio-tuner"]'),o=this.rootEl?.querySelector('[data-role="radio-station"]'),l=this.rootEl?.querySelector('[data-action="radio-open-dossier"]');if(s&&(s.hidden=!i),r&&(r.hidden=!i),i&&o)if(t){let c=zd(t).slice(0,2).join(" & "),h=t.music?.scaleName||t.music?.region||"",d=c||h||rc(t);o.textContent=`\u{1F3B5} Tuning: ${t.name}${d?` \u2014 ${d}`:""}`,l&&(l.hidden=!1)}else o.textContent="Spin the Earth to tune live regional music\u2026",l&&(l.hidden=!0)}setTourUI(e){let t=!!e;this._state.tour=t,this.rootEl?.querySelectorAll('[data-action="toggle-tour"]').forEach(n=>{n.classList.toggle("is-active",t),n.setAttribute("aria-pressed",t?"true":"false")});let i=this.rootEl?.querySelector('[data-role="tour-state-m"]');i&&(i.textContent=t?"Active":"Off",i.classList.toggle("is-on",t))}setMuteUI(e){let t=!!e;this._state.muted=t;let i=t?"\u{1F507}":"\u{1F50A}",n=this.rootEl?.querySelector('[data-role="mute-icon"]'),s=this.rootEl?.querySelector('[data-role="mute-icon-m"]'),r=this.rootEl?.querySelector('[data-role="mute-label-m"]');n&&(n.textContent=i),s&&(s.textContent=i),r&&(r.textContent=t?"Sound Muted":"Sound On"),this.rootEl?.querySelectorAll('[data-action="toggle-mute"]').forEach(o=>{o.classList.toggle("is-muted",t),o.setAttribute("aria-pressed",t?"true":"false")})}updatePassportBadge(e,t,i){this._state.visitedCount=Number(e||0),this._state.totalCount=Number(t||this._state.totalCount||197),i&&(this._state.rankName=i);let n=this.rootEl?.querySelector('[data-role="passport-badge"]');n&&(n.textContent=`${this._state.visitedCount}/${this._state.totalCount}`);let s=this.rootEl?.querySelector('[data-role="rank-pill"]');s&&this._state.rankName&&(s.textContent=this._state.rankName)}updateHover(e,t,i){let n=this.rootEl?.querySelector('[data-role="hover-tooltip"]');if(!n)return;let s=typeof window<"u"&&window.matchMedia?.("(pointer: coarse) and (hover: none)").matches;if(!e||s||!Number.isFinite(Number(t))||!Number.isFinite(Number(i))){n.hidden=!0;return}if(e.isDisputed){let u=e.name||"Western Sahara",p=e.status||"Non-Self-Governing / Disputed Territory";n.innerHTML=`
        <span class="tooltip-disputed-swatch" aria-hidden="true"></span>
        <span class="tooltip-body">
          <span class="tooltip-name">${at(u)}</span>
          <span class="tooltip-capital">${at(p)}</span>
        </span>
      `}else{let u=e.nativeName||e.endonym||"",p=rc(e);n.innerHTML=`
        <span class="tooltip-flag">${ac(this.flagsMap,e.iso2)}</span>
        <span class="tooltip-body">
          <span class="tooltip-name">${at(e.name)}</span>
          ${u&&u!==e.name?`<span class="tooltip-endonym">${at(u)}</span>`:""}
          ${p?`<span class="tooltip-capital">\u2605 ${at(p)}</span>`:""}
        </span>
      `}n.hidden=!1;let r=window.innerWidth,o=window.innerHeight,l=n.offsetWidth||190,c=n.offsetHeight||56,h=Math.max(12,Math.min(r-l-12,t+16)),d=Math.max(72,Math.min(o-c-12,i-c/2));n.style.transform=`translate3d(${Math.round(h)}px, ${Math.round(d)}px, 0)`}showToast(e,t="",i="\u2726"){let n=this.rootEl?.querySelector('[data-role="toast-stack"]');if(!n||!e)return;for(;n.children.length>=1;)n.firstElementChild?.remove();let s=document.createElement("div");s.className="atlas-toast",s.innerHTML=`
      <span class="atlas-toast-icon" aria-hidden="true">${at(i)}</span>
      <div class="atlas-toast-body">
        <div class="atlas-toast-title">${at(e)}</div>
        ${t?`<div class="atlas-toast-sub">${at(t)}</div>`:""}
      </div>
    `,n.appendChild(s),setTimeout(()=>{s.classList.add("is-leaving"),setTimeout(()=>s.remove(),320)},4200)}showLandmarkSpotlight(e,t,i={}){let n=this.rootEl?.querySelector('[data-role="landmark-spotlight"]');if(!n||!e)return;let{index:s=0,total:r=1,onPrev:o=null,onNext:l=null,onClose:c=null}=i||{};this._spotlightState={landmark:e,country:t,opts:i};let h=this._state.depth||"navigator",d=e.kind||e.category||e.type||"landmark",u=e.icon||ly(d),p=String(d).replace(/[_-]+/g," ").replace(/\b\w/g,v=>v.toUpperCase()),g=cy(e.lat,e.lon??e.lng),_=e.tagline||"",m=e.detail||e.description||e.summary||"",f=h==="explorer"?e.explorerFact||_||m||`An unforgettable wonder in ${t?.name||"this nation"}!`:h==="scholar"?e.scholarNote||(_&&m?`${_}. ${m}`:m||_)||`Notable geographic and cultural site in ${t?.name||"this nation"}.`:m||_||`Iconic landmark located in ${t?.name||"this nation"}.`,b=[e.state||e.region||e.city||"",e.era||e.year||"",e.elevation||e.height||"",g].filter(Boolean);n.dataset.tier=h,n.innerHTML=`
      <div class="spotlight-header">
        <div class="spotlight-badges">
          <span class="spotlight-cat-pill">
            <span aria-hidden="true">${at(u)}</span>
            <span>${at(p)}</span>
          </span>
          ${e.unesco?'<span class="spotlight-unesco-pill">\u2605 UNESCO</span>':""}
        </div>
        <button type="button" class="spotlight-close-btn" data-action="close-spotlight" aria-label="Close landmark spotlight" title="Close">\xD7</button>
      </div>

      <div class="spotlight-title-row">
        ${t?.iso2?`<span class="spotlight-flag">${ac(this.flagsMap,t.iso2)}</span>`:""}
        <div class="spotlight-titles">
          <h3 class="spotlight-title">${at(e.name||"Landmark")}</h3>
          <div class="spotlight-country">${at(t?.name||"")}${e.region?` \xB7 ${at(e.region)}`:""}</div>
        </div>
      </div>

      <p class="spotlight-desc">${at(f)}</p>

      ${b.length?`
        <div class="spotlight-meta-row">
          ${b.map(v=>`<span class="spotlight-meta-chip">${at(v)}</span>`).join("")}
        </div>
      `:""}

      ${r>1?`
        <div class="spotlight-nav-row">
          <button type="button" class="spotlight-nav-btn" data-action="spotlight-prev" aria-label="Previous landmark">\u2039 Prev</button>
          <span class="spotlight-counter">${s+1} / ${r}</span>
          <button type="button" class="spotlight-nav-btn" data-action="spotlight-next" aria-label="Next landmark">Next \u203A</button>
        </div>
      `:""}
    `,n.querySelector('[data-action="close-spotlight"]')?.addEventListener("click",()=>{this.hideLandmarkSpotlight(!0)}),n.querySelector('[data-action="spotlight-prev"]')?.addEventListener("click",()=>{o?.()}),n.querySelector('[data-action="spotlight-next"]')?.addEventListener("click",()=>{l?.()}),n.hidden=!1,document.body.classList.add("spotlight-open")}hideLandmarkSpotlight(e=!1){let t=this.rootEl?.querySelector('[data-role="landmark-spotlight"]'),i=this._spotlightState;this._spotlightState=null,t&&(t.hidden=!0,t.innerHTML=""),document.body.classList.remove("spotlight-open"),e&&i?.opts?.onClose&&i.opts.onClose()}isLandmarkSpotlightOpen(){return!!this._spotlightState}getLandmarkSpotlightRect(){let e=this.rootEl?.querySelector('[data-role="landmark-spotlight"]');return!e||e.hidden?null:e.getBoundingClientRect()}};var Hd="living-world-atlas-save-v1",Mr=["Africa","Asia","Europe","North America","South America","Oceania"],Ws={Africa:{color:"#efb04a",softBg:"rgba(239, 176, 74, 0.14)",ink:"#f3b756",shape:"diamond",short:"Africa"},Asia:{color:"#eb6c59",softBg:"rgba(235, 108, 89, 0.14)",ink:"#f07967",shape:"scalloped",short:"Asia"},Europe:{color:"#6ca2ff",softBg:"rgba(108, 162, 255, 0.14)",ink:"#7fb0ff",shape:"postmark",short:"Europe"},"North America":{color:"#43c89f",softBg:"rgba(67, 200, 159, 0.14)",ink:"#54d4ad",shape:"hexagonal",short:"N. America"},"South America":{color:"#ee77a8",softBg:"rgba(238, 119, 168, 0.14)",ink:"#f38ab5",shape:"sunburst",short:"S. America"},Oceania:{color:"#46cae8",softBg:"rgba(70, 202, 232, 0.14)",ink:"#62d7f2",shape:"wave",short:"Oceania"}},Sr=[{level:1,min:0,nextThreshold:3,name:"Armchair Traveler",motto:"The atlas lies open before you"},{level:2,min:3,nextThreshold:10,name:"Horizon Wayfarer",motto:"Following trade winds across distant seas"},{level:3,min:10,nextThreshold:25,name:"World Cartographer",motto:"Charting borders, rivers, and capitals"},{level:4,min:25,nextThreshold:55,name:"Ethnomusicologist",motto:"Fluent in the scales and rhythms of Earth"},{level:5,min:55,nextThreshold:110,name:"Cultural Envoy",motto:"Ambassador of living heritage and wonder"},{level:6,min:110,nextThreshold:null,name:"Grand Atlas Laureate",motto:"Master chronicler of our living planet"}],py=["JP","IN","EG","GR","BR","PE","MA","TR","CN","KR","ID","KE","ML","GH","ZA","IE","NO","CH","ES","IT","FR","MX","US","AU","NZ","VN","TH","MN","ET","IS","CU","AR","CO","PT","JO","IR","GE","FJ","NG","SE","RU","PH","JM","PK","BO","TZ","UA","HU","CZ","GB","NP","KH","LK","CA","CL","EC","SN","MG","NA","OM"],fy=[{id:"pt-it",start:"PT",end:"IT",title:"Mediterranean Crossing",subtitle:"Atlantic cliffs of Portugal to the Roman hills of Italy"},{id:"pt-pl",start:"PT",end:"PL",title:"Atlantic to Central Europe",subtitle:"Cross Western and Central Europe from Iberia to the Vistula"},{id:"de-gr",start:"DE",end:"GR",title:"Danube to the Aegean",subtitle:"Journey from Central Europe down to the Greek seas"},{id:"pt-ro",start:"PT",end:"RO",title:"Iberia to the Black Sea",subtitle:"Epic six-border crossing from Atlantic Lisbon to the Carpathians"},{id:"ma-eg",start:"MA",end:"EG",title:"Maghreb to the Nile",subtitle:"Follow the sunlit North African coast overland"},{id:"sn-gh",start:"SN",end:"GH",title:"West African Gold Road",subtitle:"Journey from the Atlantic cape to the Gulf of Guinea"},{id:"ke-za",start:"KE",end:"ZA",title:"Great Rift to Table Mountain",subtitle:"Travel south across eastern savannas to the Cape"},{id:"et-za",start:"ET",end:"ZA",title:"Highlands to Southern Cape",subtitle:"Follow the African Rift southward across four borders"},{id:"tr-in",start:"TR",end:"IN",title:"Caravan to the Ganges",subtitle:"Cross Anatolia, Persia, and the Indus by land"},{id:"in-kh",start:"IN",end:"KH",title:"Monsoon Temple Trail",subtitle:"Traverse great Asian river valleys toward Angkor"},{id:"jo-in",start:"JO",end:"IN",title:"Petra to the Ganges",subtitle:"Follow ancient spice caravans from the Levant to South Asia"},{id:"om-in",start:"OM",end:"IN",title:"Frankincense & Indus Overland",subtitle:"Five-border desert-to-monsoon trek from Arabia to India"},{id:"ar-ec",start:"AR",end:"EC",title:"Spine of the Andes",subtitle:"Follow high Andean passes northward to the Equator"},{id:"uy-ec",start:"UY",end:"EC",title:"Rio de la Plata to the Equator",subtitle:"Cross South America from Uruguay through Amazonia to the Andes"},{id:"ca-hn",start:"CA",end:"HN",title:"Northern Border to Maya Coast",subtitle:"Span North America southward into Central America"},{id:"mx-pa",start:"MX",end:"PA",title:"Mesoamerican Isthmus",subtitle:"Thread the volcanic bridge linking two great oceans"}],my=[{id:"oud-maqam",title:"Trail of the Oud & Maqam",regionTag:"Maghreb, Levant & Anatolia",description:"Trace the pear-shaped oud lute and expressive maqam scales from the Atlas Mountains to the Bosphorus.",stops:["MA","EG","JO","TR"]},{id:"silk-road-strings",title:"Silk Road & Pentatonic Strings",regionTag:"East & Inner Asia",description:"Journey across silk-stringed zithers, bamboo flutes, and horsehead fiddles of the eastern steppe.",stops:["CN","JP","KR","MN"]},{id:"rhythms-of-africa",title:"Rhythms of Africa",regionTag:"Sub-Saharan Africa",description:"Discover 21-string kora harps, talking drums, Rift Valley lyres, and soaring vocal polyphony.",stops:["ML","GH","KE","ZA"]},{id:"andean-tango",title:"Andean Peaks & Tango",regionTag:"South America",description:"Move from emerald valleys to breathy Andean zampona panpipes and Rio de la Plata bandoneon salons.",stops:["CO","PE","BO","AR"]},{id:"celtic-nordic-alpine",title:"Celtic, Nordic & Alpine Echoes",regionTag:"Northern & Mountain Europe",description:"Hear Atlantic harps, highland drones, resonant Hardanger fiddles, and echoing alpine horns.",stops:["IE","GB","NO","CH"]},{id:"islands-spice-coral",title:"Islands of Spice & Coral",regionTag:"Maritime Asia & Oceania",description:"Sail across shimmering bronze gamelans, island strings, and Pacific voyaging chants.",stops:["ID","PH","FJ","NZ"]}],gy=[{iso2:"JP",wonder:"Mount Fuji, lantern-lit shrines & serene koto pentatonics across an island archipelago."},{iso2:"IN",wonder:"Marble symmetry of the Taj Mahal, Himalayan peaks & cascading sitar ragas."},{iso2:"EG",wonder:"Ancient pyramids of Giza rising beside the timeless green ribbon of the Nile."},{iso2:"GR",wonder:"Sun-bleached Aegean islands, marble sanctuaries & sparkling bouzouki melodies."},{iso2:"NO",wonder:"Glacial emerald fjords, dancing northern lights & resonant Hardanger fiddles."},{iso2:"BR",wonder:"Emerald Amazon rainforests, Rio granite peaks & buoyant samba polyrhythms."},{iso2:"PE",wonder:"Cloud-ringed Inca terraces at Machu Picchu & breathy high-altitude panpipes."},{iso2:"US",wonder:"Layered canyons of the Southwest & a vibrant crossroads of blues, jazz, and folk."},{iso2:"AU",wonder:"Coral reef horizons, ochre desert monoliths & deep resonant didgeridoo drones."},{iso2:"KE",wonder:"Golden acacia savannas of the Great Rift Valley & jubilant East African rhythms."}],_y=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"],oc=new Set(["explorer","navigator","scholar"]),Cn=9e3,Vd={south_asian_raga:"South Asian Raga",middle_east_maqam:"Middle Eastern & Maghreb Maqam",east_asian_pentatonic:"East Asian Pentatonic",southeast_asian_gamelan:"Southeast Asian Gamelan",west_african_polyrhythm:"West African Polyrhythm",east_south_african:"East & Southern African Harmony",celtic_western_europe:"Celtic & Western European Folk",mediterranean_iberian:"Mediterranean & Iberian Modal",nordic_alpine:"Nordic & Alpine Folk",slavic_balkan:"Slavic & Balkan Aksak",andean_south_america:"Andean & South American Folk",latin_caribbean:"Latin & Caribbean Rhythm",north_american_roots:"North American Roots & Folk",oceanic_polynesian:"Oceanic & Polynesian Tradition"};function yy(a){let e=String(a??"").trim();return e?Vd[e]?Vd[e]:/^[a-z0-9_-]+$/.test(e)?e.replace(/[_-]+/g," ").replace(/\b\w/g,t=>t.toUpperCase()):e:""}function $s(a,e){let t=String(a??"").trim();if(!t)return t;let i=[];typeof e=="string"?i.push(e):e&&typeof e=="object"&&i.push(e.name,e.officialName,e.endonym,e.nativeName,e.romanizedEndonym,Array.isArray(e.capital)?e.capital[0]:e.capital);for(let n of i){let s=String(n||"").trim();if(!s||s.length<3)continue;let r=s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");t=t.replace(new RegExp(`\\b${r}(?:ese|ian|ish|an|ic|i)?\\b`,"gi"),o=>o.toLowerCase()===s.toLowerCase()?"this nation":"Native")}return t}function ke(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function on(a,e){let t=String(a??"").trim();return t.length<=e?t:t.slice(0,Math.max(1,e-1)).trimEnd()+"\u2026"}function vy(a){let e=2166136261,t=String(a||"XX");for(let i=0;i<t.length;i++)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return e>>>0}function by(a){let t=vy(a)%1001/1e3*10-5;return Math.abs(t)<.8&&(t=t<0?-1.4:1.4),Math.round(t*10)/10}function xy(a){let e=a?new Date(a):new Date;return Number.isNaN(e.getTime())?"DEC 2026":`${_y[e.getUTCMonth()]} ${e.getUTCFullYear()}`}function Sy(a,e,t,i){let s=c=>c*Math.PI/180,r=s(t-a),o=s(i-e),l=Math.sin(r/2)**2+Math.cos(s(a))*Math.cos(s(t))*Math.sin(o/2)**2;return 2*6371*Math.atan2(Math.sqrt(l),Math.sqrt(1-l))}function My(a,e,t,i){let n=p=>p*Math.PI/180,s=p=>p*180/Math.PI,r=n(a),o=n(t),l=n(i-e),c=Math.sin(l)*Math.cos(o),h=Math.cos(r)*Math.sin(o)-Math.sin(r)*Math.cos(o)*Math.cos(l),d=(s(Math.atan2(c,h))+360)%360;return[{name:"North",arrow:"\u2191"},{name:"Northeast",arrow:"\u2197"},{name:"East",arrow:"\u2192"},{name:"Southeast",arrow:"\u2198"},{name:"South",arrow:"\u2193"},{name:"Southwest",arrow:"\u2199"},{name:"West",arrow:"\u2190"},{name:"Northwest",arrow:"\u2196"}][Math.round(d/45)%8]}function At(a){return a?typeof a=="string"?a.trim().toUpperCase():String(a.iso2||a.cca2||a.code||a.id||"").trim().toUpperCase():""}function Wd(a){return!a||typeof a=="string"?"":String(a.iso3||a.cca3||At(a)||"").trim().toUpperCase()}function Ze(a){return a?typeof a.name=="string"?a.name:a.name&&typeof a.name.common=="string"?a.name.common:At(a)||"Unknown":"Unknown"}function $d(a){if(!a)return"";let e=a.nativeName||a.endonym||a.native||"";return typeof e=="string"?e.trim():""}function Gs(a){return a?Array.isArray(a.capital)?String(a.capital[0]||"").trim():String(a.capital||"").trim():""}function zi(a){if(!a)return"Europe";let e=String(a.continent||"").trim();for(let n of Mr)if(n.toLowerCase()===e.toLowerCase())return n;let t=String(a.region||e||"").toLowerCase(),i=String(a.subregion||"").toLowerCase();return t.includes("africa")?"Africa":t.includes("asia")?"Asia":t.includes("europe")?"Europe":t.includes("oceania")||t.includes("australia")||t.includes("pacific")?"Oceania":t.includes("south america")||i.includes("south america")?"South America":t.includes("north america")||i.includes("north")||i.includes("central america")||i.includes("caribbean")?"North America":t.includes("america")?Number(a.lat??a.latlng?.[0]??0)<12.5?"South America":"North America":"Europe"}function lc(a){if(!a)return{lat:0,lon:0};let e=Number(a.lat??a.latitude??a.latlng?.[0]??0),t=Number(a.lon??a.lng??a.longitude??a.latlng?.[1]??0);return{lat:Number.isFinite(e)?e:0,lon:Number.isFinite(t)?t:0}}function Ty(a){let e=typeof a=="string"?a.toLowerCase():`${a?.family||""} ${a?.category||""} ${a?.id||""} ${a?.name||""}`.toLowerCase();return/(bowed|fiddle|violin|viola|cello|erhu|nyckelharpa|hardanger|morin|sarangi|kemenche|rebab|gusle)/.test(e)?"Bowed Strings":/(free.?reed|accordion|bandoneon|concertina|harmonium|sheng|khaen)/.test(e)?"Free-Reed Winds":/(flute|reed|pipe|horn|whistle|bagpipe|wind|duduk|shakuhachi|ney|dizi|didgeridoo|panpipe|zampona|quena|aerophone)/.test(e)?"Woodwinds":/(metallophone|gamelan|marimba|xylophone|balafon|mbira|kalimba|steelpan|gong|bell|idiophone|lamellophone)/.test(e)?"Tuned Percussion":/(drum|tabla|taiko|djembe|darbuka|bodhran|cajon|dhol|membranophone|percussion)/.test(e)?"Hand Drums":/(plucked|lute|zither|harp|lyre|guitar|sitar|oud|koto|kora|banjo|balalaika|bouzouki|charango|ukulele|pipa|guzheng|chordophone|string)/.test(e)?"Plucked Strings":"Traditional Ensemble"}function Ay(a){let e=Array.isArray(a?.instruments)&&a.instruments.length?a.instruments:Array.isArray(a?.music?.instruments)?a.music.instruments:[],t=e.length?Ty(e[0]):"Traditional Ensemble",i=a?.musicRegionLabel||a?.music?.regionLabel||a?.musicRegion||a?.music?.region||a?.music?.tradition||"",s=`${yy(i)||"Regional Folk Tradition"} \xB7 ${t}`;return $s(s,a)}function wy(a){let e=a?.greeting;if(!e){let r=Array.isArray(a?.languages)?a.languages[0]:a?.language||"",o=typeof r=="string"?r:r?.name||"";return o?`Spoken language: ${o}`:"Listen to the regional voice"}if(typeof e=="string")return $s(`"${e}"`,a);let t=String(e.native||e.script||e.text||"").trim(),i=String(e.romanized||e.romanization||e.pronunciation||"").trim();if(i){let r=[a?.name,a?.officialName,a?.endonym,a?.romanizedEndonym].filter(c=>typeof c=="string"&&c.trim().length>=3).map(c=>c.trim().toLowerCase()),o=c=>{let h=c.toLowerCase();return r.some(d=>h.includes(d))},l=i.split(new RegExp("(?<=[!?\\.])\\s+")).filter(Boolean);if(l.length>1&&l.some(o)){let c=[];for(let h of l)if(!o(h))c.push(h);else{let d=h.split(/\s+(?:till|to|of|in|de|von|wa|i|fī|ke|no)\s+/i)[0].trim();d&&!o(d)&&d.length>=3&&d.length<=24&&c.length<2&&c.push(d.endsWith("!")?d:`${d}!`);break}i=c.length?c.slice(0,2).join(" "):l[0]}else l.length>1&&i.length>36&&(i=l[0]);o(i)&&(i=i.split(/\s+(?:till|to|of|in|de|von|wa|i|fī|ke|no)\s+/i)[0].trim())}let n=[];t&&n.push(t),i&&i.toLowerCase()!==t.toLowerCase()&&n.push(`"${on(i,36)}"`);let s=n.join(" \xB7 ")||"Listen to the native greeting";return $s(s,a)}function Ey(a){let e=zi(a),t="",i=a?.wonder?.animal||a?.nationalAnimal||a?.animal||a?.wonders?.animal||a?.wonders?.wildlife;if(typeof i=="string")t=i;else if(Array.isArray(a?.wildlife)&&a.wildlife.length){let c=a.wildlife[0];t=typeof c=="string"?c:c?.name||""}else if(Array.isArray(a?.animals)&&a.animals.length){let c=a.animals[0];t=typeof c=="string"?c:c?.name||""}let n="",s=a?.wonder?.dish||a?.nationalDish||a?.dish||a?.wonders?.dish||a?.wonders?.cuisine;if(typeof s=="string")n=s;else if(Array.isArray(a?.cuisine)&&a.cuisine.length){let c=a.cuisine[0];n=typeof c=="string"?c:c?.name||""}else if(typeof a?.cuisine=="string")n=a.cuisine;else if(Array.isArray(a?.foods)&&a.foods.length){let c=a.foods[0];n=typeof c=="string"?c:c?.name||""}let r=t?on(t.split(/[,&(]/)[0].trim(),32):"",o=n?on(n.split(/[,&(]/)[0].trim(),34):"",l=[e];return r&&l.push($s(r,a)),o&&l.push($s(o,a)),l.join(" \xB7 ")}function Cy(a,e,t,i,n){let s=n*8,r="";for(let o=0;o<=s;o++){let l=o/s*Math.PI*2,c=t+Math.abs(Math.sin(l*n/2))*i,h=a+Math.cos(l)*c,d=e+Math.sin(l)*c;r+=(o===0?"M":"L")+h.toFixed(2)+" "+d.toFixed(2)+" "}return r+"Z"}function Ry(a,e,t,i,n){let s=n*10,r="";for(let o=0;o<=s;o++){let l=o/s*Math.PI*2,c=t+Math.sin(l*n)*i,h=a+Math.cos(l)*c,d=e+Math.sin(l)*c;r+=(o===0?"M":"L")+h.toFixed(2)+" "+d.toFixed(2)+" "}return r+"Z"}function Ly(a,e,t,i,n){let s="";for(let r=0;r<n;r++){let o=r/n*Math.PI*2,l=r%2===0?7.5:4.2,c=a+Math.cos(o)*(t+1.5),h=e+Math.sin(o)*(i+1.5),d=a+Math.cos(o)*(t+1.5+l),u=e+Math.sin(o)*(i+1.5+l*.78);s+=`<line x1="${c.toFixed(1)}" y1="${h.toFixed(1)}" x2="${d.toFixed(1)}" y2="${u.toFixed(1)}" stroke-width="${r%2===0?1.5:1}"/>`}return s}function Iy(a,e,t,i,n){let s="";for(let r=0;r<n;r++){let o=r/n*Math.PI*2,l=a+Math.cos(o)*t,c=e+Math.sin(o)*t,h=a+Math.cos(o)*i,d=e+Math.sin(o)*i;s+=`<line x1="${l.toFixed(1)}" y1="${c.toFixed(1)}" x2="${h.toFixed(1)}" y2="${d.toFixed(1)}" stroke-width="0.9" stroke-opacity="0.55"/>`}return s}function Gd(a,e={}){let t=At(a),i=Wd(a)||t||"WLD",n=zi(a),s=Ws[n]||Ws.Europe,r=s.ink,o=by(t),l=Ze(a),c=on(l.toUpperCase(),19),h=$d(a),d=h&&h.toLowerCase()!==l.toLowerCase()?on(h,18):"",u=on((Gs(a)||n).toUpperCase(),18),p=xy(e?.firstVisitedAt),g=Number(e?.visits||1),_=c.length>15?8.2:c.length>12?9.1:10.2,m=u.length>14?6.8:7.5,f="";s.shape==="scalloped"?f=`
      <path d="${Cy(92,64,51,5.2,18)}" fill="${s.softBg}" stroke="${r}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="92" cy="64" r="46.5" fill="none" stroke="${r}" stroke-width="1.2" stroke-opacity="0.82"/>
      <circle cx="92" cy="64" r="42.5" fill="none" stroke="${r}" stroke-width="0.85" stroke-dasharray="2.5 2.5" stroke-opacity="0.65"/>
      <line x1="56" y1="45" x2="128" y2="45" stroke="${r}" stroke-width="0.85" stroke-opacity="0.55"/>
      <line x1="56" y1="83" x2="128" y2="83" stroke="${r}" stroke-width="0.85" stroke-opacity="0.55"/>
      <circle cx="49" cy="64" r="1.8" fill="${r}" fill-opacity="0.75"/>
      <circle cx="135" cy="64" r="1.8" fill="${r}" fill-opacity="0.75"/>
    `:s.shape==="postmark"?f=`
      <g stroke="${r}" fill="none" stroke-opacity="0.48" stroke-width="1.2">
        <path d="M 6 52 Q 14 48 22 52 T 36 52"/>
        <path d="M 4 60 Q 13 56 21 60 T 35 60"/>
        <path d="M 6 68 Q 14 64 22 68 T 36 68"/>
        <path d="M 8 76 Q 15 72 23 76 T 37 76"/>
        <path d="M 148 52 Q 156 48 164 52 T 178 52"/>
        <path d="M 149 60 Q 157 56 165 60 T 180 60"/>
        <path d="M 148 68 Q 156 64 164 68 T 178 68"/>
        <path d="M 147 76 Q 155 72 163 76 T 176 76"/>
      </g>
      <circle cx="92" cy="64" r="53" fill="${s.softBg}" stroke="${r}" stroke-width="2.1"/>
      <circle cx="92" cy="64" r="46" fill="none" stroke="${r}" stroke-width="1.2" stroke-opacity="0.85"/>
      <g stroke="${r}">${Iy(92,64,46.5,51.8,36)}</g>
      <line x1="49" y1="47" x2="135" y2="47" stroke="${r}" stroke-width="0.9" stroke-opacity="0.6"/>
      <line x1="49" y1="81" x2="135" y2="81" stroke="${r}" stroke-width="0.9" stroke-opacity="0.6"/>
      <text x="48" y="67" fill="${r}" font-size="8" text-anchor="middle" opacity="0.8">\u2605</text>
      <text x="136" y="67" fill="${r}" font-size="8" text-anchor="middle" opacity="0.8">\u2605</text>
    `:s.shape==="diamond"?f=`
      <polygon points="92,7 171,64 92,121 13,64" fill="${s.softBg}" stroke="${r}" stroke-width="2.2" stroke-linejoin="miter"/>
      <polygon points="92,14 161,64 92,114 23,64" fill="none" stroke="${r}" stroke-width="1.1" stroke-opacity="0.85"/>
      <polygon points="92,19 154,64 92,109 30,64" fill="none" stroke="${r}" stroke-width="0.8" stroke-dasharray="3 2.5" stroke-opacity="0.62"/>
      <path d="M 85 18 L 92 12 L 99 18 M 85 110 L 92 116 L 99 110" fill="none" stroke="${r}" stroke-width="1.3"/>
      <line x1="44" y1="47" x2="140" y2="47" stroke="${r}" stroke-width="0.85" stroke-opacity="0.52"/>
      <line x1="44" y1="81" x2="140" y2="81" stroke="${r}" stroke-width="0.85" stroke-opacity="0.52"/>
    `:s.shape==="hexagonal"?f=`
      <polygon points="44,12 140,12 173,64 140,116 44,116 11,64" fill="${s.softBg}" stroke="${r}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="48,18 136,18 165,64 136,110 48,110 19,64" fill="none" stroke="${r}" stroke-width="1.15" stroke-opacity="0.84"/>
      <polygon points="51,22 133,22 160,64 133,106 51,106 24,64" fill="none" stroke="${r}" stroke-width="0.75" stroke-dasharray="4 3" stroke-opacity="0.55"/>
      <line x1="34" y1="45" x2="150" y2="45" stroke="${r}" stroke-width="0.95" stroke-opacity="0.6"/>
      <line x1="34" y1="83" x2="150" y2="83" stroke="${r}" stroke-width="0.95" stroke-opacity="0.6"/>
      <circle cx="31" cy="64" r="2.2" fill="${r}" fill-opacity="0.75"/>
      <circle cx="153" cy="64" r="2.2" fill="${r}" fill-opacity="0.75"/>
    `:s.shape==="sunburst"?f=`
      <g stroke="${r}" stroke-opacity="0.78">${Ly(92,64,67,43,30)}</g>
      <ellipse cx="92" cy="64" rx="67" ry="43" fill="${s.softBg}" stroke="${r}" stroke-width="2.1"/>
      <ellipse cx="92" cy="64" rx="61" ry="37.5" fill="none" stroke="${r}" stroke-width="1.15" stroke-opacity="0.82"/>
      <ellipse cx="92" cy="64" rx="56.5" ry="33.5" fill="none" stroke="${r}" stroke-width="0.8" stroke-dasharray="2.5 2.5" stroke-opacity="0.58"/>
      <line x1="42" y1="47" x2="142" y2="47" stroke="${r}" stroke-width="0.85" stroke-opacity="0.55"/>
      <line x1="42" y1="81" x2="142" y2="81" stroke="${r}" stroke-width="0.85" stroke-opacity="0.55"/>
    `:f=`
      <path d="${Ry(92,64,52,3.6,16)}" fill="${s.softBg}" stroke="${r}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="92" cy="64" r="45.5" fill="none" stroke="${r}" stroke-width="1.2" stroke-opacity="0.84"/>
      <circle cx="92" cy="64" r="41.5" fill="none" stroke="${r}" stroke-width="0.8" stroke-dasharray="3 2.5" stroke-opacity="0.6"/>
      <path d="M 55 46 Q 64 42 73 46 T 92 46 T 111 46 T 129 46" fill="none" stroke="${r}" stroke-width="1" stroke-opacity="0.65"/>
      <path d="M 55 82 Q 64 78 73 82 T 92 82 T 111 82 T 129 82" fill="none" stroke="${r}" stroke-width="1" stroke-opacity="0.65"/>
    `;let b=s.shape==="diamond",v=b?"35.5":"34",y=b?"6.4":"7.2",A=b?"43":"42.5",M=b?on(u,14):u,S=b?"6.2":m,C=b?"88.5":"91.5",T=b&&d?on(d,13):d,x=b?T?"7.0":"6.4":d?"8.2":"7.2",R=b?"96.5":"100.5",I=b?"5.6":g>1?"6.4":"6.2",P=b?"0.8":g>1?"1":"1.2";return`
    <svg class="pq-stamp-svg" viewBox="0 0 184 128" role="img" aria-label="Passport stamp for ${ke(l)}">
      <g transform="rotate(${o} 92 64)" opacity="0.94">
        ${f}
        <text x="92" y="${v}" fill="${r}" font-family="'Georgia', 'Times New Roman', serif" font-size="${y}" font-weight="700" letter-spacing="1.5" text-anchor="middle" opacity="0.88">${ke(p)}</text>
        <text x="92" y="${A}" fill="${r}" font-family="system-ui, -apple-system, sans-serif" font-size="${S}" font-weight="600" letter-spacing="1.0" text-anchor="middle" opacity="0.82">${ke(M)}</text>
        <text x="92" y="64" fill="${r}" font-family="'Georgia', 'Times New Roman', serif" font-size="22" font-weight="800" letter-spacing="3.2" text-anchor="middle">${ke(i)}</text>
        <text x="92" y="76.5" fill="${r}" font-family="system-ui, -apple-system, sans-serif" font-size="${_}" font-weight="700" letter-spacing="1.1" text-anchor="middle">${ke(c)}</text>
        ${T?`<text x="92" y="${C}" fill="${r}" font-family="system-ui, -apple-system, sans-serif" font-size="${x}" font-weight="600" text-anchor="middle" opacity="0.88">${ke(T)}</text>`:`<text x="92" y="${C}" fill="${r}" font-family="'Georgia', serif" font-size="${x}" font-weight="600" letter-spacing="1.2" text-anchor="middle" opacity="0.76">${ke(s.short.toUpperCase())}</text>`}
        ${g>1?`<text x="92" y="${R}" fill="${r}" font-family="system-ui, sans-serif" font-size="${I}" font-weight="700" letter-spacing="${P}" text-anchor="middle" opacity="0.72">\u2605 ${g} VISITS</text>`:`<text x="92" y="${R}" fill="${r}" font-family="system-ui, sans-serif" font-size="${I}" font-weight="600" letter-spacing="${P}" text-anchor="middle" opacity="0.65">ATLAS ENTRY</text>`}
      </g>
    </svg>
  `}function Py(){if(typeof document>"u"||document.getElementById("lwa-passport-quests-style"))return;let a=document.createElement("style");a.id="lwa-passport-quests-style",a.textContent=`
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
  `,document.head.appendChild(a)}var Tr=class{constructor({modalRootEl:e,bannerRootEl:t,countries:i=[],flagsMap:n={},globeEngine:s=null,ethnoAudio:r=null,speechEngine:o=null,onSelectCountry:l=null,onPassportChange:c=null,onToast:h=null}={}){Py(),this.modalRootEl=e||null,this.bannerRootEl=t||null,this.countries=Array.isArray(i)?i:[],this.flagsMap=n||{},this.globeEngine=s,this.ethnoAudio=r,this.speechEngine=o,this.onSelectCountry=typeof l=="function"?l:null,this.onPassportChange=typeof c=="function"?c:null,this.onToast=typeof h=="function"?h:null,this.byIso2=new Map,this.byIso3=new Map,this.continentTotals={};for(let d of Mr)this.continentTotals[d]=0;for(let d of this.countries){let u=At(d),p=Wd(d);u&&this.byIso2.set(u,d),p&&this.byIso3.set(p,d);let g=zi(d);this.continentTotals[g]!=null&&(this.continentTotals[g]+=1)}this.borderGraph=this._buildBorderGraph(),this.verifiedBorderRoutes=this._verifyBorderHopRoutes(),this.verifiedTrails=this._verifyTrails(),this.tourStops=this._buildTourStops(),this.state=this._loadState(),this.activeModal=null,this.passportFilter="ALL",this.resetConfirmArmed=!1,this.activeQuest=null,this.lastMysteryIso2=null,this._lastBorderHopIndex=-1,this._borderHopDeck=[],this._lastTrailId=null,this._trailDeck=[],this.tourState={active:!1,paused:!1,index:0,timerId:null,startedAt:0,remainingMs:Cn},this._onModalClick=this._handleModalClick.bind(this),this._onBannerClick=this._handleBannerClick.bind(this),this._onKeyDown=this._handleKeyDown.bind(this),this.modalRootEl&&this.modalRootEl.addEventListener("click",this._onModalClick),this.bannerRootEl&&this.bannerRootEl.addEventListener("click",this._onBannerClick),typeof window<"u"&&window.addEventListener("keydown",this._onKeyDown);try{this.globeEngine?.updateVisitedSet?.(this.getVisitedSet())}catch{}}_defaultState(){return{visited:{},completedQuests:[],mysteryStreak:0,bestMysteryStreak:0,depthTier:"navigator"}}_loadState(){let e=this._defaultState();try{if(typeof localStorage>"u")return e;let t=localStorage.getItem(Hd);if(!t)return e;let i=JSON.parse(t);if(!i||typeof i!="object")return e;let n={};if(i.visited&&typeof i.visited=="object")for(let[o,l]of Object.entries(i.visited)){let c=String(o).toUpperCase();l&&typeof l=="object"&&(n[c]={firstVisitedAt:typeof l.firstVisitedAt=="string"?l.firstVisitedAt:new Date().toISOString(),visits:Math.max(1,Number(l.visits)||1)})}let s=Array.isArray(i.completedQuests)?[...new Set(i.completedQuests.map(String))]:[],r=oc.has(i.depthTier)?i.depthTier:"navigator";return{visited:n,completedQuests:s,mysteryStreak:Math.max(0,Number(i.mysteryStreak)||0),bestMysteryStreak:Math.max(0,Number(i.bestMysteryStreak)||0),depthTier:r}}catch{return e}}_saveState(){try{if(typeof localStorage>"u")return;localStorage.setItem(Hd,JSON.stringify(this.state))}catch{}}_notifyPassportChange(){let e=this.getVisitedSet(),t=this.getRank(),i=this.getContinentalProgress();try{this.globeEngine?.updateVisitedSet?.(e)}catch{}try{this.onPassportChange?.({visitedSet:e,rank:t,continentalProgress:i})}catch{}}getVisitedSet(){return new Set(Object.keys(this.state.visited))}getRank(){let e=Object.keys(this.state.visited).length,t=this.countries.length||197,i=this.state.completedQuests.length,n=e+i,s=Sr[0];for(let r of Sr)n>=r.min&&(s=r);return{name:s.name,level:s.level,nextThreshold:s.nextThreshold,visitedCount:e,totalCount:t,completedCount:i,points:n,motto:s.motto}}getContinentalProgress(){let e={};for(let t of Mr)e[t]=0;for(let t of Object.keys(this.state.visited)){let i=this.byIso2.get(t);if(!i)continue;let n=zi(i);e[n]!=null&&(e[n]+=1)}return Mr.map(t=>{let i=e[t]||0,n=this.continentTotals[t]||0,s=n>0?Math.round(i/n*100):0;return{continent:t,visited:i,total:n,percent:s,color:Ws[t].color}})}getSavedDepth(){return oc.has(this.state.depthTier)?this.state.depthTier:"navigator"}saveDepth(e){oc.has(e)&&(this.state.depthTier=e,this._saveState())}recordVisit(e){let t=this._resolveCountry(e);if(!t)return;let i=At(t);if(!i)return;let n=this.getRank().level,s=this.state.visited[i],r=!s;if(r?this.state.visited[i]={firstVisitedAt:new Date().toISOString(),visits:1}:this.state.visited[i]={firstVisitedAt:s.firstVisitedAt||new Date().toISOString(),visits:(s.visits||1)+1},this._saveState(),this._notifyPassportChange(),r){this._playStampSound();let o=Ze(t),l=$d(t),c=Gs(t),h=zi(t),d=[];l&&l.toLowerCase()!==o.toLowerCase()&&d.push(l),c&&d.push(c),h&&d.push(h);let u=this.getRank();u.level>n&&d.push(`Rank Up: ${u.name}!`);try{this.onToast?.(`Passport Stamped: ${o}`,d.join(" \xB7 "))}catch{}}this.activeModal==="passport"&&this._renderModal()}renderStampSvg(e,t){let i=this._resolveCountry(e)||e,n=At(i),s=t||this.state.visited[n]||{firstVisitedAt:new Date().toISOString(),visits:1};return Gd(i,s)}_resolveCountry(e){if(!e)return null;if(typeof e=="string"){let i=e.trim().toUpperCase();return this.byIso2.get(i)||this.byIso3.get(i)||null}let t=At(e);return t&&this.byIso2.get(t)||e}_buildBorderGraph(){let e=new Map;for(let t of this.countries){let i=At(t);i&&(e.has(i)||e.set(i,new Set))}for(let t of this.countries){let i=At(t);if(!i)continue;let n=Array.isArray(t.borders)?t.borders:[];for(let s of n){let r=String(s||"").trim().toUpperCase(),o=this.byIso2.get(r)||this.byIso3.get(r),l=o?At(o):"";!l||l===i||(e.get(i).add(l),e.has(l)||e.set(l,new Set),e.get(l).add(i))}}return e}_findShortestLandPath(e,t){let i=String(e||"").toUpperCase(),n=String(t||"").toUpperCase();if(!i||!n)return null;if(i===n)return[i];if(!this.borderGraph.has(i)||!this.borderGraph.has(n))return null;let s=[[i]],r=new Set([i]);for(;s.length>0;){let o=s.shift(),l=o[o.length-1],c=this.borderGraph.get(l);if(c)for(let h of c){if(h===n)return[...o,h];r.has(h)||(r.add(h),s.push([...o,h]))}}return null}_verifyBorderHopRoutes(){let e=[],t=[];for(let i of fy){let n=this._findShortestLandPath(i.start,i.end);if(!n)continue;let s=n.length-1,r={...i,parHops:s,samplePath:n};s>=3&&s<=6?e.push(r):s>=2&&t.push(r)}return e.length?e:t}_generateRandomBorderRoute(){let e=this.countries.filter(t=>{let i=At(t),n=Number(t?.area||0),s=this.borderGraph.get(i);return i&&s&&s.size>=1&&(n===0||n>=8e3)});if(e.length<2)return null;for(let t=0;t<40;t++){let i=e[Math.floor(Math.random()*e.length)],n=At(i),s=new Map([[n,[n]]]),r=[n],o=[];for(;r.length>0;){let l=r.shift(),c=s.get(l);if(!(c.length-1>=5))for(let d of this.borderGraph.get(l)||[]){if(s.has(d))continue;let u=[...c,d];s.set(d,u),r.push(d);let p=u.length-1,g=this.byIso2.get(d),_=Number(g?.area||0);p>=3&&p<=5&&(_===0||_>=8e3)&&o.push({end:d,path:u,parHops:p})}}if(o.length>0){let l=o[Math.floor(Math.random()*o.length)],c=this.byIso2.get(l.end);return{id:`rand-${n.toLowerCase()}-${l.end.toLowerCase()}`,start:n,end:l.end,title:"Random Overland Journey",subtitle:`Chart a ${l.parHops}-hop land crossing from ${Ze(i)} to ${Ze(c)}`,parHops:l.parHops,samplePath:l.path}}}return null}_verifyTrails(){return my.map(e=>{let t=e.stops.filter(i=>this.byIso2.has(i));return{...e,stops:t.length?t:e.stops}})}_buildTourStops(){let e=[];for(let t of gy){let i=this.byIso2.get(t.iso2);i&&e.push({iso2:t.iso2,country:i,name:Ze(i),capital:Gs(i),continent:zi(i),wonder:t.wonder})}return e}_renderFlagMarkup(e,t="pq-flag-inline"){let i=String(e||"").toUpperCase(),n=this.flagsMap?.[i]||this.flagsMap?.[i.toLowerCase()],s=typeof n=="string"?n:n?.svg||n?.dataUrl||"";if(typeof s=="string"&&s.trim()){let r=s.trim();if(r.startsWith("<svg"))return`<span class="${t}" aria-hidden="true">${r}</span>`;if(r.startsWith("data:")||r.startsWith("http")||r.startsWith(".")||r.startsWith("/")||r.startsWith("assets/"))return`<span class="${t}" aria-hidden="true"><img src="${ke(r)}" alt="${ke(i)} flag"></span>`}return`
      <span class="${t}" aria-hidden="true">
        <svg viewBox="0 0 36 24" xmlns="http://www.w3.org/2000/svg">
          <rect width="36" height="24" rx="2" fill="#183254"/>
          <text x="18" y="15.5" fill="#f3d085" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle">${ke(i||"??")}</text>
        </svg>
      </span>
    `}_playStampSound(){try{this.ethnoAudio?.playStampSound?.()}catch{}}_playQuestSuccess(){try{this.ethnoAudio?.playQuestSuccess?.()}catch{}}_playQuestHint(){try{this.ethnoAudio?.playQuestHint?.()}catch{}}_playMelody(e,t={}){if(!(!e||!this.ethnoAudio))try{typeof this.ethnoAudio.playTraditionalMelody=="function"&&this.ethnoAudio.playTraditionalMelody(e,{instrumentIndex:0,...t})}catch{}}_stopAudio(){try{this.ethnoAudio?.stopMelody?.(),this.ethnoAudio?.stop?.()}catch{}try{this.speechEngine?.stop?.()}catch{}}_speakGreeting(e){if(!(!e||!this.speechEngine))try{typeof this.speechEngine.speakGreeting=="function"?this.speechEngine.speakGreeting(e,{greetingOnly:!0}):typeof this.speechEngine.speak=="function"&&this.speechEngine.speak(e,{greetingOnly:!0})}catch{}}_flyToCountry(e,t={}){let i=this._resolveCountry(e);if(!i||!this.globeEngine)return;let n=At(i),{lat:s,lon:r}=lc(i);try{typeof this.globeEngine.flyToCountry=="function"?this.globeEngine.flyToCountry(n,t):typeof this.globeEngine.flyTo=="function"&&this.globeEngine.flyTo(s,r,t)}catch{}}_clearGlobeQuestVisuals(){try{this.globeEngine?.setBorderHopPath?.([])}catch{}try{this.globeEngine?.setConstellationArcs?.([])}catch{}}_markQuestCompleted(e){e&&(this.state.completedQuests.includes(e)||(this.state.completedQuests.push(e),this._saveState(),this._notifyPassportChange()))}openPassport(){this.activeModal="passport",this.resetConfirmArmed=!1,this._renderModal()}openQuests(){this.activeModal="quests",this.resetConfirmArmed=!1,this._renderModal()}closeModal(){!this.activeModal&&(!this.modalRootEl||!this.modalRootEl.innerHTML)||(this.activeModal=null,this.resetConfirmArmed=!1,this.modalRootEl&&(this.modalRootEl.innerHTML=""))}isModalOpen(){return this.activeModal!==null}_handleKeyDown(e){e.key==="Escape"&&this.isModalOpen()&&(e.preventDefault(),this.closeModal())}_renderModal(){if(this.modalRootEl){if(!this.activeModal){this.modalRootEl.innerHTML="";return}this.activeModal==="passport"?this.modalRootEl.innerHTML=this._buildPassportModalHtml():this.activeModal==="quests"&&(this.modalRootEl.innerHTML=this._buildQuestsModalHtml())}}_buildContinentRingSvg(e){let i=2*Math.PI*24,n=e.total>0?Math.min(1,e.visited/e.total):0,s=i*(1-n);return`
      <svg viewBox="0 0 64 64" width="58" height="58" aria-hidden="true">
        <circle cx="32" cy="32" r="24" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="5"/>
        <circle
          cx="32" cy="32" r="24"
          fill="none"
          stroke="${e.color}"
          stroke-width="5"
          stroke-linecap="round"
          stroke-dasharray="${i.toFixed(2)}"
          stroke-dashoffset="${s.toFixed(2)}"
          transform="rotate(-90 32 32)"
        />
        <text x="32" y="31" fill="#f5f9fe" font-size="11.5" font-weight="700" text-anchor="middle">${e.visited}</text>
        <text x="32" y="42" fill="rgba(205,222,240,0.72)" font-size="8.5" font-weight="600" text-anchor="middle">/${e.total}</text>
      </svg>
    `}_buildPassportModalHtml(){let e=this.getRank(),t=this.getContinentalProgress(),i=Sr.find(p=>p.level===e.level)?.min??0,n=e.nextThreshold?Math.max(0,Math.min(100,Math.round((e.points-i)/(e.nextThreshold-i)*100))):100,s=Sr.find(p=>p.level===e.level+1),r=s?`${Math.max(0,e.nextThreshold-e.points)} more stamps or quests to reach ${s.name}`:"Highest Explorer Honors Achieved",o=Object.entries(this.state.visited).map(([p,g])=>({iso2:p,info:g,country:this.byIso2.get(p)})).filter(p=>!!p.country).sort((p,g)=>{let _=Date.parse(p.info.firstVisitedAt||0)||0;return(Date.parse(g.info.firstVisitedAt||0)||0)-_}),l=this.passportFilter==="ALL"?o:o.filter(p=>zi(p.country)===this.passportFilter),c=t.map(p=>{let g=Ws[p.continent],_=this.passportFilter===p.continent?"is-active":"";return`
        <button
          type="button"
          class="pq-ring-btn ${_}"
          data-pq-action="filter-continent"
          data-continent="${ke(p.continent)}"
          aria-pressed="${_?"true":"false"}"
          title="Filter stamps by ${ke(p.continent)} (${p.visited}/${p.total})"
        >
          ${this._buildContinentRingSvg(p)}
          <span class="pq-ring-label">${ke(g.short)}</span>
        </button>
      `}).join(""),h=[`<button type="button" class="pq-pill-btn ${this.passportFilter==="ALL"?"is-active":""}" data-pq-action="filter-continent" data-continent="ALL">All (${o.length})</button>`,...t.map(p=>`<button type="button" class="pq-pill-btn ${this.passportFilter===p.continent?"is-active":""}" data-pq-action="filter-continent" data-continent="${ke(p.continent)}">${ke(Ws[p.continent].short)} (${p.visited})</button>`)].join(""),d=l.length>0?`<div class="stamp-grid">
          ${l.map(({iso2:p,info:g,country:_})=>`
            <button
              type="button"
              class="stamp-card"
              data-pq-action="fly-stamp"
              data-iso2="${ke(p)}"
              title="Fly back to ${ke(Ze(_))}"
            >
              ${Gd(_,g)}
            </button>
          `).join("")}
        </div>`:`<div class="pq-empty-passport">
          <svg viewBox="0 0 184 100" width="160" height="86" aria-hidden="true" opacity="0.55">
            <circle cx="92" cy="50" r="38" fill="none" stroke="#e5b85b" stroke-width="1.6" stroke-dasharray="4 4"/>
            <text x="92" y="48" fill="#e5b85b" font-family="Georgia, serif" font-size="11" font-weight="700" letter-spacing="2" text-anchor="middle">PASSPORT</text>
            <text x="92" y="62" fill="#e5b85b" font-family="system-ui, sans-serif" font-size="8" letter-spacing="1.4" text-anchor="middle">AWAITING STAMP</text>
          </svg>
          <div style="font-size:0.95rem;font-weight:600;color:#fff2ce;">
            ${this.passportFilter==="ALL"?"Your World Passport is ready for its first ink stamp!":`No stamps collected in ${ke(this.passportFilter)} yet.`}
          </div>
          <div style="font-size:0.83rem;color:rgba(213,227,243,0.78);max-width:420px;">
            Spin the 3D Earth and tap any nation to collect its regional vintage stamp, or set sail on a guided Grand Voyage.
          </div>
          <div class="pq-actions-row" style="justify-content:center;margin-top:4px;">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-action="launch-tour">\u26F5 Start Grand Voyage</button>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-action="switch-quests">\u{1F9ED} Open Quests</button>
          </div>
        </div>`,u=this.resetConfirmArmed?`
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
                  <div class="pq-rank-name">${ke(e.name)}</div>
                  <div class="pq-rank-sub">${ke(r)}</div>
                  <div class="pq-progress-bar" aria-hidden="true">
                    <div class="pq-progress-fill" style="width:${n}%"></div>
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

            ${d}

            <div class="pq-modal-footer">
              <button type="button" class="pq-btn pq-btn-teal" data-pq-action="switch-quests">\u{1F9ED} Discovery Quests</button>
              ${u}
            </div>
          </div>
        </div>
      </div>
    `}_buildQuestsModalHtml(){let e=this.getActiveQuestState(),t=new Set(this.state.completedQuests),i=this.getVisitedSet(),n=e?`
        <div class="pq-rank-card" style="padding:12px 16px;">
          <div>
            <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.08em;color:#5ce1e6;font-weight:700;">Active Expedition</div>
            <div style="font-size:0.96rem;font-weight:700;color:#fff6df;margin-top:2px;">${ke(e.summary)}</div>
          </div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-action="close-modal">Resume on Globe</button>
            <button type="button" class="pq-btn pq-btn-danger" data-pq-action="stop-quest">End Quest</button>
          </div>
        </div>
      `:"",s=this.verifiedBorderRoutes.slice(0,15).map((o,l)=>{let c=this.byIso2.get(o.start),h=this.byIso2.get(o.end),d=t.has(`borderhop:${o.id}`);return`
        <div class="quest-card ${d?"is-complete":""}">
          <div>
            <div class="pq-banner-top" style="margin-bottom:6px;">
              <span class="pq-card-title">${ke(Ze(c))} \u2192 ${ke(Ze(h))}</span>
              <span class="pq-banner-badge">${d?"\u2713 ":""}${o.parHops} hops</span>
            </div>
            <div class="pq-card-desc">${ke(o.subtitle)}</div>
          </div>
          <div class="pq-actions-row" style="justify-content:space-between;align-items:center;">
            <span style="display:inline-flex;align-items:center;gap:6px;">
              ${this._renderFlagMarkup(o.start)}
              <span style="opacity:0.6;font-size:0.8rem;">\u21E2</span>
              ${this._renderFlagMarkup(o.end)}
            </span>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-action="start-borderhop" data-route-idx="${l}">
              ${d?"Replay Route":"Start Journey"}
            </button>
          </div>
        </div>
      `}).join(""),r=this.verifiedTrails.map(o=>{let l=t.has(`trail:${o.id}`),c=o.stops.map(h=>{let d=this.byIso2.get(h);return`
          <span class="pq-stop-chip ${i.has(h)?"is-found":""}">
            ${this._renderFlagMarkup(h)}
            <span>${ke(d?Ze(d):h)}</span>
          </span>
        `}).join("");return`
        <div class="quest-card ${l?"is-complete":""}">
          <div>
            <div class="pq-banner-top" style="margin-bottom:6px;">
              <span class="pq-card-title">${ke(o.title)}</span>
              <span class="pq-banner-badge">${l?"\u2713 Complete":`${o.stops.length} stops`}</span>
            </div>
            <div class="pq-card-desc" style="margin-bottom:8px;">${ke(o.description)}</div>
            <div class="pq-stops-row">${c}</div>
          </div>
          <div class="pq-actions-row" style="justify-content:space-between;align-items:center;margin-top:4px;">
            <span style="font-size:0.75rem;color:rgba(205,222,240,0.68);">${ke(o.regionTag)}</span>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-action="start-trail" data-trail-id="${ke(o.id)}">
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
            ${n}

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
                <div>
                  <h3>\u{1F9ED} Border-Hop Overland Journeys</h3>
                  <span>${Math.min(15,this.verifiedBorderRoutes.length)} curated overland routes (3\u20136 hops) \u2014 click countries sharing a real land border</span>
                </div>
                <button type="button" class="pq-btn pq-btn-primary" data-pq-action="start-random-borderhop">
                  \u{1F3B2} Random Overland Journey
                </button>
              </div>
              <div class="pq-quest-grid">
                ${s}
              </div>
            </section>

            <section class="pq-quest-section">
              <div class="pq-section-head">
                <h3>\u2728 Ethnomusicology &amp; Wonder Trails</h3>
                <span>Visit all cultural stops in any order to light up glowing globe constellations</span>
              </div>
              <div class="pq-quest-grid">
                ${r}
              </div>
            </section>

            <div class="pq-modal-footer">
              <button type="button" class="pq-btn" data-pq-action="switch-passport">\u{1F6C2} World Passport</button>
              <button type="button" class="pq-btn pq-btn-primary" data-pq-action="launch-tour">\u26F5 Launch Grand Voyage Tour</button>
            </div>
          </div>
        </div>
      </div>
    `}_handleModalClick(e){if(e.target&&e.target.dataset&&e.target.dataset.pqBackdrop==="true"){this.closeModal();return}let t=e.target?.closest?.("[data-pq-action]");if(!t)return;let i=t.dataset.pqAction;if(i==="close-modal")this.closeModal();else if(i==="filter-continent"){let n=t.dataset.continent||"ALL";this.passportFilter=this.passportFilter===n&&n!=="ALL"?"ALL":n,this._renderModal()}else if(i==="fly-stamp"){let n=t.dataset.iso2;this.closeModal(),n&&(this.onSelectCountry?this.onSelectCountry(n,{fly:!0,openDossier:!0,source:"passport"}):this._flyToCountry(n))}else if(i==="arm-reset")this.resetConfirmArmed=!0,this._renderModal();else if(i==="cancel-reset")this.resetConfirmArmed=!1,this._renderModal();else if(i==="confirm-reset")this._resetProgress();else if(i==="switch-quests")this.openQuests();else if(i==="switch-passport")this.openPassport();else if(i==="start-mystery")this.startMysteryQuest();else if(i==="start-borderhop"){let n=Number(t.dataset.routeIdx);this.startBorderHopQuest(Number.isFinite(n)?n:0)}else i==="start-random-borderhop"?this.startRandomBorderHopQuest():i==="start-trail"?this.startTrailQuest(t.dataset.trailId):i==="stop-quest"?(this.stopQuest(),this._renderModal()):i==="launch-tour"&&(this.closeModal(),this.startTour())}_resetProgress(){this.state={...this._defaultState(),depthTier:this.state.depthTier},this.passportFilter="ALL",this.resetConfirmArmed=!1,this._borderHopDeck=[],this._trailDeck=[],this._saveState(),this._notifyPassportChange(),this.onToast?.("World Passport Reset","All stamps cleared \u2014 a fresh journey begins."),this.activeModal==="passport"&&this._renderModal()}startMysteryQuest(){this.closeModal(),this.tourState.active&&this.stopTour(),this._clearGlobeQuestVisuals();let e=py.map(r=>this.byIso2.get(r)).filter(Boolean),t=e.length>0?e:this.countries;if(!t.length)return;let i=t.length>1?t.filter(r=>At(r)!==this.lastMysteryIso2):t,n=i[Math.floor(Math.random()*i.length)]||t[0],s=At(n);this.lastMysteryIso2=s,this.activeQuest={type:"mystery",target:n,targetIso2:s,clueLevel:1,guesses:[],feedback:null,solved:!1},this._playMelody(n),this._renderBanner()}_handleMysteryClick(e){let t=this.activeQuest;if(!t||t.type!=="mystery")return{consumed:!1};if(t.solved)return{consumed:!1};let i=At(e),n=t.target;if(i===t.targetIso2)return t.solved=!0,t.clueLevel=4,t.feedback=`Brilliant! You found ${Ze(n)} (${Gs(n)||zi(n)}) in ${t.guesses.length+1} ${t.guesses.length===0?"try":"tries"}!`,this.state.mysteryStreak+=1,this.state.mysteryStreak>this.state.bestMysteryStreak&&(this.state.bestMysteryStreak=this.state.mysteryStreak),this._saveState(),this._markQuestCompleted(`mystery:${t.targetIso2}`),this._playQuestSuccess(),this.recordVisit(n),this.onSelectCountry?this.onSelectCountry(t.targetIso2,{openDossier:!1,fly:!0,source:"quest-win"}):this._flyToCountry(n),this._renderBanner(),{consumed:!0};let s=lc(e),r=lc(n),o=Math.round(Sy(s.lat,s.lon,r.lat,r.lon)),l=My(s.lat,s.lon,r.lat,r.lon);return t.guesses.push({iso2:i,name:Ze(e),distKm:o,dir:l}),t.clueLevel=Math.min(4,t.clueLevel+1),t.feedback=`Not ${Ze(e)} \u2014 try ${o.toLocaleString()} km ${l.name}! (${l.arrow})`,this._playQuestHint(),this._renderBanner(),{consumed:!0}}_shuffleList(e){let t=[...e];for(let i=t.length-1;i>0;i--){let n=Math.floor(Math.random()*(i+1));[t[i],t[n]]=[t[n],t[i]]}return t}startBorderHopQuest(e){this.closeModal(),this.tourState.active&&this.stopTour(),this._clearGlobeQuestVisuals();let t=this.verifiedBorderRoutes.length;if(!t){this.onToast?.("Overland Routes Unavailable","Border data is not loaded yet.");return}let i=e!=null&&e!==""?Number(e):NaN,n=Number.isInteger(i)&&i>=0&&i<t,s;if(n){s=i;let o=this._borderHopDeck.indexOf(s);o>=0&&this._borderHopDeck.splice(o,1)}else{if(this._borderHopDeck=this._borderHopDeck.filter(o=>Number.isInteger(o)&&o>=0&&o<t),this._borderHopDeck.length===0){let o=this.verifiedBorderRoutes.map((d,u)=>u),l=o.filter(d=>!this.state.completedQuests.includes(`borderhop:${this.verifiedBorderRoutes[d].id}`)),c=l.length>=2||l.length===1&&l[0]!==this._lastBorderHopIndex?l:o,h=this._shuffleList(c);if(h.length>1&&h[0]===this._lastBorderHopIndex){let d=1+Math.floor(Math.random()*(h.length-1));[h[0],h[d]]=[h[d],h[0]]}this._borderHopDeck=h}s=this._borderHopDeck.shift(),(!Number.isInteger(s)||s<0||s>=t)&&(s=0)}this._lastBorderHopIndex=s;let r=this.verifiedBorderRoutes[s];this._launchBorderHopRoute(r,s)}startRandomBorderHopQuest(){this.closeModal(),this.tourState.active&&this.stopTour(),this._clearGlobeQuestVisuals();let e=this._generateRandomBorderRoute();e?this._launchBorderHopRoute(e,-1):this.startBorderHopQuest()}_launchBorderHopRoute(e,t=-1){if(!e)return;let i=this.byIso2.get(e.start);this.activeQuest={type:"borderhop",routeIdx:t,route:e,chain:[e.start],feedback:`Starting in ${Ze(i)}. Click a country sharing a land border to head toward ${Ze(this.byIso2.get(e.end))}!`,solved:!1};try{this.globeEngine?.setBorderHopPath?.(this.activeQuest.chain)}catch{}this._flyToCountry(e.start),this._renderBanner()}_handleBorderHopClick(e){let t=this.activeQuest;if(!t||t.type!=="borderhop")return{consumed:!1};if(t.solved)return{consumed:!1};let i=At(e),n=t.chain[t.chain.length-1],s=this.byIso2.get(n),r=this.byIso2.get(t.route.end);if(i===n)return t.feedback=`You are already in ${Ze(s)} \u2014 click a land-bordering neighbor!`,this._renderBanner(),{consumed:!0};let o=this.borderGraph.get(n);if(o&&o.has(i)){t.chain.push(i);try{this.globeEngine?.setBorderHopPath?.(t.chain)}catch{}if(this.recordVisit(e),i===t.route.end){t.solved=!0;let l=t.chain.length-1;t.feedback=`Overland Route Complete! Reached ${Ze(r)} in ${l} ${l===1?"hop":"hops"} (Optimal: ${t.route.parHops}).`,this._markQuestCompleted(`borderhop:${t.route.id}`),this._playQuestSuccess(),this._flyToCountry(e)}else t.feedback=`Crossed into ${Ze(e)}! Continue overland toward ${Ze(r)}.`,this._playQuestHint(),this._flyToCountry(e);return this._renderBanner(),{consumed:!0}}return t.feedback=`${Ze(e)} doesn't border ${Ze(s)}. Click a country sharing a land border with ${Ze(s)}!`,this._playQuestHint(),this._renderBanner(),{consumed:!0}}startTrailQuest(e){if(this.closeModal(),this.tourState.active&&this.stopTour(),this._clearGlobeQuestVisuals(),!this.verifiedTrails.length)return;let i=e!=null&&e!==""&&this.verifiedTrails.find(n=>n.id===e)||null;if(i){let n=this._trailDeck.indexOf(i.id);n>=0&&this._trailDeck.splice(n,1)}else{let n=new Set(this.verifiedTrails.map(r=>r.id));if(this._trailDeck=this._trailDeck.filter(r=>n.has(r)),this._trailDeck.length===0){let r=this.verifiedTrails.map(h=>h.id),o=r.filter(h=>!this.state.completedQuests.includes(`trail:${h}`)),l=o.length>=2||o.length===1&&o[0]!==this._lastTrailId?o:r,c=this._shuffleList(l);if(c.length>1&&c[0]===this._lastTrailId){let h=1+Math.floor(Math.random()*(c.length-1));[c[0],c[h]]=[c[h],c[0]]}this._trailDeck=c}let s=this._trailDeck.shift();i=this.verifiedTrails.find(r=>r.id===s)||this.verifiedTrails[0]}if(i){this._lastTrailId=i.id,this.activeQuest={type:"trail",trail:i,foundStops:[],solved:!1,feedback:`Click the ${i.stops.length} nations below on the 3D globe in any order to light up the constellation!`};try{this.globeEngine?.setConstellationArcs?.([])}catch{}this._renderBanner()}}_handleTrailClick(e){let t=this.activeQuest;if(!t||t.type!=="trail")return{consumed:!1};let i=At(e);if(t.trail.stops.includes(i)&&!t.foundStops.includes(i)){t.foundStops.push(i);try{this.globeEngine?.setConstellationArcs?.(t.foundStops)}catch{}t.foundStops.length>=t.trail.stops.length?(t.solved=!0,t.feedback=`Constellation Complete! All ${t.trail.stops.length} cultural stops of ${t.trail.title} illuminated!`,this._markQuestCompleted(`trail:${t.trail.id}`),this._playQuestSuccess(),this.onToast?.(`Trail Complete: ${t.trail.title}`,`All ${t.trail.stops.length} cultural stops illuminated across the globe!`)):t.feedback=`Illuminated ${Ze(e)} (${t.foundStops.length}/${t.trail.stops.length}). Keep exploring!`,this._renderBanner()}return{consumed:!1}}stopQuest(){this.activeQuest=null,this._stopAudio(),this._clearGlobeQuestVisuals(),this._renderBanner()}handleCountryClick(e){let t=this._resolveCountry(e);return t?this.tourState.active?(this.stopTour(),{consumed:!1}):this.activeQuest?this.activeQuest.type==="mystery"?this._handleMysteryClick(t):this.activeQuest.type==="borderhop"?this._handleBorderHopClick(t):this.activeQuest.type==="trail"?this._handleTrailClick(t):{consumed:!1}:{consumed:!1}:{consumed:!1}}getActiveQuestState(){let e=this.activeQuest;if(!e)return null;if(e.type==="mystery")return{type:"mystery",summary:"Audio & Flag Mystery",progress:{clueLevel:e.clueLevel,guesses:e.guesses.length,solved:e.solved,streak:this.state.mysteryStreak}};if(e.type==="borderhop"){let t=Ze(this.byIso2.get(e.route.start)),i=Ze(this.byIso2.get(e.route.end));return{type:"borderhop",summary:`${t} \u2192 ${i}`,progress:{hops:e.chain.length-1,parHops:e.route.parHops,chain:[...e.chain],solved:e.solved}}}return e.type==="trail"?{type:"trail",summary:e.trail.title,progress:{found:e.foundStops.length,total:e.trail.stops.length,foundStops:[...e.foundStops],stops:[...e.trail.stops],solved:e.solved}}:null}startTour(){this.tourStops.length&&(this.closeModal(),this.activeQuest&&this.stopQuest(),this._clearTourTimer(),this.tourState.active=!0,this.tourState.paused=!1,this.tourState.index=0,this.tourState.remainingMs=Cn,this._visitTourStop(0))}stopTour(){this.tourState.active&&(this._clearTourTimer(),this.tourState.active=!1,this.tourState.paused=!1,this._stopAudio(),this._clearGlobeQuestVisuals(),this._renderBanner())}toggleTour(){this.tourState.active?this.stopTour():this.startTour()}isTourActive(){return this.tourState.active}_clearTourTimer(){this.tourState.timerId!=null&&(clearTimeout(this.tourState.timerId),this.tourState.timerId=null)}_scheduleNextTourStop(e=Cn){this._clearTourTimer(),!(!this.tourState.active||this.tourState.paused)&&(this.tourState.startedAt=Date.now(),this.tourState.remainingMs=e,this.tourState.timerId=setTimeout(()=>{if(!this.tourState.active||this.tourState.paused)return;let t=(this.tourState.index+1)%this.tourStops.length;this._visitTourStop(t)},e))}_visitTourStop(e){if(!this.tourStops.length)return;this.tourState.index=(e%this.tourStops.length+this.tourStops.length)%this.tourStops.length;let t=this.tourStops[this.tourState.index],i=this.tourStops.slice(0,this.tourState.index+1).map(n=>n.iso2);try{this.globeEngine?.setConstellationArcs?.(i)}catch{}this.onSelectCountry?this.onSelectCountry(t.iso2,{openDossier:!1,fly:!0,source:"tour"}):this._flyToCountry(t.country),this._stopAudio(),this._playMelody(t.country),this._renderBanner(),this._scheduleNextTourStop(Cn)}_toggleTourPause(){if(this.tourState.active)if(this.tourState.paused)this.tourState.paused=!1,this._renderBanner(),this._scheduleNextTourStop(Math.max(1500,this.tourState.remainingMs||Cn));else{let e=Date.now()-(this.tourState.startedAt||Date.now());this.tourState.remainingMs=Math.max(1500,(this.tourState.remainingMs||Cn)-e),this.tourState.paused=!0,this._clearTourTimer(),this._stopAudio(),this._renderBanner()}}_renderBanner(){if(this.bannerRootEl){if(this.tourState.active){this.bannerRootEl.innerHTML=this._buildTourCardHtml(),this._animateTourProgressBar();return}if(!this.activeQuest){this.bannerRootEl.innerHTML="";return}this.activeQuest.type==="mystery"?this.bannerRootEl.innerHTML=this._buildMysteryBannerHtml():this.activeQuest.type==="borderhop"?this.bannerRootEl.innerHTML=this._buildBorderHopBannerHtml():this.activeQuest.type==="trail"&&(this.bannerRootEl.innerHTML=this._buildTrailBannerHtml())}}_buildMysteryBannerHtml(){let e=this.activeQuest,t=e.target;if(e.solved)return`
        <div class="quest-banner" role="region" aria-label="Mystery Solved">
          <div class="pq-banner-top">
            <div style="display:flex;align-items:center;gap:10px;">
              ${this._renderFlagMarkup(e.targetIso2,"pq-flag-clue")}
              <div>
                <div class="pq-banner-title">\u{1F389} ${ke(Ze(t))} Discovered!</div>
                <div style="font-size:0.78rem;color:rgba(213,227,243,0.8);">
                  ${ke(Gs(t))} \xB7 ${ke(zi(t))}
                </div>
              </div>
            </div>
            <span class="pq-banner-badge">\u{1F525} Streak ${this.state.mysteryStreak}</span>
          </div>
          <div class="pq-feedback is-win">${ke(e.feedback)}</div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="next-mystery">\u{1F3B5} Next Mystery</button>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="open-target-dossier">\u{1F4D6} Open Dossier</button>
            <button type="button" class="pq-btn" data-pq-banner="stop-quest">Done</button>
          </div>
        </div>
      `;let i=Ay(t),n=wy(t),s=Ey(t);return`
      <div class="quest-banner" role="region" aria-label="Audio and Flag Mystery Quest">
        <div class="pq-banner-top">
          <div class="pq-banner-title">\u{1F50A} Mystery Signal \u2014 Listen &amp; click the country on the globe!</div>
          <span class="pq-banner-badge">Streak ${this.state.mysteryStreak}</span>
        </div>

        <div class="pq-clues-wrap">
          <span class="pq-clue-chip">\u{1F3B5} ${ke(i)}</span>
          ${e.clueLevel>=2?`<span class="pq-clue-chip">\u{1F4AC} ${ke(n)}</span>`:'<span class="pq-clue-chip is-locked">\u{1F512} Clue 2: Greeting</span>'}
          ${e.clueLevel>=3?`<span class="pq-clue-chip">\u{1F30D} ${ke(s)}</span>`:'<span class="pq-clue-chip is-locked">\u{1F512} Clue 3: Region &amp; Culture</span>'}
          ${e.clueLevel>=4?`<span class="pq-clue-chip" style="padding:3px 8px;">Flag: ${this._renderFlagMarkup(e.targetIso2,"pq-flag-clue")}</span>`:'<span class="pq-clue-chip is-locked">\u{1F512} Clue 4: Flag Crest</span>'}
        </div>

        ${e.feedback?`<div class="pq-feedback">${ke(e.feedback)}</div>`:""}

        <div class="pq-actions-row">
          <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="replay-music">\u{1F3B5} Replay Music</button>
          <button type="button" class="pq-btn" data-pq-banner="hear-greeting">\u{1F5E3} Hear Greeting</button>
          ${e.clueLevel<4?'<button type="button" class="pq-btn" data-pq-banner="mystery-hint">\u{1F4A1} Hint</button>':""}
          <button type="button" class="pq-btn" data-pq-banner="skip-mystery">\u23ED Skip</button>
          <button type="button" class="pq-btn" data-pq-banner="stop-quest">\u2715 Exit</button>
        </div>
      </div>
    `}_buildBorderHopBannerHtml(){let e=this.activeQuest,t=this.byIso2.get(e.route.start),i=this.byIso2.get(e.route.end),n=e.chain.length-1,s=e.chain.map(r=>{let o=this.byIso2.get(r);return`<span class="pq-stop-chip is-found">${this._renderFlagMarkup(r)} ${ke(o?Ze(o):r)}</span>`}).join('<span style="opacity:0.6;align-self:center;">\u2192</span>');return`
      <div class="quest-banner" role="region" aria-label="Border-Hop Overland Quest">
        <div class="pq-banner-top">
          <div class="pq-banner-title">
            \u{1F9ED} Overland: ${ke(Ze(t))} \u2192 ${ke(Ze(i))}
          </div>
          <span class="pq-banner-badge">Hops: ${n} (Par ${e.route.parHops})</span>
        </div>

        <div class="pq-stops-row" style="align-items:center;">
          ${s}
          ${e.solved?"":`<span style="opacity:0.6;">\u2192 \u2026 \u2192</span><span class="pq-stop-chip">${this._renderFlagMarkup(e.route.end)} ${ke(Ze(i))}</span>`}
        </div>

        ${e.feedback?`<div class="pq-feedback ${e.solved?"is-win":""}">${ke(e.feedback)}</div>`:""}

        <div class="pq-actions-row">
          ${e.solved?`
              <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="next-borderhop">\u{1F9ED} Next Route</button>
              <button type="button" class="pq-btn" data-pq-banner="random-borderhop">\u{1F3B2} Random Route</button>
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
    `}_buildTrailBannerHtml(){let e=this.activeQuest,t=e.trail.stops.map(i=>{let n=this.byIso2.get(i),s=e.foundStops.includes(i);return`
        <button
          type="button"
          class="pq-stop-chip ${s?"is-found":""}"
          style="min-height:44px;cursor:pointer;"
          data-pq-banner="trail-fly-stop"
          data-iso2="${ke(i)}"
          title="Locate ${ke(n?Ze(n):i)}"
        >
          ${this._renderFlagMarkup(i)}
          <span>${s?"\u2713 ":""}${ke(n?Ze(n):i)}</span>
        </button>
      `}).join("");return`
      <div class="quest-banner" role="region" aria-label="Ethnomusicology Wonder Trail">
        <div class="pq-banner-top">
          <div class="pq-banner-title">\u2728 ${ke(e.trail.title)}</div>
          <span class="pq-banner-badge">${e.foundStops.length} / ${e.trail.stops.length}</span>
        </div>

        <div class="pq-stops-row">
          ${t}
        </div>

        ${e.feedback?`<div class="pq-feedback ${e.solved?"is-win":""}">${ke(e.feedback)}</div>`:""}

        <div class="pq-actions-row">
          ${e.solved?'<button type="button" class="pq-btn pq-btn-primary" data-pq-banner="open-quests">\u2728 Choose Another Trail</button>':""}
          <button type="button" class="pq-btn" data-pq-banner="stop-quest">${e.solved?"Done":"\u2715 Exit Trail"}</button>
        </div>
      </div>
    `}_buildTourCardHtml(){let e=this.tourStops[this.tourState.index];if(!e)return"";let t=this.tourState.index+1,i=this.tourStops.length;return`
      <div class="tour-card" role="region" aria-label="Grand Voyage Guided World Tour">
        <div class="pq-tour-header">
          ${this._renderFlagMarkup(e.iso2,"pq-tour-flag")}
          <div style="flex:1;min-width:0;">
            <div class="pq-tour-kicker">Grand Voyage \xB7 Stop ${t} of ${i} \xB7 ${ke(e.continent)}</div>
            <div class="pq-tour-title">${ke(e.name)}${e.capital?` \u2014 ${ke(e.capital)}`:""}</div>
          </div>
        </div>
        <div class="pq-tour-caption">${ke(e.wonder)}</div>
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
    `}_animateTourProgressBar(){if(!this.bannerRootEl||!this.tourState.active)return;let e=this.bannerRootEl.querySelector("#pq-tour-bar-fill");if(e){if(this.tourState.paused){let t=Math.max(0,Math.min(100,Math.round((1-this.tourState.remainingMs/Cn)*100)));e.style.transition="none",e.style.width=`${t}%`;return}e.style.transition="none",e.style.width="0%",requestAnimationFrame(()=>{e.isConnected&&(e.style.transition=`width ${this.tourState.remainingMs}ms linear`,e.style.width="100%")})}}_handleBannerClick(e){let t=e.target?.closest?.("[data-pq-banner]");if(!t)return;let i=t.dataset.pqBanner,n=this.activeQuest;if(i==="replay-music"&&n?.type==="mystery")this._playMelody(n.target);else if(i==="hear-greeting"&&n?.type==="mystery")this._speakGreeting(n.target),n.clueLevel<2&&(n.clueLevel=2,this._renderBanner());else if(i==="mystery-hint"&&n?.type==="mystery")n.clueLevel<4&&(n.clueLevel+=1,this._playQuestHint(),this._renderBanner());else if(i==="skip-mystery"&&n?.type==="mystery"){let s=Ze(n.target);this.state.mysteryStreak=0,this._saveState(),this.onToast?.(`Mystery Revealed: ${s}`,"Loading a fresh musical signal\u2026"),this.startMysteryQuest()}else if(i==="next-mystery")this.startMysteryQuest();else if(i==="open-target-dossier"&&n?.type==="mystery"){let s=n.targetIso2;this.stopQuest(),this.onSelectCountry?.(s,{openDossier:!0,fly:!0})}else if(i==="borderhop-hint"&&n?.type==="borderhop"){let s=n.chain[n.chain.length-1],r=this._findShortestLandPath(s,n.route.end);if(r&&r.length>=2){let o=r[1],l=this.byIso2.get(o);n.feedback=`Hint: Try crossing into ${Ze(l)} next!`,this._playQuestHint(),this._renderBanner()}}else if(i==="borderhop-undo"&&n?.type==="borderhop"){if(n.chain.length>1){n.chain.pop();let s=n.chain[n.chain.length-1];try{this.globeEngine?.setBorderHopPath?.(n.chain)}catch{}n.feedback=`Stepped back to ${Ze(this.byIso2.get(s))}.`,this._flyToCountry(s),this._renderBanner()}}else if(i==="borderhop-focus"&&n?.type==="borderhop"){let s=n.chain[n.chain.length-1];this._flyToCountry(s)}else if(i==="next-borderhop"&&n?.type==="borderhop"){let s=n.routeIdx>=0?(n.routeIdx+1)%Math.max(1,this.verifiedBorderRoutes.length):0;this.startBorderHopQuest(s)}else if(i==="random-borderhop"&&n?.type==="borderhop")this.startRandomBorderHopQuest();else if(i==="open-border-end-dossier"&&n?.type==="borderhop"){let s=n.route.end;this.stopQuest(),this.onSelectCountry?.(s,{openDossier:!0,fly:!0})}else if(i==="trail-fly-stop"&&n?.type==="trail"){let s=t.dataset.iso2;s&&this._flyToCountry(s)}else if(i==="open-quests")this.openQuests();else if(i==="stop-quest")this.stopQuest();else if(i==="tour-prev"&&this.tourState.active)this._visitTourStop(this.tourState.index-1);else if(i==="tour-next"&&this.tourState.active)this._visitTourStop(this.tourState.index+1);else if(i==="tour-pause"&&this.tourState.active)this._toggleTourPause();else if(i==="tour-explore"&&this.tourState.active){let s=this.tourStops[this.tourState.index];this.stopTour(),s&&(this.onSelectCountry?this.onSelectCountry(s.iso2,{openDossier:!0,fly:!0,source:"tour-breakaway"}):this._flyToCountry(s.country))}else i==="tour-exit"&&this.stopTour()}};function ky(a,e,t){return a<e?e:a>t?t:a}function Dy(a,e,t=0){if(!Number.isFinite(a)||!Number.isFinite(e)||a<=0||e<=0)return{ratio:1,smoothLog:Number.isFinite(t)?t:0};let i=ky(Math.log(a/e),-.24,.24),s=(Number.isFinite(t)?t:0)*.22+i*.78;return{ratio:Math.exp(s),smoothLog:s}}function qd(a){if(!a||typeof a!="object")return!1;let e=(a.tagName||"").toUpperCase();return!!(e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||a.isContentEditable)}var Ar=class{constructor(e,t={}){this.canvasEl=e,this.callbacks=t,this.pointers=new Map,this._wasPinching=!1,this._arcballActive=!1,this._prevPinchDist=0,this._smoothPinchLog=0,this._pinchGuardUntil=0,this._tapCandidate=null,this._lastTap=null,this._disposed=!1,this.canvasEl&&this.canvasEl.style&&(this.canvasEl.style.touchAction="none"),this._onPointerDown=this._handlePointerDown.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerUp=this._handlePointerUp.bind(this),this._onPointerCancel=this._handlePointerCancel.bind(this),this._onPointerLeave=this._handlePointerLeave.bind(this),this._onTouchPrevent=this._handleTouchPrevent.bind(this),this._onGesturePrevent=this._handleGesturePrevent.bind(this),this._onWheel=this._handleWheel.bind(this),this._onKeyDown=this._handleKeyDown.bind(this),this._bindEvents()}_bindEvents(){let e=this.canvasEl;e&&(e.addEventListener("pointerdown",this._onPointerDown),e.addEventListener("pointermove",this._onPointerMove),e.addEventListener("pointerup",this._onPointerUp),e.addEventListener("pointercancel",this._onPointerCancel),e.addEventListener("pointerleave",this._onPointerLeave),e.addEventListener("touchstart",this._onTouchPrevent,{passive:!1}),e.addEventListener("touchmove",this._onTouchPrevent,{passive:!1}),e.addEventListener("gesturestart",this._onGesturePrevent,{passive:!1}),e.addEventListener("gesturechange",this._onGesturePrevent,{passive:!1}),e.addEventListener("wheel",this._onWheel,{passive:!1}),window.addEventListener("keydown",this._onKeyDown))}_handleTouchPrevent(e){e.cancelable&&e.preventDefault()}_handleGesturePrevent(e){e.cancelable&&e.preventDefault()}_getTwoPointerMetrics(){let e=this.pointers.values(),t=e.next().value,i=e.next().value;if(!t||!i)return null;let n=Math.hypot(i.x-t.x,i.y-t.y),s=(t.x+i.x)*.5,r=(t.y+i.y)*.5;return{dist:n,midX:s,midY:r}}_handlePointerDown(e){if(this._disposed||e.pointerType==="mouse"&&e.button!==0)return;let t=performance.now();try{this.canvasEl.setPointerCapture(e.pointerId)}catch{}let i={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,pointerType:e.pointerType||"mouse",downTime:t,totalTravel:0,dragStarted:!1};if(this.pointers.set(e.pointerId,i),this.pointers.size>=2){this._arcballActive&&(this._arcballActive=!1,this.callbacks.onDragEnd?.()),this._wasPinching=!0,this._tapCandidate=null,this._smoothPinchLog=0;let n=this._getTwoPointerMetrics();this._prevPinchDist=n?n.dist:0;for(let s of this.pointers.values())s.dragStarted=!1;return}this.pointers.size===1&&t>=this._pinchGuardUntil?(this._tapCandidate={id:e.pointerId,startX:e.clientX,startY:e.clientY,pointerType:e.pointerType||"mouse",downTime:t,totalTravel:0},this._arcballActive=!0,this.callbacks.onDragStart?.(e.clientX,e.clientY)):this._tapCandidate=null}_handlePointerMove(e){if(this._disposed)return;if(e.pointerType==="mouse"&&e.buttons===0&&this.pointers.size===0){this.callbacks.onHover?.(e.clientX,e.clientY);return}let t=this.pointers.get(e.pointerId);if(!t)return;let i=e.clientX-t.x,n=e.clientY-t.y,s=Math.hypot(i,n);if(t.x=e.clientX,t.y=e.clientY,t.totalTravel+=s,this.pointers.size>=2){this._wasPinching=!0,this._tapCandidate=null;let o=this._getTwoPointerMetrics();if(o&&o.dist>1)if(this._prevPinchDist>1){let{ratio:l,smoothLog:c}=Dy(this._prevPinchDist,o.dist,this._smoothPinchLog);this._smoothPinchLog=c,this._prevPinchDist=o.dist,this.callbacks.onPinch?.(l,o.midX,o.midY)}else this._prevPinchDist=o.dist;return}let r=performance.now();if(this._tapCandidate&&this._tapCandidate.id===e.pointerId){this._tapCandidate.totalTravel+=s;let o=Math.hypot(e.clientX-this._tapCandidate.startX,e.clientY-this._tapCandidate.startY);(this._tapCandidate.totalTravel>=12||o>=12)&&(this._tapCandidate=null)}r<this._pinchGuardUntil||(t.dragStarted?(i!==0||n!==0)&&(this.callbacks.onDragMove?.(e.clientX,e.clientY,i,n),this.callbacks.onDrag?.(i,n)):t.totalTravel>=2.5&&(t.dragStarted=!0,this._arcballActive||(this._arcballActive=!0,this.callbacks.onDragStart?.(t.startX,t.startY)),this.callbacks.onDragMove?.(e.clientX,e.clientY,i,n),this.callbacks.onDrag?.(i,n)))}_finishPointer(e,t){if(this._disposed)return;let i=this.pointers.size,n=this.pointers.get(e.pointerId),s=this.pointers.delete(e.pointerId);try{this.canvasEl.hasPointerCapture?.(e.pointerId)&&this.canvasEl.releasePointerCapture(e.pointerId)}catch{}if(!s)return;let r=performance.now();if(i>=2||this._wasPinching){this._arcballActive&&(this._arcballActive=!1,this.callbacks.onDragEnd?.()),this._pinchGuardUntil=r+180,this._prevPinchDist=0,this._smoothPinchLog=0,this._tapCandidate=null;for(let l of this.pointers.values())l.startX=l.x,l.startY=l.y,l.totalTravel=0,l.dragStarted=!1;this.pointers.size===0&&(this._wasPinching=!1);return}this._arcballActive&&(this._arcballActive=!1,this.callbacks.onDragEnd?.());let o=this._tapCandidate;if(this._tapCandidate=null,!t&&o&&o.id===e.pointerId&&r>=this._pinchGuardUntil){let l=r-o.downTime,c=Math.hypot(e.clientX-o.startX,e.clientY-o.startY);if(o.totalTravel<12&&c<12&&l<320){let h=(e.pointerType||n?.pointerType||o.pointerType)==="touch",d=this._lastTap;d&&r-d.time<360&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<40?(this._lastTap=null,this.callbacks.onDoubleTap?.(e.clientX,e.clientY,{isTouch:h})):(this._lastTap={time:r,x:e.clientX,y:e.clientY},this.callbacks.onTap?.(e.clientX,e.clientY,{isTouch:h}))}}}_handlePointerUp(e){this._finishPointer(e,!1)}_handlePointerCancel(e){this._finishPointer(e,!0)}_handlePointerLeave(e){this._disposed||e.pointerType==="mouse"&&this.pointers.size===0&&this.callbacks.onHover?.(null,null)}_handleWheel(e){if(this._disposed)return;e.cancelable&&e.preventDefault();let t=e.deltaY;e.deltaMode===1?t*=18:e.deltaMode===2&&(t*=120),this.callbacks.onWheel?.(t,e.clientX,e.clientY)}_handleKeyDown(e){if(this._disposed||e.metaKey||e.ctrlKey||e.altKey||qd(e.target)||qd(document.activeElement))return;let t=e.key,i=null;if(t==="ArrowLeft"?i={type:"spin",dx:1,dy:0,key:t}:t==="ArrowRight"?i={type:"spin",dx:-1,dy:0,key:t}:t==="ArrowUp"?i={type:"spin",dx:0,dy:1,key:t}:t==="ArrowDown"?i={type:"spin",dx:0,dy:-1,key:t}:t==="+"||t==="="?i={type:"zoom",direction:"in",key:t}:t==="-"||t==="_"?i={type:"zoom",direction:"out",key:t}:t==="Escape"?i={type:"escape",key:t}:t>="1"&&t<="8"&&(i={type:"pad",index:Number(t)-1,key:t}),!i)return;this.callbacks.onKeyAction?.(i)!==!1&&(i.type==="spin"||i.type==="zoom")&&e.preventDefault()}dispose(){if(this._disposed)return;this._disposed=!0,this._arcballActive=!1,this.pointers.clear(),this._tapCandidate=null,this._lastTap=null;let e=this.canvasEl;e&&(e.removeEventListener("pointerdown",this._onPointerDown),e.removeEventListener("pointermove",this._onPointerMove),e.removeEventListener("pointerup",this._onPointerUp),e.removeEventListener("pointercancel",this._onPointerCancel),e.removeEventListener("pointerleave",this._onPointerLeave),e.removeEventListener("touchstart",this._onTouchPrevent),e.removeEventListener("touchmove",this._onTouchPrevent),e.removeEventListener("gesturestart",this._onGesturePrevent),e.removeEventListener("gesturechange",this._onGesturePrevent),e.removeEventListener("wheel",this._onWheel)),window.removeEventListener("keydown",this._onKeyDown)}};var wr=["daylight","realtime","night"],Ny=new Set(["explorer","navigator","scholar"]);function Fy(a){return Array.isArray(a)?a:a&&Array.isArray(a.countries)?a.countries:a&&typeof a=="object"?Object.values(a):[]}function Uy(a){return Array.isArray(a?.music?.instruments)&&a.music.instruments.length?a.music.instruments:Array.isArray(a?.instruments)&&a.instruments.length?a.instruments:[]}function cc(a,e){if(typeof e=="number"&&Number.isFinite(e))return Math.max(0,Math.floor(e));if(!e||typeof e!="string")return 0;let t=e.toLowerCase().trim(),i=Uy(a);for(let n=0;n<i.length;n++){let s=i[n];if(typeof s=="string"){let r=s.toLowerCase().replace(/[^a-z0-9]+/g,"_");if(s.toLowerCase()===t||r===t)return n}else if(s&&typeof s=="object"&&[s.id,s.voice,s.voiceType,s.key,s.name,s.name?String(s.name).toLowerCase().replace(/[^a-z0-9]+/g,"_"):""].filter(Boolean).some(o=>String(o).toLowerCase()===t))return n}return 0}function By(a){let e=0,t=-1,i=(n,s,r=0)=>{let o=Math.max(0,Math.min(7,Number(s)||0)),l=performance.now();if(o===t&&l-e<35)return;t=o,e=l,a.unlock();let c=cc(n,r);return a.playScalePad(n,o,c)};return{unlock:()=>a.unlock(),getContext:()=>a.getContext(),getMelodicBus:()=>a.getMelodicBus(),notifyExternalAudioActivity:(n,s)=>a.notifyExternalAudioActivity(n,s),getScaleNotes:n=>a.getScaleNotes(n),playNote:(n,s,r)=>(a.unlock(),a.playNote(n,s,r)),playScalePad:(n,s,r=0)=>i(n,s,r),playScaleNote:(n,s,r=0)=>i(n,s,r),playPadNote:(n,s,r=0)=>i(n,s,r),playTraditionalMelody:(n,s=void 0)=>{if(a.unlock(),typeof s=="string"||typeof s=="number")return a.playTraditionalMelody(n,{instrumentIndex:cc(n,s)});if(s&&typeof s=="object"){let r=s.instrumentIndex!=null?cc(n,s.instrumentIndex):0;return a.playTraditionalMelody(n,{...s,instrumentIndex:r})}return a.playTraditionalMelody(n)},stop:()=>a.stopMelody(),stopMelody:()=>a.stopMelody(),isPlaying:()=>!!a.getStatus?.().playingMelody,playSelectionChime:n=>(a.unlock(),a.playSelectionChime(n)),playStampSound:()=>(a.unlock(),a.playStampSound()),playQuestSuccess:()=>(a.unlock(),a.playQuestSuccess()),playQuestHint:()=>(a.unlock(),a.playQuestHint()),playRadioWhisper:n=>(a.unlock(),a.playRadioWhisper(n)),setMuted:n=>a.setMuted(n),isMuted:()=>a.isMuted(),isLoopEnabled:()=>typeof a.isLoopEnabled=="function"?!!a.isLoopEnabled():!0,setLoop:n=>typeof a.setLoop=="function"?a.setLoop(!!n):!!n,getPlaybackProgress:()=>typeof a.getPlaybackProgress=="function"?a.getPlaybackProgress():null,getTrackInfo:(n,s=null)=>typeof a.getTrackInfo=="function"?a.getTrackInfo(n,s):n?.musicTrack||null,getMusicTrack:n=>typeof a.getTrackInfo=="function"?a.getTrackInfo(n):typeof a.getMusicTrack=="function"?a.getMusicTrack(n):n?.musicTrack||null,getTrackForCountry:n=>typeof a.getTrackInfo=="function"?a.getTrackInfo(n):typeof a.getTrackForCountry=="function"?a.getTrackForCountry(n):n?.musicTrack||null,getInstrumentMeta:n=>typeof a.getInstrumentMeta=="function"?a.getInstrumentMeta(n):null,getCountryInstruments:n=>typeof a.getCountryInstruments=="function"?a.getCountryInstruments(n):null,setInstrument:n=>a.setInstrument?.(n),getAnalyserData:()=>a.getAnalyserData(),getFrequencyData:n=>{let s=a.getAnalyserData();if(n&&s&&n.length){let r=Math.min(n.length,s.length);for(let o=0;o<r;o++)n[o]=s[o];return n}return s},getStatus:()=>a.getStatus(),wasRecentlyTriggeredPad:n=>n===t&&performance.now()-e<45}}function Oy(){if(typeof navigator>"u"||!("serviceWorker"in navigator))return;let{protocol:a,hostname:e}=window.location;(a==="https:"||e==="localhost"||e==="127.0.0.1")&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}function zy(){let a=document.getElementById("atlas-loader");a&&(a.classList.add("is-hidden","hidden"),a.setAttribute("aria-hidden","true"))}function Hy(a){let e=document.getElementById("atlas-loader");if(!e)return;let t=e.querySelector(".loader-sub");t&&(t.textContent=`Unable to initialize atlas: ${a?.message||"Load error"}`)}async function hc(a){let e=await fetch(a);if(!e.ok)throw new Error(`Failed to fetch ${a} (${e.status})`);return e.json()}async function qs(a){try{let e=await fetch(a);return e.ok?await e.json():null}catch{return null}}function Xd(a){let e=new Map;if(!a||typeof a!="object")return e;let t=a.byIso2||a.countries||a.tracks||a.greetings||a;if(Array.isArray(t))for(let i of t){let n=String(i?.iso2||i?.code||"").toUpperCase();n&&e.set(n,i)}else if(t&&typeof t=="object")for(let[i,n]of Object.entries(t)){if(!n||typeof n!="object")continue;let s=String(n.iso2||i).toUpperCase();s.length===2&&e.set(s,n)}return e}async function Vy(){let a=document.getElementById("globe-container"),e=document.getElementById("label-canvas"),t=document.getElementById("atlas-hud"),i=document.getElementById("quest-banner-root"),n=document.getElementById("dossier-root"),s=document.getElementById("modal-root"),[r,o,l,c,h,d,u]=await Promise.all([hc("./data/countries.json"),hc("./data/world-geo.json"),hc("./data/flags.json"),qs("./data/audio-music.json"),qs("./assets/audio/music/manifest.json"),qs("./data/audio-greetings.json"),qs("./assets/audio/greetings/manifest.json")]),p=c||h||null,g=d||u||null,_=Xd(p),m=Xd(g),f=Fy(r),b=new Map;for(let N of f){if(!N)continue;let $=String(N.iso2||N.code||N.cca2||"").toUpperCase();if(!$)continue;let ae={...N,iso2:$};_.has($)&&(ae.musicTrack={...ae.musicTrack||{},..._.get($)}),m.has($)&&(ae.greetingAudio={...ae.greetingAudio||{},...m.get($)}),b.set($,ae)}let v=[...b.values()],y=!1,A=null,M=null,S="satellite",C="navigator",T="daylight",x=!1,R=!1,I=null,P=!1,F=new Map,G=0,D={iso2:null,admin1:null,landmarks:[],activeLandmarkIndex:-1,activeLandmark:null},q=new hr;if(p)try{q.loadManifests?.(p)}catch{}let z=By(q),ie=new ur(q);if(g)try{ie.setManifest?.(g)}catch{}let re=()=>{q.unlock()};document.addEventListener("pointerdown",re,{capture:!0,once:!0});let K=null,fe=null,Q=null,O=null,Y=null,ue=null;function se(){if(!Q)return;let N=Q.getSafeViewportRect();if(fe?.setSafeRect?.(N),!K)return;let{dxPx:$=0,dyPx:ae=0}=Q.getLayoutOffsets();if(window.innerWidth<=860&&O?.isLandmarkSpotlightOpen?.()){let ce=window.innerHeight,Te=O.getLandmarkSpotlightRect?.(),Se=Te&&Te.height>0?Te.bottom:210,Ie=Math.min(Math.max(210,Se+16),N.bottom-60),k=Math.max(Ie+40,N.bottom-26),le=Math.round((Ie+k)*.5),X=Math.round(ce*.5-le);ae=Math.max(0,Math.min(ae,X))}K.setViewportOffset($,ae)}async function ye(N){let $=String(N||"").trim().toUpperCase();if(!$)return null;if(F.has($))return F.get($);let ae=qs(`./data/admin1/${$}.json`).then(ce=>(F.set($,ce||null),ce||null));return F.set($,ae),ae}function we(){G+=1,D={iso2:null,admin1:null,landmarks:[],activeLandmarkIndex:-1,activeLandmark:null},O?.hideLandmarkSpotlight?.(),typeof K?.clearCountryDetail=="function"?K.clearCountryDetail():K?.setCountryDetail?.(null,null),typeof fe?.clearCountryDetail=="function"?fe.clearCountryDetail():fe?.setCountryDetail?.(null,null)}function Le(N,$=null,{fly:ae=!0,playChime:ce=!0}={}){let Te=$||(A?b.get(A):null);if(!Te)return null;let Se=Array.isArray(Te.landmarks)?Te.landmarks:[],Ie=-1,k=null;if(typeof N=="number"&&Number.isFinite(N))Ie=Math.floor(N),k=Se[Ie]||null;else if(N&&typeof N=="object"){let le=N.landmark||N;k=le,typeof N.index=="number"&&N.index>=0?Ie=N.index:Ie=Se.findIndex(X=>X===le||X?.name&&le?.name&&X.name===le.name),Ie<0&&(Ie=0)}return k?(D.activeLandmarkIndex=Ie,D.activeLandmark=k,ce&&(q.unlock(),q.playSelectionChime(Te)),Q?.setActiveLandmark?.(Ie),fe?.setSelectedLandmark?.(k),O?.showLandmarkSpotlight?.(k,Te,{index:Ie,total:Math.max(1,Se.length),onPrev:()=>{Se.length>1&&Le((Ie-1+Se.length)%Se.length,Te)},onNext:()=>{Se.length>1&&Le((Ie+1)%Se.length,Te)},onClose:()=>{D.activeLandmarkIndex=-1,D.activeLandmark=null,Q?.setActiveLandmark?.(-1),fe?.setSelectedLandmark?.(null),se()}}),se(),typeof K?.focusLandmark=="function"?K.focusLandmark(k,{fly:ae,notify:!1}):ae&&Number.isFinite(Number(k.lat))&&Number.isFinite(Number(k.lon??k.lng))&&K?.flyToLatLon?.(Number(k.lat),Number(k.lon??k.lng),13.8,{durationMs:750}),k):null}function Ye(N,$={}){return!Number.isInteger(N)||N<0?null:Le(N,$.country||null,$)}function Fe(N){if(!N)return;let $=N.iso2,ae=++G,ce=Array.isArray(N.landmarks)?N.landmarks:[],Te=F.get($),Se=Te&&typeof Te.then!="function"?Te:null;D={iso2:$,admin1:Se,landmarks:ce,activeLandmarkIndex:-1,activeLandmark:null},K?.setCountryDetail?.($,{admin1:Se,landmarks:ce}),fe?.setCountryDetail?.($,{admin1:Se,landmarks:ce}),Se&&Q?.setAdmin1Data?.($,Se),Se||ye($).then(Ie=>{ae!==G||A!==$||(D.admin1=Ie,K?.setCountryDetail?.($,{admin1:Ie,landmarks:ce}),fe?.setCountryDetail?.($,{admin1:Ie,landmarks:ce,selectedLandmark:D.activeLandmark}),Q?.setAdmin1Data?.($,Ie))}).catch(()=>{})}function je(){A=null,we(),K&&(K.setViewportOffset(0,0),K.clearSelection()),fe?.setSelected?.(null),Q&&fe?.setSafeRect?.(Q.getSafeViewportRect()),q.stopMelody(),ie.stop()}function B(){Q?.isOpen()&&Q.close(),je()}function qe(N,$={}){let{fly:ae=!0,openDossier:ce=!0,silent:Te=!1,recordStamp:Se=!0,source:Ie=null,landmarkIndex:k=-1}=$||{},le=String(N||"").trim().toUpperCase(),X=b.get(le);if(!X)return null;let ee=M&&M.iso2!==le?M:null,me=ee?Math.round(jl(ee.lat,ee.lon,X.lat,X.lon)):null;if(Se&&Y?.recordVisit(X),!Te&&Ie!=="tour"&&Ie!=="quest-win"&&(q.unlock(),q.playSelectionChime(X)),A=le,M=X,O?.updateHover(null,null,null),O?.hideLandmarkSpotlight?.(),ce){let ft=Y?Y.getVisitedSet().has(le):!1;Q?.open(X,{depthTier:C,prevCountry:ee,distanceKm:me,isVisited:ft}),se()}else Q?.isOpen()&&(Q.close(),K?.setViewportOffset(0,0),fe?.setSafeRect?.(Q.getSafeViewportRect()));let Ue=Number.isInteger(k)&&k>=0&&Array.isArray(X.landmarks)&&!!X.landmarks[k];return K?.selectCountry(le,{fly:ae&&!Ue,prevIso2:ee?ee.iso2:null}),fe?.setSelected?.(le),Fe(X),Ue&&Ye(k,{country:X,fly:ae,playChime:!1}),Y&&O?.setTourUI(Y.isTourActive()),X}function be(N){let $=String(N||"navigator").toLowerCase();return Ny.has($)&&(C=$,Y?.saveDepth($),O?.setDepthUI($),Q?.setDepthTier($),O?.isLandmarkSpotlightOpen?.()&&se()),C}function De(N){let $=String(N||"satellite").toLowerCase(),ae=sr[$]?$:"satellite";return S=ae,K?.setLens(ae),O?.setLensUI(ae),S}function Me(N){let $=String(N||"daylight").toLowerCase(),ae=$==="day"?"daylight":$==="live"||$==="terminator"?"realtime":wr.includes($)?$:"daylight";return T=ae,K?.setSunMode(ae),O?.setSunModeUI(ae),T}function Ke(){let N=wr.indexOf(T),$=wr[(N+1)%wr.length];return Me($)}function Ae(N){x=!!N;let $=Y?Y.getVisitedSet():new Set;return K?.setFogOfWar(x,$),O?.setFogUI(x),x}function L(N){return R=!!N,I=null,R&&q.unlock(),K?.setRadioSpinEnabled(R),O?.setRadioUI(R,null),R}function w(){return P=!P,q.setMuted(P),ie.setMuted(P),O?.setMuteUI(P),P}function W(N){q.unlock();let $=String(N||"").toLowerCase();$==="passport"?Y?.openPassport():$==="quests"&&Y?.openQuests()}function te(){Y?.closeModal()}function ne(N){q.unlock(),Q?.isOpen()&&B();let $=String(N||"mystery").toLowerCase();$==="borderhop"||$==="border-hop"?Y?.startBorderHopQuest():$==="trail"||$==="instrument-trail"?Y?.startTrailQuest():Y?.startMysteryQuest(),O?.setTourUI(!!Y?.isTourActive())}function J(){if(q.unlock(),!Y)return!1;!Y.isTourActive()&&Q?.isOpen()&&B(),Y.toggleTour();let N=Y.isTourActive();return O?.setTourUI(N),N}K=new nr(a,{countries:v,geoData:o,onHoverCountry:(N,$,ae)=>{O?.updateHover(N,$,ae),fe?.setHovered?.(N?N.iso2:null)},onSelectLandmark:(N,$)=>{let ae=$||(A?b.get(A):null);Le(N,ae)},onReticleCountry:N=>{if(!R)return;O?.setRadioUI(!0,N||null);let $=N?.iso2||null;$&&$!==I?(I=$,q.playRadioWhisper(N)):$||(I=null)}}),await K.init(),fe=new rr(e,K,v),Q=new br(n,{flagsMap:l,geoData:o,ethnoAudio:z,speechEngine:ie,countries:v,onSelectNeighbor:N=>{q.unlock(),qe(N,{fly:!0})},onSelectLandmark:(N,$)=>{let ae=A?b.get(A):null;Le(Number.isFinite($)?$:N,ae)},onClose:()=>{je()},onStampClick:()=>{W("passport")},onExpandedChange:()=>{se()}}),fe?.setSafeRect?.(Q.getSafeViewportRect()),O=new xr(t,{countries:v,flagsMap:l,lensConfigs:sr,onSelectCountry:(N,$={})=>{q.unlock(),qe(N,{fly:!0,landmarkIndex:Number.isInteger($?.landmarkIndex)?$.landmarkIndex:-1})},onSetLens:N=>De(N),onSetDepth:N=>be(N),onCycleSunMode:()=>Ke(),onToggleFog:()=>Ae(!x),onToggleRadioSpin:()=>L(!R),onOpenPassport:()=>W("passport"),onOpenQuests:()=>W("quests"),onToggleTour:()=>J(),onToggleMute:()=>w(),onZoomIn:()=>{q.unlock(),K.zoomBy(.78)},onZoomOut:()=>{q.unlock(),K.zoomBy(1.28)},onResetView:()=>{K.resetNorth()}}),Y=new Tr({modalRootEl:s,bannerRootEl:i,countries:v,flagsMap:l,globeEngine:K,ethnoAudio:z,speechEngine:ie,onSelectCountry:(N,$)=>{qe(N,$)},onPassportChange:({visitedSet:N,rank:$})=>{O?.updatePassportBadge(N?.size||0,v.length,$?.name),K?.updateVisitedSet(N),A&&Q?.isOpen()&&Q.setVisited(!!N?.has(A))},onToast:(N,$)=>{O?.showToast(N,$)}}),i&&i.addEventListener("click",()=>{queueMicrotask(()=>{O?.setTourUI(!!Y?.isTourActive())})});let xe=Y.getSavedDepth();be(xe||"navigator"),De("satellite"),Me("daylight"),Ae(!1),L(!1),O.setMuteUI(!1),O.setTourUI(!1);let de=Y.getVisitedSet(),ve=Y.getRank();O.updatePassportBadge(de.size,v.length,ve?.name),K.updateVisitedSet(de);let Xe=K.renderer?.domElement||a;ue=new Ar(Xe,{onDragStart:(N,$)=>{K.beginDrag?.(N,$)},onDragMove:(N,$,ae,ce)=>{typeof K.dragTo=="function"?K.dragTo(N,$):K.applyDragDelta(ae,ce)},onDragEnd:()=>{K.endDrag?.()},onPinch:N=>{K.applyPinchScale(N)},onWheel:N=>{K.applyWheelDelta(N)},onHover:(N,$)=>{K.hoverAtScreen(N,$)},onTap:(N,$,ae={})=>{let ce=!!ae?.isTouch;q.unlock();let Te=fe?.pickLandmarkLabelAtScreen?.(N,$,{isTouch:ce});if(Te){let X=Te.country||(A?b.get(A):null);Le(Te,X);return}let Se=K?.pickLandmarkAtScreen?.(N,$,{isTouch:ce});if(Se){let X=Se.country||(A?b.get(A):null);Le(Se,X);return}let Ie=K.pickAtScreen(N,$,{isTouch:ce});if(!Ie)return;let k=b.get(Ie);if(!k)return;let le=Y.handleCountryClick(k);O.setTourUI(Y.isTourActive()),le?.consumed||qe(Ie,{fly:!0})},onDoubleTap:(N,$,ae={})=>{let ce=!!ae?.isTouch;q.unlock();let Te=K.pickAtScreen(N,$,{isTouch:ce}),Se=K.getCameraState();if(Te&&b.has(Te)){let Ie=b.get(Te),k=Math.max(12.2,(Se.distance||22)*.68);K.flyToLatLon(Ie.lat,Ie.lon,k,{durationMs:620})}else K.zoomBy(.72)},onKeyAction:N=>{if(!N)return!1;if(N.type==="spin")return K.applyDragDelta(N.dx*36,N.dy*26),!0;if(N.type==="zoom")return K.zoomBy(N.direction==="in"?.84:1.19),!0;if(N.type==="escape")return Y.isModalOpen()?(Y.closeModal(),!0):O?.isLandmarkSpotlightOpen?.()?(O.hideLandmarkSpotlight(!0),!0):Q.isOpen()?(B(),!0):!1;if(N.type==="pad"&&Q.isOpen()&&A){let $=b.get(A);if(!$)return!1;let ae=n?.querySelector(`.scale-pad-btn[data-pad-index="${N.index}"]`);return ae&&(ae.classList.remove("is-pressed"),ae.offsetWidth,ae.classList.add("is-pressed"),setTimeout(()=>ae.classList.remove("is-pressed"),260)),z.wasRecentlyTriggeredPad(N.index)||z.playScaleNote($,N.index,Q._selectedInstrumentId),!0}return!1}});let oe=()=>{K.resize(),fe.resize(),se(),Q&&fe?.setSafeRect?.(Q.getSafeViewportRect())};window.addEventListener("resize",oe),window.addEventListener("orientationchange",()=>{setTimeout(oe,120)}),Oy(),y=!0,zy(),window.__ATLAS__={isReady:()=>y,getState:()=>{let N=Y?Y.getVisitedSet():new Set;return{ready:y,countryCount:v.length,selectedIso2:A,lens:S,depthTier:C,sunMode:T,fogOfWar:x,radioSpin:R,tourActive:!!Y?.isTourActive(),visitedCount:N.size,rank:Y?Y.getRank():null,camera:K?K.getCameraState():null,activeQuest:Y?Y.getActiveQuestState():null}},getCountry:N=>{let $=String(N||"").trim().toUpperCase();return b.get($)||null},selectCountry:(N,$)=>qe(N,$),closeDossier:()=>B(),getCountryDetailState:()=>({iso2:D.iso2,admin1Loaded:!!D.admin1,admin1Count:D.admin1?.count??D.admin1?.states?.length??0,admin1:D.admin1,landmarks:D.landmarks,landmarkCount:D.landmarks.length,activeLandmarkIndex:D.activeLandmarkIndex,activeLandmark:D.activeLandmark,spotlightOpen:!!O?.isLandmarkSpotlightOpen?.()}),selectLandmark:N=>Ye(N),closeLandmarkSpotlight:()=>{O?.hideLandmarkSpotlight?.(!0),se()},setLens:N=>De(N),setDepth:N=>be(N),setSunMode:N=>Me(N),setFogOfWar:N=>Ae(N),setRadioSpin:N=>L(N),openModal:N=>W(N),closeModal:()=>te(),startQuest:N=>ne(N),toggleTour:()=>J(),focusLatLonImmediate:(N,$,ae=22)=>K.focusLatLonImmediate(N,$,ae),projectLatLon:(N,$)=>K.projectLatLon(N,$),pickAtScreen:(N,$,ae)=>K.pickAtScreen(N,$,ae),getAudioStatus:()=>({ethno:q.getStatus(),speech:ie.getStatus()}),_dispose:()=>{ue?.dispose(),fe?.dispose(),K?.dispose()}}}Vy().catch(a=>{console.error("[Living World Atlas] Boot failed:",a),Hy(a)});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
