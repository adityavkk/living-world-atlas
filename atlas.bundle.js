var vd=0,Vl=1,bd=2;var Jc=1,xd=2,Ai=3,qi=0,kt=1,wt=2,Gi=0,Wn=1,$i=2,Gl=3,Wl=4,Sd=5,hn=100,Md=101,Td=102,wd=103,Ad=104,Ed=200,Cd=201,Rd=202,Ld=203,Vr=204,Gr=205,Id=206,Pd=207,kd=208,Nd=209,Dd=210,Ud=211,Fd=212,Bd=213,Od=214,Wr=0,qr=1,$r=2,Yn=3,Xr=4,Yr=5,Zr=6,jr=7,Qc=0,zd=1,Hd=2,Wi=0,Vd=1,Gd=2,Wd=3,al=4,qd=5,$d=6,Xd=7;var eh=300,Zn=301,jn=302,Kr=303,Jr=304,za=306,pn=1e3,li=1001,Qr=1002,Zt=1003,Yd=1004;var Hs=1005;var Ut=1006,dr=1007;var mi=1008;var Li=1009,th=1010,ih=1011,xs=1012,rl=1013,fn=1014,gi=1015,Rs=1016,ol=1017,ll=1018,Kn=1020,nh=35902,sh=1021,ah=1022,Yt=1023,rh=1024,oh=1025,qn=1026,Jn=1027,cl=1028,hl=1029,lh=1030,dl=1031;var ul=1033,fa=33776,ma=33777,ga=33778,_a=33779,eo=35840,to=35841,io=35842,no=35843,so=36196,ao=37492,ro=37496,oo=37808,lo=37809,co=37810,ho=37811,uo=37812,po=37813,fo=37814,mo=37815,go=37816,_o=37817,yo=37818,vo=37819,bo=37820,xo=37821,ya=36492,So=36494,Mo=36495,ch=36283,To=36284,wo=36285,Ao=36286;var va=2300,Eo=2301,ur=2302,ql=2400,$l=2401,Xl=2402;var Zd=3200,jd=3201;var Kd=0,Jd=1,oi="",Pt="srgb",ns="srgb-linear",Ha="linear",at="srgb";var Cn=7680;var Yl=519,Qd=512,eu=513,tu=514,hh=515,iu=516,nu=517,su=518,au=519,Zl=35044;var jl="300 es",Ci=2e3,ba=2001,Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pr=Math.PI/180,Co=180/Math.PI;function Ls(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function Gt(n,e,t){return Math.max(e,Math.min(t,n))}function ru(n,e){return(n%e+e)%e}function fr(n,e,t){return(1-t)*n+t*e}function hs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var nt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class n{constructor(e,t,i,s,a,r,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],b=s[1],y=s[4],v=s[7],A=s[2],w=s[5],M=s[8];return a[0]=r*_+o*b+l*A,a[3]=r*m+o*y+l*w,a[6]=r*f+o*v+l*M,a[1]=c*_+h*b+d*A,a[4]=c*m+h*y+d*w,a[7]=c*f+h*v+d*M,a[2]=u*_+p*b+g*A,a[5]=u*m+p*y+g*w,a[8]=u*f+p*v+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,u=o*l-h*a,p=c*a-r*l,g=t*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*r)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*a-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(r*t-i*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mr.makeScale(e,t)),this}rotate(e){return this.premultiply(mr.makeRotation(-e)),this}translate(e,t){return this.premultiply(mr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mr=new Be;function dh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ss(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ou(){let n=Ss("canvas");return n.style.display="block",n}var Kl={};function ys(n){n in Kl||(Kl[n]=!0,console.warn(n))}function lu(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function cu(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hu(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ye={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(n.r=Ri(n.r),n.g=Ri(n.g),n.b=Ri(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(n.r=$n(n.r),n.g=$n(n.g),n.b=$n(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===oi?Ha:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $n(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Jl=[.64,.33,.3,.6,.15,.06],Ql=[.2126,.7152,.0722],ec=[.3127,.329],tc=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[ns]:{primaries:Jl,whitePoint:ec,transfer:Ha,toXYZ:tc,fromXYZ:ic,luminanceCoefficients:Ql,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:Jl,whitePoint:ec,transfer:at,toXYZ:tc,fromXYZ:ic,luminanceCoefficients:Ql,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});var Rn,Ro=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rn===void 0&&(Rn=Ss("canvas")),Rn.width=e.width,Rn.height=e.height;let i=Rn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Rn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ri(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},du=0,xa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(gr(s[r].image)):a.push(gr(s[r]))}else a=gr(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function gr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ro.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uu=0,Bt=class n extends Xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=li,s=li,a=Ut,r=mi,o=Yt,l=Li,c=n.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Ls(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pn:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pn:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=eh;Bt.DEFAULT_ANISOTROPY=1;var mt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(p+1)/2,A=(f+1)/2,w=(h+u)/4,M=(d+_)/4,C=(g+m)/4;return y>v&&y>A?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=w/i,a=M/i):v>A?v<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(v),i=w/s,a=C/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=M/a,s=C/a),this.set(i,s,a,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lo=class extends Xi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Bt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Lo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sa=class extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=a[r+0],p=a[r+1],g=a[r+2],_=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==u||c!==p||h!==g){let m=1-o,f=l*u+c*p+h*g+d*_,b=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let A=Math.sqrt(y),w=Math.atan2(A,f*b);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A}let v=o*b;if(l=l*m+u*v,c=c*m+p*v,h=h*m+g*v,d=d*m+_*v,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=a[r],u=a[r+1],p=a[r+2],g=a[r+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(a/2),u=l(i/2),p=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*e._w+i*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*r+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),h=2*(o*t-a*s),d=2*(a*i-r*t);return this.x=t+l*c+r*d-o*h,this.y=i+l*h+o*c-a*d,this.z=s+l*d+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _r.copy(this).projectOnVector(e),this.sub(_r)}reflect(e){return this.sub(_r.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_r=new H,nc=new Yi,Pi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,si):si.fromBufferAttribute(a,r),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vs.copy(i.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),Gs.subVectors(this.max,ds),Ln.subVectors(e.a,ds),In.subVectors(e.b,ds),Pn.subVectors(e.c,ds),Fi.subVectors(In,Ln),Bi.subVectors(Pn,In),nn.subVectors(Ln,Pn);let t=[0,-Fi.z,Fi.y,0,-Bi.z,Bi.y,0,-nn.z,nn.y,Fi.z,0,-Fi.x,Bi.z,0,-Bi.x,nn.z,0,-nn.x,-Fi.y,Fi.x,0,-Bi.y,Bi.x,0,-nn.y,nn.x,0];return!yr(t,Ln,In,Pn,Gs)||(t=[1,0,0,0,1,0,0,0,1],!yr(t,Ln,In,Pn,Gs))?!1:(Ws.crossVectors(Fi,Bi),t=[Ws.x,Ws.y,Ws.z],yr(t,Ln,In,Pn,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},xi=[new H,new H,new H,new H,new H,new H,new H,new H],si=new H,Vs=new Pi,Ln=new H,In=new H,Pn=new H,Fi=new H,Bi=new H,nn=new H,ds=new H,Gs=new H,Ws=new H,sn=new H;function yr(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){sn.fromArray(n,a);let o=s.x*Math.abs(sn.x)+s.y*Math.abs(sn.y)+s.z*Math.abs(sn.z),l=e.dot(sn),c=t.dot(sn),h=i.dot(sn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pu=new Pi,us=new H,vr=new H,ci=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):pu.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);let t=us.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(us,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(vr)),this.expandByPoint(us.copy(e.center).sub(vr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Si=new H,br=new H,qs=new H,Oi=new H,xr=new H,$s=new H,Sr=new H,Qn=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){br.copy(e).add(t).multiplyScalar(.5),qs.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(br);let a=e.distanceTo(t)*.5,r=-this.direction.dot(qs),o=Oi.dot(this.direction),l=-Oi.dot(qs),c=Oi.lengthSq(),h=Math.abs(1-r*r),d,u,p,g;if(h>0)if(d=r*l-o,u=r*o-l,g=a*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,p=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(br).addScaledVector(qs,u),p}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,i,s,a){xr.subVectors(t,e),$s.subVectors(i,e),Sr.crossVectors(xr,$s);let r=this.direction.dot(Sr),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Oi.subVectors(this.origin,e);let l=o*this.direction.dot($s.crossVectors(Oi,$s));if(l<0)return null;let c=o*this.direction.dot(xr.cross(Oi));if(c<0||l+c>r)return null;let h=-o*Oi.dot(Sr);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class n{constructor(e,t,i,s,a,r,o,l,c,h,d,u,p,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,h,d,u,p,g,_,m)}set(e,t,i,s,a,r,o,l,c,h,d,u,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/kn.setFromMatrixColumn(e,0).length(),a=1/kn.setFromMatrixColumn(e,1).length(),r=1/kn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let u=r*h,p=r*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=r*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-r*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=r*h,t[9]=_-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let u=r*h,p=r*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,p=r*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=r*l,p=r*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=r*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fu,e,mu)}lookAt(e,t,i){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),zi.crossVectors(i,$t),zi.lengthSq()===0&&(Math.abs(i.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),zi.crossVectors(i,$t)),zi.normalize(),Xs.crossVectors($t,zi),s[0]=zi.x,s[4]=Xs.x,s[8]=$t.x,s[1]=zi.y,s[5]=Xs.y,s[9]=$t.y,s[2]=zi.z,s[6]=Xs.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],b=i[3],y=i[7],v=i[11],A=i[15],w=s[0],M=s[4],C=s[8],T=s[12],x=s[1],L=s[5],k=s[9],D=s[13],O=s[2],X=s[6],B=s[10],Y=s[14],G=s[3],te=s[7],ce=s[11],K=s[15];return a[0]=r*w+o*x+l*O+c*G,a[4]=r*M+o*L+l*X+c*te,a[8]=r*C+o*k+l*B+c*ce,a[12]=r*T+o*D+l*Y+c*K,a[1]=h*w+d*x+u*O+p*G,a[5]=h*M+d*L+u*X+p*te,a[9]=h*C+d*k+u*B+p*ce,a[13]=h*T+d*D+u*Y+p*K,a[2]=g*w+_*x+m*O+f*G,a[6]=g*M+_*L+m*X+f*te,a[10]=g*C+_*k+m*B+f*ce,a[14]=g*T+_*D+m*Y+f*K,a[3]=b*w+y*x+v*O+A*G,a[7]=b*M+y*L+v*X+A*te,a[11]=b*C+y*k+v*B+A*ce,a[15]=b*T+y*D+v*Y+A*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+a*l*d-s*c*d-a*o*u+i*c*u+s*o*p-i*l*p)+_*(+t*l*p-t*c*u+a*r*u-s*r*p+s*c*h-a*l*h)+m*(+t*c*d-t*o*p-a*r*d+i*r*p+a*o*h-i*c*h)+f*(-s*o*h-t*l*d+t*o*u+s*r*d-i*r*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],b=d*m*c-_*u*c+_*l*p-o*m*p-d*l*f+o*u*f,y=g*u*c-h*m*c-g*l*p+r*m*p+h*l*f-r*u*f,v=h*_*c-g*d*c+g*o*p-r*_*p-h*o*f+r*d*f,A=g*d*l-h*_*l-g*o*u+r*_*u+h*o*m-r*d*m,w=t*b+i*y+s*v+a*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/w;return e[0]=b*M,e[1]=(_*u*a-d*m*a-_*s*p+i*m*p+d*s*f-i*u*f)*M,e[2]=(o*m*a-_*l*a+_*s*c-i*m*c-o*s*f+i*l*f)*M,e[3]=(d*l*a-o*u*a-d*s*c+i*u*c+o*s*p-i*l*p)*M,e[4]=y*M,e[5]=(h*m*a-g*u*a+g*s*p-t*m*p-h*s*f+t*u*f)*M,e[6]=(g*l*a-r*m*a-g*s*c+t*m*c+r*s*f-t*l*f)*M,e[7]=(r*u*a-h*l*a+h*s*c-t*u*c-r*s*p+t*l*p)*M,e[8]=v*M,e[9]=(g*d*a-h*_*a-g*i*p+t*_*p+h*i*f-t*d*f)*M,e[10]=(r*_*a-g*o*a+g*i*c-t*_*c-r*i*f+t*o*f)*M,e[11]=(h*o*a-r*d*a-h*i*c+t*d*c+r*i*p-t*o*p)*M,e[12]=A*M,e[13]=(h*_*s-g*d*s+g*i*u-t*_*u-h*i*m+t*d*m)*M,e[14]=(g*o*s-r*_*s-g*i*l+t*_*l+r*i*m-t*o*m)*M,e[15]=(r*d*s-h*o*s+h*i*l-t*d*l-r*i*u+t*o*u)*M,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,d=o+o,u=a*c,p=a*h,g=a*d,_=r*h,m=r*d,f=o*d,b=l*c,y=l*h,v=l*d,A=i.x,w=i.y,M=i.z;return s[0]=(1-(_+f))*A,s[1]=(p+v)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(u+f))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+y)*M,s[9]=(m-b)*M,s[10]=(1-(u+_))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,a=kn.set(s[0],s[1],s[2]).length(),r=kn.set(s[4],s[5],s[6]).length(),o=kn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],ai.copy(this);let c=1/a,h=1/r,d=1/o;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=d,ai.elements[9]*=d,ai.elements[10]*=d,t.setFromRotationMatrix(ai),i.x=a,i.y=r,i.z=o,this}makePerspective(e,t,i,s,a,r,o=Ci){let l=this.elements,c=2*a/(t-e),h=2*a/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),p,g;if(o===Ci)p=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===ba)p=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Ci){let l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(r-a),u=(t+e)*c,p=(i+s)*h,g,_;if(o===Ci)g=(r+a)*d,_=-2*d;else if(o===ba)g=a*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},kn=new H,ai=new ht,fu=new H(0,0,0),mu=new H(1,1,1),zi=new H,Xs=new H,$t=new H,sc=new ht,ac=new Yi,hi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Gt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ac.setFromEuler(this),this.setFromQuaternion(ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gu=0,rc=new H,Nn=new Yi,Mi=new ht,Ys=new H,ps=new H,_u=new H,yu=new Yi,oc=new H(1,0,0),lc=new H(0,1,0),cc=new H(0,0,1),hc={type:"added"},vu={type:"removed"},Dn={type:"childadded",child:null},Mr={type:"childremoved",child:null},Ot=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new hi,i=new Yi,s=new H(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Be}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nn.setFromAxisAngle(e,t),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(e,t){return Nn.setFromAxisAngle(e,t),this.quaternion.premultiply(Nn),this}rotateX(e){return this.rotateOnAxis(oc,e)}rotateY(e){return this.rotateOnAxis(lc,e)}rotateZ(e){return this.rotateOnAxis(cc,e)}translateOnAxis(e,t){return rc.copy(e).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oc,e)}translateY(e){return this.translateOnAxis(lc,e)}translateZ(e){return this.translateOnAxis(cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ys.copy(e):Ys.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(ps,Ys,this.up):Mi.lookAt(Ys,ps,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Nn.setFromRotationMatrix(Mi),this.quaternion.premultiply(Nn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hc),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vu),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hc),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,_u),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,yu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ot.DEFAULT_UP=new H(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new H,Ti=new H,Tr=new H,wi=new H,Un=new H,Fn=new H,dc=new H,wr=new H,Ar=new H,Er=new H,Cr=new mt,Rr=new mt,Lr=new mt,dn=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){ri.subVectors(s,t),Ti.subVectors(i,t),Tr.subVectors(e,t);let r=ri.dot(ri),o=ri.dot(Ti),l=ri.dot(Tr),c=Ti.dot(Ti),h=Ti.dot(Tr),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(r*h-o*l)*u;return a.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,wi.x),l.addScaledVector(r,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Cr.setScalar(0),Rr.setScalar(0),Lr.setScalar(0),Cr.fromBufferAttribute(e,t),Rr.fromBufferAttribute(e,i),Lr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Cr,a.x),r.addScaledVector(Rr,a.y),r.addScaledVector(Lr,a.z),r}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),Ti.subVectors(e,t),ri.cross(Ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ri.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;Un.subVectors(s,i),Fn.subVectors(a,i),wr.subVectors(e,i);let l=Un.dot(wr),c=Fn.dot(wr);if(l<=0&&c<=0)return t.copy(i);Ar.subVectors(e,s);let h=Un.dot(Ar),d=Fn.dot(Ar);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(i).addScaledVector(Un,r);Er.subVectors(e,a);let p=Un.dot(Er),g=Fn.dot(Er);if(g>=0&&p<=g)return t.copy(a);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Fn,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return dc.subVectors(a,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(dc,o);let f=1/(m+_+u);return r=_*f,o=u*f,t.copy(i).addScaledVector(Un,r).addScaledVector(Fn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function Ir(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ye.workingColorSpace){if(e=ru(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Ir(r,a,e+1/3),this.g=Ir(r,a,e),this.b=Ir(r,a,e-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(e,t=Pt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let i=uh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Ye.fromWorkingColorSpace(It.copy(this),e),Math.round(Gt(It.r*255,0,255))*65536+Math.round(Gt(It.g*255,0,255))*256+Math.round(Gt(It.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(It.copy(this),t);let i=It.r,s=It.g,a=It.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Pt){Ye.fromWorkingColorSpace(It.copy(this),e);let t=It.r,i=It.g,s=It.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Zs);let i=fr(Hi.h,Zs.h,t),s=fr(Hi.s,Zs.s,t),a=fr(Hi.l,Zs.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new Oe;Oe.NAMES=uh;var bu=0,Zi=class extends Xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Ls(),this.name="",this.blending=Wn,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vr,this.blendDst=Gr,this.blendEquation=hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Yn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cn,this.stencilZFail=Cn,this.stencilZPass=Cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wn&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vr&&(i.blendSrc=this.blendSrc),this.blendDst!==Gr&&(i.blendDst=this.blendDst),this.blendEquation!==hn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},St=class extends Zi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var gt=new H,js=new nt,_t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zl,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)js.fromBufferAttribute(this,t),js.applyMatrix3(e),this.setXY(t,js.x,js.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=hs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array),a=Vt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zl&&(e.usage=this.usage),e}};var Ma=class extends _t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ta=class extends _t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends _t{constructor(e,t,i){super(new Float32Array(e),t,i)}},xu=0,Qt=new ht,Pr=new Ot,Bn=new H,Xt=new Pi,fs=new Pi,xt=new H,Mt=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dh(e)?Ta:Ma)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Be().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,i){return Qt.makeTranslation(e,t,i),this.applyMatrix4(Qt),this}scale(e,t,i){return Qt.makeScale(e,t,i),this.applyMatrix4(Qt),this}lookAt(e){return Pr.lookAt(e),Pr.updateMatrix(),this.applyMatrix4(Pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bn).negate(),this.translate(Bn.x,Bn.y,Bn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Xt.setFromBufferAttribute(a),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Xt.min,fs.min),Xt.expandByPoint(xt),xt.addVectors(Xt.max,fs.max),Xt.expandByPoint(xt)):(Xt.expandByPoint(fs.min),Xt.expandByPoint(fs.max))}Xt.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)xt.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(xt));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xt.fromBufferAttribute(o,c),l&&(Bn.fromBufferAttribute(e,c),xt.add(Bn)),s=Math.max(s,i.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new H,l[C]=new H;let c=new H,h=new H,d=new H,u=new nt,p=new nt,g=new nt,_=new H,m=new H;function f(C,T,x){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,x),u.fromBufferAttribute(a,C),p.fromBufferAttribute(a,T),g.fromBufferAttribute(a,x),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[C].add(_),o[T].add(_),o[x].add(_),l[C].add(m),l[T].add(m),l[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,T=b.length;C<T;++C){let x=b[C],L=x.start,k=x.count;for(let D=L,O=L+k;D<O;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new H,v=new H,A=new H,w=new H;function M(C){A.fromBufferAttribute(s,C),w.copy(A);let T=o[C];y.copy(T),y.sub(A.multiplyScalar(A.dot(T))).normalize(),v.crossVectors(w,T);let L=v.dot(l[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,T=b.length;C<T;++C){let x=b[C],L=x.start,k=x.count;for(let D=L,O=L+k;D<O;D+=3)M(e.getX(D+0)),M(e.getX(D+1)),M(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new H,a=new H,r=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new _t(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uc=new ht,an=new Qn,Ks=new ci,pc=new H,Js=new H,Qs=new H,ea=new H,kr=new H,ta=new H,fc=new H,ia=new H,Ke=class extends Ot{constructor(e=new Mt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){ta.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(kr.fromBufferAttribute(d,e),r?ta.addScaledVector(kr,h):ta.addScaledVector(kr.sub(t),h))}t.add(ta)}return t}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(a),an.copy(e.ray).recast(e.near),!(Ks.containsPoint(an.origin)===!1&&(an.intersectSphere(Ks,pc)===null||an.origin.distanceToSquared(pc)>(e.far-e.near)**2))&&(uc.copy(a).invert(),an.copy(e.ray).applyMatrix4(uc),!(i.boundingBox!==null&&an.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,an)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=r[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,A=y;v<A;v+=3){let w=o.getX(v),M=o.getX(v+1),C=o.getX(v+2);s=na(this,f,e,i,c,h,d,w,M,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let b=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=na(this,r,e,i,c,h,d,b,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=r[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,A=y;v<A;v+=3){let w=v,M=v+1,C=v+2;s=na(this,f,e,i,c,h,d,w,M,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let b=m,y=m+1,v=m+2;s=na(this,r,e,i,c,h,d,b,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Su(n,e,t,i,s,a,r,o){let l;if(e.side===kt?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===qi,o),l===null)return null;ia.copy(o),ia.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ia);return c<t.near||c>t.far?null:{distance:c,point:ia.clone(),object:n}}function na(n,e,t,i,s,a,r,o,l,c){n.getVertexPosition(o,Js),n.getVertexPosition(l,Qs),n.getVertexPosition(c,ea);let h=Su(n,e,t,i,Js,Qs,ea,fc);if(h){let d=new H;dn.getBarycoord(fc,Js,Qs,ea,d),s&&(h.uv=dn.getInterpolatedAttribute(s,o,l,c,d,new nt)),a&&(h.uv1=dn.getInterpolatedAttribute(a,o,l,c,d,new nt)),r&&(h.normal=dn.getInterpolatedAttribute(r,o,l,c,d,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};dn.getNormal(Js,Qs,ea,u.normal),h.face=u,h.barycoord=d}return h}var Ts=class n extends Mt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,r,a,0),g("z","y","x",1,-1,i,t,-e,r,a,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,a,4),g("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2));function g(_,m,f,b,y,v,A,w,M,C,T){let x=v/M,L=A/C,k=v/2,D=A/2,O=w/2,X=M+1,B=C+1,Y=0,G=0,te=new H;for(let ce=0;ce<B;ce++){let K=ce*L-D;for(let ve=0;ve<X;ve++){let se=ve*x-k;te[_]=se*b,te[m]=K*y,te[f]=O,c.push(te.x,te.y,te.z),te[_]=0,te[m]=0,te[f]=w>0?1:-1,h.push(te.x,te.y,te.z),d.push(ve/M),d.push(1-ce/C),Y+=1}}for(let ce=0;ce<C;ce++)for(let K=0;K<M;K++){let ve=u+K+X*ce,se=u+K+X*(ce+1),V=u+(K+1)+X*(ce+1),Z=u+(K+1)+X*ce;l.push(ve,se,Z),l.push(se,V,Z),G+=6}o.addGroup(p,G,T),p+=G,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function es(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Nt(n){let e={};for(let t=0;t<n.length;t++){let i=es(n[t]);for(let s in i)e[s]=i[s]}return e}function Mu(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ph(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Tu={clone:es,merge:Nt},wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends Zi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=Au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=Mu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},wa=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new H,mc=new nt,gc=new nt,Dt=class extends wa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,mc,gc),t.subVectors(gc,mc)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},On=-90,zn=1,Po=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(On,zn,e,t);s.layers=this.layers,this.add(s);let a=new Dt(On,zn,e,t);a.layers=this.layers,this.add(a);let r=new Dt(On,zn,e,t);r.layers=this.layers,this.add(r);let o=new Dt(On,zn,e,t);o.layers=this.layers,this.add(o);let l=new Dt(On,zn,e,t);l.layers=this.layers,this.add(l);let c=new Dt(On,zn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Aa=class extends Bt{constructor(e,t,i,s,a,r,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Zn,super(e,t,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ko=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Aa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ut}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ts(5,5,5),a=new At({name:"CubemapFromEquirect",uniforms:es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:Gi});a.uniforms.tEquirect.value=t;let r=new Ke(s,a),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=Ut),new Po(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},Nr=new H,Eu=new H,Cu=new Be,Ei=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Nr.subVectors(i,t).cross(Eu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Nr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cu.getNormalMatrix(e),s=this.coplanarPoint(Nr).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rn=new ci,sa=new H,Ea=class{constructor(e=new Ei,t=new Ei,i=new Ei,s=new Ei,a=new Ei,r=new Ei){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci){let i=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],b=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-a,u-c,m-p,v-f).normalize(),i[1].setComponents(l+a,u+c,m+p,v+f).normalize(),i[2].setComponents(l+r,u+h,m+g,v+b).normalize(),i[3].setComponents(l-r,u-h,m-g,v-b).normalize(),i[4].setComponents(l-o,u-d,m-_,v-y).normalize(),t===Ci)i[5].setComponents(l+o,u+d,m+_,v+y).normalize();else if(t===ba)i[5].setComponents(o,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rn)}intersectsSprite(e){return rn.center.set(0,0,0),rn.radius=.7071067811865476,rn.applyMatrix4(e.matrixWorld),this.intersectsSphere(rn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(sa.x=s.normal.x>0?e.max.x:e.min.x,sa.y=s.normal.y>0?e.max.y:e.min.y,sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fh(){let n=null,e=!1,t=null,i=null;function s(a,r){t(a,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Ru(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let _=d[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var ts=class n extends Mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let b=f*u-r;for(let y=0;y<c;y++){let v=y*d-a;g.push(v,-b,0),_.push(0,0,1),m.push(y/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let y=b+c*f,v=b+c*(f+1),A=b+1+c*(f+1),w=b+1+c*f;p.push(y,v,w),p.push(v,A,w)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Lu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iu=`#ifdef USE_ALPHAHASH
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
#endif`,Pu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Du=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uu=`#ifdef USE_AOMAP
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
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bu=`#ifdef USE_BATCHING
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
#endif`,Ou=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gu=`#ifdef USE_IRIDESCENCE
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
#endif`,Wu=`#ifdef USE_BUMPMAP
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qu=`#define PI 3.141592653589793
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tp=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xp=`uniform bool receiveShadow;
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
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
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
#endif`,Cp=`struct PhysicalMaterial {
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
}`,Rp=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mf=`float getShadowMask() {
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
}`,gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_f=`#ifdef USE_SKINNING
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
#endif`,yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vf=`#ifdef USE_SKINNING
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
#endif`,bf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tf=`#ifdef USE_TRANSMISSION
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
#endif`,wf=`#ifdef USE_TRANSMISSION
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
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,If=`uniform sampler2D t2D;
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Df=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uf=`#include <common>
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
}`,Ff=`#if DEPTH_PACKING == 3200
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
}`,Bf=`#define DISTANCE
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
}`,Of=`#define DISTANCE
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`uniform float scale;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Wf=`#include <common>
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
}`,qf=`uniform vec3 diffuse;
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
}`,$f=`#define LAMBERT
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
}`,Xf=`#define LAMBERT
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
}`,Yf=`#define MATCAP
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
}`,Zf=`#define MATCAP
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
}`,jf=`#define NORMAL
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
}`,Kf=`#define NORMAL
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
}`,Jf=`#define PHONG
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
}`,Qf=`#define PHONG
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
}`,tm=`#define STANDARD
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
}`,nm=`#define TOON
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
}`,sm=`uniform float size;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,lm=`uniform float rotation;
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
}`,cm=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Lu,alphahash_pars_fragment:Iu,alphamap_fragment:Pu,alphamap_pars_fragment:ku,alphatest_fragment:Nu,alphatest_pars_fragment:Du,aomap_fragment:Uu,aomap_pars_fragment:Fu,batching_pars_vertex:Bu,batching_vertex:Ou,begin_vertex:zu,beginnormal_vertex:Hu,bsdfs:Vu,iridescence_fragment:Gu,bumpmap_pars_fragment:Wu,clipping_planes_fragment:qu,clipping_planes_pars_fragment:$u,clipping_planes_pars_vertex:Xu,clipping_planes_vertex:Yu,color_fragment:Zu,color_pars_fragment:ju,color_pars_vertex:Ku,color_vertex:Ju,common:Qu,cube_uv_reflection_fragment:ep,defaultnormal_vertex:tp,displacementmap_pars_vertex:ip,displacementmap_vertex:np,emissivemap_fragment:sp,emissivemap_pars_fragment:ap,colorspace_fragment:rp,colorspace_pars_fragment:op,envmap_fragment:lp,envmap_common_pars_fragment:cp,envmap_pars_fragment:hp,envmap_pars_vertex:dp,envmap_physical_pars_fragment:Sp,envmap_vertex:up,fog_vertex:pp,fog_pars_vertex:fp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:yp,lights_lambert_fragment:vp,lights_lambert_pars_fragment:bp,lights_pars_begin:xp,lights_toon_fragment:Mp,lights_toon_pars_fragment:Tp,lights_phong_fragment:wp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Ep,lights_physical_pars_fragment:Cp,lights_fragment_begin:Rp,lights_fragment_maps:Lp,lights_fragment_end:Ip,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Dp,map_fragment:Up,map_pars_fragment:Fp,map_particle_fragment:Bp,map_particle_pars_fragment:Op,metalnessmap_fragment:zp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Vp,morphcolor_vertex:Gp,morphnormal_vertex:Wp,morphtarget_pars_vertex:qp,morphtarget_vertex:$p,normal_fragment_begin:Xp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:jp,normal_vertex:Kp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:ef,clearcoat_pars_fragment:tf,iridescence_pars_fragment:nf,opaque_fragment:sf,packing:af,premultiplied_alpha_fragment:rf,project_vertex:of,dithering_fragment:lf,dithering_pars_fragment:cf,roughnessmap_fragment:hf,roughnessmap_pars_fragment:df,shadowmap_pars_fragment:uf,shadowmap_pars_vertex:pf,shadowmap_vertex:ff,shadowmask_pars_fragment:mf,skinbase_vertex:gf,skinning_pars_vertex:_f,skinning_vertex:yf,skinnormal_vertex:vf,specularmap_fragment:bf,specularmap_pars_fragment:xf,tonemapping_fragment:Sf,tonemapping_pars_fragment:Mf,transmission_fragment:Tf,transmission_pars_fragment:wf,uv_pars_fragment:Af,uv_pars_vertex:Ef,uv_vertex:Cf,worldpos_vertex:Rf,background_vert:Lf,background_frag:If,backgroundCube_vert:Pf,backgroundCube_frag:kf,cube_vert:Nf,cube_frag:Df,depth_vert:Uf,depth_frag:Ff,distanceRGBA_vert:Bf,distanceRGBA_frag:Of,equirect_vert:zf,equirect_frag:Hf,linedashed_vert:Vf,linedashed_frag:Gf,meshbasic_vert:Wf,meshbasic_frag:qf,meshlambert_vert:$f,meshlambert_frag:Xf,meshmatcap_vert:Yf,meshmatcap_frag:Zf,meshnormal_vert:jf,meshnormal_frag:Kf,meshphong_vert:Jf,meshphong_frag:Qf,meshphysical_vert:em,meshphysical_frag:tm,meshtoon_vert:im,meshtoon_frag:nm,points_vert:sm,points_frag:am,shadow_vert:rm,shadow_frag:om,sprite_vert:lm,sprite_frag:cm},he={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},fi={basic:{uniforms:Nt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Nt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Nt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Nt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Nt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Nt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Nt([he.points,he.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Nt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Nt([he.common,he.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Nt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Nt([he.sprite,he.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Nt([he.common,he.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Nt([he.lights,he.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};fi.physical={uniforms:Nt([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var aa={r:0,b:0,g:0},on=new hi,hm=new ht;function dm(n,e,t,i,s,a,r){let o=new Oe(0),l=a===!0?0:1,c,h,d=null,u=0,p=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1,v=g(b);v===null?f(o,l):v&&v.isColor&&(f(v,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){let v=g(y);v&&(v.isCubeTexture||v.mapping===za)?(h===void 0&&(h=new Ke(new Ts(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:es(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),on.copy(y.backgroundRotation),on.x*=-1,on.y*=-1,on.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(on.y*=-1,on.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(on)),h.material.toneMapped=Ye.getTransfer(v.colorSpace)!==at,(d!==v||u!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ke(new ts(2,2),new At({name:"BackgroundMaterial",uniforms:es(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(v.colorSpace)!==at,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,y){b.getRGB(aa,ph(n)),i.buffers.color.setClear(aa.r,aa.g,aa.b,y,r)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:_,addToRenderList:m}}function um(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(x,L,k,D,O){let X=!1,B=d(D,k,L);a!==B&&(a=B,c(a.object)),X=p(x,D,k,O),X&&g(x,D,k,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,v(x,L,k,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function d(x,L,k){let D=k.wireframe===!0,O=i[x.id];O===void 0&&(O={},i[x.id]=O);let X=O[L.id];X===void 0&&(X={},O[L.id]=X);let B=X[D];return B===void 0&&(B=u(l()),X[D]=B),B}function u(x){let L=[],k=[],D=[];for(let O=0;O<t;O++)L[O]=0,k[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:D,object:x,attributes:{},index:null}}function p(x,L,k,D){let O=a.attributes,X=L.attributes,B=0,Y=k.getAttributes();for(let G in Y)if(Y[G].location>=0){let ce=O[G],K=X[G];if(K===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),ce===void 0||ce.attribute!==K||K&&ce.data!==K.data)return!0;B++}return a.attributesNum!==B||a.index!==D}function g(x,L,k,D){let O={},X=L.attributes,B=0,Y=k.getAttributes();for(let G in Y)if(Y[G].location>=0){let ce=X[G];ce===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(ce=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(ce=x.instanceColor));let K={};K.attribute=ce,ce&&ce.data&&(K.data=ce.data),O[G]=K,B++}a.attributes=O,a.attributesNum=B,a.index=D}function _(){let x=a.newAttributes;for(let L=0,k=x.length;L<k;L++)x[L]=0}function m(x){f(x,0)}function f(x,L){let k=a.newAttributes,D=a.enabledAttributes,O=a.attributeDivisors;k[x]=1,D[x]===0&&(n.enableVertexAttribArray(x),D[x]=1),O[x]!==L&&(n.vertexAttribDivisor(x,L),O[x]=L)}function b(){let x=a.newAttributes,L=a.enabledAttributes;for(let k=0,D=L.length;k<D;k++)L[k]!==x[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function y(x,L,k,D,O,X,B){B===!0?n.vertexAttribIPointer(x,L,k,O,X):n.vertexAttribPointer(x,L,k,D,O,X)}function v(x,L,k,D){_();let O=D.attributes,X=k.getAttributes(),B=L.defaultAttributeValues;for(let Y in X){let G=X[Y];if(G.location>=0){let te=O[Y];if(te===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(te=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(te=x.instanceColor)),te!==void 0){let ce=te.normalized,K=te.itemSize,ve=e.get(te);if(ve===void 0)continue;let se=ve.buffer,V=ve.type,Z=ve.bytesPerElement,de=V===n.INT||V===n.UNSIGNED_INT||te.gpuType===rl;if(te.isInterleavedBufferAttribute){let ae=te.data,ye=ae.stride,Le=te.offset;if(ae.isInstancedInterleavedBuffer){for(let Ie=0;Ie<G.locationSize;Ie++)f(G.location+Ie,ae.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ie=0;Ie<G.locationSize;Ie++)m(G.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Ie=0;Ie<G.locationSize;Ie++)y(G.location+Ie,K/G.locationSize,V,ce,ye*Z,(Le+K/G.locationSize*Ie)*Z,de)}else{if(te.isInstancedBufferAttribute){for(let ae=0;ae<G.locationSize;ae++)f(G.location+ae,te.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ae=0;ae<G.locationSize;ae++)m(G.location+ae);n.bindBuffer(n.ARRAY_BUFFER,se);for(let ae=0;ae<G.locationSize;ae++)y(G.location+ae,K/G.locationSize,V,ce,K*Z,K/G.locationSize*ae*Z,de)}}else if(B!==void 0){let ce=B[Y];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(G.location,ce);break;case 3:n.vertexAttrib3fv(G.location,ce);break;case 4:n.vertexAttrib4fv(G.location,ce);break;default:n.vertexAttrib1fv(G.location,ce)}}}}b()}function A(){C();for(let x in i){let L=i[x];for(let k in L){let D=L[k];for(let O in D)h(D[O].object),delete D[O];delete L[k]}delete i[x]}}function w(x){if(i[x.id]===void 0)return;let L=i[x.id];for(let k in L){let D=L[k];for(let O in D)h(D[O].object),delete D[O];delete L[k]}delete i[x.id]}function M(x){for(let L in i){let k=i[L];if(k[x.id]===void 0)continue;let D=k[x.id];for(let O in D)h(D[O].object),delete D[O];delete k[x.id]}}function C(){T(),r=!0,a!==s&&(a=s,c(a.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function pm(n,e,t){let i;function s(c){i=c}function a(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function r(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,i,1)}function l(c,h,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fm(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(M){return!(M!==Yt&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let C=M===Rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Li&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==gi&&!C)}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:w}}function mm(n){let e=this,t=null,i=0,s=!1,a=!1,r=new Ei,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||a&&!m)a?h(null):c();else{let b=a?0:i,y=b*4,v=f.clippingState||null;l.value=v,v=h(g,u,y,p);for(let A=0;A!==y;++A)v[A]=t[A];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,v=p;y!==_;++y,v+=4)r.copy(d[y]).applyMatrix4(b,o),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function gm(n){let e=new WeakMap;function t(r,o){return o===Kr?r.mapping=Zn:o===Jr&&(r.mapping=jn),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===Kr||o===Jr)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new ko(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var No=class extends wa{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gn=4,_c=[.125,.215,.35,.446,.526,.582],un=20,Dr=new No,yc=new Oe,Ur=null,Fr=0,Br=0,Or=!1,cn=(1+Math.sqrt(5))/2,Hn=1/cn,vc=[new H(-cn,Hn,0),new H(cn,Hn,0),new H(-Hn,0,cn),new H(Hn,0,cn),new H(0,cn,-Hn),new H(0,cn,Hn),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Ca=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ur=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Br=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ur,Fr,Br),this._renderer.xr.enabled=Or,e.scissorTest=!1,ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zn||e.mapping===jn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ur=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Br=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Rs,format:Yt,colorSpace:ns,depthBuffer:!1},s=bc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bc(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_m(a)),this._blurMaterial=ym(a,e,t)}return s}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Dr)}_sceneToCubeUV(e,t,i,s){let o=new Dt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(yc),h.toneMapping=Wi,h.autoClear=!1;let p=new St({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),g=new Ke(new Ts,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(yc),_=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):b===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let y=this._cubeSize;ra(s,b*y,f>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Zn||e.mapping===jn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xc());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new Ke(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;ra(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Dr)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=vc[(s-a-1)%vc.length];this._blur(e,a-1,a,r,o)}t.autoClear=i}_blur(e,t,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",a),this._halfBlur(r,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ke(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*un-1),_=a/g,m=isFinite(a)?1+Math.floor(h*_):un;m>un&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${un}`);let f=[],b=0;for(let M=0;M<un;++M){let C=M/_,T=Math.exp(-C*C/2);f.push(T),M===0?b+=T:M<m&&(b+=2*T)}for(let M=0;M<f.length;M++)f[M]=f[M]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;let v=this._sizeLods[s],A=3*v*(s>y-Gn?s-y+Gn:0),w=4*(this._cubeSize-v);ra(t,A,w,3*v,2*v),l.setRenderTarget(t),l.render(d,Dr)}};function _m(n){let e=[],t=[],i=[],s=n,a=n-Gn+1+_c.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);t.push(o);let l=1/o;r>n-Gn?l=_c[r-n+Gn-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,f=1,b=new Float32Array(_*g*p),y=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let w=0;w<p;w++){let M=w%3*2/3-1,C=w>2?0:-1,T=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];b.set(T,_*g*w),y.set(u,m*g*w);let x=[w,w,w,w,w,w];v.set(x,f*g*w)}let A=new Mt;A.setAttribute("position",new _t(b,_)),A.setAttribute("uv",new _t(y,m)),A.setAttribute("faceIndex",new _t(v,f)),e.push(A),s>Gn&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function bc(n,e,t){let i=new Ii(n,e,t);return i.texture.mapping=za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ra(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ym(n,e,t){let i=new Float32Array(un),s=new H(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:un,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function xc(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Sc(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function pl(){return`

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
	`}function vm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Kr||l===Jr,h=l===Zn||l===jn;if(c||h){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Ca(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ca(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function bm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function xm(n,e,t,i){let s={},a=new WeakMap;function r(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let _=u.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}u.removeEventListener("dispose",r),delete s[u.id];let p=a.get(u);p&&(e.remove(p),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],n.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,g=d.attributes.position,_=0;if(p!==null){let b=p.array;_=p.version;for(let y=0,v=b.length;y<v;y+=3){let A=b[y+0],w=b[y+1],M=b[y+2];u.push(A,w,w,M,M,A)}}else if(g!==void 0){let b=g.array;_=g.version;for(let y=0,v=b.length/3-1;y<v;y+=3){let A=y+0,w=y+1,M=y+2;u.push(A,w,w,M,M,A)}}else return;let m=new(dh(u)?Ta:Ma)(u,1);m.version=_;let f=a.get(d);f&&e.remove(f),a.set(d,m)}function h(d){let u=a.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Sm(n,e,t){let i;function s(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,p){n.drawElements(i,p,a,u*r),t.update(p,i,1)}function c(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,a,u*r,g),t.update(p,i,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(u,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,u,0,_,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*_[b];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Mm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Tm(n,e,t){let i=new WeakMap,s=new mt;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let T=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let v=o.attributes.position.count*y,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*A*4*d),M=new Sa(w,v,A,d);M.type=gi,M.needsUpdate=!0;let C=y*4;for(let x=0;x<d;x++){let L=m[x],k=f[x],D=b[x],O=v*A*4*x;for(let X=0;X<L.count;X++){let B=X*C;p===!0&&(s.fromBufferAttribute(L,X),w[O+B+0]=s.x,w[O+B+1]=s.y,w[O+B+2]=s.z,w[O+B+3]=0),g===!0&&(s.fromBufferAttribute(k,X),w[O+B+4]=s.x,w[O+B+5]=s.y,w[O+B+6]=s.z,w[O+B+7]=0),_===!0&&(s.fromBufferAttribute(D,X),w[O+B+8]=s.x,w[O+B+9]=s.y,w[O+B+10]=s.z,w[O+B+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:M,size:new nt(v,A)},i.set(o,u),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function wm(n,e,t,i){let s=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}var Ra=class extends Bt{constructor(e,t,i,s,a,r,o,l,c,h=qn){if(h!==qn&&h!==Jn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qn&&(i=fn),i===void 0&&h===Jn&&(i=Kn),super(null,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Zt,this.minFilter=l!==void 0?l:Zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mh=new Bt,Mc=new Ra(1,1),gh=new Sa,_h=new Io,yh=new Aa,Tc=[],wc=[],Ac=new Float32Array(16),Ec=new Float32Array(9),Cc=new Float32Array(4);function ss(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=Tc[s];if(a===void 0&&(a=new Float32Array(s),Tc[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Va(n,e){let t=wc[e];t===void 0&&(t=new Int32Array(e),wc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Am(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Em(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2fv(this.addr,e),bt(t,e)}}function Cm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;n.uniform3fv(this.addr,e),bt(t,e)}}function Rm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4fv(this.addr,e),bt(t,e)}}function Lm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,i))return;Cc.set(i),n.uniformMatrix2fv(this.addr,!1,Cc),bt(t,i)}}function Im(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,i))return;Ec.set(i),n.uniformMatrix3fv(this.addr,!1,Ec),bt(t,i)}}function Pm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,i))return;Ac.set(i),n.uniformMatrix4fv(this.addr,!1,Ac),bt(t,i)}}function km(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Nm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2iv(this.addr,e),bt(t,e)}}function Dm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;n.uniform3iv(this.addr,e),bt(t,e)}}function Um(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4iv(this.addr,e),bt(t,e)}}function Fm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Bm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2uiv(this.addr,e),bt(t,e)}}function Om(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;n.uniform3uiv(this.addr,e),bt(t,e)}}function zm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4uiv(this.addr,e),bt(t,e)}}function Hm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Mc.compareFunction=hh,a=Mc):a=mh,t.setTexture2D(e||a,s)}function Vm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_h,s)}function Gm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||yh,s)}function Wm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gh,s)}function qm(n){switch(n){case 5126:return Am;case 35664:return Em;case 35665:return Cm;case 35666:return Rm;case 35674:return Lm;case 35675:return Im;case 35676:return Pm;case 5124:case 35670:return km;case 35667:case 35671:return Nm;case 35668:case 35672:return Dm;case 35669:case 35673:return Um;case 5125:return Fm;case 36294:return Bm;case 36295:return Om;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Wm}}function $m(n,e){n.uniform1fv(this.addr,e)}function Xm(n,e){let t=ss(e,this.size,2);n.uniform2fv(this.addr,t)}function Ym(n,e){let t=ss(e,this.size,3);n.uniform3fv(this.addr,t)}function Zm(n,e){let t=ss(e,this.size,4);n.uniform4fv(this.addr,t)}function jm(n,e){let t=ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Km(n,e){let t=ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Jm(n,e){let t=ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Qm(n,e){n.uniform1iv(this.addr,e)}function eg(n,e){n.uniform2iv(this.addr,e)}function tg(n,e){n.uniform3iv(this.addr,e)}function ig(n,e){n.uniform4iv(this.addr,e)}function ng(n,e){n.uniform1uiv(this.addr,e)}function sg(n,e){n.uniform2uiv(this.addr,e)}function ag(n,e){n.uniform3uiv(this.addr,e)}function rg(n,e){n.uniform4uiv(this.addr,e)}function og(n,e,t){let i=this.cache,s=e.length,a=Va(t,s);vt(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||mh,a[r])}function lg(n,e,t){let i=this.cache,s=e.length,a=Va(t,s);vt(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||_h,a[r])}function cg(n,e,t){let i=this.cache,s=e.length,a=Va(t,s);vt(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||yh,a[r])}function hg(n,e,t){let i=this.cache,s=e.length,a=Va(t,s);vt(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||gh,a[r])}function dg(n){switch(n){case 5126:return $m;case 35664:return Xm;case 35665:return Ym;case 35666:return Zm;case 35674:return jm;case 35675:return Km;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ig;case 5125:return ng;case 36294:return sg;case 36295:return ag;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}var Do=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qm(t.type)}},Uo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dg(t.type)}},Fo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},zr=/(\w+)(\])?(\[|\.)?/g;function Rc(n,e){n.seq.push(e),n.map[e.id]=e}function ug(n,e,t){let i=n.name,s=i.length;for(zr.lastIndex=0;;){let a=zr.exec(i),r=zr.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Rc(t,c===void 0?new Do(o,n,e):new Uo(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Fo(o),Rc(t,d)),t=d}}}var Xn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);ug(a,r,this)}}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function Lc(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var pg=37297,fg=0;function mg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var Ic=new Be;function gg(n){Ye._getMatrix(Ic,Ye.workingColorSpace,n);let e=`mat3( ${Ic.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(n)){case Ha:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pc(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+mg(n.getShaderSource(e),r)}else return s}function _g(n,e){let t=gg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yg(n,e){let t;switch(e){case Vd:t="Linear";break;case Gd:t="Reinhard";break;case Wd:t="Cineon";break;case al:t="ACESFilmic";break;case $d:t="AgX";break;case Xd:t="Neutral";break;case qd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oa=new H;function vg(){Ye.getLuminanceCoefficients(oa);let n=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function xg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function vs(n){return n!==""}function kc(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bo(n){return n.replace(Mg,wg)}var Tg=new Map;function wg(n,e){let t=ze[e];if(t===void 0){let i=Tg.get(e);if(i!==void 0)t=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bo(t)}var Ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(n){return n.replace(Ag,Eg)}function Eg(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Uc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Cg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Rg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zn:case jn:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case jn:e="ENVMAP_MODE_REFRACTION";break}return e}function Ig(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qc:e="ENVMAP_BLENDING_MULTIPLY";break;case zd:e="ENVMAP_BLENDING_MIX";break;case Hd:e="ENVMAP_BLENDING_ADD";break}return e}function Pg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function kg(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Cg(t),c=Rg(t),h=Lg(t),d=Ig(t),u=Pg(t),p=bg(t),g=xg(a),_=s.createProgram(),m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),f.length>0&&(f+=`
`)):(m=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),f=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?ze.tonemapping_pars_fragment:"",t.toneMapping!==Wi?yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,_g("linearToOutputTexel",t.outputColorSpace),vg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),r=Bo(r),r=kc(r,t),r=Nc(r,t),o=Bo(o),o=kc(o,t),o=Nc(o,t),r=Dc(r),o=Dc(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=b+m+r,v=b+f+o,A=Lc(s,s.VERTEX_SHADER,y),w=Lc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(L){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(w).trim(),X=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,w);else{let Y=Pc(s,A,"vertex"),G=Pc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+Y+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(D===""||O==="")&&(B=!1);B&&(L.diagnostics={runnable:X,programLog:k,vertexShader:{log:D,prefix:m},fragmentShader:{log:O,prefix:f}})}s.deleteShader(A),s.deleteShader(w),C=new Xn(s,_),T=Sg(s,_)}let C;this.getUniforms=function(){return C===void 0&&M(this),C};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,pg)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}var Ng=0,Oo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zo(e),t.set(e,i)),i}},zo=class{constructor(e){this.id=Ng++,this.code=e,this.usedTimes=0}};function Dg(n,e,t,i,s,a,r){let o=new Ms,l=new Oo,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,x,L,k,D){let O=k.fog,X=D.geometry,B=T.isMeshStandardMaterial?k.environment:null,Y=(T.isMeshStandardMaterial?t:e).get(T.envMap||B),G=Y&&Y.mapping===za?Y.image.height:null,te=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,K=ce!==void 0?ce.length:0,ve=0;X.morphAttributes.position!==void 0&&(ve=1),X.morphAttributes.normal!==void 0&&(ve=2),X.morphAttributes.color!==void 0&&(ve=3);let se,V,Z,de;if(te){let it=fi[te];se=it.vertexShader,V=it.fragmentShader}else se=T.vertexShader,V=T.fragmentShader,l.update(T),Z=l.getVertexShaderID(T),de=l.getFragmentShaderID(T);let ae=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Le=D.isInstancedMesh===!0,Ie=D.isBatchedMesh===!0,Je=!!T.map,De=!!T.matcap,Ge=!!Y,N=!!T.aoMap,Xe=!!T.lightMap,xe=!!T.bumpMap,ke=!!T.normalMap,Me=!!T.displacementMap,je=!!T.emissiveMap,Ee=!!T.metalnessMap,R=!!T.roughnessMap,S=T.anisotropy>0,W=T.clearcoat>0,Q=T.dispersion>0,ie=T.iridescence>0,J=T.sheen>0,Se=T.transmission>0,ue=S&&!!T.anisotropyMap,_e=W&&!!T.clearcoatMap,We=W&&!!T.clearcoatNormalMap,I=W&&!!T.clearcoatRoughnessMap,z=ie&&!!T.iridescenceMap,ne=ie&&!!T.iridescenceThicknessMap,fe=J&&!!T.sheenColorMap,re=J&&!!T.sheenRoughnessMap,be=!!T.specularMap,Re=!!T.specularColorMap,He=!!T.specularIntensityMap,P=Se&&!!T.transmissionMap,oe=Se&&!!T.thicknessMap,j=!!T.gradientMap,ee=!!T.alphaMap,me=T.alphaTest>0,pe=!!T.alphaHash,Ue=!!T.extensions,ft=Wi;T.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ft=n.toneMapping);let Rt={shaderID:te,shaderType:T.type,shaderName:T.name,vertexShader:se,fragmentShader:V,defines:T.defines,customVertexShaderID:Z,customFragmentShaderID:de,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&D._colorsTexture!==null,instancing:Le,instancingColor:Le&&D.instanceColor!==null,instancingMorph:Le&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ns,alphaToCoverage:!!T.alphaToCoverage,map:Je,matcap:De,envMap:Ge,envMapMode:Ge&&Y.mapping,envMapCubeUVHeight:G,aoMap:N,lightMap:Xe,bumpMap:xe,normalMap:ke,displacementMap:u&&Me,emissiveMap:je,normalMapObjectSpace:ke&&T.normalMapType===Jd,normalMapTangentSpace:ke&&T.normalMapType===Kd,metalnessMap:Ee,roughnessMap:R,anisotropy:S,anisotropyMap:ue,clearcoat:W,clearcoatMap:_e,clearcoatNormalMap:We,clearcoatRoughnessMap:I,dispersion:Q,iridescence:ie,iridescenceMap:z,iridescenceThicknessMap:ne,sheen:J,sheenColorMap:fe,sheenRoughnessMap:re,specularMap:be,specularColorMap:Re,specularIntensityMap:He,transmission:Se,transmissionMap:P,thicknessMap:oe,gradientMap:j,opaque:T.transparent===!1&&T.blending===Wn&&T.alphaToCoverage===!1,alphaMap:ee,alphaTest:me,alphaHash:pe,combine:T.combine,mapUv:Je&&_(T.map.channel),aoMapUv:N&&_(T.aoMap.channel),lightMapUv:Xe&&_(T.lightMap.channel),bumpMapUv:xe&&_(T.bumpMap.channel),normalMapUv:ke&&_(T.normalMap.channel),displacementMapUv:Me&&_(T.displacementMap.channel),emissiveMapUv:je&&_(T.emissiveMap.channel),metalnessMapUv:Ee&&_(T.metalnessMap.channel),roughnessMapUv:R&&_(T.roughnessMap.channel),anisotropyMapUv:ue&&_(T.anisotropyMap.channel),clearcoatMapUv:_e&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:We&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:re&&_(T.sheenRoughnessMap.channel),specularMapUv:be&&_(T.specularMap.channel),specularColorMapUv:Re&&_(T.specularColorMap.channel),specularIntensityMapUv:He&&_(T.specularIntensityMap.channel),transmissionMapUv:P&&_(T.transmissionMap.channel),thicknessMapUv:oe&&_(T.thicknessMap.channel),alphaMapUv:ee&&_(T.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ke||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!X.attributes.uv&&(Je||ee),fog:!!O,useFog:T.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ye,skinning:D.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ve,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Je&&T.map.isVideoTexture===!0&&Ye.getTransfer(T.map.colorSpace)===at,decodeVideoTextureEmissive:je&&T.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(T.emissiveMap.colorSpace)===at,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===wt,flipSided:T.side===kt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ue&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&T.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function f(T){let x=[];if(T.shaderID?x.push(T.shaderID):(x.push(T.customVertexShaderID),x.push(T.customFragmentShaderID)),T.defines!==void 0)for(let L in T.defines)x.push(L),x.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(b(x,T),y(x,T),x.push(n.outputColorSpace)),x.push(T.customProgramCacheKey),x.join()}function b(T,x){T.push(x.precision),T.push(x.outputColorSpace),T.push(x.envMapMode),T.push(x.envMapCubeUVHeight),T.push(x.mapUv),T.push(x.alphaMapUv),T.push(x.lightMapUv),T.push(x.aoMapUv),T.push(x.bumpMapUv),T.push(x.normalMapUv),T.push(x.displacementMapUv),T.push(x.emissiveMapUv),T.push(x.metalnessMapUv),T.push(x.roughnessMapUv),T.push(x.anisotropyMapUv),T.push(x.clearcoatMapUv),T.push(x.clearcoatNormalMapUv),T.push(x.clearcoatRoughnessMapUv),T.push(x.iridescenceMapUv),T.push(x.iridescenceThicknessMapUv),T.push(x.sheenColorMapUv),T.push(x.sheenRoughnessMapUv),T.push(x.specularMapUv),T.push(x.specularColorMapUv),T.push(x.specularIntensityMapUv),T.push(x.transmissionMapUv),T.push(x.thicknessMapUv),T.push(x.combine),T.push(x.fogExp2),T.push(x.sizeAttenuation),T.push(x.morphTargetsCount),T.push(x.morphAttributeCount),T.push(x.numDirLights),T.push(x.numPointLights),T.push(x.numSpotLights),T.push(x.numSpotLightMaps),T.push(x.numHemiLights),T.push(x.numRectAreaLights),T.push(x.numDirLightShadows),T.push(x.numPointLightShadows),T.push(x.numSpotLightShadows),T.push(x.numSpotLightShadowsWithMaps),T.push(x.numLightProbes),T.push(x.shadowMapType),T.push(x.toneMapping),T.push(x.numClippingPlanes),T.push(x.numClipIntersection),T.push(x.depthPacking)}function y(T,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),T.push(o.mask)}function v(T){let x=g[T.type],L;if(x){let k=fi[x];L=Tu.clone(k.uniforms)}else L=T.uniforms;return L}function A(T,x){let L;for(let k=0,D=h.length;k<D;k++){let O=h[k];if(O.cacheKey===x){L=O,++L.usedTimes;break}}return L===void 0&&(L=new kg(n,x,T,a),h.push(L)),L}function w(T){if(--T.usedTimes===0){let x=h.indexOf(T);h[x]=h[h.length-1],h.pop(),T.destroy()}}function M(T){l.remove(T)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:M,programs:h,dispose:C}}function Ug(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function Fg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Fc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bc(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(d,u,p,g,_,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),e++,f}function o(d,u,p,g,_,m){let f=r(d,u,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,u,p,g,_,m){let f=r(d,u,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||Fg),i.length>1&&i.sort(u||Fc),s.length>1&&s.sort(u||Fc)}function h(){for(let d=e,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function Bg(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new Bc,n.set(i,[r])):s>=a.length?(r=new Bc,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Og(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Oe};break;case"SpotLight":t={position:new H,direction:new H,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function zg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Hg=0;function Vg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gg(n){let e=new Og,t=zg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,a=new ht,r=new ht;function o(c){let h=0,d=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,b=0,y=0,v=0,A=0,w=0,M=0;c.sort(Vg);for(let T=0,x=c.length;T<x;T++){let L=c[T],k=L.color,D=L.intensity,O=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*D,d+=k.g*D,u+=k.b*D;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],D);M++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,G=t.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=L.shadow.matrix,b++}i.directional[p]=B,p++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(k).multiplyScalar(D),B.distance=O,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[_]=B;let Y=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,Y.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[_]=Y.matrix,L.castShadow){let G=t.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=X,v++}_++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(k).multiplyScalar(D),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=B,m++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let Y=L.shadow,G=t.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=L.shadow.matrix,y++}i.point[g]=B,g++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(D),B.groundColor.copy(L.groundColor).multiplyScalar(D),i.hemi[f]=B,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==b||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==A||C.numLightProbes!==M)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=M,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=b,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=A,C.numLightProbes=M,i.version=Hg++)}function l(c,h){let d=0,u=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let y=c[f];if(y.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),r.identity(),a.copy(y.matrixWorld),a.premultiply(m),r.extractRotation(a),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Oc(n){let e=new Gg(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function a(h){t.push(h)}function r(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Wg(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Oc(n),e.set(s,[o])):a>=r.length?(o=new Oc(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ho=class extends Zi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vo=class extends Zi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`;function Xg(n,e,t){let i=new Ea,s=new nt,a=new nt,r=new mt,o=new Ho({depthPacking:jd}),l=new Vo,c={},h=t.maxTextureSize,d={[qi]:kt,[kt]:qi,[wt]:wt},u=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:qg,fragmentShader:$g}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ke(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jc;let f=this.type;this.render=function(w,M,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let T=n.getRenderTarget(),x=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Gi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let D=f!==Ai&&this.type===Ai,O=f===Ai&&this.type!==Ai;for(let X=0,B=w.length;X<B;X++){let Y=w[X],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let te=G.getFrameExtents();if(s.multiply(te),a.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/te.x),s.x=a.x*te.x,G.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/te.y),s.y=a.y*te.y,G.mapSize.y=a.y)),G.map===null||D===!0||O===!0){let K=this.type!==Ai?{minFilter:Zt,magFilter:Zt}:{};G.map!==null&&G.map.dispose(),G.map=new Ii(s.x,s.y,K),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ce=G.getViewportCount();for(let K=0;K<ce;K++){let ve=G.getViewport(K);r.set(a.x*ve.x,a.y*ve.y,a.x*ve.z,a.y*ve.w),k.viewport(r),G.updateMatrices(Y,K),i=G.getFrustum(),v(M,C,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===Ai&&b(G,C),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(T,x,L)};function b(w,M){let C=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ii(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(M,null,C,u,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(M,null,C,p,_,null)}function y(w,M,C,T){let x=null,L=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)x=L;else if(x=C.isPointLight===!0?l:o,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let k=x.uuid,D=M.uuid,O=c[k];O===void 0&&(O={},c[k]=O);let X=O[D];X===void 0&&(X=x.clone(),O[D]=X,M.addEventListener("dispose",A)),x=X}if(x.visible=M.visible,x.wireframe=M.wireframe,T===Ai?x.side=M.shadowSide!==null?M.shadowSide:M.side:x.side=M.shadowSide!==null?M.shadowSide:d[M.side],x.alphaMap=M.alphaMap,x.alphaTest=M.alphaTest,x.map=M.map,x.clipShadows=M.clipShadows,x.clippingPlanes=M.clippingPlanes,x.clipIntersection=M.clipIntersection,x.displacementMap=M.displacementMap,x.displacementScale=M.displacementScale,x.displacementBias=M.displacementBias,x.wireframeLinewidth=M.wireframeLinewidth,x.linewidth=M.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let k=n.properties.get(x);k.light=C}return x}function v(w,M,C,T,x){if(w.visible===!1)return;if(w.layers.test(M.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Ai)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let D=e.update(w),O=w.material;if(Array.isArray(O)){let X=D.groups;for(let B=0,Y=X.length;B<Y;B++){let G=X[B],te=O[G.materialIndex];if(te&&te.visible){let ce=y(w,te,T,x);w.onBeforeShadow(n,w,M,C,D,ce,G),n.renderBufferDirect(C,null,D,ce,w,G),w.onAfterShadow(n,w,M,C,D,ce,G)}}}else if(O.visible){let X=y(w,O,T,x);w.onBeforeShadow(n,w,M,C,D,X,null),n.renderBufferDirect(C,null,D,X,w,null),w.onAfterShadow(n,w,M,C,D,X,null)}}let k=w.children;for(let D=0,O=k.length;D<O;D++)v(k[D],M,C,T,x)}function A(w){w.target.removeEventListener("dispose",A);for(let C in c){let T=c[C],x=w.target.uuid;x in T&&(T[x].dispose(),delete T[x])}}}var Yg={[Wr]:qr,[$r]:Zr,[Xr]:jr,[Yn]:Yr,[qr]:Wr,[Zr]:$r,[jr]:Xr,[Yr]:Yn};function Zg(n,e){function t(){let P=!1,oe=new mt,j=null,ee=new mt(0,0,0,0);return{setMask:function(me){j!==me&&!P&&(n.colorMask(me,me,me,me),j=me)},setLocked:function(me){P=me},setClear:function(me,pe,Ue,ft,Rt){Rt===!0&&(me*=ft,pe*=ft,Ue*=ft),oe.set(me,pe,Ue,ft),ee.equals(oe)===!1&&(n.clearColor(me,pe,Ue,ft),ee.copy(oe))},reset:function(){P=!1,j=null,ee.set(-1,0,0,0)}}}function i(){let P=!1,oe=!1,j=null,ee=null,me=null;return{setReversed:function(pe){if(oe!==pe){let Ue=e.get("EXT_clip_control");oe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);let ft=me;me=null,this.setClear(ft)}oe=pe},getReversed:function(){return oe},setTest:function(pe){pe?ae(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(pe){j!==pe&&!P&&(n.depthMask(pe),j=pe)},setFunc:function(pe){if(oe&&(pe=Yg[pe]),ee!==pe){switch(pe){case Wr:n.depthFunc(n.NEVER);break;case qr:n.depthFunc(n.ALWAYS);break;case $r:n.depthFunc(n.LESS);break;case Yn:n.depthFunc(n.LEQUAL);break;case Xr:n.depthFunc(n.EQUAL);break;case Yr:n.depthFunc(n.GEQUAL);break;case Zr:n.depthFunc(n.GREATER);break;case jr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=pe}},setLocked:function(pe){P=pe},setClear:function(pe){me!==pe&&(oe&&(pe=1-pe),n.clearDepth(pe),me=pe)},reset:function(){P=!1,j=null,ee=null,me=null,oe=!1}}}function s(){let P=!1,oe=null,j=null,ee=null,me=null,pe=null,Ue=null,ft=null,Rt=null;return{setTest:function(it){P||(it?ae(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(it){oe!==it&&!P&&(n.stencilMask(it),oe=it)},setFunc:function(it,ii,vi){(j!==it||ee!==ii||me!==vi)&&(n.stencilFunc(it,ii,vi),j=it,ee=ii,me=vi)},setOp:function(it,ii,vi){(pe!==it||Ue!==ii||ft!==vi)&&(n.stencilOp(it,ii,vi),pe=it,Ue=ii,ft=vi)},setLocked:function(it){P=it},setClear:function(it){Rt!==it&&(n.clearStencil(it),Rt=it)},reset:function(){P=!1,oe=null,j=null,ee=null,me=null,pe=null,Ue=null,ft=null,Rt=null}}}let a=new t,r=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,y=null,v=null,A=null,w=null,M=new Oe(0,0,0),C=0,T=!1,x=null,L=null,k=null,D=null,O=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=Y>=2);let te=null,ce={},K=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),se=new mt().fromArray(K),V=new mt().fromArray(ve);function Z(P,oe,j,ee){let me=new Uint8Array(4),pe=n.createTexture();n.bindTexture(P,pe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<j;Ue++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(oe+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return pe}let de={};de[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),r.setFunc(Yn),xe(!1),ke(Vl),ae(n.CULL_FACE),N(Gi);function ae(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function ye(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Le(P,oe){return d[P]!==oe?(n.bindFramebuffer(P,oe),d[P]=oe,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=oe),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ie(P,oe){let j=p,ee=!1;if(P){j=u.get(oe),j===void 0&&(j=[],u.set(oe,j));let me=P.textures;if(j.length!==me.length||j[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Ue=me.length;pe<Ue;pe++)j[pe]=n.COLOR_ATTACHMENT0+pe;j.length=me.length,ee=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,ee=!0);ee&&n.drawBuffers(j)}function Je(P){return g!==P?(n.useProgram(P),g=P,!0):!1}let De={[hn]:n.FUNC_ADD,[Md]:n.FUNC_SUBTRACT,[Td]:n.FUNC_REVERSE_SUBTRACT};De[wd]=n.MIN,De[Ad]=n.MAX;let Ge={[Ed]:n.ZERO,[Cd]:n.ONE,[Rd]:n.SRC_COLOR,[Vr]:n.SRC_ALPHA,[Dd]:n.SRC_ALPHA_SATURATE,[kd]:n.DST_COLOR,[Id]:n.DST_ALPHA,[Ld]:n.ONE_MINUS_SRC_COLOR,[Gr]:n.ONE_MINUS_SRC_ALPHA,[Nd]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Ud]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[Bd]:n.CONSTANT_ALPHA,[Od]:n.ONE_MINUS_CONSTANT_ALPHA};function N(P,oe,j,ee,me,pe,Ue,ft,Rt,it){if(P===Gi){_===!0&&(ye(n.BLEND),_=!1);return}if(_===!1&&(ae(n.BLEND),_=!0),P!==Sd){if(P!==m||it!==T){if((f!==hn||v!==hn)&&(n.blendEquation(n.FUNC_ADD),f=hn,v=hn),it)switch(P){case Wn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $i:n.blendFunc(n.ONE,n.ONE);break;case Gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $i:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}b=null,y=null,A=null,w=null,M.set(0,0,0),C=0,m=P,T=it}return}me=me||oe,pe=pe||j,Ue=Ue||ee,(oe!==f||me!==v)&&(n.blendEquationSeparate(De[oe],De[me]),f=oe,v=me),(j!==b||ee!==y||pe!==A||Ue!==w)&&(n.blendFuncSeparate(Ge[j],Ge[ee],Ge[pe],Ge[Ue]),b=j,y=ee,A=pe,w=Ue),(ft.equals(M)===!1||Rt!==C)&&(n.blendColor(ft.r,ft.g,ft.b,Rt),M.copy(ft),C=Rt),m=P,T=!1}function Xe(P,oe){P.side===wt?ye(n.CULL_FACE):ae(n.CULL_FACE);let j=P.side===kt;oe&&(j=!j),xe(j),P.blending===Wn&&P.transparent===!1?N(Gi):N(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);let ee=P.stencilWrite;o.setTest(ee),ee&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),je(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(P){x!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),x=P)}function ke(P){P!==vd?(ae(n.CULL_FACE),P!==L&&(P===Vl?n.cullFace(n.BACK):P===bd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),L=P}function Me(P){P!==k&&(B&&n.lineWidth(P),k=P)}function je(P,oe,j){P?(ae(n.POLYGON_OFFSET_FILL),(D!==oe||O!==j)&&(n.polygonOffset(oe,j),D=oe,O=j)):ye(n.POLYGON_OFFSET_FILL)}function Ee(P){P?ae(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function R(P){P===void 0&&(P=n.TEXTURE0+X-1),te!==P&&(n.activeTexture(P),te=P)}function S(P,oe,j){j===void 0&&(te===null?j=n.TEXTURE0+X-1:j=te);let ee=ce[j];ee===void 0&&(ee={type:void 0,texture:void 0},ce[j]=ee),(ee.type!==P||ee.texture!==oe)&&(te!==j&&(n.activeTexture(j),te=j),n.bindTexture(P,oe||de[P]),ee.type=P,ee.texture=oe)}function W(){let P=ce[te];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Se(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function We(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function I(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function z(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ne(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function fe(P){se.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),se.copy(P))}function re(P){V.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),V.copy(P))}function be(P,oe){let j=c.get(oe);j===void 0&&(j=new WeakMap,c.set(oe,j));let ee=j.get(P);ee===void 0&&(ee=n.getUniformBlockIndex(oe,P.name),j.set(P,ee))}function Re(P,oe){let ee=c.get(oe).get(P);l.get(oe)!==ee&&(n.uniformBlockBinding(oe,ee,P.__bindingPointIndex),l.set(oe,ee))}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},te=null,ce={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,y=null,v=null,A=null,w=null,M=new Oe(0,0,0),C=0,T=!1,x=null,L=null,k=null,D=null,O=null,se.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ae,disable:ye,bindFramebuffer:Le,drawBuffers:Ie,useProgram:Je,setBlending:N,setMaterial:Xe,setFlipSided:xe,setCullFace:ke,setLineWidth:Me,setPolygonOffset:je,setScissorTest:Ee,activeTexture:R,bindTexture:S,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:ie,texImage2D:z,texImage3D:ne,updateUBOMapping:be,uniformBlockBinding:Re,texStorage2D:We,texStorage3D:I,texSubImage2D:J,texSubImage3D:Se,compressedTexSubImage2D:ue,compressedTexSubImage3D:_e,scissor:fe,viewport:re,reset:He}}function zc(n,e,t,i){let s=jg(i);switch(t){case sh:return n*e;case rh:return n*e;case oh:return n*e*2;case cl:return n*e/s.components*s.byteLength;case hl:return n*e/s.components*s.byteLength;case lh:return n*e*2/s.components*s.byteLength;case dl:return n*e*2/s.components*s.byteLength;case ah:return n*e*3/s.components*s.byteLength;case Yt:return n*e*4/s.components*s.byteLength;case ul:return n*e*4/s.components*s.byteLength;case fa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ga:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case to:case no:return Math.max(n,16)*Math.max(e,8)/4;case eo:case io:return Math.max(n,8)*Math.max(e,8)/2;case so:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case co:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ho:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case go:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _o:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ya:case So:case Mo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ch:case To:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wo:case Ao:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jg(n){switch(n){case Li:case th:return{byteLength:1,components:1};case xs:case ih:case Rs:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case fn:case rl:case gi:return{byteLength:4,components:1};case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Kg(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return p?new OffscreenCanvas(R,S):Ss("canvas")}function _(R,S,W){let Q=1,ie=Ee(R);if((ie.width>W||ie.height>W)&&(Q=W/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let J=Math.floor(Q*ie.width),Se=Math.floor(Q*ie.height);d===void 0&&(d=g(J,Se));let ue=S?g(J,Se):d;return ue.width=J,ue.height=Se,ue.getContext("2d").drawImage(R,0,0,J,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+J+"x"+Se+")."),ue}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,S,W,Q,ie=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=S;if(S===n.RED&&(W===n.FLOAT&&(J=n.R32F),W===n.HALF_FLOAT&&(J=n.R16F),W===n.UNSIGNED_BYTE&&(J=n.R8)),S===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.R8UI),W===n.UNSIGNED_SHORT&&(J=n.R16UI),W===n.UNSIGNED_INT&&(J=n.R32UI),W===n.BYTE&&(J=n.R8I),W===n.SHORT&&(J=n.R16I),W===n.INT&&(J=n.R32I)),S===n.RG&&(W===n.FLOAT&&(J=n.RG32F),W===n.HALF_FLOAT&&(J=n.RG16F),W===n.UNSIGNED_BYTE&&(J=n.RG8)),S===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RG8UI),W===n.UNSIGNED_SHORT&&(J=n.RG16UI),W===n.UNSIGNED_INT&&(J=n.RG32UI),W===n.BYTE&&(J=n.RG8I),W===n.SHORT&&(J=n.RG16I),W===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGB8UI),W===n.UNSIGNED_SHORT&&(J=n.RGB16UI),W===n.UNSIGNED_INT&&(J=n.RGB32UI),W===n.BYTE&&(J=n.RGB8I),W===n.SHORT&&(J=n.RGB16I),W===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),W===n.UNSIGNED_INT&&(J=n.RGBA32UI),W===n.BYTE&&(J=n.RGBA8I),W===n.SHORT&&(J=n.RGBA16I),W===n.INT&&(J=n.RGBA32I)),S===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),S===n.RGBA){let Se=ie?Ha:Ye.getTransfer(Q);W===n.FLOAT&&(J=n.RGBA32F),W===n.HALF_FLOAT&&(J=n.RGBA16F),W===n.UNSIGNED_BYTE&&(J=Se===at?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(R,S){let W;return R?S===null||S===fn||S===Kn?W=n.DEPTH24_STENCIL8:S===gi?W=n.DEPTH32F_STENCIL8:S===xs&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fn||S===Kn?W=n.DEPTH_COMPONENT24:S===gi?W=n.DEPTH_COMPONENT32F:S===xs&&(W=n.DEPTH_COMPONENT16),W}function A(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Zt&&R.minFilter!==Ut?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function w(R){let S=R.target;S.removeEventListener("dispose",w),C(S),S.isVideoTexture&&h.delete(S)}function M(R){let S=R.target;S.removeEventListener("dispose",M),x(S)}function C(R){let S=i.get(R);if(S.__webglInit===void 0)return;let W=R.source,Q=u.get(W);if(Q){let ie=Q[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&T(R),Object.keys(Q).length===0&&u.delete(W)}i.remove(R)}function T(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let W=R.source,Q=u.get(W);delete Q[S.__cacheKey],r.memory.textures--}function x(R){let S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ie=0;ie<S.__webglFramebuffer[Q].length;ie++)n.deleteFramebuffer(S.__webglFramebuffer[Q][ie]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=R.textures;for(let Q=0,ie=W.length;Q<ie;Q++){let J=i.get(W[Q]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),r.memory.textures--),i.remove(W[Q])}i.remove(R)}let L=0;function k(){L=0}function D(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function O(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function X(R,S){let W=i.get(R);if(R.isVideoTexture&&Me(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(W,R,S);return}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+S)}function B(R,S){let W=i.get(R);if(R.version>0&&W.__version!==R.version){V(W,R,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+S)}function Y(R,S){let W=i.get(R);if(R.version>0&&W.__version!==R.version){V(W,R,S);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+S)}function G(R,S){let W=i.get(R);if(R.version>0&&W.__version!==R.version){Z(W,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+S)}let te={[pn]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[Qr]:n.MIRRORED_REPEAT},ce={[Zt]:n.NEAREST,[Yd]:n.NEAREST_MIPMAP_NEAREST,[Hs]:n.NEAREST_MIPMAP_LINEAR,[Ut]:n.LINEAR,[dr]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},K={[Qd]:n.NEVER,[au]:n.ALWAYS,[eu]:n.LESS,[hh]:n.LEQUAL,[tu]:n.EQUAL,[su]:n.GEQUAL,[iu]:n.GREATER,[nu]:n.NOTEQUAL};function ve(R,S){if(S.type===gi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Ut||S.magFilter===dr||S.magFilter===Hs||S.magFilter===mi||S.minFilter===Ut||S.minFilter===dr||S.minFilter===Hs||S.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,te[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,te[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,te[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ce[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ce[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,K[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Zt||S.minFilter!==Hs&&S.minFilter!==mi||S.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function se(R,S){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",w));let Q=S.source,ie=u.get(Q);ie===void 0&&(ie={},u.set(Q,ie));let J=O(S);if(J!==R.__cacheKey){ie[J]===void 0&&(ie[J]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ie[J].usedTimes++;let Se=ie[R.__cacheKey];Se!==void 0&&(ie[R.__cacheKey].usedTimes--,Se.usedTimes===0&&T(S)),R.__cacheKey=J,R.__webglTexture=ie[J].texture}return W}function V(R,S,W){let Q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=n.TEXTURE_3D);let ie=se(R,S),J=S.source;t.bindTexture(Q,R.__webglTexture,n.TEXTURE0+W);let Se=i.get(J);if(J.version!==Se.__version||ie===!0){t.activeTexture(n.TEXTURE0+W);let ue=Ye.getPrimaries(Ye.workingColorSpace),_e=S.colorSpace===oi?null:Ye.getPrimaries(S.colorSpace),We=S.colorSpace===oi||ue===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let I=_(S.image,!1,s.maxTextureSize);I=je(S,I);let z=a.convert(S.format,S.colorSpace),ne=a.convert(S.type),fe=y(S.internalFormat,z,ne,S.colorSpace,S.isVideoTexture);ve(Q,S);let re,be=S.mipmaps,Re=S.isVideoTexture!==!0,He=Se.__version===void 0||ie===!0,P=J.dataReady,oe=A(S,I);if(S.isDepthTexture)fe=v(S.format===Jn,S.type),He&&(Re?t.texStorage2D(n.TEXTURE_2D,1,fe,I.width,I.height):t.texImage2D(n.TEXTURE_2D,0,fe,I.width,I.height,0,z,ne,null));else if(S.isDataTexture)if(be.length>0){Re&&He&&t.texStorage2D(n.TEXTURE_2D,oe,fe,be[0].width,be[0].height);for(let j=0,ee=be.length;j<ee;j++)re=be[j],Re?P&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,re.width,re.height,z,ne,re.data):t.texImage2D(n.TEXTURE_2D,j,fe,re.width,re.height,0,z,ne,re.data);S.generateMipmaps=!1}else Re?(He&&t.texStorage2D(n.TEXTURE_2D,oe,fe,I.width,I.height),P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,z,ne,I.data)):t.texImage2D(n.TEXTURE_2D,0,fe,I.width,I.height,0,z,ne,I.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Re&&He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,fe,be[0].width,be[0].height,I.depth);for(let j=0,ee=be.length;j<ee;j++)if(re=be[j],S.format!==Yt)if(z!==null)if(Re){if(P)if(S.layerUpdates.size>0){let me=zc(re.width,re.height,S.format,S.type);for(let pe of S.layerUpdates){let Ue=re.data.subarray(pe*me/re.data.BYTES_PER_ELEMENT,(pe+1)*me/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,pe,re.width,re.height,1,z,Ue)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,re.width,re.height,I.depth,z,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,fe,re.width,re.height,I.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?P&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,re.width,re.height,I.depth,z,ne,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,fe,re.width,re.height,I.depth,0,z,ne,re.data)}else{Re&&He&&t.texStorage2D(n.TEXTURE_2D,oe,fe,be[0].width,be[0].height);for(let j=0,ee=be.length;j<ee;j++)re=be[j],S.format!==Yt?z!==null?Re?P&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,re.width,re.height,z,re.data):t.compressedTexImage2D(n.TEXTURE_2D,j,fe,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?P&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,re.width,re.height,z,ne,re.data):t.texImage2D(n.TEXTURE_2D,j,fe,re.width,re.height,0,z,ne,re.data)}else if(S.isDataArrayTexture)if(Re){if(He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,fe,I.width,I.height,I.depth),P)if(S.layerUpdates.size>0){let j=zc(I.width,I.height,S.format,S.type);for(let ee of S.layerUpdates){let me=I.data.subarray(ee*j/I.data.BYTES_PER_ELEMENT,(ee+1)*j/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,I.width,I.height,1,z,ne,me)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,z,ne,I.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,fe,I.width,I.height,I.depth,0,z,ne,I.data);else if(S.isData3DTexture)Re?(He&&t.texStorage3D(n.TEXTURE_3D,oe,fe,I.width,I.height,I.depth),P&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,z,ne,I.data)):t.texImage3D(n.TEXTURE_3D,0,fe,I.width,I.height,I.depth,0,z,ne,I.data);else if(S.isFramebufferTexture){if(He)if(Re)t.texStorage2D(n.TEXTURE_2D,oe,fe,I.width,I.height);else{let j=I.width,ee=I.height;for(let me=0;me<oe;me++)t.texImage2D(n.TEXTURE_2D,me,fe,j,ee,0,z,ne,null),j>>=1,ee>>=1}}else if(be.length>0){if(Re&&He){let j=Ee(be[0]);t.texStorage2D(n.TEXTURE_2D,oe,fe,j.width,j.height)}for(let j=0,ee=be.length;j<ee;j++)re=be[j],Re?P&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,z,ne,re):t.texImage2D(n.TEXTURE_2D,j,fe,z,ne,re);S.generateMipmaps=!1}else if(Re){if(He){let j=Ee(I);t.texStorage2D(n.TEXTURE_2D,oe,fe,j.width,j.height)}P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,z,ne,I)}else t.texImage2D(n.TEXTURE_2D,0,fe,z,ne,I);m(S)&&f(Q),Se.__version=J.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Z(R,S,W){if(S.image.length!==6)return;let Q=se(R,S),ie=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);let J=i.get(ie);if(ie.version!==J.__version||Q===!0){t.activeTexture(n.TEXTURE0+W);let Se=Ye.getPrimaries(Ye.workingColorSpace),ue=S.colorSpace===oi?null:Ye.getPrimaries(S.colorSpace),_e=S.colorSpace===oi||Se===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let We=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,z=[];for(let ee=0;ee<6;ee++)!We&&!I?z[ee]=_(S.image[ee],!0,s.maxCubemapSize):z[ee]=I?S.image[ee].image:S.image[ee],z[ee]=je(S,z[ee]);let ne=z[0],fe=a.convert(S.format,S.colorSpace),re=a.convert(S.type),be=y(S.internalFormat,fe,re,S.colorSpace),Re=S.isVideoTexture!==!0,He=J.__version===void 0||Q===!0,P=ie.dataReady,oe=A(S,ne);ve(n.TEXTURE_CUBE_MAP,S);let j;if(We){Re&&He&&t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,be,ne.width,ne.height);for(let ee=0;ee<6;ee++){j=z[ee].mipmaps;for(let me=0;me<j.length;me++){let pe=j[me];S.format!==Yt?fe!==null?Re?P&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,be,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,0,0,pe.width,pe.height,fe,re,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,be,pe.width,pe.height,0,fe,re,pe.data)}}}else{if(j=S.mipmaps,Re&&He){j.length>0&&oe++;let ee=Ee(z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,be,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(I){Re?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,z[ee].width,z[ee].height,fe,re,z[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,be,z[ee].width,z[ee].height,0,fe,re,z[ee].data);for(let me=0;me<j.length;me++){let Ue=j[me].image[ee].image;Re?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,0,0,Ue.width,Ue.height,fe,re,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,be,Ue.width,Ue.height,0,fe,re,Ue.data)}}else{Re?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,fe,re,z[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,be,fe,re,z[ee]);for(let me=0;me<j.length;me++){let pe=j[me];Re?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,0,0,fe,re,pe.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,be,fe,re,pe.image[ee])}}}m(S)&&f(n.TEXTURE_CUBE_MAP),J.__version=ie.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function de(R,S,W,Q,ie,J){let Se=a.convert(W.format,W.colorSpace),ue=a.convert(W.type),_e=y(W.internalFormat,Se,ue,W.colorSpace),We=i.get(S),I=i.get(W);if(I.__renderTarget=S,!We.__hasExternalTextures){let z=Math.max(1,S.width>>J),ne=Math.max(1,S.height>>J);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,J,_e,z,ne,S.depth,0,Se,ue,null):t.texImage2D(ie,J,_e,z,ne,0,Se,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ke(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ie,I.__webglTexture,0,xe(S)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ie,I.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(R,S,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let Q=S.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,J=v(S.stencilBuffer,ie),Se=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=xe(S);ke(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,J,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,R)}else{let Q=S.textures;for(let ie=0;ie<Q.length;ie++){let J=Q[ie],Se=a.convert(J.format,J.colorSpace),ue=a.convert(J.type),_e=y(J.internalFormat,Se,ue,J.colorSpace),We=xe(S);W&&ke(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,_e,S.width,S.height):ke(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,_e,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_e,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let ie=Q.__webglTexture,J=xe(S);if(S.depthTexture.format===qn)ke(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(S.depthTexture.format===Jn)ke(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Le(R){let S=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=Q}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ye(S.__webglFramebuffer,R)}else if(W){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=n.createRenderbuffer(),ae(S.__webglDepthbuffer[Q],R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,J)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ae(S.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(R,S,W){let Q=i.get(R);S!==void 0&&de(Q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Le(R)}function Je(R){let S=R.texture,W=i.get(R),Q=i.get(S);R.addEventListener("dispose",M);let ie=R.textures,J=R.isWebGLCubeRenderTarget===!0,Se=ie.length>1;if(Se||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=S.version,r.memory.textures++),J){W.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[ue]=[];for(let _e=0;_e<S.mipmaps.length;_e++)W.__webglFramebuffer[ue][_e]=n.createFramebuffer()}else W.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)W.__webglFramebuffer[ue]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ue=0,_e=ie.length;ue<_e;ue++){let We=i.get(ie[ue]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),r.memory.textures++)}if(R.samples>0&&ke(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ue=0;ue<ie.length;ue++){let _e=ie[ue];W.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ue]);let We=a.convert(_e.format,_e.colorSpace),I=a.convert(_e.type),z=y(_e.internalFormat,We,I,_e.colorSpace,R.isXRRenderTarget===!0),ne=xe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,z,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,W.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ve(n.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)de(W.__webglFramebuffer[ue][_e],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e);else de(W.__webglFramebuffer[ue],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(S)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ue=0,_e=ie.length;ue<_e;ue++){let We=ie[ue],I=i.get(We);t.bindTexture(n.TEXTURE_2D,I.__webglTexture),ve(n.TEXTURE_2D,We),de(W.__webglFramebuffer,R,We,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),m(We)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Q.__webglTexture),ve(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)de(W.__webglFramebuffer[_e],R,S,n.COLOR_ATTACHMENT0,ue,_e);else de(W.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,ue,0);m(S)&&f(ue),t.unbindTexture()}R.depthBuffer&&Le(R)}function De(R){let S=R.textures;for(let W=0,Q=S.length;W<Q;W++){let ie=S[W];if(m(ie)){let J=b(R),Se=i.get(ie).__webglTexture;t.bindTexture(J,Se),f(J),t.unbindTexture()}}}let Ge=[],N=[];function Xe(R){if(R.samples>0){if(ke(R)===!1){let S=R.textures,W=R.width,Q=R.height,ie=n.COLOR_BUFFER_BIT,J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(R),ue=S.length>1;if(ue)for(let _e=0;_e<S.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let _e=0;_e<S.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);let We=i.get(S[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,We,0)}n.blitFramebuffer(0,0,W,Q,0,0,W,Q,ie,n.NEAREST),l===!0&&(Ge.length=0,N.length=0,Ge.push(n.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ge.push(J),N.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let _e=0;_e<S.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);let We=i.get(S[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,We,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function xe(R){return Math.min(s.maxSamples,R.samples)}function ke(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Me(R){let S=r.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function je(R,S){let W=R.colorSpace,Q=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==ns&&W!==oi&&(Ye.getTransfer(W)===at?(Q!==Yt||ie!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function Ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=Ie,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ke}function Jg(n,e){function t(i,s=oi){let a,r=Ye.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===th)return n.BYTE;if(i===ih)return n.SHORT;if(i===xs)return n.UNSIGNED_SHORT;if(i===rl)return n.INT;if(i===fn)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===Rs)return n.HALF_FLOAT;if(i===sh)return n.ALPHA;if(i===ah)return n.RGB;if(i===Yt)return n.RGBA;if(i===rh)return n.LUMINANCE;if(i===oh)return n.LUMINANCE_ALPHA;if(i===qn)return n.DEPTH_COMPONENT;if(i===Jn)return n.DEPTH_STENCIL;if(i===cl)return n.RED;if(i===hl)return n.RED_INTEGER;if(i===lh)return n.RG;if(i===dl)return n.RG_INTEGER;if(i===ul)return n.RGBA_INTEGER;if(i===fa||i===ma||i===ga||i===_a)if(r===at)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===fa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===fa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eo||i===to||i===io||i===no)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===eo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===to)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===io)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===no)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===so||i===ao||i===ro)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===so||i===ao)return r===at?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ro)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oo||i===lo||i===co||i===ho||i===uo||i===po||i===fo||i===mo||i===go||i===_o||i===yo||i===vo||i===bo||i===xo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===oo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===co)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ho)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===po)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===go)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_o)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ya||i===So||i===Mo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===ya)return r===at?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===So)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ch||i===To||i===wo||i===Ao)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ya)return a.COMPRESSED_RED_RGTC1_EXT;if(i===To)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ao)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Go=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ft=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},e0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t0=`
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

}`,Wo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Bt,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new At({vertexShader:e0,fragmentShader:t0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qo=class extends Xi{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,_=new Wo,m=t.getContextAttributes(),f=null,b=null,y=[],v=[],A=new nt,w=null,M=new Dt;M.viewport=new mt;let C=new Dt;C.viewport=new mt;let T=[M,C],x=new Go,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Z=y[V];return Z===void 0&&(Z=new bs,y[V]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(V){let Z=y[V];return Z===void 0&&(Z=new bs,y[V]=Z),Z.getGripSpace()},this.getHand=function(V){let Z=y[V];return Z===void 0&&(Z=new bs,y[V]=Z),Z.getHandSpace()};function D(V){let Z=v.indexOf(V.inputSource);if(Z===-1)return;let de=y[Z];de!==void 0&&(de.update(V.inputSource,V.frame,c||r),de.dispatchEvent({type:V.type,data:V.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let V=0;V<y.length;V++){let Z=v[V];Z!==null&&(v[V]=null,y[V].disconnect(Z))}L=null,k=null,_.reset(),e.setRenderTarget(f),p=null,u=null,d=null,s=null,b=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Ii(p.framebufferWidth,p.framebufferHeight,{format:Yt,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,de=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=m.stencil?Jn:qn,de=m.stencil?Kn:fn);let ye={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:a};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Ii(u.textureWidth,u.textureHeight,{format:Yt,type:Li,depthTexture:new Ra(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(V){for(let Z=0;Z<V.removed.length;Z++){let de=V.removed[Z],ae=v.indexOf(de);ae>=0&&(v[ae]=null,y[ae].disconnect(de))}for(let Z=0;Z<V.added.length;Z++){let de=V.added[Z],ae=v.indexOf(de);if(ae===-1){for(let Le=0;Le<y.length;Le++)if(Le>=v.length){v.push(de),ae=Le;break}else if(v[Le]===null){v[Le]=de,ae=Le;break}if(ae===-1)break}let ye=y[ae];ye&&ye.connect(de)}}let B=new H,Y=new H;function G(V,Z,de){B.setFromMatrixPosition(Z.matrixWorld),Y.setFromMatrixPosition(de.matrixWorld);let ae=B.distanceTo(Y),ye=Z.projectionMatrix.elements,Le=de.projectionMatrix.elements,Ie=ye[14]/(ye[10]-1),Je=ye[14]/(ye[10]+1),De=(ye[9]+1)/ye[5],Ge=(ye[9]-1)/ye[5],N=(ye[8]-1)/ye[0],Xe=(Le[8]+1)/Le[0],xe=Ie*N,ke=Ie*Xe,Me=ae/(-N+Xe),je=Me*-N;if(Z.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(je),V.translateZ(Me),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ye[10]===-1)V.projectionMatrix.copy(Z.projectionMatrix),V.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ee=Ie+Me,R=Je+Me,S=xe-je,W=ke+(ae-je),Q=De*Je/R*Ee,ie=Ge*Je/R*Ee;V.projectionMatrix.makePerspective(S,W,Q,ie,Ee,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function te(V,Z){Z===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Z.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let Z=V.near,de=V.far;_.texture!==null&&(_.depthNear>0&&(Z=_.depthNear),_.depthFar>0&&(de=_.depthFar)),x.near=C.near=M.near=Z,x.far=C.far=M.far=de,(L!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,k=x.far),M.layers.mask=V.layers.mask|2,C.layers.mask=V.layers.mask|4,x.layers.mask=M.layers.mask|C.layers.mask;let ae=V.parent,ye=x.cameras;te(x,ae);for(let Le=0;Le<ye.length;Le++)te(ye[Le],ae);ye.length===2?G(x,M,C):x.projectionMatrix.copy(M.projectionMatrix),ce(V,x,ae)};function ce(V,Z,de){de===null?V.matrix.copy(Z.matrixWorld):(V.matrix.copy(de.matrixWorld),V.matrix.invert(),V.matrix.multiply(Z.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Z.projectionMatrix),V.projectionMatrixInverse.copy(Z.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Co*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let K=null;function ve(V,Z){if(h=Z.getViewerPose(c||r),g=Z,h!==null){let de=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ae=!1;de.length!==x.cameras.length&&(x.cameras.length=0,ae=!0);for(let Le=0;Le<de.length;Le++){let Ie=de[Le],Je=null;if(p!==null)Je=p.getViewport(Ie);else{let Ge=d.getViewSubImage(u,Ie);Je=Ge.viewport,Le===0&&(e.setRenderTargetTextures(b,Ge.colorTexture,u.ignoreDepthValues?void 0:Ge.depthStencilTexture),e.setRenderTarget(b))}let De=T[Le];De===void 0&&(De=new Dt,De.layers.enable(Le),De.viewport=new mt,T[Le]=De),De.matrix.fromArray(Ie.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Ie.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Je.x,Je.y,Je.width,Je.height),Le===0&&(x.matrix.copy(De.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ae===!0&&x.cameras.push(De)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let Le=d.getDepthInformation(de[0]);Le&&Le.isValid&&Le.texture&&_.init(e,Le,s.renderState)}}for(let de=0;de<y.length;de++){let ae=v[de],ye=y[de];ae!==null&&ye!==void 0&&ye.update(ae,Z,c||r)}K&&K(V,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}let se=new fh;se.setAnimationLoop(ve),this.setAnimationLoop=function(V){K=V},this.dispose=function(){}}},ln=new hi,i0=new ht;function n0(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,ph(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),d(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f)):f.isMeshStandardMaterial?(a(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),_(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===kt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===kt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=e.get(f),y=b.envMap,v=b.envMapRotation;y&&(m.envMap.value=y,ln.copy(v),ln.x*=-1,ln.y*=-1,ln.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ln.y*=-1,ln.z*=-1),m.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(ln)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===kt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s0(n,e,t,i){let s={},a={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let v=y.program;i.uniformBlockBinding(b,v)}function c(b,y){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));let A=y.program;i.updateUBOMapping(b,A);let w=e.render.frame;a[b.id]!==w&&(u(b),a[b.id]=w)}function h(b){let y=d();b.__bindingPointIndex=y;let v=n.createBuffer(),A=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function d(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let y=s[b.id],v=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,M=v.length;w<M;w++){let C=Array.isArray(v[w])?v[w]:[v[w]];for(let T=0,x=C.length;T<x;T++){let L=C[T];if(p(L,w,T,A)===!0){let k=L.__offset,D=Array.isArray(L.value)?L.value:[L.value],O=0;for(let X=0;X<D.length;X++){let B=D[X],Y=_(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,k+O,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,O),O+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,y,v,A){let w=b.value,M=y+"_"+v;if(A[M]===void 0)return typeof w=="number"||typeof w=="boolean"?A[M]=w:A[M]=w.clone(),!0;{let C=A[M];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[M]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(b){let y=b.uniforms,v=0,A=16;for(let M=0,C=y.length;M<C;M++){let T=Array.isArray(y[M])?y[M]:[y[M]];for(let x=0,L=T.length;x<L;x++){let k=T[x],D=Array.isArray(k.value)?k.value:[k.value];for(let O=0,X=D.length;O<X;O++){let B=D[O],Y=_(B),G=v%A,te=G%Y.boundary,ce=G+te;v+=te,ce!==0&&A-ce<Y.storage&&(v+=A-ce),k.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=Y.storage}}}let w=v%A;return w>0&&(v+=A-w),b.__size=v,b.__cache={},this}function _(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){let y=b.target;y.removeEventListener("dispose",m);let v=r.indexOf(y.__bindingPointIndex);r.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function f(){for(let b in s)n.deleteBuffer(s[b]);r=[],s={},a={}}return{bind:l,update:c,dispose:f}}var La=class{constructor(e={}){let{canvas:t=ou(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Wi,this.toneMappingExposure=1;let v=this,A=!1,w=0,M=0,C=null,T=-1,x=null,L=new mt,k=new mt,D=null,O=new Oe(0),X=0,B=t.width,Y=t.height,G=1,te=null,ce=null,K=new mt(0,0,B,Y),ve=new mt(0,0,B,Y),se=!1,V=new Ea,Z=!1,de=!1,ae=new ht,ye=new ht,Le=new H,Ie=new mt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Ge(){return C===null?G:1}let N=i;function Xe(E,U){return t.getContext(E,U)}try{let E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",pe,!1),N===null){let U="webgl2";if(N=Xe(U,E),N===null)throw Xe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let xe,ke,Me,je,Ee,R,S,W,Q,ie,J,Se,ue,_e,We,I,z,ne,fe,re,be,Re,He,P;function oe(){xe=new bm(N),xe.init(),Re=new Jg(N,xe),ke=new fm(N,xe,e,Re),Me=new Zg(N,xe),ke.reverseDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),je=new Mm(N),Ee=new Ug,R=new Kg(N,xe,Me,Ee,ke,Re,je),S=new gm(v),W=new vm(v),Q=new Ru(N),He=new um(N,Q),ie=new xm(N,Q,je,He),J=new wm(N,ie,Q,je),fe=new Tm(N,ke,R),I=new mm(Ee),Se=new Dg(v,S,W,xe,ke,He,I),ue=new n0(v,Ee),_e=new Bg,We=new Wg(xe),ne=new dm(v,S,W,Me,J,p,l),z=new Xg(v,J,ke),P=new s0(N,je,ke,Me),re=new pm(N,xe,je),be=new Sm(N,xe,je),je.programs=Se.programs,v.capabilities=ke,v.extensions=xe,v.properties=Ee,v.renderLists=_e,v.shadowMap=z,v.state=Me,v.info=je}oe();let j=new qo(v,N);this.xr=j,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(B,Y,!1))},this.getSize=function(E){return E.set(B,Y)},this.setSize=function(E,U,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,Y=U,t.width=Math.floor(E*G),t.height=Math.floor(U*G),q===!0&&(t.style.width=E+"px",t.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(B*G,Y*G).floor()},this.setDrawingBufferSize=function(E,U,q){B=E,Y=U,G=q,t.width=Math.floor(E*q),t.height=Math.floor(U*q),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(K)},this.setViewport=function(E,U,q,$){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,U,q,$),Me.viewport(L.copy(K).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(ve)},this.setScissor=function(E,U,q,$){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,U,q,$),Me.scissor(k.copy(ve).multiplyScalar(G).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){Me.setScissorTest(se=E)},this.setOpaqueSort=function(E){te=E},this.setTransparentSort=function(E){ce=E},this.getClearColor=function(E){return E.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor.apply(ne,arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha.apply(ne,arguments)},this.clear=function(E=!0,U=!0,q=!0){let $=0;if(E){let F=!1;if(C!==null){let le=C.texture.format;F=le===ul||le===dl||le===hl}if(F){let le=C.texture.type,ge=le===Li||le===fn||le===xs||le===Kn||le===ol||le===ll,Te=ne.getClearColor(),we=ne.getClearAlpha(),Ne=Te.r,Fe=Te.g,Ae=Te.b;ge?(g[0]=Ne,g[1]=Fe,g[2]=Ae,g[3]=we,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Ne,_[1]=Fe,_[2]=Ae,_[3]=we,N.clearBufferiv(N.COLOR,0,_))}else $|=N.COLOR_BUFFER_BIT}U&&($|=N.DEPTH_BUFFER_BIT),q&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),_e.dispose(),We.dispose(),Ee.dispose(),S.dispose(),W.dispose(),J.dispose(),He.dispose(),P.dispose(),Se.dispose(),j.dispose(),j.removeEventListener("sessionstart",Nl),j.removeEventListener("sessionend",Dl),tn.stop()};function ee(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=je.autoReset,U=z.enabled,q=z.autoUpdate,$=z.needsUpdate,F=z.type;oe(),je.autoReset=E,z.enabled=U,z.autoUpdate=q,z.needsUpdate=$,z.type=F}function pe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ue(E){let U=E.target;U.removeEventListener("dispose",Ue),ft(U)}function ft(E){Rt(E),Ee.remove(E)}function Rt(E){let U=Ee.get(E).programs;U!==void 0&&(U.forEach(function(q){Se.releaseProgram(q)}),E.isShaderMaterial&&Se.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,q,$,F,le){U===null&&(U=Je);let ge=F.isMesh&&F.matrixWorld.determinant()<0,Te=gd(E,U,q,$,F);Me.setMaterial($,ge);let we=q.index,Ne=1;if($.wireframe===!0){if(we=ie.getWireframeAttribute(q),we===void 0)return;Ne=2}let Fe=q.drawRange,Ae=q.attributes.position,Ze=Fe.start*Ne,ot=(Fe.start+Fe.count)*Ne;le!==null&&(Ze=Math.max(Ze,le.start*Ne),ot=Math.min(ot,(le.start+le.count)*Ne)),we!==null?(Ze=Math.max(Ze,0),ot=Math.min(ot,we.count)):Ae!=null&&(Ze=Math.max(Ze,0),ot=Math.min(ot,Ae.count));let lt=ot-Ze;if(lt<0||lt===1/0)return;He.setup(F,$,Te,q,we);let Ht,Qe=re;if(we!==null&&(Ht=Q.get(we),Qe=be,Qe.setIndex(Ht)),F.isMesh)$.wireframe===!0?(Me.setLineWidth($.wireframeLinewidth*Ge()),Qe.setMode(N.LINES)):Qe.setMode(N.TRIANGLES);else if(F.isLine){let Ce=$.linewidth;Ce===void 0&&(Ce=1),Me.setLineWidth(Ce*Ge()),F.isLineSegments?Qe.setMode(N.LINES):F.isLineLoop?Qe.setMode(N.LINE_LOOP):Qe.setMode(N.LINE_STRIP)}else F.isPoints?Qe.setMode(N.POINTS):F.isSprite&&Qe.setMode(N.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Qe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Qe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ce=F._multiDrawStarts,bi=F._multiDrawCounts,et=F._multiDrawCount,ni=we?Q.get(we).bytesPerElement:1,En=Ee.get($).currentProgram.getUniforms();for(let qt=0;qt<et;qt++)En.setValue(N,"_gl_DrawID",qt),Qe.render(Ce[qt]/ni,bi[qt])}else if(F.isInstancedMesh)Qe.renderInstances(Ze,lt,F.count);else if(q.isInstancedBufferGeometry){let Ce=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,bi=Math.min(q.instanceCount,Ce);Qe.renderInstances(Ze,lt,bi)}else Qe.render(Ze,lt)};function it(E,U,q){E.transparent===!0&&E.side===wt&&E.forceSinglePass===!1?(E.side=kt,E.needsUpdate=!0,zs(E,U,q),E.side=qi,E.needsUpdate=!0,zs(E,U,q),E.side=wt):zs(E,U,q)}this.compile=function(E,U,q=null){q===null&&(q=E),f=We.get(q),f.init(U),y.push(f),q.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),E!==q&&E.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let $=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let le=F.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let Te=le[ge];it(Te,q,F),$.add(Te)}else it(le,q,F),$.add(le)}),y.pop(),f=null,$},this.compileAsync=function(E,U,q=null){let $=this.compile(E,U,q);return new Promise(F=>{function le(){if($.forEach(function(ge){Ee.get(ge).currentProgram.isReady()&&$.delete(ge)}),$.size===0){F(E);return}setTimeout(le,10)}xe.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let ii=null;function vi(E){ii&&ii(E)}function Nl(){tn.stop()}function Dl(){tn.start()}let tn=new fh;tn.setAnimationLoop(vi),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(E){ii=E,j.setAnimationLoop(E),E===null?tn.stop():tn.start()},j.addEventListener("sessionstart",Nl),j.addEventListener("sessionend",Dl),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(U),U=j.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,U,C),f=We.get(E,y.length),f.init(U),y.push(f),ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),V.setFromProjectionMatrix(ye),de=this.localClippingEnabled,Z=I.init(this.clippingPlanes,de),m=_e.get(E,b.length),m.init(),b.push(m),j.enabled===!0&&j.isPresenting===!0){let le=v.xr.getDepthSensingMesh();le!==null&&hr(le,U,-1/0,v.sortObjects)}hr(E,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(te,ce),De=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,De&&ne.addToRenderList(m,E),this.info.render.frame++,Z===!0&&I.beginShadows();let q=f.state.shadowsArray;z.render(q,E,U),Z===!0&&I.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,F=m.transmissive;if(f.setupLights(),U.isArrayCamera){let le=U.cameras;if(F.length>0)for(let ge=0,Te=le.length;ge<Te;ge++){let we=le[ge];Fl($,F,E,we)}De&&ne.render(E);for(let ge=0,Te=le.length;ge<Te;ge++){let we=le[ge];Ul(m,E,we,we.viewport)}}else F.length>0&&Fl($,F,E,U),De&&ne.render(E),Ul(m,E,U);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,U),He.resetDefaultState(),T=-1,x=null,y.pop(),y.length>0?(f=y[y.length-1],Z===!0&&I.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function hr(E,U,q,$){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){$&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);let ge=J.update(E),Te=E.material;Te.visible&&m.push(E,ge,Te,q,Ie.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){let ge=J.update(E),Te=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ie.copy(ge.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(Te)){let we=ge.groups;for(let Ne=0,Fe=we.length;Ne<Fe;Ne++){let Ae=we[Ne],Ze=Te[Ae.materialIndex];Ze&&Ze.visible&&m.push(E,ge,Ze,q,Ie.z,Ae)}}else Te.visible&&m.push(E,ge,Te,q,Ie.z,null)}}let le=E.children;for(let ge=0,Te=le.length;ge<Te;ge++)hr(le[ge],U,q,$)}function Ul(E,U,q,$){let F=E.opaque,le=E.transmissive,ge=E.transparent;f.setupLightsView(q),Z===!0&&I.setGlobalState(v.clippingPlanes,q),$&&Me.viewport(L.copy($)),F.length>0&&Os(F,U,q),le.length>0&&Os(le,U,q),ge.length>0&&Os(ge,U,q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Fl(E,U,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new Ii(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Rs:Li,minFilter:mi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let le=f.state.transmissionRenderTarget[$.id],ge=$.viewport||L;le.setSize(ge.z,ge.w);let Te=v.getRenderTarget();v.setRenderTarget(le),v.getClearColor(O),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),De&&ne.render(q);let we=v.toneMapping;v.toneMapping=Wi;let Ne=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),Z===!0&&I.setGlobalState(v.clippingPlanes,$),Os(E,q,$),R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ae=0,Ze=U.length;Ae<Ze;Ae++){let ot=U[Ae],lt=ot.object,Ht=ot.geometry,Qe=ot.material,Ce=ot.group;if(Qe.side===wt&&lt.layers.test($.layers)){let bi=Qe.side;Qe.side=kt,Qe.needsUpdate=!0,Bl(lt,q,$,Ht,Qe,Ce),Qe.side=bi,Qe.needsUpdate=!0,Fe=!0}}Fe===!0&&(R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le))}v.setRenderTarget(Te),v.setClearColor(O,X),Ne!==void 0&&($.viewport=Ne),v.toneMapping=we}function Os(E,U,q){let $=U.isScene===!0?U.overrideMaterial:null;for(let F=0,le=E.length;F<le;F++){let ge=E[F],Te=ge.object,we=ge.geometry,Ne=$===null?ge.material:$,Fe=ge.group;Te.layers.test(q.layers)&&Bl(Te,U,q,we,Ne,Fe)}}function Bl(E,U,q,$,F,le){E.onBeforeRender(v,U,q,$,F,le),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(v,U,q,$,E,le),F.transparent===!0&&F.side===wt&&F.forceSinglePass===!1?(F.side=kt,F.needsUpdate=!0,v.renderBufferDirect(q,U,$,F,E,le),F.side=qi,F.needsUpdate=!0,v.renderBufferDirect(q,U,$,F,E,le),F.side=wt):v.renderBufferDirect(q,U,$,F,E,le),E.onAfterRender(v,U,q,$,F,le)}function zs(E,U,q){U.isScene!==!0&&(U=Je);let $=Ee.get(E),F=f.state.lights,le=f.state.shadowsArray,ge=F.state.version,Te=Se.getParameters(E,F.state,le,U,q),we=Se.getProgramCacheKey(Te),Ne=$.programs;$.environment=E.isMeshStandardMaterial?U.environment:null,$.fog=U.fog,$.envMap=(E.isMeshStandardMaterial?W:S).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",Ue),Ne=new Map,$.programs=Ne);let Fe=Ne.get(we);if(Fe!==void 0){if($.currentProgram===Fe&&$.lightsStateVersion===ge)return zl(E,Te),Fe}else Te.uniforms=Se.getUniforms(E),E.onBeforeCompile(Te,v),Fe=Se.acquireProgram(Te,we),Ne.set(we,Fe),$.uniforms=Te.uniforms;let Ae=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=I.uniform),zl(E,Te),$.needsLights=yd(E),$.lightsStateVersion=ge,$.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.lightProbe.value=F.state.probe,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.directionalShadowMap.value=F.state.directionalShadowMap,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotShadowMap.value=F.state.spotShadowMap,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMap.value=F.state.pointShadowMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),$.currentProgram=Fe,$.uniformsList=null,Fe}function Ol(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Xn.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function zl(E,U){let q=Ee.get(E);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function gd(E,U,q,$,F){U.isScene!==!0&&(U=Je),R.resetTextureUnits();let le=U.fog,ge=$.isMeshStandardMaterial?U.environment:null,Te=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ns,we=($.isMeshStandardMaterial?W:S).get($.envMap||ge),Ne=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Fe=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ae=!!q.morphAttributes.position,Ze=!!q.morphAttributes.normal,ot=!!q.morphAttributes.color,lt=Wi;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(lt=v.toneMapping);let Ht=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Qe=Ht!==void 0?Ht.length:0,Ce=Ee.get($),bi=f.state.lights;if(Z===!0&&(de===!0||E!==x)){let Jt=E===x&&$.id===T;I.setState($,E,Jt)}let et=!1;$.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==bi.state.version||Ce.outputColorSpace!==Te||F.isBatchedMesh&&Ce.batching===!1||!F.isBatchedMesh&&Ce.batching===!0||F.isBatchedMesh&&Ce.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ce.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ce.instancing===!1||!F.isInstancedMesh&&Ce.instancing===!0||F.isSkinnedMesh&&Ce.skinning===!1||!F.isSkinnedMesh&&Ce.skinning===!0||F.isInstancedMesh&&Ce.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ce.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ce.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ce.instancingMorph===!1&&F.morphTexture!==null||Ce.envMap!==we||$.fog===!0&&Ce.fog!==le||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==I.numPlanes||Ce.numIntersection!==I.numIntersection)||Ce.vertexAlphas!==Ne||Ce.vertexTangents!==Fe||Ce.morphTargets!==Ae||Ce.morphNormals!==Ze||Ce.morphColors!==ot||Ce.toneMapping!==lt||Ce.morphTargetsCount!==Qe)&&(et=!0):(et=!0,Ce.__version=$.version);let ni=Ce.currentProgram;et===!0&&(ni=zs($,U,F));let En=!1,qt=!1,ls=!1,ct=ni.getUniforms(),pi=Ce.uniforms;if(Me.useProgram(ni.program)&&(En=!0,qt=!0,ls=!0),$.id!==T&&(T=$.id,qt=!0),En||x!==E){Me.buffers.depth.getReversed()?(ae.copy(E.projectionMatrix),cu(ae),hu(ae),ct.setValue(N,"projectionMatrix",ae)):ct.setValue(N,"projectionMatrix",E.projectionMatrix),ct.setValue(N,"viewMatrix",E.matrixWorldInverse);let Di=ct.map.cameraPosition;Di!==void 0&&Di.setValue(N,Le.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&ct.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ct.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,qt=!0,ls=!0)}if(F.isSkinnedMesh){ct.setOptional(N,F,"bindMatrix"),ct.setOptional(N,F,"bindMatrixInverse");let Jt=F.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),ct.setValue(N,"boneTexture",Jt.boneTexture,R))}F.isBatchedMesh&&(ct.setOptional(N,F,"batchingTexture"),ct.setValue(N,"batchingTexture",F._matricesTexture,R),ct.setOptional(N,F,"batchingIdTexture"),ct.setValue(N,"batchingIdTexture",F._indirectTexture,R),ct.setOptional(N,F,"batchingColorTexture"),F._colorsTexture!==null&&ct.setValue(N,"batchingColorTexture",F._colorsTexture,R));let cs=q.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0)&&fe.update(F,q,ni),(qt||Ce.receiveShadow!==F.receiveShadow)&&(Ce.receiveShadow=F.receiveShadow,ct.setValue(N,"receiveShadow",F.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(pi.envMap.value=we,pi.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&U.environment!==null&&(pi.envMapIntensity.value=U.environmentIntensity),qt&&(ct.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&_d(pi,ls),le&&$.fog===!0&&ue.refreshFogUniforms(pi,le),ue.refreshMaterialUniforms(pi,$,G,Y,f.state.transmissionRenderTarget[E.id]),Xn.upload(N,Ol(Ce),pi,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Xn.upload(N,Ol(Ce),pi,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ct.setValue(N,"center",F.center),ct.setValue(N,"modelViewMatrix",F.modelViewMatrix),ct.setValue(N,"normalMatrix",F.normalMatrix),ct.setValue(N,"modelMatrix",F.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Jt=$.uniformsGroups;for(let Di=0,Ui=Jt.length;Di<Ui;Di++){let Hl=Jt[Di];P.update(Hl,ni),P.bind(Hl,ni)}}return ni}function _d(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function yd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,U,q){Ee.get(E.texture).__webglTexture=U,Ee.get(E.depthTexture).__webglTexture=q;let $=Ee.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){let q=Ee.get(E);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,q=0){C=E,w=U,M=q;let $=!0,F=null,le=!1,ge=!1;if(E){let we=Ee.get(E);if(we.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(N.FRAMEBUFFER,null),$=!1;else if(we.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(we.__hasExternalTextures)R.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ae=E.depthTexture;if(we.__boundDepthTexture!==Ae){if(Ae!==null&&Ee.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ge=!0);let Fe=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?F=Fe[U][q]:F=Fe[U],le=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?F=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?F=Fe[q]:F=Fe,L.copy(E.viewport),k.copy(E.scissor),D=E.scissorTest}else L.copy(K).multiplyScalar(G).floor(),k.copy(ve).multiplyScalar(G).floor(),D=se;if(Me.bindFramebuffer(N.FRAMEBUFFER,F)&&$&&Me.drawBuffers(E,F),Me.viewport(L),Me.scissor(k),Me.setScissorTest(D),le){let we=Ee.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,we.__webglTexture,q)}else if(ge){let we=Ee.get(E.texture),Ne=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.__webglTexture,q||0,Ne)}T=-1},this.readRenderTargetPixels=function(E,U,q,$,F,le,ge){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){Me.bindFramebuffer(N.FRAMEBUFFER,Te);try{let we=E.texture,Ne=we.format,Fe=we.type;if(!ke.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-$&&q>=0&&q<=E.height-F&&N.readPixels(U,q,$,F,Re.convert(Ne),Re.convert(Fe),le)}finally{let we=C!==null?Ee.get(C).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(E,U,q,$,F,le,ge){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){let we=E.texture,Ne=we.format,Fe=we.type;if(!ke.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-$&&q>=0&&q<=E.height-F){Me.bindFramebuffer(N.FRAMEBUFFER,Te);let Ae=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ae),N.bufferData(N.PIXEL_PACK_BUFFER,le.byteLength,N.STREAM_READ),N.readPixels(U,q,$,F,Re.convert(Ne),Re.convert(Fe),0);let Ze=C!==null?Ee.get(C).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,Ze);let ot=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await lu(N,ot,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ae),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,le),N.deleteBuffer(Ae),N.deleteSync(ot),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,q=0){E.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);let $=Math.pow(2,-q),F=Math.floor(E.image.width*$),le=Math.floor(E.image.height*$),ge=U!==null?U.x:0,Te=U!==null?U.y:0;R.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,ge,Te,F,le),Me.unbindTexture()},this.copyTextureToTexture=function(E,U,q=null,$=null,F=0){E.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],U=arguments[2],F=arguments[3]||0,q=null);let le,ge,Te,we,Ne,Fe,Ae,Ze,ot,lt=E.isCompressedTexture?E.mipmaps[F]:E.image;q!==null?(le=q.max.x-q.min.x,ge=q.max.y-q.min.y,Te=q.isBox3?q.max.z-q.min.z:1,we=q.min.x,Ne=q.min.y,Fe=q.isBox3?q.min.z:0):(le=lt.width,ge=lt.height,Te=lt.depth||1,we=0,Ne=0,Fe=0),$!==null?(Ae=$.x,Ze=$.y,ot=$.z):(Ae=0,Ze=0,ot=0);let Ht=Re.convert(U.format),Qe=Re.convert(U.type),Ce;U.isData3DTexture?(R.setTexture3D(U,0),Ce=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),Ce=N.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),Ce=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let bi=N.getParameter(N.UNPACK_ROW_LENGTH),et=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ni=N.getParameter(N.UNPACK_SKIP_PIXELS),En=N.getParameter(N.UNPACK_SKIP_ROWS),qt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,lt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,lt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,we),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ne),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fe);let ls=E.isDataArrayTexture||E.isData3DTexture,ct=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let pi=Ee.get(E),cs=Ee.get(U),Jt=Ee.get(pi.__renderTarget),Di=Ee.get(cs.__renderTarget);Me.bindFramebuffer(N.READ_FRAMEBUFFER,Jt.__webglFramebuffer),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ui=0;Ui<Te;Ui++)ls&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,F,Fe+Ui),E.isDepthTexture?(ct&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,F,ot+Ui),N.blitFramebuffer(we,Ne,le,ge,Ae,Ze,le,ge,N.DEPTH_BUFFER_BIT,N.NEAREST)):ct?N.copyTexSubImage3D(Ce,F,Ae,Ze,ot+Ui,we,Ne,le,ge):N.copyTexSubImage2D(Ce,F,Ae,Ze,ot+Ui,we,Ne,le,ge);Me.bindFramebuffer(N.READ_FRAMEBUFFER,null),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ct?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Ce,F,Ae,Ze,ot,le,ge,Te,Ht,Qe,lt.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,F,Ae,Ze,ot,le,ge,Te,Ht,lt.data):N.texSubImage3D(Ce,F,Ae,Ze,ot,le,ge,Te,Ht,Qe,lt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,F,Ae,Ze,le,ge,Ht,Qe,lt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,F,Ae,Ze,lt.width,lt.height,Ht,lt.data):N.texSubImage2D(N.TEXTURE_2D,F,Ae,Ze,le,ge,Ht,Qe,lt);N.pixelStorei(N.UNPACK_ROW_LENGTH,bi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,et),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ni),N.pixelStorei(N.UNPACK_SKIP_ROWS,En),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qt),F===0&&U.generateMipmaps&&N.generateMipmap(Ce),Me.unbindTexture()},this.copyTextureToTexture3D=function(E,U,q=null,$=null,F=0){return E.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,E=arguments[2],U=arguments[3],F=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,q,$,F)},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Me.unbindTexture()},this.resetState=function(){w=0,M=0,C=null,Me.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var Ia=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ws=class extends Bt{constructor(e=null,t=1,i=1,s,a,r,o,l,c=Zt,h=Zt,d,u){super(null,r,o,l,c,h,s,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pa=class extends _t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vn=new ht,Hc=new ht,la=[],Vc=new Pi,a0=new ht,ms=new Ke,gs=new ci,ka=class extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,a0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vn),Vc.copy(e.boundingBox).applyMatrix4(Vn),this.boundingBox.union(Vc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vn),gs.copy(e.boundingSphere).applyMatrix4(Vn),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(i),e.ray.intersectsSphere(gs)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Vn),Hc.multiplyMatrices(i,Vn),ms.matrixWorld=Hc,ms.raycast(e,la);for(let r=0,o=la.length;r<o;r++){let l=la[r];l.instanceId=a,l.object=this,t.push(l)}la.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(s*this.count),s,this.count,cl,gi));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ei=class extends Zi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Na=new H,Da=new H,Gc=new ht,_s=new Qn,ca=new ci,Hr=new H,Wc=new H,mn=class extends Ot{constructor(e=new Mt,t=new ei){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Na.fromBufferAttribute(t,s-1),Da.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Na.distanceTo(Da);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),ca.radius+=a,e.ray.intersectsSphere(ca)===!1)return;Gc.copy(s).invert(),_s.copy(e.ray).applyMatrix4(Gc);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let _=p,m=g-1;_<m;_+=c){let f=h.getX(_),b=h.getX(_+1),y=ha(this,e,_s,l,f,b);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),f=ha(this,e,_s,l,_,m);f&&t.push(f)}}else{let p=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let _=p,m=g-1;_<m;_+=c){let f=ha(this,e,_s,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){let _=ha(this,e,_s,l,g-1,p);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function ha(n,e,t,i,s,a){let r=n.geometry.attributes.position;if(Na.fromBufferAttribute(r,s),Da.fromBufferAttribute(r,a),t.distanceSqToSegment(Na,Da,Hr,Wc)>i)return;Hr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Hr);if(!(l<e.near||l>e.far))return{distance:l,point:Wc.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var qc=new H,$c=new H,ji=class extends mn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)qc.fromBufferAttribute(t,s),$c.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+qc.distanceTo($c);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $o=class extends Zi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xc=new ht,Xo=new Qn,da=new ci,ua=new H,Ua=class extends Ot{constructor(e=new Mt,t=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(s),da.radius+=a,e.ray.intersectsSphere(da)===!1)return;Xc.copy(s).invert(),Xo.copy(e.ray).applyMatrix4(Xc);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=u,_=p;g<_;g++){let m=c.getX(g);ua.fromBufferAttribute(d,m),Yc(ua,m,l,s,e,t,this)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,_=p;g<_;g++)ua.fromBufferAttribute(d,g),Yc(ua,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Yc(n,e,t,i,s,a,r){let o=Xo.distanceSqToPoint(n);if(o<t){let l=new H;Xo.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var As=class extends Bt{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class n extends Mt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let h=[],d=[],u=[],p=[],g=0,_=[],m=i/2,f=0;b(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(p,2));function b(){let v=new H,A=new H,w=0,M=(t-e)/i;for(let C=0;C<=a;C++){let T=[],x=C/a,L=x*(t-e)+e;for(let k=0;k<=s;k++){let D=k/s,O=D*l+o,X=Math.sin(O),B=Math.cos(O);A.x=L*X,A.y=-x*i+m,A.z=L*B,d.push(A.x,A.y,A.z),v.set(X,M,B).normalize(),u.push(v.x,v.y,v.z),p.push(D,1-x),T.push(g++)}_.push(T)}for(let C=0;C<s;C++)for(let T=0;T<a;T++){let x=_[T][C],L=_[T+1][C],k=_[T+1][C+1],D=_[T][C+1];(e>0||T!==0)&&(h.push(x,L,D),w+=3),(t>0||T!==a-1)&&(h.push(L,k,D),w+=3)}c.addGroup(f,w,0),f+=w}function y(v){let A=g,w=new nt,M=new H,C=0,T=v===!0?e:t,x=v===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*x,0),u.push(0,x,0),p.push(.5,.5),g++;let L=g;for(let k=0;k<=s;k++){let O=k/s*l+o,X=Math.cos(O),B=Math.sin(O);M.x=T*B,M.y=m*x,M.z=T*X,d.push(M.x,M.y,M.z),u.push(0,x,0),w.x=X*.5+.5,w.y=B*.5*x+.5,p.push(w.x,w.y),g++}for(let k=0;k<s;k++){let D=A+k,O=L+k;v===!0?h.push(O,O+1,D):h.push(O+1,O,D),C+=3}c.addGroup(f,C,v===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gn=class n extends Mt{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,p=new H,g=new nt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let f=a+m/i*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){let m=_*(i+1);for(let f=0;f<i;f++){let b=f+m,y=b,v=b+i+1,A=b+i+2,w=b+1;o.push(y,v,w),o.push(v,A,w)}}this.setIndex(o),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wt=class n extends Mt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,h=[],d=new H,u=new H,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){let b=[],y=f/i,v=0;f===0&&r===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let w=A/t;d.x=-e*Math.cos(s+w*a)*Math.sin(r+y*o),d.y=e*Math.cos(r+y*o),d.z=e*Math.sin(s+w*a)*Math.sin(r+y*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(w+v,1-y),b.push(c++)}h.push(b)}for(let f=0;f<i;f++)for(let b=0;b<t;b++){let y=h[f][b+1],v=h[f][b],A=h[f+1][b],w=h[f+1][b+1];(f!==0||r>0)&&p.push(y,v,w),(f!==i-1||l<Math.PI)&&p.push(v,A,w)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function pa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function r0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var is=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];i:{e:{let r;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break i}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yo=class extends is{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ql,endingEnd:ql}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case $l:a=e,o=2*t-i;break;case Xl:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:r=e,l=2*i-t;break;case Xl:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,f=-u*m+2*u*_-u*g,b=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,y=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let A=0;A!==o;++A)a[A]=f*r[h+A]+b*r[c+A]+y*r[l+A]+v*r[d+A];return a}},Zo=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)a[u]=r[c+u]*d+r[l+u]*h;return a}},jo=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pa(t,this.TimeBufferType),this.values=pa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pa(e.times,Array),values:pa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case Eo:t=this.InterpolantFactoryMethodLinear;break;case ur:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return ur}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&r0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ur,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let d=o*i,u=r*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Eo;var _n=class extends di{constructor(e,t,i){super(e,t,i)}};_n.prototype.ValueTypeName="bool";_n.prototype.ValueBufferType=Array;_n.prototype.DefaultInterpolation=va;_n.prototype.InterpolantFactoryMethodLinear=void 0;_n.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends di{};Ko.prototype.ValueTypeName="color";var Jo=class extends di{};Jo.prototype.ValueTypeName="number";var Qo=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Yi.slerpFlat(a,0,r,c-o,r,c,l);return a}},Fa=class extends di{InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var yn=class extends di{constructor(e,t,i){super(e,t,i)}};yn.prototype.ValueTypeName="string";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=va;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends di{};el.prototype.ValueTypeName="vector";var Zc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},tl=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},o0=new tl,Cs=class{constructor(e){this.manager=e!==void 0?e:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var il=class extends Cs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=Zc.get(e);if(r!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r;let o=Ss("img");function l(){h(),Zc.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(d){h(),s&&s(d),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var Ba=class extends Cs{constructor(e){super(e)}load(e,t,i,s){let a=new Bt,r=new il(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}};var fl="\\[\\]\\.:\\/",l0=new RegExp("["+fl+"]","g"),ml="[^"+fl+"]",c0="[^"+fl.replace("\\.","")+"]",h0=/((?:WC+[\/:])*)/.source.replace("WC",ml),d0=/(WCOD+)?/.source.replace("WCOD",c0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ml),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ml),f0=new RegExp("^"+h0+d0+u0+p0+"$"),m0=["material","materials","bones","map"],nl=class{constructor(e,t,i){let s=i||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(e){let t=f0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);m0.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=nl;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var jc=new ht,Oa=class{constructor(e,t,i=0,s=1/0){this.ray=new Qn(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(e,t=!0,i=[]){return sl(e,this,i,t),i.sort(Kc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)sl(e[s],this,i,t);return i.sort(Kc),i}};function Kc(n,e){return n.distance-e.distance}function sl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let a=n.children;for(let r=0,o=a.length;r<o;r++)sl(a[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function gl(n=new Date,e="daylight",t=0){let i=n instanceof Date&&!Number.isNaN(n.getTime())?n:new Date,s=Date.UTC(i.getUTCFullYear(),0,0),a=i.getTime(),r=Math.floor((a-s)/864e5),o=-23.44*Math.cos(2*Math.PI/365*(r+10)),c=(12-(i.getUTCHours()+i.getUTCMinutes()/60+i.getUTCSeconds()/3600+(Number.isFinite(t)?t:0)))*15;c=((c+180)%360+360)%360-180;let h=o,d=c;e==="daylight"?(h=22,d=28+(Number.isFinite(t)?t*15:0)):e==="night"&&(h=-o*.65,d=((c+180+180)%360+360)%360-180);let u=(180+d)*(Math.PI/180),p=(90-h)*(Math.PI/180),g=Math.sin(p);return new H(-g*Math.cos(u),Math.cos(p),g*Math.sin(u)).normalize()}var bh=`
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
`,xh=`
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
    float polarDamp = smoothstep(0.992, 0.92, abs(p.y));
    float reliefStrength = mix(1.45, 0.78, uLensOpacity) * texMix * polarDamp;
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

    // --- Refined Ocean Specular Sun-Glint (soft Fresnel glint, zero blown-out white patch) ---
    vec3 H = normalize(L + V);
    vec3 oceanN = normalize(mix(p, N, 0.25));
    float ndh = max(dot(oceanN, H), 0.0);
    float ndvSpec = max(dot(oceanN, V), 0.0);
    float fresnelGlint = 0.70 + 0.30 * pow(1.0 - ndvSpec, 3.0);
    float albedoLuma = dot(dayAlbedo, vec3(0.299, 0.587, 0.114));
    // Keep polar sea ice softly matte rather than glossy liquid water
    float liquidMask = specMask * (1.0 - smoothstep(0.62, 0.85, albedoLuma));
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
  }
`,Sh=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Mh=`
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
`,Th=`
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
`,wh=`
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
`;var tt=10,yt=Math.PI/180,qa=180/Math.PI,g0=6371,vn=11.8,bn=42,Ah=20,Eh=18,Ga=24.2,Wa=115,Ch=75,_0=15,y0=19,v0=22,b0=26,x0=tt+.016,S0=tt+.02,Rh=tt+.032,M0=tt+.036,Lh=tt+.058,Ih=tt+.034,_l=tt+.045,T0=tt+.08,w0=tt+.65,Ph={natural:3462041,heritage:16105048,city:3718648,culture:16478597,wildlife:16486972},kh=["#5c8fb8","#5ba89e","#7ba87a","#c9a75c","#d4885c","#c47888","#947eb8","#6b9fd4"],A0=["#72a5cf","#70bdb3","#90bd8f","#ddbc71","#e49d72","#d78e9e","#ac95cf","#82b4e5"],yl=new H(0,1,0);function st(n,e,t=tt){let i=(180+e)*yt,s=(90-n)*yt,a=Math.sin(s);return new H(-t*a*Math.cos(i),t*Math.cos(s),t*a*Math.sin(i))}function Nh(n){let e=n.length()||1,t=Math.asin(Math.max(-1,Math.min(1,n.y/e)))*qa,i=Math.atan2(-n.z,n.x)*qa;return{lat:t,lon:i}}function Oh(n,e,t,i){let s=(t-n)*yt,a=(i-e)*yt,r=Math.sin(s*.5)**2+Math.cos(n*yt)*Math.cos(t*yt)*Math.sin(a*.5)**2,o=2*Math.atan2(Math.sqrt(r),Math.sqrt(Math.max(0,1-r)));return g0*o}var as=["#d7b278","#7ea88f","#c9898d","#7b9fc4","#bfa0c5","#d79b6c","#78b4af","#b5b473"],ti={tropical:"#2e9c65",desert:"#d7a258",savanna:"#ca8a3f",alpine:"#7f99b8",temperate:"#609a68",boreal:"#3d6f65",mediterranean:"#ba7e5c",island:"#3aa8af",steppe:"#b39a5d",arctic:"#bcd4e8"},zt=[{id:"indo-european",label:"Indo-European",color:"#6b97c7"},{id:"sino-tibetan",label:"Sino-Tibetan",color:"#d2796a"},{id:"afro-asiatic",label:"Afro-Asiatic",color:"#d5aa58"},{id:"niger-congo",label:"Niger-Congo",color:"#58a374"},{id:"austronesian",label:"Austronesian",color:"#43a8a8"},{id:"turkic",label:"Turkic",color:"#c88753"},{id:"japonic",label:"Japonic",color:"#cd7da5"},{id:"koreanic",label:"Koreanic",color:"#9683c8"},{id:"dravidian",label:"Dravidian",color:"#d68e67"},{id:"austroasiatic",label:"Austroasiatic",color:"#8ab35c"},{id:"kra-dai",label:"Kra-Dai",color:"#65b48c"},{id:"uralic",label:"Uralic",color:"#6f85c4"},{id:"indigenous-americas",label:"Indigenous Americas",color:"#be7558"},{id:"other",label:"Mongolic, Kartvelian & Creole",color:"#939fae"}],Et={south_asian_raga:{label:"South Asian Raga",color:"#d68a4c"},middle_east_maqam:{label:"Middle Eastern & Maghreb Maqam",color:"#cfa953"},east_asian_pentatonic:{label:"East Asian Pentatonic",color:"#cb6f72"},southeast_asian_gamelan:{label:"SE Asian Gamelan & Gong",color:"#45a59e"},west_african_polyrhythm:{label:"West African Polyrhythm",color:"#4fa36b"},east_south_african:{label:"East & Southern African",color:"#89af56"},celtic_western_europe:{label:"Celtic & Western European",color:"#6492c2"},mediterranean_iberian:{label:"Mediterranean & Iberian",color:"#c57e64"},nordic_alpine:{label:"Nordic & Alpine Folk",color:"#7ea5bf"},slavic_balkan:{label:"Slavic & Balkan Aksak",color:"#9580c2"},andean_south_america:{label:"Andean & South American",color:"#b7749c"},latin_caribbean:{label:"Latin & Caribbean Rhythm",color:"#d4955e"},north_american_roots:{label:"North American Roots",color:"#6e8db5"},oceanic_polynesian:{label:"Oceanic & Polynesian",color:"#4da9c2"}},Xa={satellite:{id:"satellite",name:"Satellite",label:"Satellite",shortLabel:"Satellite",icon:"\u{1F30D}",description:"NASA Blue Marble terrain, topographic relief, ocean glint & night-side city lights.",legend:[]},political:{id:"political",name:"Political",label:"Political",shortLabel:"Political",icon:"\u{1F5FA}",description:"Sovereign nations shaded in harmonious National Geographic cartographic tones.",legend:[{id:"sovereign",label:"Sovereign Nations",name:"Sovereign Nations",color:"#d7b278"},{id:"neighbors",label:"Adjacent Territories",name:"Adjacent Territories",color:"#7ea88f"},{id:"maritime",label:"Island & Microstate Pins",name:"Island & Microstate Pins",color:"#78b4af"}]},biomes:{id:"biomes",name:"Biomes",label:"Biomes",shortLabel:"Biomes",icon:"\u{1F33F}",description:"Primary ecological biomes shaping wildlife, flora, and human cultures.",legend:[{id:"tropical",label:"Tropical Rainforest",name:"Tropical Rainforest",color:ti.tropical},{id:"temperate",label:"Temperate Forest",name:"Temperate Forest",color:ti.temperate},{id:"boreal",label:"Boreal Taiga",name:"Boreal Taiga",color:ti.boreal},{id:"mediterranean",label:"Mediterranean",name:"Mediterranean",color:ti.mediterranean},{id:"savanna",label:"Savanna",name:"Savanna",color:ti.savanna},{id:"desert",label:"Arid Desert",name:"Arid Desert",color:ti.desert},{id:"steppe",label:"Continental Steppe",name:"Continental Steppe",color:ti.steppe},{id:"alpine",label:"Alpine Highland",name:"Alpine Highland",color:ti.alpine},{id:"island",label:"Oceanic Island",name:"Oceanic Island",color:ti.island},{id:"arctic",label:"Arctic & Subarctic",name:"Arctic & Subarctic",color:ti.arctic}]},languages:{id:"languages",name:"Languages",label:"Languages",shortLabel:"Languages",icon:"\u{1F4AC}",description:"Major linguistic families spanning continents and ancient migrations.",legend:zt.map(n=>({id:n.id,label:n.label,name:n.label,color:n.color}))},music:{id:"music",name:"Music",label:"Music",shortLabel:"Music",icon:"\u{1F3B5}",description:"Fourteen ethnomusicological traditions, modal scales, and instrument realms.",legend:Object.entries(Et).map(([n,e])=>({id:n,label:e.label,name:e.label,color:e.color}))},timezones:{id:"timezones",name:"Time Zones",label:"Time Zones",shortLabel:"Time Zones",icon:"\u{1F552}",description:"Real political country UTC offsets shaded across 15\xB0 ocean meridian bands.",legend:[{id:"utc-zero",label:"Prime Meridian (UTC 0)",name:"Prime Meridian (UTC 0)",color:"#dfb357"},{id:"utc-odd",label:"Political UTC Bands (Cyclic)",name:"Political UTC Bands (Cyclic)",color:"#5ba89e"},{id:"utc-alt",label:"Adjacent UTC Zones",name:"Adjacent UTC Zones",color:"#947eb8"},{id:"idl",label:"International Date Line (\xB1180\xB0)",name:"International Date Line (\xB1180\xB0)",color:"#d47c6a"}]}};function qe(n,e,t){return n<e?e:n>t?t:n}function _i(n){let e=((n+180)%360+360)%360-180;return e===-180&&n>0&&(e=180),e}function Sn(n,e){let t=n-e;return t>180?t-=360:t<-180&&(t+=360),t}function xn(n,e,t,i){let s=n*yt,a=t*yt,r=a-s,o=Sn(i,e)*yt,l=Math.sin(r*.5)**2+Math.cos(s)*Math.cos(a)*Math.sin(o*.5)**2;return 2*Math.atan2(Math.sqrt(l),Math.sqrt(Math.max(0,1-l)))*qa}function E0(n,e,t,i,s,a){let r=Math.max(.2,Math.cos(n*yt)),o=Sn(i,e)*r,l=t-n,c=Sn(a,e)*r,h=s-n,d=c-o,u=h-l;if(Math.abs(d)>120)return Math.min(Math.hypot(o,l),Math.hypot(c,h));let p=d*d+u*u;if(p<1e-10)return Math.hypot(o,l);let g=qe(-(o*d+l*u)/p,0,1),_=o+g*d,m=l+g*u;return Math.hypot(_,m)}function C0(n,e,t,i,s,a){let r=s-t,o=a-i,l=r*r+o*o;if(l<1e-6)return Math.hypot(n-t,e-i);let c=qe(((n-t)*r+(e-i)*o)/l,0,1);return Math.hypot(n-(t+c*r),e-(i+c*o))}function Dh(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Uh(n){return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2}function R0(n){let e=String(n||"").toLowerCase();return e.includes("indo-european")?zt[0].color:e.includes("sino-tibetan")?zt[1].color:e.includes("afro-asiatic")||e.includes("afroasiatic")?zt[2].color:e.includes("niger-congo")?zt[3].color:e.includes("austronesian")?zt[4].color:e.includes("turkic")?zt[5].color:e.includes("japonic")?zt[6].color:e.includes("koreanic")?zt[7].color:e.includes("dravidian")?zt[8].color:e.includes("austroasiatic")?zt[9].color:e.includes("kra-dai")||e.includes("tai-kadai")?zt[10].color:e.includes("uralic")?zt[11].color:e.includes("indigenous")||e.includes("quechua")||e.includes("aymara")||e.includes("tupi")||e.includes("mayan")||e.includes("nahuatl")?zt[12].color:zt[13].color}function L0(n){let e=String(n||"temperate").toLowerCase().trim();return ti[e]||ti.temperate}function I0(n){let e=String(n||"").toLowerCase().trim();return Et[e]?Et[e].color:e.includes("south_asian")||e.includes("raga")?Et.south_asian_raga.color:e.includes("middle_east")||e.includes("maqam")||e.includes("north_african")?Et.middle_east_maqam.color:e.includes("east_asian")||e.includes("pentatonic")?Et.east_asian_pentatonic.color:e.includes("gamelan")||e.includes("southeast_asian")?Et.southeast_asian_gamelan.color:e.includes("west_african")?Et.west_african_polyrhythm.color:e.includes("african")?Et.east_south_african.color:e.includes("celtic")||e.includes("western_europe")?Et.celtic_western_europe.color:e.includes("mediterranean")||e.includes("iberian")?Et.mediterranean_iberian.color:e.includes("nordic")||e.includes("alpine")?Et.nordic_alpine.color:e.includes("slavic")||e.includes("balkan")?Et.slavic_balkan.color:e.includes("andean")||e.includes("south_america")?Et.andean_south_america.color:e.includes("latin")||e.includes("caribbean")?Et.latin_caribbean.color:e.includes("north_american")?Et.north_american_roots.color:e.includes("oceanic")||e.includes("polynesian")?Et.oceanic_polynesian.color:"#7b9fc4"}function Is(n,e,t,i=255){let s=new Uint8Array([n,e,t,i]),a=new ws(s,1,1,Yt);return a.needsUpdate=!0,a}function P0(n,e=1){let t=[],i=90,s=-90,a=1/0,r=-1/0;for(let p of n){if(!Array.isArray(p)||p.length<3)continue;let g;if(typeof p[0]=="number"){g=[];for(let A=0;A+1<p.length;A+=2)g.push([p[A]/e,p[A+1]/e])}else g=p.map(A=>[A[0]/e,A[1]/e]);if(g.length<3)continue;let _=new Array(g.length),m=g[0][0],f=90,b=-90,y=1/0,v=-1/0;for(let A=0;A<g.length;A++){let w=g[A][0],M=g[A][1];if(A>0){for(;w-m>180;)w-=360;for(;w-m<-180;)w+=360}_[A]=[w,M],m=w,M<f&&(f=M),M>b&&(b=M),w<y&&(y=w),w>v&&(v=w)}t.length===0&&(i=f,s=b,a=y,r=v),t.push({pts:g,unwrapped:_,minUnwrappedLon:y,maxUnwrappedLon:v,minLat:f,maxLat:b})}if(t.length===0)return null;let o=Math.min(360,r-a),l=s-i,c=_i((a+r)*.5),h=(i+s)*.5,d=a<-180||r>180,u=o>320&&(i<-75||s>75);return{rings:t,minLat:i,maxLat:s,minUnwrappedLon:a,maxUnwrappedLon:r,lonSpan:o,latSpan:l,centerLon:c,centerLat:h,crossesAntimeridian:d,isPolarCap:u,approxAreaDeg2:o*l*Math.max(.15,Math.cos(h*yt))}}function Fh(n,e,t){let i=!1,s=t.length;for(let a=0,r=s-1;a<s;r=a++){let o=t[a][1],l=t[r][1];if(o>n==l>n)continue;let c=Sn(t[a][0],e),h=Sn(t[r][0],e);if(Math.abs(h-c)>180)continue;let d=(n-o)/(l-o);c+d*(h-c)>0&&(i=!i)}return i}function k0(n,e,t){if(n<t.minLat-.001||n>t.maxLat+.001||!t.isPolarCap&&t.lonSpan<340&&Math.abs(Sn(e,t.centerLon))>t.lonSpan*.5+.5||!Fh(n,e,t.rings[0].pts))return!1;for(let i=1;i<t.rings.length;i++)if(Fh(n,e,t.rings[i].pts))return!1;return!0}function Bh(n,e,t){for(let s of n)for(let a of s.rings){let r=a.pts,o=r.length;if(!(o<2))for(let l=0;l<o;l++){let c=r[l],h=r[(l+1)%o],d=c[0],u=c[1],p=h[0],g=h[1],_=p-d;Math.abs(_)>180&&(_>180?_-=360:_<-180&&(_+=360));let m=g-u,f=Math.hypot(_,m);if(f<1e-5)continue;let b=f>1.6?Math.min(48,Math.ceil(f/1.6)):1,y=st(u,d,e);for(let v=1;v<=b;v++){let A=v/b,w=u+m*A,M=_i(d+_*A),C=st(w,M,e);t.push(y.x,y.y,y.z,C.x,C.y,C.z),y=C}}}}function N0(n,e,t){for(let s of n){let a=s?.rings;if(Array.isArray(a))for(let r of a){if(!Array.isArray(r)||r.length<2)continue;let o=r.length;for(let l=0;l<o-1;l++){let c=r[l],h=r[l+1];if(!c||!h)continue;let d=c[0],u=c[1],p=h[0],g=h[1],_=p-d;if(Math.abs(_)>120)continue;let m=g-u,f=Math.hypot(_,m);if(f<1e-5)continue;let b=f>1.4?Math.min(36,Math.ceil(f/1.4)):1,y=st(u,d,e);for(let v=1;v<=b;v++){let A=v/b,w=st(u+m*A,_i(d+_*A),e);t.push(y.x,y.y,y.z,w.x,w.y,w.z),y=w}}}}}function vl(n,e,t,i,s,a=null,r=0){let o=[0];e.minUnwrappedLon<-180&&o.push(360),e.maxUnwrappedLon>180&&o.push(-360);for(let l of o){n.beginPath();for(let c of e.rings){let h=c.unwrapped;if(!h||h.length<3)continue;let d=(h[0][0]+l+180)/360*t,u=(90-h[0][1])/180*i;n.moveTo(d,u);for(let p=1;p<h.length;p++){let g=(h[p][0]+l+180)/360*t,_=(90-h[p][1])/180*i;n.lineTo(g,_)}if(e.isPolarCap&&Math.abs(h[h.length-1][0]-h[0][0])>300){let p=e.centerLat<0?i:0,g=(h[h.length-1][0]+l+180)/360*t;n.lineTo(g,p),n.lineTo(d,p)}n.closePath()}s&&(n.fillStyle=s,n.fill("evenodd")),a&&r>0&&(n.strokeStyle=a,n.lineWidth=r,n.stroke())}}var D0=`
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
`,U0=`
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
`,F0=`
  varying vec2 vUv;
  uniform float uPinScale;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * instanceMatrix * vec4(position * uPinScale, 1.0);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,B0=`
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
`,O0=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,z0=`
  varying vec2 vUv;
  uniform float uTime;

  void main() {
    float verticalFade = pow(1.0 - vUv.y, 1.65);
    float pulse = 0.82 + 0.18 * sin(uTime * 3.8 - vUv.y * 5.0);
    vec3 col = mix(vec3(1.0, 0.84, 0.42), vec3(0.44, 0.88, 1.0), vUv.y);
    gl_FragColor = vec4(col * 1.15, verticalFade * 0.88 * pulse);
  }
`,$a=class{constructor(e,t={}){this.containerEl=e,this.onSelectCountry=t.onSelectCountry||null,this.onHoverCountry=t.onHoverCountry||null,this.onSelectLandmark=t.onSelectLandmark||null,this.onHoverLandmark=t.onHoverLandmark||null,this.onReticleCountry=t.onReticleCountry||null,this.onCameraChange=t.onCameraChange||null;let i=Array.isArray(t.countries)?t.countries:Object.values(t.countries||{});this.countries=[],this.countryByIso=new Map,this.microstates=[];for(let s of i){if(!s)continue;let a=String(s.iso2||s.code||s.cca2||s.id||"").toUpperCase();if(!a)continue;let r=Number(s.lat??s.centroidLat??s.labelLat??0),o=Number(s.lon??s.lng??s.centroidLon??s.labelLon??0),l=Number(s.area??s.areaKm2??1e4),c=!!(s.isMicrostate||l>0&&l<4500),h={...s,iso2:a,name:s.name||s.commonName||a,lat:Number.isFinite(r)?r:0,lon:Number.isFinite(o)?o:0,capital:s.capital||"",capitalLat:Number.isFinite(Number(s.capitalLat))?Number(s.capitalLat):r,capitalLon:Number.isFinite(Number(s.capitalLon))?Number(s.capitalLon):o,area:Number.isFinite(l)?l:1e4,isMicrostate:c,colorIndex:Number.isFinite(Number(s.colorIndex))?Math.abs(Math.floor(Number(s.colorIndex)))%as.length:Dh(a)%as.length,utcOffset:Number.isFinite(Number(s.utcOffset))?Number(s.utcOffset):Math.round((Number.isFinite(o)?o:0)/15),biome:String(s.biome||s.primaryBiome||"temperate").toLowerCase(),languageFamily:s.languageFamily||s.langFamily||s.language?.family||"Other",musicRegion:s.musicRegion||s.music?.region||"celtic_western_europe"};this.countries.push(h),this.countryByIso.set(a,h),c&&this.microstates.push(h)}this.geoByIso=new Map,this.geoList=[],this._normalizeGeoData(t.geoData),this.camLat=Ah,this.camLon=Eh,this.camDist=Ga,this.velLat=0,this.velLon=0,this._dragSamples=[],this._activePointerIds=new Set,this._didDragInGesture=!1,this._wasMultiTouch=!1,this._lastDragMs=0,this._lastPointerType="mouse",this._onCanvasPointerDown=null,this._onWindowPointerUp=null,this._onWindowPointerCancel=null,this._viewOffsetX=0,this._viewOffsetY=0,this._targetViewOffsetX=0,this._targetViewOffsetY=0,this._flyAnim=null,this.lens="satellite",this._lensOpacityCurrent=0,this._lensOpacityTarget=0,this.sunMode="daylight",this._daylightBoostCurrent=1,this._daylightBoostTarget=1,this._sunDirCurrent=gl(new Date,"daylight"),this._sunDirTarget=this._sunDirCurrent.clone(),this.fogOfWar=!1,this._fogStrengthCurrent=0,this._fogStrengthTarget=0,this.visitedSet=new Set,this.selectedIso2=null,this.hoveredIso2=null,this._hoverActive=!1,this._countryBorderGeoCache=new Map,this._detailIso2=null,this._activeAdmin1=null,this._activeLandmarks=[],this.selectedLandmark=null,this.hoveredLandmark=null,this._admin1LinesMesh=null,this._admin1FadeStartMs=0,this._landmarkPinItems=[],this._detailSharedGeos=[],this._detailVersion=0,this._currentLandmarkPinScale=1,this._currentPearlScale=1,this.radioSpinEnabled=!1,this._lastReticleIso2=null,this._lastReticleCheckMs=0,this._travelArcState=null,this._texturesLoadedCount=0,this._hasTexturesCurrent=0,this._hasTexturesTarget=0,this._hasCloudsTarget=0,this._hasCloudsCurrent=0,this._frameListeners=new Set,this._frameCount=0,this.fps=60,this._fpsAccum=0,this._fpsFrames=0,this._lastFrameMs=0,this._elapsedSec=0,this.renderer=null,this.scene=null,this.camera=null,this.raycaster=new Oa,this._mathPickSphere=new ci(new H(0,0,0),tt),this._tempHitVec=new H,this._pickSphere=null,this._earthMesh=null,this._earthUniforms=null,this._cloudMesh=null,this._cloudUniforms=null,this._atmoMesh=null,this._atmoUniforms=null,this._starPoints=null,this._starUniforms=null,this._bordersMesh=null,this._microstatePinsMesh=null,this._pearlUniforms=null,this._countryDetailGroup=null,this._hoverGroup=null,this._selectGroup=null,this._beaconGroup=null,this._beaconRings=[],this._spireUniforms=null,this._travelArcGroup=null,this._borderHopGroup=null,this._constellationGroup=null,this._lensCanvas=null,this._lensCtx=null,this._lensTexture=null,this._fogCanvas=null,this._fogCtx=null,this._fogTexture=null,this._rafId=null,this._resizeObserver=null,this._onWindowResize=null,this._disposed=!1,this._initialized=!1,this._width=1,this._height=1,this._placeholderTextures=[],this._loadedTextures=[],this._tempVec=new H,this._tempCamDir=new H}_normalizeGeoData(e){if(!e)return;let t=Number.isFinite(Number(e.scale))&&Number(e.scale)>1?Number(e.scale):Number.isFinite(Number(e.coordScale))&&Number(e.coordScale)>1?Number(e.coordScale):1,i=[];if(Array.isArray(e.countries))for(let a of e.countries)a&&i.push([a.iso2||a.id||a.code,a]);else if(e.countries&&typeof e.countries=="object")for(let[a,r]of Object.entries(e.countries))r&&i.push([r.iso2||a,r]);else if(Array.isArray(e.features))for(let a of e.features){if(!a)continue;let r=a.properties?.iso2||a.properties?.ISO_A2||a.id;i.push([r,a])}let s=e.microstates||e.pins;if(Array.isArray(s))for(let a of s){let r=String(a?.iso2||a?.code||a||"").toUpperCase(),o=this.countryByIso.get(r);o&&!o.isMicrostate&&(o.isMicrostate=!0,this.microstates.push(o))}for(let[a,r]of i){let o=String(a||"").toUpperCase();if(!o)continue;let l=this._extractPolygonRingSets(r);if(l.length===0)continue;let c=t;if(c===1){let f=l[0]?.[0]?.[0],b=Array.isArray(f)?f[0]:f;typeof b=="number"&&Math.abs(b)>360&&(c=Math.abs(b)>36e3?1e4:100)}let h=[];for(let f of l){let b=P0(f,c);b&&h.push(b)}if(h.length===0)continue;let d=this.countryByIso.get(o),u=h[0];if(h.length>1){let f=-1/0;for(let b of h){let y=d?1+xn(d.lat,d.lon,b.centerLat,b.centerLon)*.12:1,v=b.approxAreaDeg2/y;v>f&&(f=v,u=b)}}let p=null,g=r.properties?.mainBbox||r.mainBbox;if(Array.isArray(g)&&g.length===4){let f=Math.abs(g[3]-g[1]),b=Math.abs(g[2]-g[0]),y=(g[1]+g[3])*.5;p=Math.max(f,Math.min(72,b*Math.max(.28,Math.cos(y*yt))))}let _={iso2:o,polygons:h,primaryPoly:u,mainSpanDeg:p,area:d?.area??u.approxAreaDeg2*1e4},m=this.geoByIso.get(o);m?m.polygons.push(...h):(this.geoByIso.set(o,_),this.geoList.push(_))}}_extractPolygonRingSets(e){let t=e.geometry||(e.type==="Polygon"||e.type==="MultiPolygon"?e:null);if(t&&Array.isArray(t.coordinates)){if(t.type==="Polygon")return[t.coordinates];if(t.type==="MultiPolygon")return t.coordinates}let i=e.polygons||e.rings||e.coords||e.coordinates;if(!Array.isArray(i)||i.length===0)return[];let s=i[0];if(!Array.isArray(s))return[[i]];if(typeof s[0]=="number")return s.length===2&&i.length>=3&&Array.isArray(i[1])&&i[1].length===2?[[i]]:i.map(a=>[a]);if(Array.isArray(s[0])){if(typeof s[0][0]=="number")return i.map(a=>[a]);if(Array.isArray(s[0][0]))return i}return[]}async init(){if(this._initialized||this._disposed)return;this._initialized=!0;let e=this.containerEl?.getBoundingClientRect?.()||{width:1280,height:800};this._width=Math.max(1,Math.round(e.width||window.innerWidth||1280)),this._height=Math.max(1,Math.round(e.height||window.innerHeight||800)),this.renderer=new La({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(this._width,this._height,!1),this.renderer.toneMapping=al,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=Pt,this.renderer.setClearColor(198418,1);let t=this.renderer.domElement;t.style.width="100%",t.style.height="100%",t.style.display="block",t.style.touchAction="none",this.containerEl&&(this.containerEl.innerHTML="",this.containerEl.appendChild(t)),this.scene=new Ia,this.camera=new Dt(42,this._width/this._height,.25,420),this.camDist=this.getDefaultDistance(),this._applyCameraTransform(),this._onCanvasPointerDown=r=>{this._disposed||(this._lastPointerType=r.pointerType||"mouse",this._activePointerIds.add(r.pointerId),this._activePointerIds.size>=2&&(this._wasMultiTouch=!0),this.velLat=0,this.velLon=0,this._dragSamples.length=0,this._didDragInGesture=!1)};let i=(r,o)=>{if(this._disposed||!this._activePointerIds.delete(r.pointerId)||this._activePointerIds.size>0)return;let l=!o&&this._didDragInGesture&&!this._wasMultiTouch;this._didDragInGesture=!1,this._wasMultiTouch=!1,l?this._commitReleaseFlingVelocity(performance.now()):(this.velLon=0,this.velLat=0),this._dragSamples.length=0};this._onWindowPointerUp=r=>i(r,!1),this._onWindowPointerCancel=r=>i(r,!0),t.addEventListener("pointerdown",this._onCanvasPointerDown,{passive:!0}),window.addEventListener("pointerup",this._onWindowPointerUp,{passive:!0}),window.addEventListener("pointercancel",this._onWindowPointerCancel,{passive:!0}),this._initDynamicCanvases(),this._buildStarfield(),this._buildEarthAndAtmosphere(),this._buildCountryBorders(),this._buildMicrostatePins(),this._buildDynamicOverlayGroups(),this._buildCapitalBeacon();let s=new Wt(tt,48,32),a=new St({visible:!1});this._pickSphere=new Ke(s,a),this.scene.add(this._pickSphere),this._loadEarthTextures(),this._onWindowResize=()=>this.resize(),window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver<"u"&&this.containerEl&&(this._resizeObserver=new ResizeObserver(()=>this.resize()),this._resizeObserver.observe(this.containerEl)),this._lastFrameMs=performance.now(),this._renderFrame(this._lastFrameMs),this._scheduleNextFrame()}_initDynamicCanvases(){this._lensCanvas=document.createElement("canvas"),this._lensCanvas.width=2048,this._lensCanvas.height=1024,this._lensCtx=this._lensCanvas.getContext("2d"),this._lensTexture=new As(this._lensCanvas),this._lensTexture.colorSpace=Pt,this._lensTexture.wrapS=pn,this._lensTexture.wrapT=li,this._lensTexture.minFilter=mi,this._lensTexture.magFilter=Ut,this._lensTexture.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this._fogCanvas=document.createElement("canvas"),this._fogCanvas.width=1024,this._fogCanvas.height=512,this._fogCtx=this._fogCanvas.getContext("2d"),this._fogCtx.fillStyle="#000000",this._fogCtx.fillRect(0,0,1024,512),this._fogTexture=new As(this._fogCanvas),this._fogTexture.colorSpace=oi,this._fogTexture.wrapS=pn,this._fogTexture.wrapT=li,this._fogTexture.minFilter=Ut,this._fogTexture.magFilter=Ut,this._fogTexture.generateMipmaps=!1,this._fogTexture.needsUpdate=!0}_buildStarfield(){let i=new Float32Array(7800),s=new Float32Array(2600*3),a=new Float32Array(2600),r=new Float32Array(2600),o=133742,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296),c=[new Oe("#cadcff"),new Oe("#eef4ff"),new Oe("#fff9ed"),new Oe("#ffe5be"),new Oe("#ffd0a6")],h=new hi(.62,.35,-.48),d=new H;for(let g=0;g<2600;g++){let _=125+l()*58;if(g<720){let b=l()*Math.PI*2,y=(l()+l()+l()-1.5)*.24,v=Math.cos(y);d.set(Math.cos(b)*v*_,Math.sin(y)*_,Math.sin(b)*v*_),d.applyEuler(h),a[g]=.8+Math.pow(l(),2.2)*1.9}else{let b=l()*2-1,y=l()*Math.PI*2,v=Math.sqrt(Math.max(0,1-b*b));d.set(v*Math.cos(y)*_,b*_,v*Math.sin(y)*_),a[g]=1+Math.pow(l(),2.8)*3.1}i[g*3]=d.x,i[g*3+1]=d.y,i[g*3+2]=d.z;let m=c[Math.floor(l()*c.length)],f=g<720?.35+l()*.45:.48+l()*.52;s[g*3]=m.r*f,s[g*3+1]=m.g*f,s[g*3+2]=m.b*f,r[g]=l()*Math.PI*2}let u=new Mt;u.setAttribute("position",new _t(i,3)),u.setAttribute("color",new _t(s,3)),u.setAttribute("aSize",new _t(a,1)),u.setAttribute("aPhase",new _t(r,1)),this._starUniforms={uTime:{value:0},uPixelRatio:{value:this.renderer.getPixelRatio()}};let p=new At({vertexShader:D0,fragmentShader:U0,uniforms:this._starUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,blending:$i});this._starPoints=new Ua(u,p),this._starPoints.frustumCulled=!1,this.scene.add(this._starPoints)}_buildEarthAndAtmosphere(){let e=Is(18,42,86,255),t=Is(4,8,18,255),i=Is(128,128,128,255),s=Is(128,128,255,255),a=Is(0,0,0,255);this._placeholderTextures.push(e,t,i,s,a);let r=new Wt(tt,128,64);this._earthUniforms={uDayMap:{value:e},uNightMap:{value:t},uSpecMap:{value:i},uNormalMap:{value:s},uLensMap:{value:this._lensTexture},uFogMap:{value:this._fogTexture},uSunDir:{value:this._sunDirCurrent.clone()},uLensOpacity:{value:0},uFogStrength:{value:0},uDaylightBoost:{value:this._daylightBoostCurrent},uHasTextures:{value:0}};let o=new At({vertexShader:bh,fragmentShader:xh,uniforms:this._earthUniforms});this._earthMesh=new Ke(r,o),this._earthMesh.renderOrder=1,this.scene.add(this._earthMesh);let l=new Wt(T0,96,48);this._cloudUniforms={uCloudMap:{value:a},uSunDir:{value:this._sunDirCurrent.clone()},uDaylightBoost:{value:this._daylightBoostCurrent},uOpacity:{value:.34},uTime:{value:0},uHasClouds:{value:0}};let c=new At({vertexShader:Th,fragmentShader:wh,uniforms:this._cloudUniforms,transparent:!0,depthWrite:!1});this._cloudMesh=new Ke(l,c),this._cloudMesh.renderOrder=3,this.scene.add(this._cloudMesh);let h=new Wt(w0,72,48);this._atmoUniforms={uSunDir:{value:this._sunDirCurrent.clone()},uDaylightBoost:{value:this._daylightBoostCurrent}};let d=new At({vertexShader:Sh,fragmentShader:Mh,uniforms:this._atmoUniforms,side:kt,transparent:!0,blending:$i,depthWrite:!1});this._atmoMesh=new Ke(h,d),this._atmoMesh.renderOrder=5,this.scene.add(this._atmoMesh)}_loadEarthTextures(){let e=new Ba,t=Math.min(8,this.renderer?.capabilities?.getMaxAnisotropy?.()||4),i=(a,r)=>(a.colorSpace=r?Pt:oi,a.wrapS=pn,a.wrapT=li,a.minFilter=mi,a.magFilter=Ut,a.generateMipmaps=!0,a.anisotropy=t,a.needsUpdate=!0,this._loadedTextures.push(a),a),s=(a,r,o)=>{e.load(a,l=>{if(this._disposed){l.dispose();return}o(i(l,r))},void 0,()=>{})};s("assets/textures/earth_day.jpg",!0,a=>{this._earthUniforms.uDayMap.value=a,this._hasTexturesTarget=1}),s("assets/textures/earth_night.jpg",!0,a=>{this._earthUniforms.uNightMap.value=a}),s("assets/textures/earth_specular.jpg",!1,a=>{this._earthUniforms.uSpecMap.value=a}),s("assets/textures/earth_normal.jpg",!1,a=>{this._earthUniforms.uNormalMap.value=a}),s("assets/textures/earth_clouds.jpg",!1,a=>{this._cloudUniforms.uCloudMap.value=a,this._hasCloudsTarget=1})}_buildCountryBorders(){let e=[];for(let s of this.geoList)Bh(s.polygons,x0,e);let t=new Mt;t.setAttribute("position",new pt(e,3));let i=new ei({color:14412542,transparent:!0,opacity:.36,depthWrite:!1});this._bordersMesh=new ji(t,i),this._bordersMesh.renderOrder=2,this.scene.add(this._bordersMesh)}_buildMicrostatePins(){if(this.microstates.length===0)return;let e=new ts(.24,.24);this._pearlUniforms={uTime:{value:0},uOpacity:{value:.92},uPinScale:{value:1}};let t=new At({vertexShader:F0,fragmentShader:B0,uniforms:this._pearlUniforms,transparent:!0,depthWrite:!1,side:wt}),i=new ka(e,t,this.microstates.length),s=new Ot,a=new H,r=new H;for(let o=0;o<this.microstates.length;o++){let l=this.microstates[o];a.copy(st(l.lat,l.lon,Ih)),r.copy(a).multiplyScalar(2),s.position.copy(a),s.lookAt(r),s.scale.setScalar(1),s.updateMatrix(),i.setMatrixAt(o,s.matrix)}i.instanceMatrix.needsUpdate=!0,i.renderOrder=4,this._microstatePinsMesh=i,this.scene.add(i)}_buildDynamicOverlayGroups(){this._countryDetailGroup=new Ft,this._countryDetailGroup.renderOrder=4,this.scene.add(this._countryDetailGroup),this._hoverGroup=new Ft,this._hoverGroup.renderOrder=4,this.scene.add(this._hoverGroup),this._selectGroup=new Ft,this._selectGroup.renderOrder=4,this.scene.add(this._selectGroup),this._travelArcGroup=new Ft,this._travelArcGroup.renderOrder=5,this.scene.add(this._travelArcGroup),this._borderHopGroup=new Ft,this._borderHopGroup.renderOrder=5,this.scene.add(this._borderHopGroup),this._constellationGroup=new Ft,this._constellationGroup.renderOrder=5,this.scene.add(this._constellationGroup)}_buildCapitalBeacon(){let e=new Ft;e.visible=!1,e.renderOrder=6;let t=new Wt(.068,16,12),i=new St({color:16708551,transparent:!0,opacity:.96}),s=new Ke(t,i);e.add(s),this._beaconRings=[];for(let c=0;c<2;c++){let h=new gn(.11,.145,32);h.rotateX(-Math.PI/2);let d=new St({color:c===0?16498468:3718648,transparent:!0,opacity:.78,side:wt,depthWrite:!1}),u=new Ke(h,d);u.position.y=.015,e.add(u),this._beaconRings.push({mesh:u,phaseOffset:c*.5})}let a=.95,r=new Es(.008,.048,a,12,1,!0);r.translate(0,a*.5,0),this._spireUniforms={uTime:{value:0}};let o=new At({vertexShader:O0,fragmentShader:z0,uniforms:this._spireUniforms,transparent:!0,depthWrite:!1,side:wt,blending:$i}),l=new Ke(r,o);e.add(l),this._beaconGroup=e,this.scene.add(e)}_getCountryBorderGeo(e,t){let i=`${e}:${t.toFixed(3)}`;if(this._countryBorderGeoCache.has(i))return this._countryBorderGeoCache.get(i);let s=this.geoByIso.get(e);if(!s)return null;let a=[];if(Bh(s.polygons,t,a),a.length===0)return null;let r=new Mt;return r.setAttribute("position",new pt(a,3)),this._countryBorderGeoCache.set(i,r),r}_createSurfaceRing(e,t,i,s,a,r,o){let l=new gn(i,s,36),c=new St({color:a,transparent:!0,opacity:r,side:wt,depthWrite:!1}),h=new Ke(l,c),d=st(e,t,o);return h.position.copy(d),h.lookAt(d.clone().multiplyScalar(2)),h}_clearGroup(e,t=!1){if(e)for(;e.children.length>0;){let i=e.children[0];e.remove(i),i.children&&i.children.length>0&&this._clearGroup(i,t),i.geometry&&(!t||i.userData?.ownGeo)&&i.geometry.dispose(),i.material&&(Array.isArray(i.material)?i.material.forEach(s=>s.dispose()):i.material.dispose())}}_updateHoverVisual(e){if(!this._hoverGroup||(this._clearGroup(this._hoverGroup,!0),!e||e===this.selectedIso2))return;let t=this._getCountryBorderGeo(e,Rh);if(t){let s=new ei({color:12248829,transparent:!0,opacity:.9,depthWrite:!1});this._hoverGroup.add(new ji(t,s))}let i=this.countryByIso.get(e);if(i&&(i.isMicrostate||!t)){let s=this._createSurfaceRing(i.lat,i.lon,.13,.18,16639626,.92,Rh+.01);s.userData.ownGeo=!0,s.userData.adaptiveRing=!0,s.scale.setScalar(this._currentPearlScale),this._hoverGroup.add(s)}}_updateSelectVisual(e){if(!this._selectGroup)return;if(this._clearGroup(this._selectGroup,!0),!e){this._beaconGroup&&(this._beaconGroup.visible=!1);return}let t=this._getCountryBorderGeo(e,M0);if(t){let a=new ei({color:16707722,transparent:!0,opacity:1,depthWrite:!1});this._selectGroup.add(new ji(t,a))}let i=this._getCountryBorderGeo(e,Lh);if(i){let a=new ei({color:3718648,transparent:!0,opacity:.72,depthWrite:!1});this._selectGroup.add(new ji(i,a))}let s=this.countryByIso.get(e);if(s){if(s.isMicrostate||!t){let a=this._createSurfaceRing(s.lat,s.lon,.16,.23,16707722,.98,Lh+.006);a.userData.ownGeo=!0,a.userData.adaptiveRing=!0,a.scale.setScalar(this._currentPearlScale),this._selectGroup.add(a)}if(this._beaconGroup){let a=Number.isFinite(s.capitalLat)?s.capitalLat:s.lat,r=Number.isFinite(s.capitalLon)?s.capitalLon:s.lon,o=st(a,r,tt+.025),l=o.clone().normalize();this._beaconGroup.position.copy(o),this._beaconGroup.quaternion.setFromUnitVectors(yl,l),this._beaconGroup.visible=!0}}}_buildGeodesicArcGeometry(e,t,i,s,a,r=68,o=null,l=null){let c=st(e,t,1).normalize(),h=st(i,s,1).normalize(),d=qe(c.dot(h),-1,1),u=Math.acos(d),p=new Float32Array((r+1)*3),g=o&&l?new Float32Array((r+1)*3):null,_=o?new Oe(o):null,m=l?new Oe(l):null,f=new Oe,b=new H,y=null;u>Math.PI-.005&&(y=new H(0,1,0).cross(c),y.lengthSq()<1e-4&&y.set(1,0,0).cross(c),y.normalize());for(let A=0;A<=r;A++){let w=A/r;if(u<1e-4)b.copy(c);else if(y)b.copy(c).applyAxisAngle(y,u*w);else{let C=Math.sin(u),T=Math.sin((1-w)*u)/C,x=Math.sin(w*u)/C;b.set(c.x*T+h.x*x,c.y*T+h.y*x,c.z*T+h.z*x).normalize()}let M=tt+.045+Math.sin(w*Math.PI)*a;p[A*3]=b.x*M,p[A*3+1]=b.y*M,p[A*3+2]=b.z*M,g&&_&&m&&(f.copy(_).lerp(m,w),g[A*3]=f.r,g[A*3+1]=f.g,g[A*3+2]=f.b)}let v=new Mt;return v.setAttribute("position",new _t(p,3)),g&&v.setAttribute("color",new _t(g,3)),{geo:v,positions:p,count:r+1}}_spawnTravelArc(e,t){if(this._clearGroup(this._travelArcGroup),this._travelArcState=null,!e||!t||e===t)return;let i=this.countryByIso.get(e),s=this.countryByIso.get(t);if(!i||!s)return;let a=xn(i.lat,i.lon,s.lat,s.lon)*yt,r=Math.min(3.5,.35+a*1.45),{geo:o,positions:l,count:c}=this._buildGeodesicArcGeometry(i.lat,i.lon,s.lat,s.lon,r,72,"#38bdf8","#fde047");o.setDrawRange(0,2);let h=new ei({vertexColors:!0,transparent:!0,opacity:.92,depthWrite:!1}),d=new mn(o,h);this._travelArcGroup.add(d);let u=new Wt(.085,12,10),p=new St({color:16710083,transparent:!0,opacity:.95}),g=new Ke(u,p);g.position.set(l[0],l[1],l[2]),this._travelArcGroup.add(g),this._travelArcState={geo:o,mat:h,positions:l,count:c,comet:g,cometMat:p,startMs:performance.now(),durationMs:950}}setCountryDetail(e,t={}){let i=e?String(e).toUpperCase():null,s=i&&this._detailIso2===i?this.selectedLandmark:null;if(this.clearCountryDetail(),!i||!this._countryDetailGroup)return;let{admin1:a=null,landmarks:r=[]}=t||{};this._detailIso2=i,this._activeAdmin1=a,this._detailVersion+=1;let o=Array.isArray(a?.states)?a.states:Array.isArray(a)?a:[];if(o.length>0){let b=[];if(N0(o,S0,b),b.length>0){let y=new Mt;y.setAttribute("position",new pt(b,3));let v=new ei({color:16115400,transparent:!0,opacity:0,depthWrite:!1}),A=new ji(y,v);A.renderOrder=3,A.userData.ownGeo=!0,this._admin1LinesMesh=A,this._admin1FadeStartMs=performance.now(),this._countryDetailGroup.add(A)}}let l=Array.isArray(r)?r.filter(b=>b&&Number.isFinite(Number(b.lat))&&Number.isFinite(Number(b.lon))).map((b,y)=>({...b,id:b.id||`${i}_lm_${y}`,name:String(b.name||"Landmark"),lat:Number(b.lat),lon:Number(b.lon),kind:String(b.kind||"heritage").toLowerCase()})):[];if(this._activeLandmarks=l,l.length===0)return;let c=.22,h=new Es(.0045,.012,c,8,1,!0);h.translate(0,c*.5,0);let d=new Wt(.042,14,12),u=new Wt(.019,10,8),p=new Wt(.072,12,10),g=new gn(.052,.078,28);g.rotateX(-Math.PI/2);let _=new gn(.088,.128,36);_.rotateX(-Math.PI/2),this._detailSharedGeos.push(h,d,u,p,g,_);let m=this._computeLandmarkPinScale();this._currentLandmarkPinScale=m;let f=performance.now();this._admin1FadeStartMs||(this._admin1FadeStartMs=f);for(let b=0;b<l.length;b++){let y=l[b],v=Ph[y.kind]??Ph.heritage,A=new Ft,w=st(y.lat,y.lon,_l),M=w.clone().normalize();A.position.copy(w),A.quaternion.setFromUnitVectors(yl,M),A.scale.setScalar(m),A.renderOrder=6;let C=new St({color:v,transparent:!0,opacity:.72,side:wt,depthWrite:!1,blending:$i}),T=new Ke(h,C);A.add(T);let x=new St({color:v,transparent:!0,opacity:.96,depthWrite:!1}),L=new Ke(d,x);L.position.y=c+.018,A.add(L);let k=new St({color:16776171,transparent:!0,opacity:.95,depthWrite:!1}),D=new Ke(u,k);D.position.y=c+.018,A.add(D);let O=new St({color:v,transparent:!0,opacity:.34,depthWrite:!1,blending:$i}),X=new Ke(p,O);X.position.y=c+.018,A.add(X);let B=new St({color:v,transparent:!0,opacity:.75,side:wt,depthWrite:!1}),Y=new Ke(g,B);Y.position.y=.004,A.add(Y);let G=new St({color:16638023,transparent:!0,opacity:.94,side:wt,depthWrite:!1}),te=new Ke(_,G);te.position.y=.008,te.visible=!1,A.add(te),this._countryDetailGroup.add(A),this._landmarkPinItems.push({landmark:y,group:A,stemMat:C,orbMat:x,coreMat:k,haloMat:O,ringMesh:Y,ringMat:B,selectedRingMesh:te,selRingMat:G,phaseOffset:b*.27%1,currentBoost:1,stemTopLocalY:c+.018})}if(s){let b=this._activeLandmarks.find(y=>y.id&&y.id===s.id||y.name===s.name&&Math.abs(y.lat-s.lat)<.01&&Math.abs(y.lon-s.lon)<.01);if(b){this.selectedLandmark=b;for(let y of this._landmarkPinItems)y.selectedRingMesh.visible=y.landmark===b}}}clearCountryDetail(){this._countryDetailGroup&&this._clearGroup(this._countryDetailGroup,!0);for(let e of this._detailSharedGeos)e.dispose();this._detailSharedGeos=[],this._admin1LinesMesh=null,this._admin1FadeStartMs=0,this._landmarkPinItems=[],this._activeAdmin1=null,this._activeLandmarks=[],this._detailIso2=null,this.selectedLandmark=null,this.hoveredLandmark!==null&&(this.hoveredLandmark=null,this.onHoverLandmark?.(null,null,null)),this._detailVersion+=1}getActiveLandmarks(){return this._activeLandmarks.slice()}getCountryDetail(){return{iso2:this._detailIso2,admin1:this._activeAdmin1,landmarks:this._activeLandmarks,selectedLandmark:this.selectedLandmark,hoveredLandmark:this.hoveredLandmark,version:this._detailVersion}}clearSelectedLandmark(){if(this.selectedLandmark){this.selectedLandmark=null;for(let e of this._landmarkPinItems)e.selectedRingMesh.visible=!1;this._detailVersion+=1}}focusLandmark(e,{fly:t=!0,notify:i=!0}={}){if(!e)return null;let s=null;if(typeof e=="string"){let a=e.toLowerCase();s=this._activeLandmarks.find(r=>r.id?.toLowerCase()===a||r.name?.toLowerCase()===a)||null}else s=this._activeLandmarks.find(a=>a===e||a.id&&a.id===e.id||a.name===e.name&&Math.abs(a.lat-Number(e.lat))<.01&&Math.abs(a.lon-Number(e.lon))<.01)||e;if(!s||!Number.isFinite(Number(s.lat))||!Number.isFinite(Number(s.lon)))return null;this.selectedLandmark=s,this._detailVersion+=1;for(let a of this._landmarkPinItems){let r=a.landmark===s||a.landmark.id&&a.landmark.id===s.id||a.landmark.name===s.name;a.selectedRingMesh.visible=r}if(t){let a=qe(Math.min(this.camDist*.88,13.4),vn+.4,14.8);this.flyToLatLon(s.lat,s.lon,a,{durationMs:720})}if(i){let a=this._detailIso2?this.countryByIso.get(this._detailIso2)||null:this.selectedIso2&&this.countryByIso.get(this.selectedIso2)||null,r=this.projectLatLon(s.lat,s.lon);this.onSelectLandmark?.(s,a,r)}return s}selectLandmark(e,t={}){return this.focusLandmark(e,t)}_computeLandmarkPinScale(){return qe((this.camDist-tt)/4.2,.42,1.45)}_computeAdaptivePearlScale(){let e=(this.camera?.fov||42)*.5*yt,i=2*Math.max(.35,(this.camDist-tt)*Math.tan(e))/Math.max(this._height,1),a=15+qe((24-this.camDist)/11,0,1)*4.5;return qe(a*i/.24,.14,1.35)}_projectWorldPoint(e){if(!this.camera)return{x:0,y:0,visible:!1};let t=this._tempVec.copy(e).normalize(),i=this._tempCamDir.copy(this.camera.position).sub(e).normalize(),s=t.dot(i)>.05,a=e.clone().project(this.camera),r=(a.x*.5+.5)*this._width,o=(-a.y*.5+.5)*this._height;return{x:r,y:o,visible:s&&a.z<=1}}pickLandmarkAtScreen(e,t){if(!this._activeLandmarks.length||!this.camera||!this.containerEl||!Number.isFinite(e)||!Number.isFinite(t))return null;let i=this.containerEl.getBoundingClientRect();if(i.width<=0||i.height<=0)return null;let s=e-i.left,a=t-i.top,r=this._lastPointerType==="touch"?b0:v0;this.camera.updateMatrixWorld();let l=.238*(this._currentLandmarkPinScale||this._computeLandmarkPinScale()),c=null,h=r;for(let d of this._activeLandmarks){let u=st(d.lat,d.lon,_l),p=this._projectWorldPoint(u);if(!p.visible)continue;let g=st(d.lat,d.lon,_l+l),_=this._projectWorldPoint(g),m=_.visible?C0(s,a,p.x,p.y,_.x,_.y):Math.hypot(s-p.x,a-p.y);m<=h&&(h=m,c=d)}return c}_pickMicrostatePinAtLocalPx(e,t,i,s=1/0){if(!this.microstates.length||!this.camera)return null;let a=null,r=i;for(let o of this.microstates){if(o.area>s)continue;let l=st(o.lat,o.lon,Ih),c=this._projectWorldPoint(l);if(!c.visible)continue;let h=Math.hypot(e-c.x,t-c.y);h<=r&&(r=h,a=o.iso2)}return a}pickAtScreen(e,t){if(!this.camera||!this.containerEl||!Number.isFinite(e)||!Number.isFinite(t))return null;let i=this.containerEl.getBoundingClientRect();if(i.width<=0||i.height<=0)return null;let s=e-i.left,a=t-i.top,r=s/i.width*2-1,o=-(a/i.height)*2+1;if(r<-1.02||r>1.02||o<-1.02||o>1.02)return null;this.camera.updateMatrixWorld(),this.raycaster.setFromCamera({x:r,y:o},this.camera);let l=this._tempHitVec;if(!this.raycaster.ray.intersectSphere(this._mathPickSphere,l))return null;let{lat:c,lon:h}=Nh(l),d=this._lastPointerType==="touch"?y0:_0,u=this._pickPolygonAtLatLon(c,h);if(u){if(this.countryByIso.get(u)?.isMicrostate)return u;let b=this.camDist<18?.85:.45,y=this._pickMicrostatePinAtLocalPx(s,a,b,5);return y||u}if(this._activeLandmarks.length>0&&this._detailIso2&&this.pickLandmarkAtScreen(e,t))return this._detailIso2;let p=this._pickMicrostatePinAtLocalPx(s,a,d);if(p)return p;let g=null,_=.45,m=1/0;for(let f of this.countries){let b=xn(c,h,f.capitalLat,f.capitalLon);(b<_-.02||Math.abs(b-_)<=.02&&f.area<m)&&b<=.45&&(_=b,m=f.area,g=f.iso2)}return g||this._snapNearestCoastline(c,h,1.6)}_pickPolygonAtLatLon(e,t){let i=null,s=1/0;for(let a of this.geoList)for(let r of a.polygons)if(k0(e,t,r)){a.area<s&&(s=a.area,i=a.iso2);break}return i}_snapNearestCoastline(e,t,i=1.6){let s=null,a=i,r=1/0;for(let o of this.geoList){let l=!1;for(let c of o.polygons){if(e<c.minLat-i||e>c.maxLat+i||!c.isPolarCap&&c.lonSpan<340&&Math.abs(Sn(t,c.centerLon))>c.lonSpan*.5+i+1)continue;l=!0;let h=c.rings[0].pts,d=h.length,u=d>240?2:1;for(let p=0;p<d;p+=u){let g=h[p],_=h[(p+u)%d],m=E0(e,t,g[1],g[0],_[1],_[0]);(m<a-.025||Math.abs(m-a)<=.025&&o.area<r)&&m<=i&&(a=m,r=o.area,s=o.iso2)}}if(l){let c=this.countryByIso.get(o.iso2);if(c){let h=Math.min(xn(e,t,c.lat,c.lon),xn(e,t,c.capitalLat,c.capitalLon));(h<a-.025||Math.abs(h-a)<=.025&&o.area<r)&&h<=i&&(a=h,r=o.area,s=o.iso2)}}}return s}_pickCountryAtLatLon(e,t){let i=this._pickPolygonAtLatLon(e,t);return i||this._snapNearestCoastline(e,t,1.6)}isOceanAtLatLon(e,t){return this._pickPolygonAtLatLon(e,t)===null}clearHover(){let e=this.hoveredIso2!==null,t=this.hoveredLandmark!==null;e&&(this.hoveredIso2=null,this._updateHoverVisual(null)),t&&(this.hoveredLandmark=null,this.onHoverLandmark?.(null,null,null)),(e||t||this._hoverActive)&&(this._hoverActive=!1,this.renderer?.domElement&&(this.renderer.domElement.style.cursor=""),this.onHoverCountry?.(null,null,null))}hoverAtScreen(e,t){if(e==null||t==null)return this.clearHover(),null;let i=this.pickLandmarkAtScreen(e,t);i!==this.hoveredLandmark?(this.hoveredLandmark=i,this.onHoverLandmark?.(i,i?e:null,i?t:null)):i&&this.onHoverLandmark?.(i,e,t);let s=i&&this._detailIso2?this._detailIso2:this.pickAtScreen(e,t);s!==this.hoveredIso2&&(this.hoveredIso2=s,this._updateHoverVisual(s));let a=s&&this.countryByIso.get(s)||null;return this._hoverActive=!!(a||i),this.renderer?.domElement&&(this.renderer.domElement.style.cursor=i||a?"pointer":""),this.onHoverCountry?.(a,e,t),a}selectCountry(e,{fly:t=!0,prevIso2:i=null}={}){let s=e?String(e).toUpperCase():null;if(!s||!this.countryByIso.has(s)){this.clearSelection();return}this.clearHover();let a=i?String(i).toUpperCase():this.selectedIso2;if(this._detailIso2&&this._detailIso2!==s&&this.clearCountryDetail(),this.selectedIso2=s,this._updateSelectVisual(s),a&&a!==s&&this._spawnTravelArc(a,s),t){let r=this.countryByIso.get(s),o=this._computeSmartFramingDist(s,r);this.flyToLatLon(r.lat,r.lon,o,{durationMs:1150})}}clearSelection(){this.selectedIso2=null,this._updateSelectVisual(null),this.clearCountryDetail(),this._clearGroup(this._travelArcGroup),this._travelArcState=null}_computeSmartFramingDist(e,t){let i=this.geoByIso.get(e),s=this._width/Math.max(this._height,1),a=s<1?1/Math.max(s,.78):1;if(t?.isMicrostate||t?.area&&t.area<4500)return 12.9;let r=null;if(i?.mainSpanDeg!=null&&Number.isFinite(i.mainSpanDeg))r=i.mainSpanDeg;else if(i?.primaryPoly){let l=i.primaryPoly,c=Math.max(.28,Math.cos(l.centerLat*yt));r=Math.max(l.latSpan,Math.min(72,l.lonSpan*c))}if(r!==null){let l=qe(12.8+Math.min(55,r)*.12,12.9,19.2);return s<1?qe(12.8+(l-12.8)*a,12.9,21.2):l}let o=t?.area||1e5;return qe(12.8+Math.log10(Math.max(100,o))*.92,12.9,19.2)}getDefaultDistance(){let e=this._width/Math.max(this._height,1);if(e<1){let t=(this.camera?.fov||42)*.5*yt,i=Math.tan(t)*Math.max(e,.55),s=Math.sin(Math.atan(i*.93)),a=tt/Math.max(s,.22);return qe(Math.max(a,Ga/Math.max(e,.72)),Ga,bn)}return Ga}flyToLatLon(e,t,i=19,{durationMs:s=1150}={}){this.clearHover();let a=qe(Number(e)||0,-82,82),r=_i(Number(t)||0),o=qe(Number(i)||this.camDist,vn,bn),l=st(this.camLat,this.camLon,1).normalize(),c=st(a,r,1).normalize(),h=qe(l.dot(c),-1,1),d=Math.acos(h),u=null;d>Math.PI-.01&&(u=new H(0,1,0).cross(l),u.lengthSq()<1e-4&&u.set(1,0,0).cross(l),u.normalize()),this.velLat=0,this.velLon=0,this._dragSamples.length=0,this._flyAnim={startVec:l,endVec:c,omega:d,fallbackAxis:u,startDist:this.camDist,targetDist:o,targetLat:a,targetLon:r,startMs:performance.now(),durationMs:Math.max(180,s)}}flyToCountry(e,t={}){let i=String(e||"").toUpperCase(),s=this.countryByIso.get(i);if(!s)return;let a=t.distance??t.targetDist??this._computeSmartFramingDist(i,s);this.flyToLatLon(s.lat,s.lon,a,{durationMs:t.durationMs??1150})}flyTo(e,t,i={}){let s=typeof i=="number"?i:i.distance??i.targetDist??19,a=typeof i=="object"?i.durationMs??1150:1150;this.flyToLatLon(e,t,s,{durationMs:a})}focusLatLonImmediate(e,t,i=22){this.clearHover(),this._flyAnim=null,this.velLat=0,this.velLon=0,this._dragSamples.length=0,this.camLat=qe(Number(e)||0,-82,82),this.camLon=_i(Number(t)||0),this.camDist=qe(Number(i)||22,vn,bn),this._viewOffsetX=this._targetViewOffsetX,this._viewOffsetY=this._targetViewOffsetY,this._applyViewOffset(),this._applyCameraTransform(),this.renderer&&this.scene&&this.camera&&(this._updateSunUniforms(1),this.renderer.render(this.scene,this.camera),this._notifyFrameListeners())}projectLatLon(e,t){if(!this.camera)return{x:0,y:0,visible:!1};let i=st(e,t,tt),s=this._tempVec.copy(i).normalize(),a=this._tempCamDir.copy(this.camera.position).sub(i).normalize(),r=s.dot(a)>.05,o=i.project(this.camera),l=(o.x*.5+.5)*this._width,c=(-o.y*.5+.5)*this._height;return{x:l,y:c,visible:r&&o.z<=1}}setViewportOffset(e,t){this._targetViewOffsetX=Number.isFinite(e)?e:0,this._targetViewOffsetY=Number.isFinite(t)?t:0}_applyViewOffset(){this.camera&&(Math.abs(this._viewOffsetX)<.2&&Math.abs(this._viewOffsetY)<.2?this.camera.clearViewOffset():this.camera.setViewOffset(this._width,this._height,this._viewOffsetX,this._viewOffsetY,this._width,this._height))}_applyCameraTransform(){if(!this.camera)return;let e=st(this.camLat,this.camLon,this.camDist);this.camera.position.copy(e),this.camera.up.copy(yl),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld(!0)}_commitReleaseFlingVelocity(e){let t=e-Ch,i=[];for(let o=0;o<this._dragSamples.length;o++)this._dragSamples[o].t>=t&&i.push(this._dragSamples[o]);if(i.length===0){this.velLon=0,this.velLat=0;return}let s=0,a=0;if(i.length>=2){let o=0,l=0;for(let u of i)o+=u.dLon,l+=u.dLat;let c=i[i.length-1].t-i[0].t,h=c/(i.length-1),d=Math.max(.032,(c+Math.min(20,h))/1e3);s=o/d,a=l/d}else e-i[0].t<=42&&(s=i[0].dLon/.035,a=i[0].dLat/.035);let r=Math.hypot(s,a);if(r>Wa){let o=Wa/r;s*=o,a*=o}this.velLon=s,this.velLat=a}applyDragDelta(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return;this._flyAnim=null,this.clearHover();let i=(this.camera?.fov||42)*.5*yt,s=Math.max(.5,(this.camDist-tt)*Math.tan(i)),a=Math.max(this._height,1)*.5*(tt/s),r=qa/Math.max(a,60),o=Math.max(.45,Math.cos(this.camLat*yt)),l=-e*r/o,c=t*r;this.camLon=_i(this.camLon+l),this.camLat=qe(this.camLat+c,-82,82);let h=performance.now();this._lastDragMs=h,this._dragSamples.length>0&&h-this._dragSamples[this._dragSamples.length-1].t>120&&(this._dragSamples.length=0),this._dragSamples.push({t:h,dLon:l,dLat:c});let d=h-Ch;for(;this._dragSamples.length>1&&this._dragSamples[0].t<d;)this._dragSamples.shift();if(this._activePointerIds.size>0)this._didDragInGesture=!0,this.velLon=0,this.velLat=0;else if(this._dragSamples.length>=2)this._commitReleaseFlingVelocity(h);else{let u=l*3.5,p=c*3.5,g=Math.hypot(u,p);if(g>Wa){let _=Wa/g;u*=_,p*=_}this.velLon=u,this.velLat=p}}applyPinchScale(e){!Number.isFinite(e)||e<=0||(this._flyAnim=null,this.clearHover(),this.camDist=qe(this.camDist*e,vn,bn))}applyWheelDelta(e){if(!Number.isFinite(e)||e===0)return;this._flyAnim=null,this.clearHover();let t=qe(e,-180,180),i=Math.exp(t*.00145);this.camDist=qe(this.camDist*i,vn,bn)}zoomBy(e){if(!Number.isFinite(e)||e<=0)return;let t=qe(this.camDist*e,vn,bn);this.flyToLatLon(this.camLat,this.camLon,t,{durationMs:360})}resetNorth(){this.flyToLatLon(Ah,Eh,this.getDefaultDistance(),{durationMs:900})}setLens(e){let t=Xa[e]?e:"satellite";this.lens=t,t==="satellite"?this._lensOpacityTarget=0:(this._redrawLensCanvas(t),this._lensOpacityTarget=1),this._bordersMesh?.material&&(t==="satellite"?(this._bordersMesh.material.color.setHex(14412542),this._bordersMesh.material.opacity=.36):t==="timezones"?(this._bordersMesh.material.color.setHex(14870768),this._bordersMesh.material.opacity=.48):(this._bordersMesh.material.color.setHex(988970),this._bordersMesh.material.opacity=.56))}_redrawLensCanvas(e){if(!this._lensCtx||!this._lensTexture)return;let t=this._lensCtx,i=this._lensCanvas.width,s=this._lensCanvas.height;if(t.clearRect(0,0,i,s),e==="timezones"){this._drawTimeZoneLens(t,i,s),this._lensTexture.needsUpdate=!0;return}for(let a of this.geoList){let r=this.countryByIso.get(a.iso2),o=this._getCountryLensColor(r,a.iso2,e);for(let l of a.polygons)vl(t,l,i,s,o,"rgba(10, 18, 34, 0.24)",.75)}this._lensTexture.needsUpdate=!0}_getCountryLensColor(e,t,i){if(i==="political"){let s=e?e.colorIndex%as.length:Dh(t)%as.length;return as[s]}return i==="biomes"?L0(e?.biome):i==="languages"?R0(e?.languageFamily):i==="music"?I0(e?.musicRegion):as[0]}_drawTimeZoneLens(e,t,i){let s=t/24,a=s*.5;for(let o=-12;o<=12;o++){let h=(o*15+180)/360*t-a,d;o===0?d="rgba(223, 179, 87, 0.24)":o===-12||o===12?d="rgba(212, 124, 106, 0.24)":d=Math.abs(o)%2===0?"rgba(72, 128, 178, 0.18)":"rgba(102, 152, 198, 0.10)",e.fillStyle=d,e.fillRect(h,0,s,i),e.strokeStyle=o===0?"rgba(254, 240, 138, 0.58)":o===-12||o===12?"rgba(248, 154, 134, 0.50)":"rgba(226, 232, 240, 0.18)",e.lineWidth=o===0?1.8:.9,e.beginPath(),e.moveTo(h,0),e.lineTo(h,i),e.stroke()}e.save(),e.strokeStyle="rgba(248, 250, 252, 0.22)",e.setLineDash([6,8]),e.lineWidth=1.1,e.beginPath(),e.moveTo(0,i*.5),e.lineTo(t,i*.5),e.stroke(),e.restore();let r=kh.length;for(let o of this.geoList){let l=this.countryByIso.get(o.iso2),c=Number(l?.utcOffset),h=Number.isFinite(c)?c:Math.round((l?.lon||0)/15),d=Math.round(h),u=Math.abs(h-d)>.12,p=(d%r+r)%r,g;d===0&&!u?g="#dfb357":g=u?A0[p]:kh[p];let _=u?"rgba(254, 243, 199, 0.52)":"rgba(10, 18, 34, 0.30)",m=u?1.1:.75;for(let f of o.polygons)vl(e,f,t,i,g,_,m)}}setSunMode(e){let t=String(e||"daylight").toLowerCase(),i="daylight";t==="realtime"||t==="live"||t==="terminator"?i="realtime":t==="night"?i="night":(t==="daylight"||t==="day")&&(i="daylight"),this.sunMode=i,this._daylightBoostTarget=i==="daylight"?1:0,this._recomputeTargetSunDir()}_recomputeTargetSunDir(){if(this.sunMode==="daylight"){let e=_i(this.camLon+34),t=qe(this.camLat*.55+22,-45,58);this._sunDirTarget.copy(st(t,e,1)).normalize()}else if(this.sunMode==="night"){let e=_i(this.camLon+148),t=qe(-this.camLat*.4,-35,35);this._sunDirTarget.copy(st(t,e,1)).normalize()}else this._sunDirTarget.copy(gl(new Date,"realtime",0))}setFogOfWar(e,t=null){this.fogOfWar=!!e,this._fogStrengthTarget=this.fogOfWar?1:0,t?this.updateVisitedSet(t):this.fogOfWar&&this._redrawFogCanvas()}updateVisitedSet(e){if(this.visitedSet=new Set,e)for(let t of e)t&&this.visitedSet.add(String(t).toUpperCase());this._redrawFogCanvas()}_redrawFogCanvas(){if(!this._fogCtx||!this._fogTexture)return;let e=this._fogCtx,t=this._fogCanvas.width,i=this._fogCanvas.height;e.fillStyle="#000000",e.fillRect(0,0,t,i),e.save(),e.shadowColor="#ffffff",e.shadowBlur=5;for(let s of this.visitedSet){let a=this.geoByIso.get(s);if(a)for(let o of a.polygons)vl(e,o,t,i,"#ffffff","#ffffff",1.2);let r=this.countryByIso.get(s);if(r&&(r.isMicrostate||!a)){let o=(r.lon+180)/360*t,l=(90-r.lat)/180*i,c=e.createRadialGradient(o,l,1,o,l,8);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.beginPath(),e.arc(o,l,8,0,Math.PI*2),e.fill()}}e.restore(),this._fogTexture.needsUpdate=!0}setBorderHopPath(e){if(this._clearGroup(this._borderHopGroup),!Array.isArray(e)||e.length===0)return;let t=e.map(i=>this.countryByIso.get(String(i).toUpperCase())).filter(Boolean);if(t.length!==0){for(let i=0;i<t.length;i++){let s=t[i],a=i===0||i===t.length-1,r=new Wt(a?.11:.075,14,10),o=new St({color:a?16707722:16498468,transparent:!0,opacity:.96}),l=new Ke(r,o);l.position.copy(st(s.lat,s.lon,tt+.065)),this._borderHopGroup.add(l);let c=this._createSurfaceRing(s.lat,s.lon,a?.16:.11,a?.22:.15,16639626,.85,tt+.055);this._borderHopGroup.add(c)}for(let i=0;i<t.length-1;i++){let s=t[i],a=t[i+1],r=xn(s.lat,s.lon,a.lat,a.lon)*yt,o=qe(.18+r*.72,.18,1.35),{geo:l}=this._buildGeodesicArcGeometry(s.lat,s.lon,a.lat,a.lon,o,44,"#f59e0b","#fef08a"),c=new ei({vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1});this._borderHopGroup.add(new mn(l,c))}}}setConstellationArcs(e){if(this._clearGroup(this._constellationGroup),!Array.isArray(e)||e.length===0)return;let t=e.map(i=>this.countryByIso.get(String(i).toUpperCase())).filter(Boolean);if(t.length!==0){for(let i of t){let s=new Wt(.088,14,10),a=new St({color:8246268,transparent:!0,opacity:.96}),r=new Ke(s,a);r.position.copy(st(i.lat,i.lon,tt+.07)),this._constellationGroup.add(r);let o=this._createSurfaceRing(i.lat,i.lon,.13,.19,3718648,.82,tt+.055);this._constellationGroup.add(o)}for(let i=0;i<t.length-1;i++){let s=t[i],a=t[i+1],r=xn(s.lat,s.lon,a.lat,a.lon)*yt,o=qe(.35+r*1.35,.35,3.1),{geo:l}=this._buildGeodesicArcGeometry(s.lat,s.lon,a.lat,a.lon,o,56,"#38bdf8","#fbbf24"),c=new ei({vertexColors:!0,transparent:!0,opacity:.88,depthWrite:!1});this._constellationGroup.add(new mn(l,c))}}}clearQuestArcs(){this._clearGroup(this._borderHopGroup),this._clearGroup(this._constellationGroup)}setRadioSpinEnabled(e){this.radioSpinEnabled=!!e,this.radioSpinEnabled?(this.clearHover(),this._lastReticleCheckMs=0,this._sampleReticleCountry(performance.now())):this._lastReticleIso2=null}_sampleReticleCountry(e){if(!this.radioSpinEnabled||!this.containerEl||e-this._lastReticleCheckMs<180)return;this._lastReticleCheckMs=e;let t=this.containerEl.getBoundingClientRect(),i=t.left+t.width*.5-this._viewOffsetX*.5,s=t.top+t.height*.5-this._viewOffsetY*.5,a=this.pickAtScreen(i,s);if(a!==this._lastReticleIso2){this._lastReticleIso2=a;let r=a&&this.countryByIso.get(a)||null;this.onReticleCountry?.(r)}}getCameraState(){return{lat:Math.round(this.camLat*1e3)/1e3,lon:Math.round(this.camLon*1e3)/1e3,distance:Math.round(this.camDist*1e3)/1e3,lens:this.lens,sunMode:this.sunMode,fogOfWar:this.fogOfWar,fps:this.fps}}addFrameListener(e){typeof e=="function"&&this._frameListeners.add(e)}removeFrameListener(e){this._frameListeners.delete(e)}_notifyFrameListeners(){this._frameCount+=1;for(let e of this._frameListeners)try{e(this._frameCount)}catch{}}_scheduleNextFrame(){this._disposed||(this._rafId=requestAnimationFrame(e=>{this._disposed||(this._renderFrame(e),this._scheduleNextFrame())}))}_updateSunUniforms(e){this._recomputeTargetSunDir(),e>=1?(this._sunDirCurrent.copy(this._sunDirTarget),this._daylightBoostCurrent=this._daylightBoostTarget):(this._sunDirCurrent.lerp(this._sunDirTarget,e).normalize(),this._daylightBoostCurrent+=(this._daylightBoostTarget-this._daylightBoostCurrent)*e),this._earthUniforms&&(this._earthUniforms.uSunDir.value.copy(this._sunDirCurrent),this._earthUniforms.uDaylightBoost.value=this._daylightBoostCurrent),this._atmoUniforms&&(this._atmoUniforms.uSunDir.value.copy(this._sunDirCurrent),this._atmoUniforms.uDaylightBoost.value=this._daylightBoostCurrent),this._cloudUniforms&&(this._cloudUniforms.uSunDir.value.copy(this._sunDirCurrent),this._cloudUniforms.uDaylightBoost.value=this._daylightBoostCurrent)}_renderFrame(e){let t=Math.min(.05,Math.max(.001,(e-this._lastFrameMs)/1e3));this._lastFrameMs=e,this._elapsedSec+=t,this._fpsAccum+=t,this._fpsFrames+=1,this._fpsAccum>=.5&&(this.fps=Math.round(this._fpsFrames/this._fpsAccum),this._fpsAccum=0,this._fpsFrames=0);let i=!1;if(this._flyAnim){let r=this._flyAnim,o=qe((e-r.startMs)/r.durationMs,0,1),l=Uh(o),c=this._tempVec;if(r.omega<1e-4)c.copy(r.endVec);else if(r.fallbackAxis)c.copy(r.startVec).applyAxisAngle(r.fallbackAxis,r.omega*l).normalize();else{let p=Math.sin(r.omega),g=Math.sin((1-l)*r.omega)/p,_=Math.sin(l*r.omega)/p;c.set(r.startVec.x*g+r.endVec.x*_,r.startVec.y*g+r.endVec.y*_,r.startVec.z*g+r.endVec.z*_).normalize()}let h=Nh(c);this.camLat=qe(h.lat,-82,82),this.camLon=_i(h.lon);let d=r.startDist+(r.targetDist-r.startDist)*l,u=Math.min(8.5,r.omega*3.8)*Math.sin(o*Math.PI);this.camDist=qe(d+u,vn,bn+4),i=!0,o>=1&&(this.camLat=r.targetLat,this.camLon=r.targetLon,this.camDist=r.targetDist,this._flyAnim=null)}else if(this._activePointerIds.size===0&&e-this._lastDragMs>=20&&(Math.abs(this.velLon)>.02||Math.abs(this.velLat)>.02)){this.camLon=_i(this.camLon+this.velLon*t),this.camLat=qe(this.camLat+this.velLat*t,-82,82);let r=Math.pow(.015,t);this.velLon*=r,this.velLat*=r,Math.abs(this.velLon)<.02&&(this.velLon=0),Math.abs(this.velLat)<.02&&(this.velLat=0),i=!0}let s=1-Math.exp(-10*t);Math.abs(this._targetViewOffsetX-this._viewOffsetX)>.25||Math.abs(this._targetViewOffsetY-this._viewOffsetY)>.25?(this._viewOffsetX+=(this._targetViewOffsetX-this._viewOffsetX)*s,this._viewOffsetY+=(this._targetViewOffsetY-this._viewOffsetY)*s,this._applyViewOffset(),i=!0):(this._viewOffsetX!==this._targetViewOffsetX||this._viewOffsetY!==this._targetViewOffsetY)&&(this._viewOffsetX=this._targetViewOffsetX,this._viewOffsetY=this._targetViewOffsetY,this._applyViewOffset(),i=!0),i&&this.clearHover(),this._applyCameraTransform();let a=1-Math.exp(-6.5*t);if(this._hasTexturesCurrent+=(this._hasTexturesTarget-this._hasTexturesCurrent)*a,this._hasCloudsCurrent+=(this._hasCloudsTarget-this._hasCloudsCurrent)*a,this._lensOpacityCurrent+=(this._lensOpacityTarget-this._lensOpacityCurrent)*a,this._fogStrengthCurrent+=(this._fogStrengthTarget-this._fogStrengthCurrent)*a,this._earthUniforms&&(this._earthUniforms.uHasTextures.value=this._hasTexturesCurrent,this._earthUniforms.uLensOpacity.value=this._lensOpacityCurrent,this._earthUniforms.uFogStrength.value=this._fogStrengthCurrent),this._cloudUniforms){this._cloudUniforms.uTime.value=this._elapsedSec,this._cloudUniforms.uHasClouds.value=this._hasCloudsCurrent;let r=qe((this.camDist-13)/(15.5-13),0,1),o=r*r*(3-2*r),l=.34*(1-this._lensOpacityCurrent)+.1*this._lensOpacityCurrent;this._cloudUniforms.uOpacity.value=l*(1-this._fogStrengthCurrent*.45)*o}if(this._starUniforms&&(this._starUniforms.uTime.value=this._elapsedSec),this._currentPearlScale=this._computeAdaptivePearlScale(),this._pearlUniforms&&(this._pearlUniforms.uTime.value=this._elapsedSec,this._pearlUniforms.uPinScale.value=this._currentPearlScale),this._hoverGroup)for(let r of this._hoverGroup.children)r.userData?.adaptiveRing&&r.scale.setScalar(this._currentPearlScale);if(this._selectGroup)for(let r of this._selectGroup.children)r.userData?.adaptiveRing&&r.scale.setScalar(this._currentPearlScale);if(this._admin1LinesMesh?.material){let r=qe((e-this._admin1FadeStartMs)/350,0,1),o=1-Math.pow(1-r,3),l=qe((23.5-this.camDist)/3.5,.25,1);this._admin1LinesMesh.material.opacity=.48*o*l}if(this._landmarkPinItems.length>0){let r=this._computeLandmarkPinScale();this._currentLandmarkPinScale=r;let o=qe((e-this._admin1FadeStartMs)/380,0,1),l=1-Math.pow(1-o,3),c=1-Math.exp(-12*t);for(let h of this._landmarkPinItems){let d=this.selectedLandmark!==null&&(h.landmark===this.selectedLandmark||h.landmark.id&&h.landmark.id===this.selectedLandmark.id),u=this.hoveredLandmark!==null&&(h.landmark===this.hoveredLandmark||h.landmark.id&&h.landmark.id===this.hoveredLandmark.id),p=d?1.32:u?1.2:1;h.currentBoost+=(p-h.currentBoost)*c,h.group.scale.setScalar(r*h.currentBoost*(.4+.6*l)),h.stemMat.opacity=(d?.92:.72)*l,h.orbMat.opacity=.96*l,h.coreMat.opacity=.95*l,h.haloMat.opacity=(d?.52:u?.44:.32)*l;let g=(this._elapsedSec*.58+h.phaseOffset)%1,_=.72+g*1.45;if(h.ringMesh.scale.set(_,_,_),h.ringMat.opacity=(1-g)*.76*l,h.selectedRingMesh.visible=d,d){let m=this._elapsedSec*.82%1,f=.85+m*1.35;h.selectedRingMesh.scale.set(f,f,f),h.selRingMat.opacity=(1-m*.85)*.96*l}}}if(this._updateSunUniforms(1-Math.exp(-4.5*t)),this._beaconGroup&&this._beaconGroup.visible){let r=qe((this.camDist-tt)/11.5,.42,1.35);this._beaconGroup.scale.setScalar(r),this._spireUniforms&&(this._spireUniforms.uTime.value=this._elapsedSec);for(let o of this._beaconRings){let l=(this._elapsedSec*.65+o.phaseOffset)%1,c=.55+l*2.15;o.mesh.scale.set(c,c,c),o.mesh.material.opacity=(1-l)*.85}}if(this._travelArcState){let r=this._travelArcState,o=qe((e-r.startMs)/r.durationMs,0,1),l=Uh(o),c=Math.max(2,Math.round(l*r.count));r.geo.setDrawRange(0,c);let h=Math.min(r.count-1,c-1)*3;r.comet.position.set(r.positions[h],r.positions[h+1],r.positions[h+2]),r.cometMat.opacity=o<.85?.95:(1-(o-.85)/.15)*.95,r.comet.visible=o<1}this.radioSpinEnabled&&this._sampleReticleCountry(e),this.renderer&&this.scene&&this.camera&&this.renderer.render(this.scene,this.camera),this._notifyFrameListeners(),i&&this.onCameraChange&&this.onCameraChange(this.getCameraState())}resize(){if(this._disposed||!this.renderer||!this.camera)return;let e=this.containerEl?.getBoundingClientRect?.(),t=Math.max(1,Math.round(e?.width||window.innerWidth||1280)),i=Math.max(1,Math.round(e?.height||window.innerHeight||800));if(t===this._width&&i===this._height)return;let s=this.getDefaultDistance();this._width=t,this._height=i;let a=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(a),this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this._applyViewOffset(),this.camera.updateProjectionMatrix(),!this.selectedIso2&&!this._flyAnim&&Math.abs(this.camDist-s)<1.5&&(this.camDist=this.getDefaultDistance(),this._applyCameraTransform()),this._starUniforms&&(this._starUniforms.uPixelRatio.value=a)}dispose(){if(!this._disposed){this._disposed=!0,this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._onWindowResize&&(window.removeEventListener("resize",this._onWindowResize),this._onWindowResize=null),this._onCanvasPointerDown&&this.renderer?.domElement&&(this.renderer.domElement.removeEventListener("pointerdown",this._onCanvasPointerDown),this._onCanvasPointerDown=null),this._onWindowPointerUp&&(window.removeEventListener("pointerup",this._onWindowPointerUp),this._onWindowPointerUp=null),this._onWindowPointerCancel&&(window.removeEventListener("pointercancel",this._onWindowPointerCancel),this._onWindowPointerCancel=null),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null),this._frameListeners.clear(),this.clearCountryDetail();for(let e of this._countryBorderGeoCache.values())e.dispose();this._countryBorderGeoCache.clear(),this.scene&&(this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}),this.scene.clear());for(let e of this._placeholderTextures)e.dispose();for(let e of this._loadedTextures)e.dispose();if(this._placeholderTextures=[],this._loadedTextures=[],this._lensTexture?.dispose(),this._fogTexture?.dispose(),this.renderer){this.renderer.dispose();let e=this.renderer.domElement;e&&e.parentNode&&e.parentNode.removeChild(e),this.renderer=null}}}};var H0=[{id:"pacific_w",name:"PACIFIC OCEAN",lat:12,lon:-148},{id:"pacific_s",name:"SOUTH PACIFIC",lat:-28,lon:-124},{id:"atlantic",name:"ATLANTIC OCEAN",lat:20,lon:-39},{id:"indian",name:"INDIAN OCEAN",lat:-19,lon:78},{id:"arctic",name:"ARCTIC OCEAN",lat:80,lon:15},{id:"southern",name:"SOUTHERN OCEAN",lat:-62,lon:22}],V0=[{id:"na",name:"NORTH AMERICA",lat:46,lon:-101},{id:"sa",name:"SOUTH AMERICA",lat:-14,lon:-58},{id:"eu",name:"EUROPE",lat:52,lon:17},{id:"af",name:"AFRICA",lat:7,lon:21},{id:"as",name:"ASIA",lat:46,lon:91},{id:"oc",name:"OCEANIA",lat:-25,lon:134}],zh=new Set(["JP","GB","IS","NZ","PH","ID","CU","GR","IT","ES","FR","DE","EG","IN","CN","BR","US","CA","AU","RU","ZA","MX","PE","AR","TR","KR","TH","VN","KE","MA","NO","SE","FI","CH","SG","MV","MT","FJ","IE","PT","NL","NP","BT","LK","MG","ET","NG","CO","CL","CL","JM","CR","JO","IR","SA","AE","UA","PL"]),Ki='-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", sans-serif',G0='Georgia, "Iowan Old Style", "Palatino Linotype", "Times New Roman", serif',Hh={natural:{icon:"\u{1F3D4}\uFE0F",border:"#34d399",rgb:"52, 211, 153"},heritage:{icon:"\u{1F3DB}\uFE0F",border:"#f5be58",rgb:"245, 190, 88"},city:{icon:"\u{1F3D9}\uFE0F",border:"#38bdf8",rgb:"56, 189, 248"},culture:{icon:"\u{1F3B5}",border:"#fb7185",rgb:"251, 113, 133"},wildlife:{icon:"\u{1F981}",border:"#fb923c",rgb:"251, 146, 60"}};function Ps(n,e,t){return n<e?e:n>t?t:n}function jt(n,e,t){let i=Ps((t-n)/(e-n),0,1);return i*i*(3-2*i)}function W0(n){let e=n?.rings;if(!Array.isArray(e)||e.length===0)return 1;let t=90,i=-90,s=180,a=-180,r=0;for(let h of e)if(Array.isArray(h)){r+=h.length;for(let d=0;d<h.length;d++){let u=h[d];u&&(u[0]<s&&(s=u[0]),u[0]>a&&(a=u[0]),u[1]<t&&(t=u[1]),u[1]>i&&(i=u[1]))}}let o=Math.max(.05,i-t),l=Math.min(90,Math.max(.05,a-s)),c=Math.max(.25,Math.cos((t+i)*.5*(Math.PI/180)));return o*l*c*10+Math.sqrt(r)}function Vh(n,e){let t=String(n||"").trim();return t.length<=e?t:`${t.slice(0,e-1).trimEnd()}\u2026`}function Gh(n,e,t,i,s,a){let r=Math.min(a,i*.5,s*.5);n.beginPath(),n.moveTo(e+r,t),n.lineTo(e+i-r,t),n.quadraticCurveTo(e+i,t,e+i,t+r),n.lineTo(e+i,t+s-r),n.quadraticCurveTo(e+i,t+s,e+i-r,t+s),n.lineTo(e+r,t+s),n.quadraticCurveTo(e,t+s,e,t+s-r),n.lineTo(e,t+r),n.quadraticCurveTo(e,t,e+r,t),n.closePath()}function Mn(n,e){if(!e)return 1;let t=e.position.x-n.x*tt,i=e.position.y-n.y*tt,s=e.position.z-n.z*tt,a=Math.hypot(t,i,s)||1;return(n.x*t+n.y*i+n.z*s)/a}var Ya=class{constructor(e,t,i){this.canvas=e,this.ctx=e?e.getContext("2d"):null,this.globe=t,this._width=1,this._height=1,this._dpr=1,this._visible=!0,this._disposed=!1,this._explicitSelectedIso2=void 0,this._explicitHoveredIso2=void 0,this._lastRenderedFrameId=-1,this._detailIso2=null,this._detailStates=[],this._detailLandmarks=[],this._explicitSelectedLandmark=void 0,this._syncedGlobeDetailVersion=-1,this._drawnLandmarkBoxes=[],this._tzOceanSlots=null,this._measureCache=new Map,this._oceans=H0.map(a=>({...a,unit:st(a.lat,a.lon,1)})),this._continents=V0.map(a=>({...a,unit:st(a.lat,a.lon,1)}));let s=Array.isArray(i)?i:Object.values(i||{});this._countryByIso=new Map,this._countries=[];for(let a of s){if(!a)continue;let r=String(a.iso2||a.code||a.cca2||a.id||"").toUpperCase();if(!r)continue;let o=Number(a.lat??a.centroidLat??0),l=Number(a.lon??a.lng??a.centroidLon??0),c=Number.isFinite(Number(a.capitalLat))?Number(a.capitalLat):o,h=Number.isFinite(Number(a.capitalLon))?Number(a.capitalLon):l,d=Number(a.area??a.areaKm2??1e4),u=!!(a.isMicrostate||d>0&&d<4500),p=zh.has(r)?1.85:1,g=Math.pow(Math.max(100,d),.52)*p,_={iso2:r,name:a.name||a.commonName||r,capital:a.capital||"",lat:Number.isFinite(o)?o:0,lon:Number.isFinite(l)?l:0,capitalLat:Number.isFinite(c)?c:o,capitalLon:Number.isFinite(h)?h:l,area:Number.isFinite(d)?d:1e4,isMicrostate:u,importance:g,unit:st(o,l,1),capUnit:st(c,h,1)};this._countries.push(_),this._countryByIso.set(r,_)}this._countries.sort((a,r)=>r.importance-a.importance),this.canvas&&this.canvas.style&&(this.canvas.style.pointerEvents="none"),this._boundFrameHook=a=>{this._disposed||a!==this._lastRenderedFrameId&&(this._lastRenderedFrameId=a,this.render())},this.globe?.addFrameListener?.(this._boundFrameHook),this._onWindowResize=()=>this.resize(),window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver<"u"&&this.canvas?.parentElement&&(this._resizeObserver=new ResizeObserver(()=>this.resize()),this._resizeObserver.observe(this.canvas.parentElement)),this.resize()}setSelected(e){let t=e?String(e).toUpperCase():null;this._explicitSelectedIso2=t,(!t||this._detailIso2&&this._detailIso2!==t)&&(this._detailIso2=null,this._detailStates=[],this._detailLandmarks=[],this._explicitSelectedLandmark=void 0,this._drawnLandmarkBoxes=[])}setHovered(e){this._explicitHoveredIso2=e?String(e).toUpperCase():null}setCountryDetail(e,t={}){let i=e?String(e).toUpperCase():null;if(!i||!t){this._detailIso2=null,this._detailStates=[],this._detailLandmarks=[],this._explicitSelectedLandmark=void 0,this._drawnLandmarkBoxes=[];return}let{admin1:s=null,landmarks:a=[],selectedLandmark:r=void 0}=t;this._detailIso2=i;let o=Array.isArray(s?.states)?s.states:Array.isArray(s)?s:[];this._detailStates=o.filter(l=>l&&l.name&&Number.isFinite(Number(l.lat))&&Number.isFinite(Number(l.lon))).map(l=>{let c=Number(l.lat),h=Number(l.lon);return{name:String(l.name).trim(),type:l.type||"Region",lat:c,lon:h,prominence:W0(l),unit:st(c,h,1)}}).sort((l,c)=>c.prominence-l.prominence),this._detailLandmarks=Array.isArray(a)?a.filter(l=>l&&l.name&&Number.isFinite(Number(l.lat))&&Number.isFinite(Number(l.lon))).map((l,c)=>{let h=Number(l.lat),d=Number(l.lon);return{...l,id:l.id||`${i}_lm_${c}`,lat:h,lon:d,kind:String(l.kind||"heritage").toLowerCase(),unit:st(h,d,1)}}):[],r!==void 0?this._explicitSelectedLandmark=r||null:this._explicitSelectedLandmark=void 0,typeof this.globe?._detailVersion=="number"&&(this._syncedGlobeDetailVersion=this.globe._detailVersion)}setSelectedLandmark(e){this._explicitSelectedLandmark=e||null}clearCountryDetail(){this.setCountryDetail(null,null)}pickLandmarkLabelAtScreen(e,t){if(!this._drawnLandmarkBoxes.length||!Number.isFinite(e)||!Number.isFinite(t))return null;let i=this.canvas?.getBoundingClientRect?.()||{left:0,top:0},s=e-i.left,a=t-i.top,r=4;for(let o=this._drawnLandmarkBoxes.length-1;o>=0;o--){let l=this._drawnLandmarkBoxes[o];if(s>=l.x1-r&&s<=l.x2+r&&a>=l.y1-r&&a<=l.y2+r)return l.landmark}return null}_syncDetailFromGlobeIfNeeded(){if(!this.globe||typeof this.globe.getCountryDetail!="function")return;let e=this.globe._detailVersion;if(typeof e!="number"||e===this._syncedGlobeDetailVersion)return;this._syncedGlobeDetailVersion=e;let t=this.globe.getCountryDetail();if(!t||!t.iso2){this._detailIso2!==null&&this.setCountryDetail(null);return}t.iso2!==this._detailIso2||(t.landmarks?.length||0)!==this._detailLandmarks.length||(t.admin1?.states?.length||0)!==this._detailStates.length?this.setCountryDetail(t.iso2,{admin1:t.admin1,landmarks:t.landmarks,selectedLandmark:t.selectedLandmark}):this._explicitSelectedLandmark=t.selectedLandmark||null}_ensureTimezoneOceanSlots(){if(this._tzOceanSlots)return this._tzOceanSlots;let e=[],t=(s,a)=>typeof this.globe?.isOceanAtLatLon!="function"?!0:this.globe.isOceanAtLatLon(s,a)&&this.globe.isOceanAtLatLon(s+2.4,a)&&this.globe.isOceanAtLatLon(s-2.4,a)&&this.globe.isOceanAtLatLon(s,a+2.4)&&this.globe.isOceanAtLatLon(s,a-2.4),i=[-26,24,0,-44,42,-14,14,-54];for(let s=-11;s<=12;s++){let a=s===12?179.5:s*15,r=s===0?"UTC 0":s>0?`UTC+${s}`:`UTC\u2212${Math.abs(s)}`,o=[];for(let l of i)if(!o.some(c=>Math.abs(c-l)<34)&&t(l,a)&&(o.push(l),e.push({offset:s,label:r,lat:l,lon:a,unit:st(l,a,1)}),o.length>=2))break}return this._tzOceanSlots=e,e}setVisible(e){this._visible=!!e,!this._visible&&this.ctx&&this.ctx.clearRect(0,0,this._width,this._height)}resize(){if(!this.canvas||!this.ctx||this._disposed)return;let t=(this.canvas.parentElement||this.canvas).getBoundingClientRect(),i=Math.max(1,Math.round(t.width||window.innerWidth||1280)),s=Math.max(1,Math.round(t.height||window.innerHeight||800)),a=Math.min(window.devicePixelRatio||1,2);(i!==this._width||s!==this._height||a!==this._dpr)&&(this._width=i,this._height=s,this._dpr=a,this.canvas.width=Math.round(i*a),this.canvas.height=Math.round(s*a),this.canvas.style.width=`${i}px`,this.canvas.style.height=`${s}px`,this.ctx.setTransform(a,0,0,a,0,0))}update(){this.render()}_measureTracked(e,t,i){let s=`${e}|${i}|${t}`,a=this._measureCache.get(s);if(a!==void 0)return a;if(this.ctx.font=e,i<=0||t.length<=1)a=this.ctx.measureText(t).width;else{let r=0;for(let o=0;o<t.length;o++)r+=this.ctx.measureText(t[o]).width,o<t.length-1&&(r+=i);a=r}return this._measureCache.size>1600&&this._measureCache.clear(),this._measureCache.set(s,a),a}_drawTrackedText(e,t,i,s,a,r,o,l){let c=this.ctx;if(c.font=s,c.textBaseline="middle",c.lineJoin="round",c.miterLimit=2,a<=0||e.length<=1){c.textAlign="center",o&&l>0&&(c.strokeStyle=o,c.lineWidth=l,c.strokeText(e,t,i)),c.fillStyle=r,c.fillText(e,t,i);return}let h=this._measureTracked(s,e,a),d=t-h*.5;c.textAlign="left";for(let u=0;u<e.length;u++){let p=e[u],g=c.measureText(p).width;o&&l>0&&(c.strokeStyle=o,c.lineWidth=l,c.strokeText(p,d,i)),c.fillStyle=r,c.fillText(p,d,i),d+=g+a}}_drawCapitalDiamond(e,t,i,s,a){let r=this.ctx;r.save(),r.beginPath(),r.moveTo(e,t-i),r.lineTo(e+i*.85,t),r.lineTo(e,t+i),r.lineTo(e-i*.85,t),r.closePath(),r.lineWidth=2,r.strokeStyle=a,r.stroke(),r.fillStyle=s,r.fill(),r.restore()}_tryReserveBox(e,t,i,s,a,r=4,o=12){if(t<o||i<o||s>this._width-o||a>this._height-o)return!1;let l=t-r,c=i-r,h=s+r,d=a+r;for(let u=0;u<e.length;u++){let p=e[u];if(l<p.x2&&h>p.x1&&c<p.y2&&d>p.y1)return!1}return e.push({x1:t,y1:i,x2:s,y2:a}),!0}render(){if(this._disposed||!this.ctx||!this.globe)return;let t=(this.canvas.parentElement||this.canvas).getBoundingClientRect();if((Math.abs(t.width-this._width)>1||Math.abs(t.height-this._height)>1)&&this.resize(),this.ctx.clearRect(0,0,this._width,this._height),this._drawnLandmarkBoxes=[],!this._visible)return;this._syncDetailFromGlobeIfNeeded();let a=this.globe.getCameraState().distance||24,r=this.globe.camera,o=!!this.globe.fogOfWar,l=this.globe.visitedSet,c=this._explicitSelectedIso2!==void 0?this._explicitSelectedIso2:this.globe.selectedIso2,h=this._explicitHoveredIso2!==void 0?this._explicitHoveredIso2:this.globe.hoveredIso2,d=[];if(c){let y=this._countryByIso.get(c);y&&this._renderCountryLabel(y,{priority:"selected",dist:a,camera:r,boxes:d,showCapital:!0,dimmed:!1})}let u=!!this._detailIso2&&c===this._detailIso2&&a<20.5;if(u&&this._detailLandmarks.length>0&&this._renderLandmarkBadges({dist:a,camera:r,boxes:d}),h&&h!==c){let y=this._countryByIso.get(h);y&&this._renderCountryLabel(y,{priority:"hovered",dist:a,camera:r,boxes:d,showCapital:a<21,dimmed:!1})}u&&this._detailStates.length>0&&this._renderAdmin1StateLabels({dist:a,camera:r,boxes:d});let p=jt(13.2,17.5,a);if(p>.04){let y=a>25?12.5:11.5,v=`italic 500 ${y}px ${G0}`,A=a>25?3.8:2.8;for(let w of this._oceans){let M=this.globe.projectLatLon(w.lat,w.lon);if(!M.visible)continue;let C=Mn(w.unit,r),T=p*jt(.12,.42,C)*.56;if(T<.05)continue;let x=this._measureTracked(v,w.name,A),L=y+4;this._tryReserveBox(d,M.x-x*.5,M.y-L*.5,M.x+x*.5,M.y+L*.5,8,18)&&this._drawTrackedText(w.name,M.x,M.y,v,A,`rgba(165, 212, 255, ${T.toFixed(3)})`,`rgba(4, 10, 24, ${(T*.9).toFixed(3)})`,3.2)}}let g=jt(24,26.5,a);if(g>.04){let y=`600 11.5px ${Ki}`,v=3.2;for(let A of this._continents){let w=this.globe.projectLatLon(A.lat,A.lon);if(!w.visible)continue;let M=Mn(A.unit,r),C=g*jt(.15,.45,M)*.8;if(C<.05)continue;let T=this._measureTracked(y,A.name,v),x=15;this._tryReserveBox(d,w.x-T*.5,w.y-x*.5,w.x+T*.5,w.y+x*.5,10,18)&&this._drawTrackedText(A.name,w.x,w.y,y,v,`rgba(247, 228, 180, ${C.toFixed(3)})`,`rgba(6, 12, 26, ${(C*1.05).toFixed(3)})`,3.6)}}let _=0,m=95;a>27.5?(_=52e4,m=24):a>23.5?(_=14e4,m=44):a>19.5?(_=28e3,m=68):(_=0,m=120);let f=a<19,b=0;for(let y=0;y<this._countries.length&&b<m;y++){let v=this._countries[y];if(v.iso2===c||v.iso2===h||_>0&&v.area<_&&!(a<=26&&zh.has(v.iso2)&&v.area>=_*.25))continue;let A=!o||l?.has(v.iso2);if(o&&!A&&a>18.5&&v.area<45e4)continue;this._renderCountryLabel(v,{priority:"normal",dist:a,camera:r,boxes:d,showCapital:f&&A,dimmed:o&&!A})&&(b+=1)}this.globe.lens==="timezones"&&this._renderTimezoneOceanMarkers({dist:a,camera:r,boxes:d})}_renderLandmarkBadges({dist:e,camera:t,boxes:i}){let s=jt(20.5,18,e);if(s<.05)return;let a=this.ctx,r=this._explicitSelectedLandmark!==void 0?this._explicitSelectedLandmark:this.globe?.selectedLandmark||null,o=this.globe?.hoveredLandmark||null,l=(h,d)=>!!(h&&d)&&(h===d||h.id&&h.id===d.id||h.name===d.name&&Math.abs(h.lat-d.lat)<.02),c=[...this._detailLandmarks].sort((h,d)=>{let u=l(h,r)?2:l(h,o)?1:0;return(l(d,r)?2:l(d,o)?1:0)-u});for(let h of c){let d=this.globe.projectLatLon(h.lat,h.lon);if(!d.visible)continue;let u=Mn(h.unit,t),p=s*jt(.06,.25,u);if(p<.08)continue;let g=l(h,r),_=l(h,o),m=Hh[h.kind]||Hh.heritage,b=`600 ${g?11:10.2}px ${Ki}`,y=Vh(h.name,22),v=`${m.icon} ${y}`,A=this._measureTracked(b,v,0),M=Math.ceil(A+(g?9:7.5)*2),C=g?23:21,T=[{cx:d.x+M*.5+11,cy:d.y-18},{cx:d.x,cy:d.y-26},{cx:d.x-M*.5-11,cy:d.y-18},{cx:d.x+M*.5+13,cy:d.y+4},{cx:d.x-M*.5-13,cy:d.y+4},{cx:d.x,cy:d.y+23}],x=null;for(let te of T){let ce=te.cx-M*.5,K=te.cy-C*.5,ve=te.cx+M*.5,se=te.cy+C*.5;if(this._tryReserveBox(i,ce,K,ve,se,4,12)){x={x1:ce,y1:K,x2:ve,y2:se,cx:te.cx,cy:te.cy};break}}if(!x)continue;let{x1:L,y1:k,x2:D,y2:O,cx:X,cy:B}=x;a.save(),a.globalAlpha=p;let Y=Ps(d.x,L+6,D-6),G=Ps(d.y,k+4,O-4);a.strokeStyle=g?"rgba(253, 224, 71, 0.85)":`rgba(${m.rgb}, 0.65)`,a.lineWidth=g?1.5:1.1,a.beginPath(),a.moveTo(d.x,d.y),a.lineTo(Y,G),a.stroke(),(g||_)&&(a.shadowColor=g?"rgba(253, 224, 71, 0.55)":`rgba(${m.rgb}, 0.48)`,a.shadowBlur=g?12:8),Gh(a,L,k,M,C,C*.5),a.fillStyle=g?"rgba(24, 19, 10, 0.92)":_?"rgba(13, 23, 42, 0.92)":"rgba(8, 15, 30, 0.84)",a.fill(),a.shadowBlur=0,a.lineWidth=g?1.75:_?1.5:1.15,a.strokeStyle=g?"#fde047":m.border,a.stroke(),a.font=b,a.textAlign="center",a.textBaseline="middle",a.fillStyle=g?"#fef9c3":"#f8fafc",a.fillText(v,X,B+.5),a.restore(),this._drawnLandmarkBoxes.push({landmark:h,x1:L,y1:k,x2:D,y2:O})}}_renderAdmin1StateLabels({dist:e,camera:t,boxes:i}){let s=jt(20.5,17.5,e)*.78;if(s<.05)return;let a=e<14.5?9.8:e<16.8?9.2:8.6,r=`italic 500 ${a}px ${Ki}`,o=e<15?1.25:.95,l=e<14.5?38:e<17?26:16,c=0;for(let h=0;h<this._detailStates.length&&c<l;h++){let d=this._detailStates[h],u=this.globe.projectLatLon(d.lat,d.lon);if(!u.visible)continue;let p=Mn(d.unit,t),g=s*jt(.08,.3,p);if(g<.07)continue;let _=Vh(d.name,20).toUpperCase(),m=this._measureTracked(r,_,o),f=a+3;this._tryReserveBox(i,u.x-m*.5,u.y-f*.5,u.x+m*.5,u.y+f*.5,5,14)&&(this._drawTrackedText(_,u.x,u.y,r,o,`rgba(233, 223, 208, ${g.toFixed(3)})`,`rgba(5, 10, 22, ${(g*.94).toFixed(3)})`,2.6),c+=1)}}_renderTimezoneOceanMarkers({dist:e,camera:t,boxes:i}){let s=this._ensureTimezoneOceanSlots();if(!s.length)return;let a=jt(13,17,e);if(a<.05)return;let r=`600 9.5px ${Ki}`,o=this.ctx;for(let l of s){let c=this.globe.projectLatLon(l.lat,l.lon);if(!c.visible)continue;let h=Mn(l.unit,t),d=a*jt(.18,.48,h)*.74;if(d<.08)continue;let p=this._measureTracked(r,l.label,.5)+10,g=16,_=c.x-p*.5,m=c.y-g*.5,f=c.x+p*.5,b=c.y+g*.5;if(!this._tryReserveBox(i,_,m,f,b,10,18))continue;let y=l.offset===0;o.save(),o.globalAlpha=d,Gh(o,_,m,p,g,8),o.fillStyle=y?"rgba(34, 27, 10, 0.72)":"rgba(6, 15, 32, 0.62)",o.fill(),o.lineWidth=.9,o.strokeStyle=y?"rgba(253, 224, 71, 0.65)":"rgba(186, 230, 253, 0.34)",o.stroke(),o.restore(),this._drawTrackedText(l.label,c.x,c.y+.5,r,.5,y?`rgba(254, 243, 199, ${d.toFixed(3)})`:`rgba(224, 242, 254, ${d.toFixed(3)})`,`rgba(4, 10, 22, ${(d*.9).toFixed(3)})`,2)}}_renderCountryLabel(e,{priority:t,dist:i,camera:s,boxes:a,showCapital:r,dimmed:o}){let l=this.globe.projectLatLon(e.lat,e.lon);if(!l.visible)return!1;let c=Mn(e.unit,s),h=t==="selected"?jt(.04,.2,c):jt(.08,.3,c);if(h<.05)return!1;let d=e.area>15e5,u,p,g,_,m,f;if(t==="selected")u=13.5,p=`600 ${u}px ${Ki}`,g=`rgba(254, 243, 199, ${h.toFixed(3)})`,_=`rgba(5, 11, 24, ${(h*.96).toFixed(3)})`,m=4.2,f=6;else if(t==="hovered")u=12.5,p=`600 ${u}px ${Ki}`,g=`rgba(224, 242, 254, ${h.toFixed(3)})`,_=`rgba(5, 11, 24, ${(h*.94).toFixed(3)})`,m=3.8,f=5;else{u=d&&i>20?11.8:10.8,p=`500 ${u}px ${Ki}`;let D=(o?.36:d?.92:.84)*h;g=`rgba(241, 245, 249, ${D.toFixed(3)})`,_=`rgba(5, 10, 22, ${(D*.95).toFixed(3)})`,m=3.2,f=i>23?8:5}let b=e.name,y=this._measureTracked(p,b,0),v=u+3,A=l.x,w=l.y,M=!1;if(!this._tryReserveBox(a,A-y*.5,w-v*.5,A+y*.5,w+v*.5,f,10))if(e.isMicrostate&&(t!=="normal"||i<18.5)){let k=[{cx:l.x-y*.5-10,cy:l.y-3},{cx:l.x-y*.5-8,cy:l.y-14},{cx:l.x-y*.5-8,cy:l.y+13},{cx:l.x+y*.5+10,cy:l.y-12},{cx:l.x,cy:l.y-16},{cx:l.x,cy:l.y+16}],D=!1;for(let O of k)if(this._tryReserveBox(a,O.cx-y*.5,O.cy-v*.5,O.cx+y*.5,O.cy+v*.5,3,10)){A=O.cx,w=O.cy,M=!0,D=!0;break}if(!D)return!1}else return!1;let T=A-y*.5,x=w+v*.5;if(M){let k=this.ctx,D=Ps(l.x,T,A+y*.5),O=Ps(l.y,w-v*.5,x);k.save(),k.strokeStyle=`rgba(186, 230, 253, ${(h*.55).toFixed(3)})`,k.lineWidth=1,k.beginPath(),k.moveTo(l.x,l.y),k.lineTo(D,O),k.stroke(),k.restore()}if(this._drawTrackedText(b,A,w,p,0,g,_,m),t==="selected"){let k=this.ctx,D=Math.min(y*.42,42);k.save(),k.strokeStyle=`rgba(251, 191, 36, ${(h*.82).toFixed(3)})`,k.lineWidth=1.6,k.beginPath(),k.moveTo(A-D,x+1.5),k.lineTo(A+D,x+1.5),k.stroke(),k.restore()}let L=e.capital&&e.capital.trim().toLowerCase()===e.name.trim().toLowerCase();return r&&e.capital&&!L&&this._renderCapitalLabel(e,{x:A,y:w},x,{priority:t,camera:s,boxes:a,horizonAlpha:h}),!0}_renderCapitalLabel(e,t,i,{priority:s,camera:a,boxes:r,horizonAlpha:o}){let l=this.globe.projectLatLon(e.capitalLat,e.capitalLon);if(!l.visible)return;let c=Mn(e.capUnit,a),h=(s==="selected"?.94:.78)*Math.min(o,jt(.06,.28,c));if(h<.08)return;let d=s==="selected"?10.5:9.8,u=`500 ${d}px ${Ki}`,p=e.capital,g=this._measureTracked(u,p,0),_=Math.hypot(l.x-t.x,l.y-t.y)<18,m=s==="selected"?3.8:3,f=s==="selected"?`rgba(253, 224, 71, ${h.toFixed(3)})`:`rgba(226, 232, 240, ${h.toFixed(3)})`,b=s==="selected"?`rgba(251, 191, 36, ${h.toFixed(3)})`:`rgba(253, 224, 71, ${(h*.88).toFixed(3)})`,y=`rgba(5, 11, 24, ${(h*.96).toFixed(3)})`;if(_){let v=m*2+5+g,A=i+(s==="selected"?10.5:8.5),w=t.x-v*.5,M=w,C=A-d*.55,T=w+v,x=A+d*.55;if(!this._tryReserveBox(r,M,C,T,x,3,10))return;this._drawCapitalDiamond(w+m,A,m,b,y),this._drawTrackedText(p,w+m*2+5+g*.5,A,u,0,f,y,3)}else{let v=d*.55,A=[{labelX:l.x+m+5+g*.5,labelY:l.y,bx1:l.x-m-1,by1:l.y-v,bx2:l.x+m+5+g,by2:l.y+v},{labelX:l.x-m-5-g*.5,labelY:l.y,bx1:l.x-m-5-g,by1:l.y-v,bx2:l.x+m+1,by2:l.y+v},{labelX:l.x,labelY:l.y+m+v+3,bx1:l.x-g*.5,by1:l.y-m,bx2:l.x+g*.5,by2:l.y+m+d+4},{labelX:l.x,labelY:l.y-m-v-3,bx1:l.x-g*.5,by1:l.y-m-d-4,bx2:l.x+g*.5,by2:l.y+m}];for(let w of A)if(this._tryReserveBox(r,w.bx1,w.by1,w.bx2,w.by2,3,10)){this._drawCapitalDiamond(l.x,l.y,m,b,y),this._drawTrackedText(p,w.labelX,w.labelY,u,0,f,y,3);return}}}dispose(){this._disposed||(this._disposed=!0,this.globe?.removeFrameListener?.(this._boundFrameHook),this._onWindowResize&&(window.removeEventListener("resize",this._onWindowResize),this._onWindowResize=null),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null),this.ctx&&this.ctx.clearRect(0,0,this._width,this._height),this._measureCache.clear(),this._drawnLandmarkBoxes=[],this._detailStates=[],this._detailLandmarks=[],this._tzOceanSlots=null)}};var ay=Math.PI*2;function Ve(n,e,t){return n<e?e:n>t?t:n}function q0(n,e){return Math.round(n*Math.pow(2,e/1200)*100)/100}function bl(n){let e=n>>>0;return function(){e=e+1831565813>>>0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}var Ct={raga_yaman:{id:"raga_yaman",name:"Raga Yaman (Kalyan Thaat)",origin:"Hindustani Classical \u2014 India & South Asia",rootHz:261.63,cents:[0,200,400,600,700,900,1100,1200],labels:["Sa","Re","Ga","Ma\u266F","Pa","Dha","Ni","Sa'"],degrees:["1","2","3","\u266F4","5","6","7","8"],description:"One of the foundational evening ragas of Hindustani classical music, anchored by the luminous tivra Madhyam (raised fourth, Ma\u266F) and serene resolution onto Ga and Sa over a continuous tanpura fifth drone.",tempoBpm:92,percussionVoice:"tabla",defaultVoice:"sitar",phrase:[{pad:6,beats:.75,vel:.72,dur:1.2,perc:"bass"},{pad:1,beats:.75,vel:.78,dur:1.2,perc:null},{pad:2,beats:1,vel:.86,dur:1.5,perc:"tone"},{pad:3,beats:.75,vel:.82,dur:1.2,perc:null},{pad:4,beats:1.25,vel:.9,dur:1.7,perc:"bass"},{pad:3,beats:.5,vel:.76,dur:.9,perc:"tone"},{pad:2,beats:.75,vel:.82,dur:1.2,perc:null},{pad:5,beats:.75,vel:.84,dur:1.3,perc:"tone"},{pad:6,beats:.75,vel:.88,dur:1.4,perc:null},{pad:7,beats:1,vel:.92,dur:1.7,perc:"bass"},{pad:2,beats:.75,vel:.78,dur:1.2,perc:"tone"},{pad:0,beats:1.75,vel:.86,dur:2.3,perc:"bass"}]},raga_bhairav:{id:"raga_bhairav",name:"Raga Bhairav (Dawn Raga)",origin:"Hindustani Classical \u2014 India & South Asia",rootHz:261.63,cents:[0,100,400,500,700,800,1100,1200],labels:["Sa","re","Ga","Ma","Pa","dha","Ni","Sa'"],degrees:["1","\u266D2","3","4","5","\u266D6","7","8"],description:"A solemn, majestic early-morning raga characterized by its double harmonic symmetry \u2014 flattened komal Re and komal Dha oscillating with devotional gravity (andolan) against natural Ga and Ni.",tempoBpm:84,percussionVoice:"tabla",defaultVoice:"sitar",phrase:[{pad:0,beats:1,vel:.82,dur:1.6,perc:"bass"},{pad:2,beats:.75,vel:.78,dur:1.3,perc:null},{pad:3,beats:1,vel:.86,dur:1.5,perc:"tone"},{pad:5,beats:1.25,vel:.9,dur:1.8,perc:"bass"},{pad:4,beats:.75,vel:.8,dur:1.3,perc:null},{pad:3,beats:.75,vel:.76,dur:1.2,perc:"tone"},{pad:2,beats:1,vel:.82,dur:1.5,perc:null},{pad:1,beats:1,vel:.84,dur:1.6,perc:"tone"},{pad:0,beats:1.75,vel:.88,dur:2.4,perc:"bass"}]},maqam_hijaz:{id:"maqam_hijaz",name:"Maqam Hijaz",origin:"Arab, Turkish & Levantine Classical Tradition",rootHz:293.66,cents:[0,110,390,500,700,810,1e3,1200],labels:["Re","Mi\u266D+","Fa\u266F-","Sol","La","Si\u266D+","Do","Re'"],degrees:["1","\u266D2+","3-","4","5","\u266D6+","\u266D7","8"],description:"Iconic Middle Eastern maqam built on the Hijaz jins (tetrachord), where the narrow 280-cent augmented second between a slightly raised second (110\xA2) and lowered major third (390\xA2) gives Arabic and Turkish melodies their unmistakable yearning color.",tempoBpm:104,percussionVoice:"darbuka",defaultVoice:"oud",phrase:[{pad:0,beats:.75,vel:.84,dur:1.1,perc:"bass"},{pad:1,beats:.5,vel:.76,dur:.8,perc:"slap"},{pad:2,beats:1,vel:.88,dur:1.4,perc:"bass"},{pad:3,beats:.75,vel:.84,dur:1.1,perc:"slap"},{pad:4,beats:1,vel:.9,dur:1.5,perc:"bass"},{pad:5,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:3,beats:.75,vel:.8,dur:1.1,perc:"bass"},{pad:2,beats:.75,vel:.86,dur:1.2,perc:"slap"},{pad:1,beats:.75,vel:.78,dur:1.1,perc:null},{pad:0,beats:1.5,vel:.88,dur:2,perc:"bass"}]},maqam_bayati:{id:"maqam_bayati",name:"Maqam Bayati",origin:"Middle East, Egypt, Levant & Maghreb",rootHz:293.66,cents:[0,150,300,500,700,850,1e3,1200],labels:["Re","Mi\u2193","Fa","Sol","La","Si\u2193","Do","Re'"],degrees:["1","\u266D2\xBD","\u266D3","4","5","\u266D6\xBD","\u266D7","8"],description:"The most beloved and intimate maqam in Arab folk and classical music, defined by its neutral three-quarter-tone second (150 cents) that sits gracefully between Western minor and major seconds.",tempoBpm:98,percussionVoice:"darbuka",defaultVoice:"oud",phrase:[{pad:0,beats:.75,vel:.8,dur:1.1,perc:"bass"},{pad:1,beats:.75,vel:.84,dur:1.1,perc:"slap"},{pad:2,beats:.75,vel:.82,dur:1.1,perc:null},{pad:3,beats:1.25,vel:.9,dur:1.6,perc:"bass"},{pad:4,beats:.75,vel:.84,dur:1.2,perc:"slap"},{pad:5,beats:.5,vel:.78,dur:.9,perc:null},{pad:3,beats:.75,vel:.84,dur:1.2,perc:"bass"},{pad:2,beats:.75,vel:.8,dur:1.1,perc:"slap"},{pad:1,beats:.75,vel:.82,dur:1.2,perc:null},{pad:0,beats:1.5,vel:.86,dur:2,perc:"bass"}]},yo_pentatonic:{id:"yo_pentatonic",name:"Yo Pentatonic (Min'y\u014D)",origin:"Japanese Folk, Festival & Shinto Music",rootHz:293.66,cents:[0,200,500,700,900,1200,1400,1700],labels:["Do","Re","Fa","Sol","La","Do'","Re'","Fa'"],degrees:["1","2","4","5","6","8","9","11"],description:"Bright, open anhemitonic Japanese pentatonic scale without semitones, central to celebratory matsuri festival drumming, min\u2019y\u014D folk songs, and gagaku court melodies.",tempoBpm:102,percussionVoice:"taiko",defaultVoice:"koto",phrase:[{pad:0,beats:.75,vel:.82,dur:1.3,perc:"bass"},{pad:1,beats:.5,vel:.74,dur:1,perc:null},{pad:2,beats:1,vel:.86,dur:1.5,perc:"tone"},{pad:3,beats:.75,vel:.84,dur:1.3,perc:null},{pad:5,beats:1,vel:.9,dur:1.7,perc:"bass"},{pad:4,beats:.75,vel:.8,dur:1.2,perc:null},{pad:3,beats:.75,vel:.82,dur:1.3,perc:"slap"},{pad:2,beats:.75,vel:.78,dur:1.2,perc:null},{pad:1,beats:.5,vel:.74,dur:1,perc:null},{pad:0,beats:1.5,vel:.86,dur:2.2,perc:"bass"}]},in_pentatonic:{id:"in_pentatonic",name:"In / Hiraj\u014Dshi Pentatonic",origin:"Japanese Koto & Shakuhachi Tradition",rootHz:293.66,cents:[0,100,500,700,800,1200,1300,1700],labels:["Do","Re\u266D","Fa","Sol","La\u266D","Do'","Re\u266D'","Fa'"],degrees:["1","\u266D2","4","5","\u266D6","8","\u266D9","11"],description:"Contemplative Japanese hemitonic scale (Miyako-bushi / Hiraj\u014Dshi koto tuning) built around dramatic half-step tensions and spacious silences (ma) evocative of temple bells and cherry blossoms.",tempoBpm:76,percussionVoice:null,defaultVoice:"koto",phrase:[{pad:2,beats:1,vel:.8,dur:1.8,perc:null},{pad:2,beats:1,vel:.78,dur:1.7,perc:null},{pad:3,beats:1.5,vel:.88,dur:2.2,perc:null},{pad:4,beats:.75,vel:.82,dur:1.5,perc:null},{pad:3,beats:.75,vel:.76,dur:1.4,perc:null},{pad:2,beats:1.25,vel:.84,dur:2,perc:null},{pad:1,beats:.75,vel:.8,dur:1.5,perc:null},{pad:0,beats:1,vel:.86,dur:2,perc:null},{pad:5,beats:.75,vel:.74,dur:1.8,perc:null},{pad:0,beats:1.75,vel:.84,dur:2.5,perc:null}]},chinese_pentatonic:{id:"chinese_pentatonic",name:"Gong / Shang Pentatonic (W\u01D4sh\u0113ng)",origin:"Chinese Classical & Silk-and-Bamboo Tradition",rootHz:261.63,cents:[0,200,400,700,900,1200,1400,1600],labels:["G\u014Dng","Sh\u0101ng","Ju\xE9","Zh\u01D0","Y\u01D4","G\u014Dng'","Sh\u0101ng'","Ju\xE9'"],degrees:["1","2","3","5","6","8","9","10"],description:"The classical five-tone W\u01D4sh\u0113ng system derived from the ancient circle of pure fifths (S\u0101nf\u0113n S\u01D4ny\xEC), traditionally associated with cosmic harmony and performed on guzheng, erhu, pipa, and bamboo dizi.",tempoBpm:88,percussionVoice:null,defaultVoice:"guzheng",phrase:[{pad:3,beats:.75,vel:.82,dur:1.5,perc:null},{pad:4,beats:.5,vel:.78,dur:1.2,perc:null},{pad:5,beats:1,vel:.88,dur:1.9,perc:null},{pad:6,beats:.75,vel:.84,dur:1.5,perc:null},{pad:5,beats:.75,vel:.8,dur:1.5,perc:null},{pad:3,beats:1,vel:.84,dur:1.8,perc:null},{pad:2,beats:.75,vel:.78,dur:1.4,perc:null},{pad:1,beats:.75,vel:.76,dur:1.4,perc:null},{pad:2,beats:.5,vel:.78,dur:1.2,perc:null},{pad:0,beats:1.75,vel:.88,dur:2.4,perc:null}]},pelog:{id:"pelog",name:"Pelog (Microtonal Gamelan)",origin:"Java & Bali, Indonesia",rootHz:277.18,cents:[0,120,270,540,680,800,960,1200],labels:["Ji","Ro","Lu","Pat","Ma","Nem","Pi","Ji'"],degrees:["1","2","3","4","5","6","7","1'"],description:'Asymmetrical seven-tone Indonesian gamelan tuning with non-Western microtonal intervals (120\xA2, 270\xA2, 540\xA2, 680\xA2), paired across bronze metallophones slightly detuned to produce a shimmering acoustic beat called ombak ("waves").',tempoBpm:96,percussionVoice:null,defaultVoice:"gamelan",phrase:[{pad:0,beats:.75,vel:.84,dur:2,perc:null},{pad:1,beats:.5,vel:.76,dur:1.5,perc:null},{pad:2,beats:.75,vel:.82,dur:1.8,perc:null},{pad:4,beats:1,vel:.88,dur:2.2,perc:null},{pad:5,beats:.5,vel:.8,dur:1.6,perc:null},{pad:4,beats:.75,vel:.82,dur:1.8,perc:null},{pad:2,beats:.75,vel:.8,dur:1.7,perc:null},{pad:3,beats:.5,vel:.76,dur:1.5,perc:null},{pad:1,beats:.75,vel:.78,dur:1.7,perc:null},{pad:0,beats:1.75,vel:.9,dur:2.8,perc:null}]},slendro:{id:"slendro",name:"Slendro (Equidistant Pentatonic)",origin:"Java & Bali, Indonesia",rootHz:293.66,cents:[0,240,480,720,960,1200,1440,1680],labels:["Ji","Ro","Lu","Ma","Nem","Ji'","Ro'","Lu'"],degrees:["1","2","3","5","6","1'","2'","3'"],description:"Ancient Indonesian five-tone gamelan system dividing the octave into nearly equal ~240-cent steps, creating floating, sunlit melodic symmetry treasured in Wayang Kulit shadow puppetry.",tempoBpm:100,percussionVoice:null,defaultVoice:"gamelan",phrase:[{pad:0,beats:.75,vel:.82,dur:1.9,perc:null},{pad:2,beats:.75,vel:.8,dur:1.8,perc:null},{pad:3,beats:.5,vel:.78,dur:1.5,perc:null},{pad:4,beats:1,vel:.86,dur:2.1,perc:null},{pad:5,beats:.75,vel:.88,dur:2,perc:null},{pad:4,beats:.5,vel:.76,dur:1.6,perc:null},{pad:3,beats:.75,vel:.82,dur:1.8,perc:null},{pad:2,beats:.5,vel:.78,dur:1.6,perc:null},{pad:1,beats:.75,vel:.8,dur:1.8,perc:null},{pad:0,beats:1.5,vel:.88,dur:2.6,perc:null}]},west_african_penta:{id:"west_african_penta",name:"Mand\xE9 / Kora Pentatonic",origin:"West Africa (Mali, Senegal, Guinea & Ghana)",rootHz:261.63,cents:[0,200,400,700,900,1200,1400,1600],labels:["Do","Re","Mi","Sol","La","Do'","Re'","Mi'"],degrees:["1","2","3","5","6","8","9","10"],description:"Radiant West African griot (jali) tuning used in kora kumbengo ostinatos and balafon polyrhythms, weaving cascading 12/8 melodic cycles over interlocking djembe and talking-drum pulses.",tempoBpm:118,percussionVoice:"djembe",defaultVoice:"kora",phrase:[{pad:0,beats:.5,vel:.86,dur:1.3,perc:"bass"},{pad:2,beats:.5,vel:.78,dur:1.1,perc:null},{pad:3,beats:.5,vel:.82,dur:1.2,perc:"tone"},{pad:5,beats:.75,vel:.9,dur:1.5,perc:"slap"},{pad:4,beats:.5,vel:.8,dur:1.1,perc:null},{pad:3,beats:.5,vel:.82,dur:1.2,perc:"bass"},{pad:4,beats:.5,vel:.78,dur:1.1,perc:"tone"},{pad:2,beats:.75,vel:.84,dur:1.3,perc:"slap"},{pad:1,beats:.5,vel:.76,dur:1,perc:null},{pad:3,beats:.5,vel:.82,dur:1.2,perc:"tone"},{pad:2,beats:.5,vel:.78,dur:1.1,perc:null},{pad:0,beats:1.25,vel:.9,dur:1.9,perc:"bass"}]},mbira_hexatonic:{id:"mbira_hexatonic",name:"Shona Mbira Nyamaropa",origin:"Southern & East Africa (Zimbabwe, Mozambique & Tanzania)",rootHz:293.66,cents:[0,200,350,500,700,900,1050,1200],labels:["1","2","3\u2193","4","5","6","7\u2193","1'"],degrees:["1","2","\u266D3+","4","5","6","\u266D7+","8"],description:"Traditional Shona Nyamaropa tuning featuring warm neutral thirds (350\xA2) and sevenths (1050\xA2) that give interlocking kushaura and kutsinhira mbira cycles their hypnotic acoustic shimmer.",tempoBpm:116,percussionVoice:"djembe",defaultVoice:"mbira",phrase:[{pad:0,beats:.5,vel:.86,dur:1.4,perc:"bass"},{pad:4,beats:.5,vel:.8,dur:1.3,perc:null},{pad:2,beats:.5,vel:.82,dur:1.3,perc:"tone"},{pad:5,beats:.5,vel:.84,dur:1.4,perc:null},{pad:7,beats:.75,vel:.88,dur:1.6,perc:"slap"},{pad:6,beats:.5,vel:.8,dur:1.3,perc:null},{pad:4,beats:.5,vel:.82,dur:1.4,perc:"bass"},{pad:3,beats:.5,vel:.78,dur:1.3,perc:null},{pad:2,beats:.5,vel:.82,dur:1.3,perc:"tone"},{pad:1,beats:.5,vel:.76,dur:1.2,perc:null},{pad:0,beats:1.25,vel:.88,dur:1.9,perc:"bass"}]},celtic_dorian:{id:"celtic_dorian",name:"Celtic Dorian Mode",origin:"Ireland, Scotland, Wales & Atlantic Europe",rootHz:293.66,cents:[0,200,300,500,700,900,1e3,1200],labels:["D","E","F","G","A","B","C","D'"],degrees:["1","2","\u266D3","4","5","6","\u266D7","8"],description:"Bittersweet yet buoyant modal backbone of Irish jigs, Scottish airs, and Breton ballads \u2014 combining a wistful minor third with a lifted natural sixth over a lilting 6/8 bodhr\xE1n pulse.",tempoBpm:116,percussionVoice:"bodhran",defaultVoice:"harp",phrase:[{pad:0,beats:.67,vel:.84,dur:1.2,perc:"bass"},{pad:2,beats:.33,vel:.74,dur:.8,perc:null},{pad:3,beats:.67,vel:.82,dur:1.1,perc:"tone"},{pad:4,beats:.67,vel:.88,dur:1.3,perc:"bass"},{pad:5,beats:.33,vel:.8,dur:.9,perc:null},{pad:6,beats:.67,vel:.84,dur:1.2,perc:"tone"},{pad:7,beats:.67,vel:.9,dur:1.4,perc:"bass"},{pad:5,beats:.33,vel:.78,dur:.9,perc:null},{pad:4,beats:.67,vel:.82,dur:1.2,perc:"tone"},{pad:2,beats:.67,vel:.78,dur:1.1,perc:null},{pad:0,beats:1.34,vel:.88,dur:2,perc:"bass"}]},iberian_phrygian:{id:"iberian_phrygian",name:"Andalusian Phrygian Dominant",origin:"Iberia & Mediterranean Basin",rootHz:329.63,cents:[0,100,400,500,700,800,1e3,1200],labels:["E","F","G\u266F","A","B","C","D","E'"],degrees:["1","\u266D2","3","4","5","\u266D6","\u266D7","8"],description:"Passionate flamenco and Mediterranean mode (modo flamenco) whose signature descending Andalusian cadence (A\u2013G\u2013F\u2013E) bridges North African, Romani, Sephardic, and Iberian musical heritage.",tempoBpm:110,percussionVoice:"darbuka",defaultVoice:"guitar",phrase:[{pad:4,beats:.75,vel:.86,dur:1.2,perc:"bass"},{pad:5,beats:.5,vel:.8,dur:.9,perc:"slap"},{pad:4,beats:.5,vel:.84,dur:1,perc:null},{pad:3,beats:.75,vel:.86,dur:1.2,perc:"bass"},{pad:2,beats:.75,vel:.9,dur:1.3,perc:"slap"},{pad:3,beats:.5,vel:.8,dur:.9,perc:null},{pad:2,beats:.5,vel:.84,dur:1,perc:"slap"},{pad:1,beats:.75,vel:.88,dur:1.3,perc:"bass"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:1,beats:.5,vel:.82,dur:1,perc:"slap"},{pad:0,beats:1.5,vel:.92,dur:2.1,perc:"bass"}]},nordic_lydian:{id:"nordic_lydian",name:"Nordic Folk Lydian (Kulning)",origin:"Scandinavia, Finland & Baltic Region",rootHz:349.23,cents:[0,200,400,600,700,900,1100,1200],labels:["F","G","A","B","C","D","E","F'"],degrees:["1","2","3","\u266F4","5","6","7","8"],description:"Luminous high-latitude modal palette inspired by ancient Scandinavian herding calls (kulning), Finnish kantele rune melodies, and Swedish nyckelharpa polskas with a shimmering raised fourth.",tempoBpm:88,percussionVoice:null,defaultVoice:"kantele",phrase:[{pad:0,beats:1,vel:.8,dur:1.8,perc:null},{pad:2,beats:.75,vel:.82,dur:1.5,perc:null},{pad:3,beats:.75,vel:.86,dur:1.6,perc:null},{pad:4,beats:1.25,vel:.9,dur:2,perc:null},{pad:6,beats:.75,vel:.82,dur:1.5,perc:null},{pad:7,beats:1,vel:.88,dur:1.9,perc:null},{pad:4,beats:.75,vel:.8,dur:1.6,perc:null},{pad:3,beats:.75,vel:.78,dur:1.5,perc:null},{pad:2,beats:.75,vel:.8,dur:1.6,perc:null},{pad:0,beats:1.5,vel:.86,dur:2.4,perc:null}]},balkan_aksak:{id:"balkan_aksak",name:"Balkan / Slavic Aksak Minor",origin:"Balkans, Eastern Europe & Caucasus",rootHz:293.66,cents:[0,200,300,600,700,800,1100,1200],labels:["D","E","F","G\u266F","A","B\u266D","C\u266F","D'"],degrees:["1","2","\u266D3","\u266F4","5","\u266D6","7","8"],description:'Dramatic Southeastern European scale featuring twin augmented seconds (\u266D3\u2013\u266F4 and \u266D6\u20137), traditionally propelled by asymmetrical "limping" aksak dance meters such as 7/8 (2+2+3).',tempoBpm:128,percussionVoice:"darbuka",defaultVoice:"bouzouki",phrase:[{pad:0,beats:.5,vel:.86,dur:1,perc:"bass"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:3,beats:.5,vel:.86,dur:1,perc:"slap"},{pad:4,beats:.75,vel:.9,dur:1.3,perc:"bass"},{pad:5,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:6,beats:.5,vel:.88,dur:1,perc:null},{pad:7,beats:.75,vel:.92,dur:1.3,perc:"bass"},{pad:5,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:4,beats:.5,vel:.84,dur:1,perc:null},{pad:3,beats:.5,vel:.82,dur:.9,perc:"slap"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:0,beats:1.25,vel:.9,dur:1.8,perc:"bass"}]},andean_minor:{id:"andean_minor",name:"Andean Pentatonic Minor (Huayno)",origin:"Central Andes (Peru, Bolivia & Ecuador)",rootHz:220,cents:[0,300,500,700,1e3,1200,1500,1700],labels:["La","Do","Re","Mi","Sol","La'","Do'","Re'"],degrees:["1","\u266D3","4","5","\u266D7","8","\u266D10","11"],description:"Soaring highland pentatonic mode shared by Quechua and Aymara zampo\xF1a panpipes, quena flutes, and charango lutes \u2014 rising in sweeping mountain arcs over steady bombo leg\xFCero heartbeats.",tempoBpm:96,percussionVoice:"djembe",defaultVoice:"zampona",phrase:[{pad:0,beats:.75,vel:.82,dur:1.3,perc:"bass"},{pad:1,beats:.5,vel:.78,dur:1,perc:null},{pad:2,beats:.75,vel:.84,dur:1.3,perc:"tone"},{pad:3,beats:1.25,vel:.9,dur:1.8,perc:"bass"},{pad:4,beats:.75,vel:.84,dur:1.3,perc:null},{pad:5,beats:1.25,vel:.92,dur:1.9,perc:"bass"},{pad:4,beats:.5,vel:.8,dur:1,perc:"tone"},{pad:3,beats:.75,vel:.84,dur:1.3,perc:null},{pad:2,beats:.5,vel:.78,dur:1.1,perc:"tone"},{pad:1,beats:.75,vel:.8,dur:1.2,perc:null},{pad:0,beats:1.5,vel:.88,dur:2.1,perc:"bass"}]},tango_harmonic:{id:"tango_harmonic",name:"Rioplatense Tango Harmonic Minor",origin:"Argentina, Uruguay & Southern Cone",rootHz:220,cents:[0,200,300,500,700,800,1100,1200],labels:["A","B","C","D","E","F","G\u266F","A'"],degrees:["1","2","\u266D3","4","5","\u266D6","7","8"],description:"Smoldering harmonic minor scale of Buenos Aires and Montevideo salons, driven by dramatic bandone\xF3n bellows swells, syncopated 3-3-2 habanera phrasing, and crisp leading-tone resolutions.",tempoBpm:112,percussionVoice:null,defaultVoice:"bandoneon",phrase:[{pad:0,beats:.75,vel:.88,dur:1.1,perc:null},{pad:2,beats:.75,vel:.84,dur:1,perc:null},{pad:4,beats:.5,vel:.9,dur:.9,perc:null},{pad:5,beats:1,vel:.92,dur:1.4,perc:null},{pad:4,beats:.75,vel:.82,dur:1.1,perc:null},{pad:6,beats:.75,vel:.9,dur:1.2,perc:null},{pad:7,beats:1,vel:.94,dur:1.5,perc:null},{pad:5,beats:.5,vel:.82,dur:.9,perc:null},{pad:4,beats:.75,vel:.84,dur:1.1,perc:null},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:0,beats:1.5,vel:.9,dur:1.9,perc:null}]},caribbean_major:{id:"caribbean_major",name:"Caribbean Calypso / Steelpan Major",origin:"Caribbean, Central America & Tropical Americas",rootHz:261.63,cents:[0,200,400,500,700,900,1100,1200],labels:["C","D","E","F","G","A","B","C'"],degrees:["1","2","3","4","5","6","7","8"],description:"Sun-drenched Ionian major palette animated by syncopated calypso, soca, and Afro-Caribbean clave phrasing \u2014 sparkling on Trinidadian steelpans and Central American wooden marimbas.",tempoBpm:122,percussionVoice:"djembe",defaultVoice:"steelpan",phrase:[{pad:0,beats:.5,vel:.84,dur:1,perc:"bass"},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.75,vel:.88,dur:1.2,perc:"slap"},{pad:5,beats:.5,vel:.84,dur:1,perc:null},{pad:4,beats:.5,vel:.82,dur:1,perc:"tone"},{pad:2,beats:.75,vel:.86,dur:1.2,perc:"bass"},{pad:3,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.5,vel:.84,dur:1,perc:"slap"},{pad:7,beats:.75,vel:.92,dur:1.4,perc:"bass"},{pad:5,beats:.5,vel:.82,dur:1,perc:"tone"},{pad:4,beats:.5,vel:.8,dur:1,perc:null},{pad:0,beats:1.25,vel:.9,dur:1.8,perc:"bass"}]},appalachian_mixolydian:{id:"appalachian_mixolydian",name:"Appalachian Mixolydian",origin:"North America (Appalachia, Roots & Folk)",rootHz:293.66,cents:[0,200,400,500,700,900,1e3,1200],labels:["D","E","F\u266F","G","A","B","C","D'"],degrees:["1","2","3","4","5","6","\u266D7","8"],description:"Earthy North American roots mode fusing Scots-Irish balladry with African-American banjo rhythms \u2014 distinguished by its soulful lowered seventh degree.",tempoBpm:118,percussionVoice:null,defaultVoice:"banjo",phrase:[{pad:0,beats:.5,vel:.84,dur:1,perc:null},{pad:2,beats:.5,vel:.8,dur:.9,perc:null},{pad:4,beats:.5,vel:.86,dur:1,perc:null},{pad:5,beats:.5,vel:.82,dur:.9,perc:null},{pad:6,beats:.75,vel:.88,dur:1.2,perc:null},{pad:4,beats:.5,vel:.82,dur:1,perc:null},{pad:3,beats:.5,vel:.8,dur:.9,perc:null},{pad:2,beats:.5,vel:.82,dur:1,perc:null},{pad:1,beats:.5,vel:.76,dur:.9,perc:null},{pad:6,beats:.5,vel:.82,dur:1,perc:null},{pad:0,beats:1.25,vel:.88,dur:1.7,perc:null}]},polynesian_major:{id:"polynesian_major",name:"Oceanic & Polynesian Major",origin:"Polynesia, Melanesia, Micronesia & Oceania",rootHz:261.63,cents:[0,200,400,700,900,1100,1200,1400],labels:["C","D","E","G","A","B","C'","D'"],degrees:["1","2","3","5","6","7","8","9"],description:"Open, sunlit Pacific modal palette pairing airy pentatonic melodies with warm major-seventh ocean horizons, resonant island pahu drums, and plucked island lutes.",tempoBpm:98,percussionVoice:"djembe",defaultVoice:"guitar",phrase:[{pad:0,beats:.75,vel:.82,dur:1.4,perc:"bass"},{pad:2,beats:.75,vel:.8,dur:1.3,perc:null},{pad:3,beats:1,vel:.86,dur:1.6,perc:"tone"},{pad:4,beats:.75,vel:.84,dur:1.4,perc:null},{pad:6,beats:1,vel:.9,dur:1.8,perc:"bass"},{pad:5,beats:.75,vel:.82,dur:1.4,perc:null},{pad:4,beats:.75,vel:.8,dur:1.3,perc:"tone"},{pad:3,beats:.75,vel:.82,dur:1.4,perc:null},{pad:2,beats:.5,vel:.78,dur:1.2,perc:null},{pad:0,beats:1.5,vel:.88,dur:2.2,perc:"bass"}]}},$0=["sitar","koto","guzheng","harp","kantele","oud","kora","charango","balalaika","bouzouki","guitar","banjo","berimbau","gamelan","steelpan","mbira","marimba","shakuhachi","zampona","flute","didgeridoo","bagpipes","duduk","alphorn","erhu","nyckelharpa","morin_khuur","kamancheh","bandoneon","accordion","tabla","djembe","darbuka","taiko","bodhran"],Yh=new Set(["tabla","djembe","darbuka","taiko","bodhran"]),Wh={veena:"sitar",sarod:"oud",rubab:"oud",saz:"bouzouki",baglama:"bouzouki",dombra:"balalaika",komuz:"balalaika",pipa:"koto",shamisen:"banjo",gayageum:"koto",dan_tranh:"guzheng",guqin:"guzheng",santoor:"kantele",qanun:"harp",cimbalom:"kantele",dulcimer:"kantele",zither:"kantele",mandolin:"bouzouki",ukulele:"charango",cuatro:"charango",tres:"guitar",cavaquinho:"charango",lute:"oud",acoustic_guitar:"guitar",flamenco_guitar:"guitar",kalimba:"mbira",likembe:"mbira",sanza:"mbira",balafon:"marimba",xylophone:"marimba",angklung:"gamelan",gong:"gamelan",bonang:"gamelan",saron:"gamelan",handpan:"steelpan",steel_drum:"steelpan",panpipe:"zampona",pan_flute:"zampona",siku:"zampona",quena:"flute",bansuri:"flute",dizi:"flute",ney:"shakuhachi",kaval:"flute",tin_whistle:"flute",ocarina:"flute",didjeridu:"didgeridoo",uilleann_pipes:"bagpipes",gaida:"bagpipes",zurna:"bagpipes",shehnai:"duduk",oboe:"duduk",clarinet:"duduk",horn:"alphorn",vuvuzela:"alphorn",shofar:"alphorn",violin:"nyckelharpa",fiddle:"nyckelharpa",hardanger_fiddle:"nyckelharpa",sarangi:"kamancheh",rebab:"kamancheh",masenqo:"kamancheh",gadulka:"kamancheh",cello:"morin_khuur",gusle:"morin_khuur",concertina:"bandoneon",harmonium:"accordion",khaen:"accordion",sheng:"accordion",talking_drum:"djembe",conga:"djembe",bongo:"djembe",pahu:"taiko",bombo:"taiko",davul:"taiko",dhol:"tabla",mridangam:"tabla",doumbek:"darbuka",bendir:"bodhran",frame_drum:"bodhran",riq:"darbuka",cajon:"djembe",pandeiro:"bodhran",maracas:"darbuka"},xl={sitar:{pluckPos:.14,brightness:.72,decaySec:2.3,excLowpass:.72,combDepth:.78,jawari:.24,bodyFormants:[{freq:340,q:2.2,gain:3.5},{freq:1950,q:2.8,gain:6},{freq:3300,q:2,gain:3}],lowpassHz:6800,bendCents:-24,bendSec:.065,droneFifth:!0,gain:.68},koto:{pluckPos:.15,brightness:.68,decaySec:2.1,excLowpass:.66,combDepth:.75,jawari:0,bodyFormants:[{freq:420,q:1.8,gain:2.5},{freq:1650,q:2,gain:4}],lowpassHz:6400,bendCents:28,bendSec:.075,gain:.74},guzheng:{pluckPos:.18,brightness:.74,decaySec:2.4,excLowpass:.7,combDepth:.72,jawari:0,bodyFormants:[{freq:380,q:1.6,gain:2.5},{freq:2100,q:1.8,gain:3.5}],lowpassHz:7200,chorusCents:2.4,bendCents:-18,bendSec:.06,gain:.7},harp:{pluckPos:.38,brightness:.44,decaySec:2.6,excLowpass:.38,combDepth:.55,jawari:0,bodyFormants:[{freq:240,q:1.2,gain:4},{freq:880,q:1.5,gain:2}],lowpassHz:4600,gain:.8},kantele:{pluckPos:.22,brightness:.76,decaySec:2.5,excLowpass:.72,combDepth:.68,jawari:0,bodyFormants:[{freq:620,q:1.5,gain:2.5},{freq:2550,q:1.8,gain:4}],lowpassHz:7600,chorusCents:1.8,gain:.72},oud:{pluckPos:.27,brightness:.42,decaySec:1.65,excLowpass:.44,combDepth:.64,jawari:0,bodyFormants:[{freq:190,q:1.8,gain:5},{freq:540,q:2,gain:3.5},{freq:1280,q:1.6,gain:1.5}],lowpassHz:3400,chorusCents:-3.2,gain:.78},kora:{pluckPos:.33,brightness:.56,decaySec:1.85,excLowpass:.52,combDepth:.62,jawari:0,bodyFormants:[{freq:340,q:2.2,gain:5.5},{freq:1120,q:1.9,gain:3}],lowpassHz:5200,gain:.78},charango:{pluckPos:.14,brightness:.78,decaySec:1.25,excLowpass:.75,combDepth:.76,jawari:0,minOctaveShiftHz:320,bodyFormants:[{freq:720,q:2,gain:3},{freq:1850,q:2.2,gain:4.5}],lowpassHz:7400,tremoloGhostSec:.048,chorusCents:3.5,gain:.68},balalaika:{pluckPos:.12,brightness:.8,decaySec:1.05,excLowpass:.78,combDepth:.8,jawari:0,bodyFormants:[{freq:560,q:2.2,gain:2.5},{freq:1450,q:2.4,gain:5}],lowpassHz:6800,tremoloGhostSec:.042,gain:.72},bouzouki:{pluckPos:.16,brightness:.74,decaySec:1.55,excLowpass:.72,combDepth:.74,jawari:0,bodyFormants:[{freq:440,q:1.8,gain:3},{freq:1380,q:2,gain:4.5},{freq:2700,q:1.6,gain:3}],lowpassHz:6800,chorusCents:5.2,gain:.7},guitar:{pluckPos:.25,brightness:.5,decaySec:1.9,excLowpass:.5,combDepth:.62,jawari:0,bodyFormants:[{freq:115,q:1.8,gain:4},{freq:260,q:1.6,gain:3.5},{freq:680,q:1.5,gain:2}],lowpassHz:4600,gain:.78},banjo:{pluckPos:.11,brightness:.84,decaySec:.92,excLowpass:.82,combDepth:.84,jawari:.06,bodyFormants:[{freq:310,q:2.4,gain:3},{freq:1750,q:2.6,gain:6.5},{freq:2950,q:2.2,gain:4}],lowpassHz:7200,skinClick:!0,gain:.7},berimbau:{pluckPos:.13,brightness:.7,decaySec:1.45,excLowpass:.76,combDepth:.74,jawari:.28,maxHz:240,gourdSweep:!0,bodyFormants:[{freq:520,q:3.2,gain:5.5},{freq:1320,q:2.8,gain:4}],lowpassHz:5200,gain:.72}};function Ji(n,e="harp"){if(!n||typeof n!="string")return e;let t=n.trim().toLowerCase().replace(/[\s-]+/g,"_");return $0.includes(t)?t:Wh[t]?Wh[t]:t.includes("drum")||t.includes("perc")||t.includes("tamb")?"djembe":t.includes("flut")||t.includes("pipe")||t.includes("whist")?"flute":t.includes("horn")||t.includes("trump")||t.includes("brass")?"alphorn":t.includes("fiddl")||t.includes("viol")||t.includes("bow")?"erhu":t.includes("bell")||t.includes("gong")||t.includes("metal")?"gamelan":t.includes("xylo")||t.includes("marim")||t.includes("wood")?"marimba":t.includes("accord")||t.includes("reed")||t.includes("organ")?"accordion":t.includes("guit")||t.includes("lute")||t.includes("string")?"guitar":t.includes("harp")||t.includes("zith")||t.includes("lyre")?"harp":e}function Tn(n){if(!n)return"chinese_pentatonic";if(typeof n=="string")return Ct[n]?n:"chinese_pentatonic";let e=n.scaleId||n.scale||n.music?.scaleId||n.music?.scale;if(e&&Ct[e])return e;let t=String(n.subregion||n.region||"").toLowerCase();return t.includes("south asia")||t.includes("india")?"raga_yaman":t.includes("middle east")||t.includes("west asia")||t.includes("north africa")?"maqam_hijaz":t.includes("east asia")?"chinese_pentatonic":t.includes("south-eastern asia")||t.includes("southeast asia")?"pelog":t.includes("west africa")?"west_african_penta":t.includes("africa")?"mbira_hexatonic":t.includes("northern europe")?"nordic_lydian":t.includes("eastern europe")||t.includes("balkan")?"balkan_aksak":t.includes("southern europe")?"iberian_phrygian":t.includes("europe")?"celtic_dorian":t.includes("caribbean")||t.includes("central america")?"caribbean_major":t.includes("south america")?"andean_minor":t.includes("north america")?"appalachian_mixolydian":t.includes("oceania")||t.includes("pacific")?"polynesian_major":"chinese_pentatonic"}function qh(n,e=0,t="chinese_pentatonic"){let s=(Ct[t]||Ct.chinese_pentatonic).defaultVoice||"harp",a=n&&typeof n=="object"?n.instruments||n.music?.instruments||[]:[];if(typeof e=="string"&&e.trim()){let h=e.trim().toLowerCase();if(Array.isArray(a)){let d=a.find(u=>typeof u=="string"?u.toLowerCase()===h:String(u?.id||"").toLowerCase()===h||String(u?.voiceType||"").toLowerCase()===h||String(u?.name||"").toLowerCase()===h);if(d){let u=typeof d=="string"?d:d.voiceType||d.voice||d.id||d.name;return Ji(u,s)}}return Ji(h,s)}if(!Array.isArray(a)||a.length===0)return s;let o=((Number.isFinite(e)?Math.floor(e):0)%a.length+a.length)%a.length,l=a[o];if(typeof l=="string")return Ji(l,s);let c=l?.voiceType||l?.voice||l?.type||l?.id||l?.name;return Ji(c,s)}function X0(n,e){let t=n?.instruments||n?.music?.instruments||[];if(Array.isArray(t))for(let i of t){let s=typeof i=="string"?i:i?.voiceType||i?.voice||i?.type||i?.name,a=Ji(s,"");if(Yh.has(a))return a}return Ct[e]?.percussionVoice||null}var ks={sitar_raga:{title:"Raga Yaman \u2014 Classical Hindustani Sitar",region:"South Asia"},tabla_rhythm:{title:"Hindustani Tabla \u2014 Classical Percussion",region:"South Asia"},koto_japan:{title:"Koto \u2014 Traditional Japanese 13-String Zither",region:"East Asia"},shakuhachi_japan:{title:"Shika no Tone \u2014 Bamboo Shakuhachi Flute",region:"East Asia"},guzheng_china:{title:"Yangguan Sandie \u2014 Classical Chinese Zither",region:"East Asia"},erhu_china:{title:"Erquan Yingyue \u2014 Expressive Chinese Erhu",region:"East Asia"},gayageum_korea:{title:"Gayageum \u2014 Traditional Korean 12-String Zither",region:"East Asia"},morin_khuur_mongolia:{title:"Steppe Overtone & Khoomei \u2014 Mongolia & Tuva",region:"Inner Asia"},oud_arabic:{title:"Maqam Taqsim \u2014 Classical Arabic Oud",region:"Middle East & North Africa"},darbuka_middle_east:{title:"Darbuka \u2014 Middle Eastern Goblet Drum Rhythms",region:"Middle East & North Africa"},santoor_persia:{title:"Concertino for Santur \u2014 Persian Hammered Dulcimer",region:"Persia"},duduk_armenia:{title:"Apricot-Wood Duduk \u2014 Armenian Soul Melody",region:"Caucasus"},saz_turkey:{title:"Ba\u011Flama Saz \u2014 Anatolian Long-Necked Lute",region:"Anatolia"},komuz_central_asia:{title:"Silk Road Ensemble \u2014 Central Asian Lutes & Percussion",region:"Central Asia"},gamelan_indonesia:{title:"Balinese Gamelan \u2014 Shimmering Bronze Metallophones",region:"Southeast Asia"},khaen_southeast_asia:{title:"Piphat Temple Ensemble \u2014 Mainland Southeast Asia",region:"Southeast Asia"},dan_bau_vietnam:{title:"L\xEAn Ng\xE0n \u2014 Vietnamese \u0110\xE0n B\u1EA7u Monochord",region:"Southeast Asia"},kora_west_africa:{title:"Mand\xE9 Griot Instrumental \u2014 West African Balafon & Strings",region:"West Africa"},djembe_balafon_africa:{title:"S\xE9noufo Djembe & Balafon \u2014 West African Polyrhythm",region:"West & Central Africa"},mbira_southern_africa:{title:"Shona Mbira (Saungweme & Nyamaropa Tuning)",region:"Southern & East Africa"},krar_ethiopia:{title:"East African Acoustic Pluck & Groove",region:"Horn & East Africa"},valiha_madagascar:{title:"Iny Hono Izy Ravorona \u2014 Malagasy Bamboo Valiha",region:"Madagascar & Indian Ocean"},bagpipes_celtic:{title:"Skye Boat Song \u2014 Scottish Highland Bagpipes",region:"Celtic & British Isles"},celtic_harp:{title:"Achaidh Cheide \u2014 Traditional Irish Acoustic Air",region:"Ireland & Atlantic Europe"},flamenco_guitar:{title:"Tango de Triana \u2014 Andalusian Flamenco Guitar",region:"Iberia & Mediterranean"},nyckelharpa_nordic:{title:"Swedish Nyckelharpa \u2014 Nordic Keyed Fiddle",region:"Nordic & Baltic Europe"},alphorn_alpine:{title:"Mountain Tulnic & Alpine Wooden Horn",region:"Alpine Europe"},accordion_musette:{title:"Parisian \u2014 French Solo Accordion Musette",region:"Western Europe"},balalaika_slavic:{title:"Korobeiniki \u2014 Eastern European Folk Ensemble",region:"Slavic & Eastern Europe"},bouzouki_greek:{title:"Tha Se Klepso \u2014 Greek Rebetiko Bouzouki",region:"Greece & Eastern Mediterranean"},balkan_folk:{title:"Oj Javore i Kolo \u2014 Traditional Balkan Dance",region:"Balkans & Southeastern Europe"},bandoneon_tango:{title:"Solo Bandone\xF3n \u2014 Rioplatense Tango Bellows",region:"Southern Cone"},zampona_andean:{title:"Sikus Malta \u2014 Andean Zampo\xF1a Panpipe Ensemble",region:"Central Andes"},charango_andean:{title:"Peras Peras \u2014 Cusco Andean Folk Strings",region:"Andean Highlands"},samba_brazil:{title:"Choro Carioca \u2014 Brazilian Acoustic Strings & Rhythm",region:"Brazil"},marimba_latin:{title:"Las Chiapanecas \u2014 Latin American Wooden Marimba",region:"Mesoamerica & Central America"},steelpan_caribbean:{title:"Calypso Rhythm \u2014 Caribbean Island Groove",region:"Caribbean"},banjo_north_america:{title:"Appalachian Old-Time Banjo",region:"North America"},didgeridoo_australia:{title:"Eucalyptus Didgeridoo \u2014 Australian Circular Drone",region:"Australia"},polynesian_pacific:{title:"Pacific Island Ukulele \u2014 Sunlit Oceanic Melody",region:"Polynesia & Pacific Islands"}},Za={IN:"sitar_raga",BD:"sitar_raga",PK:"sitar_raga",AF:"sitar_raga",NP:"sitar_raga",BT:"sitar_raga",LK:"tabla_rhythm",MV:"tabla_rhythm",JP:"koto_japan",CN:"guzheng_china",TW:"guzheng_china",SG:"guzheng_china",KR:"gayageum_korea",KP:"gayageum_korea",MN:"morin_khuur_mongolia",IR:"santoor_persia",AM:"duduk_armenia",TR:"saz_turkey",AZ:"saz_turkey",KZ:"komuz_central_asia",KG:"komuz_central_asia",UZ:"komuz_central_asia",TJ:"komuz_central_asia",TM:"komuz_central_asia",EG:"oud_arabic",SA:"oud_arabic",MA:"oud_arabic",DZ:"oud_arabic",TN:"oud_arabic",LY:"oud_arabic",JO:"oud_arabic",LB:"oud_arabic",SY:"oud_arabic",IQ:"oud_arabic",KW:"oud_arabic",BH:"oud_arabic",QA:"oud_arabic",AE:"oud_arabic",OM:"oud_arabic",YE:"oud_arabic",PS:"oud_arabic",IL:"oud_arabic",SD:"oud_arabic",SS:"oud_arabic",ID:"gamelan_indonesia",MY:"gamelan_indonesia",BN:"gamelan_indonesia",TL:"gamelan_indonesia",PH:"gamelan_indonesia",TH:"khaen_southeast_asia",LA:"khaen_southeast_asia",KH:"khaen_southeast_asia",MM:"khaen_southeast_asia",VN:"dan_bau_vietnam",ML:"kora_west_africa",SN:"kora_west_africa",GM:"kora_west_africa",GN:"kora_west_africa",GW:"kora_west_africa",SL:"kora_west_africa",LR:"kora_west_africa",CI:"kora_west_africa",BF:"kora_west_africa",BJ:"kora_west_africa",CV:"kora_west_africa",MR:"kora_west_africa",NE:"kora_west_africa",GH:"djembe_balafon_africa",NG:"djembe_balafon_africa",CM:"djembe_balafon_africa",TG:"djembe_balafon_africa",GA:"djembe_balafon_africa",CG:"djembe_balafon_africa",CD:"djembe_balafon_africa",CF:"djembe_balafon_africa",TD:"djembe_balafon_africa",GQ:"djembe_balafon_africa",ST:"djembe_balafon_africa",AO:"djembe_balafon_africa",ET:"krar_ethiopia",ER:"krar_ethiopia",SO:"krar_ethiopia",DJ:"krar_ethiopia",KE:"krar_ethiopia",TZ:"krar_ethiopia",UG:"krar_ethiopia",MG:"valiha_madagascar",KM:"valiha_madagascar",MU:"valiha_madagascar",SC:"valiha_madagascar",ZW:"mbira_southern_africa",ZA:"mbira_southern_africa",BW:"mbira_southern_africa",NA:"mbira_southern_africa",ZM:"mbira_southern_africa",MW:"mbira_southern_africa",MZ:"mbira_southern_africa",SZ:"mbira_southern_africa",LS:"mbira_southern_africa",RW:"mbira_southern_africa",BI:"mbira_southern_africa",GB:"bagpipes_celtic",IE:"celtic_harp",ES:"flamenco_guitar",PT:"flamenco_guitar",IT:"flamenco_guitar",MT:"flamenco_guitar",CY:"flamenco_guitar",SE:"nyckelharpa_nordic",NO:"nyckelharpa_nordic",FI:"nyckelharpa_nordic",IS:"nyckelharpa_nordic",DK:"nyckelharpa_nordic",EE:"nyckelharpa_nordic",LV:"nyckelharpa_nordic",LT:"nyckelharpa_nordic",CH:"alphorn_alpine",AT:"alphorn_alpine",LI:"alphorn_alpine",FR:"accordion_musette",BE:"accordion_musette",NL:"accordion_musette",LU:"accordion_musette",MC:"accordion_musette",DE:"accordion_musette",SM:"accordion_musette",VA:"accordion_musette",AD:"accordion_musette",RU:"balalaika_slavic",BY:"balalaika_slavic",UA:"balalaika_slavic",MD:"balalaika_slavic",PL:"balalaika_slavic",CZ:"balalaika_slavic",SK:"balalaika_slavic",GR:"bouzouki_greek",RS:"balkan_folk",HR:"balkan_folk",BA:"balkan_folk",ME:"balkan_folk",MK:"balkan_folk",AL:"balkan_folk",BG:"balkan_folk",RO:"balkan_folk",HU:"balkan_folk",SI:"balkan_folk",XK:"balkan_folk",GE:"balkan_folk",AR:"bandoneon_tango",UY:"bandoneon_tango",PE:"zampona_andean",EC:"zampona_andean",BO:"charango_andean",CL:"charango_andean",PY:"charango_andean",VE:"charango_andean",BR:"samba_brazil",MX:"marimba_latin",GT:"marimba_latin",BZ:"marimba_latin",HN:"marimba_latin",SV:"marimba_latin",NI:"marimba_latin",CR:"marimba_latin",PA:"marimba_latin",CO:"marimba_latin",CU:"steelpan_caribbean",DO:"steelpan_caribbean",HT:"steelpan_caribbean",JM:"steelpan_caribbean",TT:"steelpan_caribbean",BB:"steelpan_caribbean",BS:"steelpan_caribbean",AG:"steelpan_caribbean",DM:"steelpan_caribbean",GD:"steelpan_caribbean",KN:"steelpan_caribbean",LC:"steelpan_caribbean",VC:"steelpan_caribbean",GY:"steelpan_caribbean",SR:"steelpan_caribbean",US:"banjo_north_america",CA:"banjo_north_america",AU:"didgeridoo_australia",NZ:"polynesian_pacific",FJ:"polynesian_pacific",WS:"polynesian_pacific",TO:"polynesian_pacific",PG:"polynesian_pacific",VU:"polynesian_pacific",SB:"polynesian_pacific",KI:"polynesian_pacific",MH:"polynesian_pacific",FM:"polynesian_pacific",NR:"polynesian_pacific",PW:"polynesian_pacific",TV:"polynesian_pacific"},rs={sitar:"sitar_raga",tabla:"tabla_rhythm",koto:"koto_japan",shakuhachi:"shakuhachi_japan",guzheng:"guzheng_china",erhu:"erhu_china",gayageum:"gayageum_korea",morin_khuur:"morin_khuur_mongolia",oud:"oud_arabic",darbuka:"darbuka_middle_east",santoor:"santoor_persia",duduk:"duduk_armenia",saz:"saz_turkey",komuz:"komuz_central_asia",gamelan:"gamelan_indonesia",khaen:"khaen_southeast_asia",kora:"kora_west_africa",djembe:"djembe_balafon_africa",mbira:"mbira_southern_africa",bagpipes:"bagpipes_celtic",harp:"celtic_harp",guitar:"flamenco_guitar",nyckelharpa:"nyckelharpa_nordic",kantele:"nyckelharpa_nordic",alphorn:"alphorn_alpine",accordion:"accordion_musette",balalaika:"balalaika_slavic",bouzouki:"bouzouki_greek",bandoneon:"bandoneon_tango",zampona:"zampona_andean",charango:"charango_andean",berimbau:"samba_brazil",marimba:"marimba_latin",steelpan:"steelpan_caribbean",banjo:"banjo_north_america",didgeridoo:"didgeridoo_australia"},Y0={raga_yaman:"sitar_raga",raga_bhairav:"sitar_raga",maqam_hijaz:"oud_arabic",maqam_bayati:"oud_arabic",yo_pentatonic:"koto_japan",in_pentatonic:"shakuhachi_japan",chinese_pentatonic:"guzheng_china",pelog:"gamelan_indonesia",slendro:"gamelan_indonesia",west_african_penta:"kora_west_africa",mbira_hexatonic:"mbira_southern_africa",celtic_dorian:"celtic_harp",iberian_phrygian:"flamenco_guitar",nordic_lydian:"nyckelharpa_nordic",balkan_aksak:"balkan_folk",andean_minor:"zampona_andean",tango_harmonic:"bandoneon_tango",caribbean_major:"steelpan_caribbean",appalachian_mixolydian:"banjo_north_america",polynesian_major:"polynesian_pacific"};function $h(n){if(!n||typeof n!="string")return"";let e=n.trim();return/^(https?:|data:|blob:|\/|\.\.?\/)/i.test(e)?e:`./${e}`}function Xh(n,e=null){if(!n)return"koto_japan";if(typeof n=="string"){if(ks[n])return n;let o=n.trim().toUpperCase();return Za[o]?Za[o]:"koto_japan"}let t=n.instruments||n.music?.instruments||[];if(e!=null&&e!==0){let o=null;if(typeof e=="number"&&Array.isArray(t)&&t[e]){let l=t[e];o=typeof l=="string"?l:l.voiceType||l.id||l.name}else typeof e=="string"&&e.trim()&&(o=e.trim());if(o){let l=o.toLowerCase().replace(/[\s-]+/g,"_");if(ks[l])return l;if(rs[l])return rs[l];let c=Ji(l,"");if(c&&rs[c])return rs[c]}}let i=n.musicTrackId||n.musicTrack?.trackId||n.music?.trackId;if(i&&ks[i])return i;let s=String(n.iso2||n.cca2||n.code||"").toUpperCase();if(s&&Za[s])return Za[s];let a=Array.isArray(t)&&t[0]?typeof t[0]=="string"?t[0]:t[0].voiceType||t[0].id||t[0].name:null;if(a){let o=Ji(a,"");if(o&&rs[o])return rs[o]}let r=Tn(n);return Y0[r]||"sitar_raga"}var ja=class{constructor(){this.ctx=null,this.melodicBus=null,this.directBus=null,this.percBus=null,this.reverbNode=null,this.compressor=null,this.analyser=null,this.masterGain=null,this._whiteNoiseBuf=null,this._pinkNoiseBuf=null,this._jawariCurve=null,this._ksCache=new Map,this._musicManifest={},this._manifestPromise=null,this._audioBufCache=new Map,this._audioFetchPromises=new Map,this._unlocked=!1,this._muted=!1,this._notesPlayed=0,this._lastVoice=null,this._lastScale=null,this._lastActivityUntil=0,this._lastFreqHz=330,this._activeEnergy=0,this._audioSource="idle",this._currentTrackId=null,this._currentTrackTitle=null,this._currentTrackPerformer=null,this._currentTrackLicense=null,this._melodyToken=0,this._melodyTimers=[],this._melodyPlaying=!1,this._melodyOnEnd=null,this._activeDroneStop=null,this._activeTrackSource=null,this._activeTrackGain=null,this._activeHtmlAudio=null,this._padPulseInterval=null,this._lastRadioTime=0,this._lastRadioIso=null,this._radioToken=0,this._radioTimers=[],this._radioSource=null,this._radioGain=null,this._radioHtmlAudio=null,this._analyserBuf=new Uint8Array(64),this._padAnalysisBuf=new Uint8Array(64)}async loadManifests(e="./assets/audio/music/manifest.json"){return e&&typeof e=="object"?(this._musicManifest={...this._musicManifest,...e},this._musicManifest):typeof e=="string"&&typeof fetch=="function"?(this._manifestPromise||(this._manifestPromise=fetch(e).then(t=>t.ok?t.json():{}).then(t=>(t&&typeof t=="object"&&(this._musicManifest={...this._musicManifest,...t}),this._musicManifest)).catch(()=>this._musicManifest)),this._manifestPromise):this._musicManifest}_ensureManifestLazy(){Object.keys(this._musicManifest).length===0&&!this._manifestPromise&&typeof window<"u"&&typeof fetch=="function"&&this.loadManifests("./assets/audio/music/manifest.json")}getTrackInfo(e,t=null){if(this._ensureManifestLazy(),e&&typeof e=="object"&&e.musicTrack&&e.musicTrack.file&&(t==null||t===0)){let o=e.musicTrack,l=o.trackId||e.musicTrackId||Xh(e),c=this._musicManifest[l]||{},h=ks[l]||{};return{trackId:l,file:o.file,url:$h(o.file),title:o.title||c.title||h.title||"Traditional World Music",performer:o.performer||c.performer||"Traditional Ensemble",sourceFile:o.sourceFile||c.sourceFile||"",license:o.license||c.license||"Open License",region:o.region||c.region||h.region||e.musicRegionLabel||"",durationSec:o.durationSec||c.durationSec||12}}let i=Xh(e,t),s=this._musicManifest[i]||{},a=ks[i]||{},r=s.file||`assets/audio/music/${i}.m4a`;return{trackId:i,file:r,url:$h(r),title:s.title||a.title||"Traditional World Music",performer:s.performer||"Wikimedia Commons Recording",sourceFile:s.sourceFile||"",license:s.license||"CC BY-SA / Public Domain",region:s.region||a.region||e?.musicRegionLabel||"",durationSec:s.durationSec||12}}async _loadAudioBuffer(e){if(!e||!this.ctx||typeof fetch!="function")return null;if(this._audioBufCache.has(e))return this._audioBufCache.get(e);if(this._audioFetchPromises.has(e))return this._audioFetchPromises.get(e);let t=fetch(e).then(i=>{if(!i.ok)throw new Error(`HTTP ${i.status} for ${e}`);return i.arrayBuffer()}).then(i=>this.ctx?this.ctx.decodeAudioData(i.slice(0)):null).then(i=>{if(this._audioFetchPromises.delete(e),i){if(this._audioBufCache.size>=28){let s=this._audioBufCache.keys().next().value;this._audioBufCache.delete(s)}this._audioBufCache.set(e,i)}return i}).catch(i=>{throw this._audioFetchPromises.delete(e),i});return this._audioFetchPromises.set(e,t),t}unlock(){if(typeof window>"u")return!1;let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;try{if(this.ctx||(this.ctx=new e,this._buildMasterChain()),this.ctx.state==="suspended"){let t=this.ctx.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}if(!this._unlocked&&this.ctx){let t=this.ctx.createBuffer(1,1,this.ctx.sampleRate),i=this.ctx.createBufferSource();i.buffer=t,i.connect(this.ctx.destination),i.start(0),this._unlocked=!0}return!0}catch{return!1}}_buildMasterChain(){let e=this.ctx;this.melodicBus=e.createGain(),this.melodicBus.gain.value=.9,this.directBus=e.createGain(),this.directBus.gain.value=.96,this.percBus=e.createGain(),this.percBus.gain.value=.86;let t=e.createGain();t.gain.value=.34;let i=e.createGain();i.gain.value=.14,this.reverbNode=e.createConvolver(),this.reverbNode.buffer=this._createWarmHallImpulse(e);let s=e.createBiquadFilter();s.type="highpass",s.frequency.value=120;let a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=3900,this.compressor=e.createDynamicsCompressor(),this.compressor.threshold.value=-14,this.compressor.knee.value=18,this.compressor.ratio.value=3.8,this.compressor.attack.value=.004,this.compressor.release.value=.16,this.analyser=e.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.analyser.minDecibels=-86,this.analyser.maxDecibels=-12,this.masterGain=e.createGain(),this.masterGain.gain.value=this._muted?0:.88,this.melodicBus.connect(this.compressor),this.directBus.connect(this.compressor),this.percBus.connect(this.compressor),this.melodicBus.connect(t),this.percBus.connect(i),t.connect(this.reverbNode),i.connect(this.reverbNode),this.reverbNode.connect(s),s.connect(a),a.connect(this.compressor),this.compressor.connect(this.analyser),this.analyser.connect(this.masterGain),this.masterGain.connect(e.destination),this._whiteNoiseBuf=this._createNoiseBuffer(e,1.8,!1),this._pinkNoiseBuf=this._createNoiseBuffer(e,1.8,!0),this._jawariCurve=this._createJawariCurve()}_createWarmHallImpulse(e){let t=e.sampleRate,s=Math.floor(t*1.75),a=e.createBuffer(2,s,t),r=bl(421987),o=[{ms:13,gainL:.42,gainR:.24},{ms:21,gainL:.22,gainR:.38},{ms:33,gainL:.3,gainR:.2},{ms:46,gainL:.18,gainR:.28},{ms:61,gainL:.2,gainR:.16}];for(let l=0;l<2;l++){let c=a.getChannelData(l),h=Math.floor(t*(.011+l*.0018));for(let p of o){let g=Math.floor(p.ms/1e3*t);g<s&&(c[g]+=(l===0?p.gainL:p.gainR)*.55)}let d=0,u=0;for(let p=h;p<s;p++){let g=(p-h)/(s-h),_=Math.pow(1-g,2.75)*(1-Math.exp(-g*28)),m=r()*2-1,f=.24+.58*g;d=d+(1-f)*(m-d),u=u+(1-f*.85)*(d-u),c[p]+=u*_*.65}}return a}_createNoiseBuffer(e,t,i){let s=Math.floor(e.sampleRate*t),a=e.createBuffer(1,s,e.sampleRate),r=a.getChannelData(0),o=bl(i?99123:55117);if(!i){for(let _=0;_<s;_++)r[_]=o()*2-1;return a}let l=0,c=0,h=0,d=0,u=0,p=0,g=0;for(let _=0;_<s;_++){let m=o()*2-1;l=.99886*l+m*.0555179,c=.99332*c+m*.0750759,h=.969*h+m*.153852,d=.8665*d+m*.3104856,u=.55*u+m*.5329522,p=-.7616*p-m*.016898,r[_]=(l+c+h+d+u+p+g+m*.5362)*.11,g=m*.115926}return a}_createJawariCurve(){let t=new Float32Array(512);for(let i=0;i<512;i++){let s=i*2/511-1,a=s>0?Math.tanh(s*2.4):Math.tanh(s*1.45);t[i]=Ve(s*.72+a*.32,-1,1)}return t}getContext(){return this.unlock(),this.ctx}getMelodicBus(){return this.unlock(),this.melodicBus||this.masterGain||null}getDirectBus(){return this.unlock(),this.directBus||this.melodicBus||this.masterGain||null}notifyExternalAudioActivity(e=600,t=240){let i=performance.now();this._lastActivityUntil=Math.max(this._lastActivityUntil,i+e),this._lastFreqHz=Ve(t||240,80,2400),this._activeEnergy=Math.max(this._activeEnergy,.75)}getScaleNotes(e){let t=Tn(e),i=Ct[t]||Ct.chinese_pentatonic;return i.cents.slice(0,8).map((s,a)=>({index:a,label:i.labels[a]||String(a+1),degree:i.degrees[a]||String(a+1),freqHz:q0(i.rootHz,s),cents:s}))}getScaleInfo(e){let t=Tn(e),i=Ct[t]||Ct.chinese_pentatonic,s=this.getScaleNotes(t);return{id:i.id,name:i.name,origin:i.origin,rootHz:i.rootHz,cents:[...i.cents],intervals:i.cents.map(a=>`${a}\xA2`).join(" \xB7 "),labels:[...i.labels],degrees:[...i.degrees],description:i.description,scholarNote:`${i.description} (${i.origin}; intervals: ${i.cents.map(a=>`${a}\xA2`).join(", ")})`,notes:s}}playNote(e,t,{velocity:i=.78,duration:s=1.4}={}){this.unlock();let a=Ji(e,"harp"),r=Number.isFinite(t)?Ve(t,28,12e3):261.63,o=Ve(Number.isFinite(i)?i:.78,.03,1),l=Ve(Number.isFinite(s)?s:1.4,.08,7);if(this._notesPlayed+=1,this._lastVoice=a,this._lastFreqHz=r,this._activeEnergy=Math.max(this._activeEnergy,o),this._lastActivityUntil=Math.max(this._lastActivityUntil,performance.now()+Math.min(l*1e3,2400)),!this.ctx||!this.melodicBus)return;let c=this.ctx.currentTime+.004;xl[a]?this._playKarplusString(a,r,o,l,c):a==="gamelan"||a==="steelpan"||a==="mbira"||a==="marimba"?this._playIdiophone(a,r,o,l,c):a==="shakuhachi"||a==="zampona"||a==="flute"||a==="didgeridoo"||a==="bagpipes"||a==="duduk"||a==="alphorn"?this._playAerophone(a,r,o,l,c):a==="erhu"||a==="nyckelharpa"||a==="morin_khuur"||a==="kamancheh"||a==="bandoneon"||a==="accordion"?this._playBowedOrReed(a,r,o,l,c):this._playMembranophone(a,r,o,l,c)}_getKarplusBuffer(e,t,i){let s=xl[e],a=this.ctx.sampleRate,r=`${e}:${Math.round(t*10)}:${Math.round(i*10)}`;if(this._ksCache.has(r))return this._ksCache.get(r);let o=Ve(i,.6,3),l=Math.floor(a*o),c=this.ctx.createBuffer(1,l,a),h=c.getChannelData(0),u=.5*(1-s.brightness*.65),p=a/t,g=Math.max(2.1,p-u),_=Math.floor(g),m=g-_,f=(1-m)/(1+m),b=Math.max(8,o*t),y=Ve(Math.pow(.001,1/b),.94,.99965),v=bl(Math.round(t*131)^e.charCodeAt(0)*997),A=new Float32Array(_),w=0,M=0;for(let se=0;se<_;se++){let V=v()*2-1;w=w+s.excLowpass*(V-w),A[se]=w,M+=w}let C=M/_;for(let se=0;se<_;se++)A[se]-=C;let T=Math.max(1,Math.min(_-1,Math.round(_*s.pluckPos))),x=s.combDepth||.65,L=new Float32Array(A);for(let se=0;se<_;se++){let V=se>=T?L[se-T]:0;A[se]=L[se]-x*V}let k=0,D=A[_-1],O=0,X=0,B=0,Y=0,G=1e-4,te=s.jawari||0;for(let se=0;se<l;se++){let V=A[k],Z=(1-u)*V+u*D;D=V;let de=f*Z+O-f*X;O=Z,X=de;let ae=de*y;if(te>0&&se<l*.55){let Ie=Math.tanh(ae*2.8)-ae;ae=ae+te*.14*Ie}A[k]=ae,k+=1,k>=_&&(k=0);let ye=V-B+.996*Y;B=V,Y=ye,h[se]=ye;let Le=ye<0?-ye:ye;Le>G&&(G=Le)}let ce=.86/G,K=Math.min(Math.floor(a*.0025),l),ve=Math.min(Math.floor(a*.035),l);for(let se=0;se<l;se++){let V=h[se]*ce;se<K&&(V*=.5-.5*Math.cos(Math.PI*se/K));let Z=l-1-se;Z<ve&&(V*=.5-.5*Math.cos(Math.PI*Z/ve)),h[se]=V}if(this._ksCache.size>=120){let se=this._ksCache.keys().next().value;this._ksCache.delete(se)}return this._ksCache.set(r,c),c}_playKarplusString(e,t,i,s,a){let r=this.ctx,o=xl[e],l=t;if(o.minOctaveShiftHz&&l<o.minOctaveShiftHz&&(l*=2),o.maxHz&&l>o.maxHz)for(;l>o.maxHz;)l*=.5;let c=Math.max(s,o.decaySec*.85),h=this._getKarplusBuffer(e,l,o.decaySec),d=(u,p,g=0)=>{let _=r.createBufferSource();_.buffer=h;let m=(Math.random()-.5)*2.8+g;if(o.bendCents&&p>.5){let M=Math.pow(2,(o.bendCents+m)/1200),C=Math.pow(2,m/1200);_.playbackRate.setValueAtTime(M,u),_.playbackRate.exponentialRampToValueAtTime(C,u+(o.bendSec||.065))}else _.playbackRate.setValueAtTime(Math.pow(2,m/1200),u);let f=_;if(o.jawari>.1&&this._jawariCurve){let M=r.createWaveShaper();M.curve=this._jawariCurve,M.oversample="2x",f.connect(M),f=M}if(o.gourdSweep){let M=r.createBiquadFilter();M.type="bandpass",M.Q.value=3.2,M.frequency.setValueAtTime(420,u),M.frequency.exponentialRampToValueAtTime(1420,u+.16),M.frequency.exponentialRampToValueAtTime(620,u+Math.min(c,.9)),f.connect(M),f=M}if(o.bodyFormants)for(let M of o.bodyFormants){let C=r.createBiquadFilter();C.type="peaking",C.frequency.value=M.freq,C.Q.value=M.q,C.gain.value=M.gain,f.connect(C),f=C}let b=r.createBiquadFilter();b.type="lowpass";let y=Ve(o.lowpassHz*(.58+.52*i),900,12e3);b.frequency.setValueAtTime(y,u),f.connect(b);let v=r.createGain(),A=o.gain*i*p;v.gain.setValueAtTime(A,u);let w=u+Math.min(h.duration,c+.35);v.gain.setValueAtTime(A,Math.max(u+.04,w-.18)),v.gain.linearRampToValueAtTime(1e-4,w),b.connect(v),v.connect(this.melodicBus),_.start(u),_.stop(w+.02)};if(d(a,1,0),o.chorusCents&&d(a+.008,.42,o.chorusCents),o.tremoloGhostSec&&d(a+o.tremoloGhostSec,.34,2),o.skinClick){let u=r.createOscillator(),p=r.createGain();u.type="triangle",u.frequency.setValueAtTime(290,a),u.frequency.exponentialRampToValueAtTime(145,a+.045),p.gain.setValueAtTime(.11*i,a),p.gain.exponentialRampToValueAtTime(1e-4,a+.055),u.connect(p),p.connect(this.melodicBus),u.start(a),u.stop(a+.06)}if(o.droneFifth){let u=l>360?l*.5:l,p=[u*.5,u*.75];for(let g of p){let _=r.createOscillator(),m=r.createBiquadFilter(),f=r.createGain();_.type="sawtooth",_.frequency.setValueAtTime(g,a),m.type="bandpass",m.frequency.setValueAtTime(g*3.1,a),m.Q.value=2.8,f.gain.setValueAtTime(1e-4,a),f.gain.linearRampToValueAtTime(.045*i,a+.14),f.gain.exponentialRampToValueAtTime(1e-4,a+c*.95),_.connect(m),m.connect(f),f.connect(this.melodicBus),_.start(a),_.stop(a+c)}}}_playIdiophone(e,t,i,s,a){let r=this.ctx;if(e==="gamelan"){let c=Math.max(s,2.2),h=[{ratio:.5,amp:.16,decay:c*1.05,beatHz:.6},{ratio:1,amp:.54,decay:c,beatHz:2.1},{ratio:2.756,amp:.24,decay:c*.48,beatHz:2.8},{ratio:5.404,amp:.1,decay:c*.22,beatHz:0}];for(let d of h){let u=Ve(t*d.ratio,40,11e3),p=d.beatHz>0?[-d.beatHz,d.beatHz]:[0];for(let g of p){let _=r.createOscillator(),m=r.createGain();_.type="sine",_.frequency.setValueAtTime(Ve(u+g,40,11500),a);let f=d.amp/p.length*i*.72;m.gain.setValueAtTime(1e-4,a),m.gain.linearRampToValueAtTime(f,a+.006),m.gain.exponentialRampToValueAtTime(1e-4,a+d.decay),_.connect(m),m.connect(this.melodicBus),_.start(a),_.stop(a+d.decay+.03)}}this._playNoiseBurst(a,.022,1450,2.2,.14*i,this.melodicBus);return}if(e==="steelpan"){let c=Math.max(s*.9,1.35),h=[{ratio:1,amp:.55,decay:c},{ratio:2,amp:.34,decay:c*.68},{ratio:3.01,amp:.16,decay:c*.36},{ratio:4.04,amp:.07,decay:c*.18}];for(let d of h){let u=r.createOscillator(),p=r.createGain();u.type="sine";let g=Ve(t*d.ratio,60,12e3);u.frequency.setValueAtTime(g*1.008,a),u.frequency.exponentialRampToValueAtTime(g,a+.032),p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(d.amp*i*.68,a+.004),p.gain.exponentialRampToValueAtTime(1e-4,a+d.decay),u.connect(p),p.connect(this.melodicBus),u.start(a),u.stop(a+d.decay+.03)}this._playNoiseBurst(a,.016,2600,2.5,.13*i,this.melodicBus);return}if(e==="mbira"){let c=Math.max(s,1.65),h=[{ratio:1,amp:.58,decay:c},{ratio:2.92,amp:.22,decay:c*.42},{ratio:6.18,amp:.09,decay:c*.16}];for(let d of h){let u=r.createOscillator(),p=r.createGain();u.type="sine",u.frequency.setValueAtTime(Ve(t*d.ratio,60,12e3),a),p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(d.amp*i*.72,a+.003),p.gain.exponentialRampToValueAtTime(1e-4,a+d.decay),u.connect(p),p.connect(this.melodicBus),u.start(a),u.stop(a+d.decay+.03)}this._playNoiseBurst(a,Math.min(c*.45,.42),4600,1.4,.055*i,this.melodicBus);return}let o=Math.max(s*.78,.95),l=[{ratio:1,amp:.72,decay:o},{ratio:3.98,amp:.24,decay:o*.22},{ratio:9.6,amp:.05,decay:.055}];for(let c of l){let h=r.createOscillator(),d=r.createGain();h.type="sine",h.frequency.setValueAtTime(Ve(t*c.ratio,50,11e3),a),d.gain.setValueAtTime(1e-4,a),d.gain.linearRampToValueAtTime(c.amp*i*.74,a+.004),d.gain.exponentialRampToValueAtTime(1e-4,a+c.decay),h.connect(d),d.connect(this.melodicBus),h.start(a),h.stop(a+c.decay+.03)}this._playNoiseBurst(a,.018,720,1.8,.12*i,this.melodicBus)}_playAerophone(e,t,i,s,a){let r=this.ctx,o=Math.max(s,1.05);if(e==="didgeridoo"){let v=t;for(;v>110;)v*=.5;for(;v<62;)v*=2;let A=Math.max(o,1.55),w=r.createOscillator(),M=r.createOscillator();w.type="sawtooth",M.type="triangle",w.frequency.setValueAtTime(v,a),M.frequency.setValueAtTime(v*2,a);let C=r.createGain();C.gain.value=.7;let T=r.createGain();T.gain.value=.45,w.connect(C),M.connect(T),T.connect(C);let x=r.createBiquadFilter();x.type="bandpass",x.Q.value=4.2,x.frequency.setValueAtTime(360,a),x.frequency.exponentialRampToValueAtTime(640,a+A*.45),x.frequency.exponentialRampToValueAtTime(410,a+A);let L=r.createBiquadFilter();L.type="bandpass",L.Q.value=5,L.frequency.setValueAtTime(980,a),L.frequency.exponentialRampToValueAtTime(1750,a+A*.55),L.frequency.exponentialRampToValueAtTime(1120,a+A);let k=r.createOscillator(),D=r.createGain();k.frequency.value=5.2,D.gain.value=260,k.connect(D),D.connect(L.frequency);let O=r.createBiquadFilter();O.type="lowpass",O.frequency.value=2600;let X=r.createGain();X.gain.setValueAtTime(1e-4,a),X.gain.linearRampToValueAtTime(.68*i,a+.09),X.gain.setValueAtTime(.62*i,Math.max(a+.12,a+A-.22)),X.gain.exponentialRampToValueAtTime(1e-4,a+A),C.connect(x),C.connect(L);let B=r.createBiquadFilter();B.type="lowpass",B.frequency.value=210;let Y=r.createGain();Y.gain.value=.55,C.connect(B),B.connect(Y),x.connect(O),L.connect(O),Y.connect(O),O.connect(X),X.connect(this.melodicBus),w.start(a),M.start(a),k.start(a),w.stop(a+A+.04),M.stop(a+A+.04),k.stop(a+A+.04);return}if(e==="shakuhachi"||e==="zampona"||e==="flute"){let v=e==="shakuhachi",A=e==="zampona",w=r.createOscillator(),M=r.createOscillator();w.type="sine",M.type=A?"triangle":"sine",v?(w.frequency.setValueAtTime(t*.985,a),w.frequency.exponentialRampToValueAtTime(t,a+.11)):w.frequency.setValueAtTime(t,a),M.frequency.setValueAtTime(t*(A?3:2),a);let C=r.createOscillator(),T=r.createGain();C.frequency.value=v?5.1:5.5,T.gain.setValueAtTime(1e-4,a),T.gain.linearRampToValueAtTime(t*(v?.011:.008),a+.25),C.connect(T),T.connect(w.frequency);let x=r.createGain();x.gain.value=A?.16:v?.22:.14;let L=r.createGain();L.gain.value=1,w.connect(L),M.connect(x),x.connect(L);let k=r.createBiquadFilter();k.type="lowpass",k.frequency.value=v?3200:A?3800:4400;let D=r.createGain(),O=v?.095:A?.038:.055,X=(v?.56:A?.52:.54)*i;if(D.gain.setValueAtTime(1e-4,a),D.gain.linearRampToValueAtTime(X,a+O),D.gain.setValueAtTime(X*.85,Math.max(a+O+.05,a+o*.72)),D.gain.exponentialRampToValueAtTime(1e-4,a+o),L.connect(k),k.connect(D),D.connect(this.melodicBus),this._pinkNoiseBuf){let B=r.createBufferSource();B.buffer=this._pinkNoiseBuf,B.loop=!0;let Y=r.createBiquadFilter();Y.type="bandpass",Y.frequency.value=Ve(t*(v?2.4:2),600,5200),Y.Q.value=A?2.6:1.9;let G=r.createGain(),te=(v?.26:A?.24:.14)*i;G.gain.setValueAtTime(1e-4,a),G.gain.linearRampToValueAtTime(te,a+.025),G.gain.exponentialRampToValueAtTime(te*.26,a+.15),G.gain.exponentialRampToValueAtTime(1e-4,a+o*.92),B.connect(Y),Y.connect(G),G.connect(this.melodicBus),B.start(a,Math.random()*.5),B.stop(a+o)}w.start(a),M.start(a),C.start(a),w.stop(a+o+.04),M.stop(a+o+.04),C.stop(a+o+.04);return}let l=e==="bagpipes",c=e==="duduk",h=t;e==="alphorn"&&h>330&&(h*=.5);let d=r.createOscillator();d.type="sawtooth",l?(d.frequency.setValueAtTime(h*1.122,a),d.frequency.setValueAtTime(h,a+.026)):c?(d.frequency.setValueAtTime(h*.985,a),d.frequency.exponentialRampToValueAtTime(h,a+.09)):d.frequency.setValueAtTime(h,a);let u=r.createOscillator(),p=r.createGain();u.frequency.value=c?4.8:4.2,p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(l?1e-4:h*(c?.014:.005),a+.22),u.connect(p),p.connect(d.frequency);let g=r.createBiquadFilter();g.type="peaking",g.frequency.value=l?980:c?540:420,g.Q.value=l?3:c?2.6:2,g.gain.value=l?7.5:c?6.5:5;let _=r.createBiquadFilter();_.type="peaking",_.frequency.value=l?2150:c?1180:940,_.Q.value=2.6,_.gain.value=l?6:c?3.5:3;let m=r.createBiquadFilter();m.type="lowpass",e==="alphorn"?(m.frequency.setValueAtTime(380,a),m.frequency.exponentialRampToValueAtTime(2100,a+.14),m.frequency.exponentialRampToValueAtTime(1200,a+o)):m.frequency.value=l?3600:1850;let f=r.createGain(),b=l?.018:c?.11:.085,y=(l?.34:c?.44:.48)*i;if(f.gain.setValueAtTime(1e-4,a),f.gain.linearRampToValueAtTime(y,a+b),f.gain.setValueAtTime(y*.9,Math.max(a+b+.04,a+o*.78)),f.gain.exponentialRampToValueAtTime(1e-4,a+o),d.connect(g),g.connect(_),_.connect(m),m.connect(f),f.connect(this.melodicBus),d.start(a),u.start(a),d.stop(a+o+.04),u.stop(a+o+.04),l){let v=h>340?h*.25:h*.5;for(let A of[1,1.5]){let w=r.createOscillator(),M=r.createBiquadFilter(),C=r.createGain();w.type="sawtooth",w.frequency.value=Ve(v*A,70,500),M.type="lowpass",M.frequency.value=950,C.gain.setValueAtTime(1e-4,a),C.gain.linearRampToValueAtTime(.085*i,a+.08),C.gain.exponentialRampToValueAtTime(1e-4,a+o*1.05),w.connect(M),M.connect(C),C.connect(this.melodicBus),w.start(a),w.stop(a+o*1.08)}}}_playBowedOrReed(e,t,i,s,a){let r=this.ctx,o=Math.max(s,1.05);if(e==="bandoneon"||e==="accordion"){let y=e==="bandoneon",v=y?[0,4.8]:[-7.2,0,7.2],A=r.createBiquadFilter();A.type="peaking",A.frequency.value=y?1150:1450,A.Q.value=1.6,A.gain.value=4.5;let w=r.createBiquadFilter();w.type="lowpass",w.frequency.setValueAtTime(y?1200:1900,a),w.frequency.exponentialRampToValueAtTime(y?2900:3400,a+o*.42),w.frequency.exponentialRampToValueAtTime(y?1500:2100,a+o);let M=r.createGain(),C=(y?.36:.34)*i;M.gain.setValueAtTime(1e-4,a),M.gain.linearRampToValueAtTime(C*.72,a+.032),M.gain.linearRampToValueAtTime(C,a+o*.42),M.gain.exponentialRampToValueAtTime(1e-4,a+o),A.connect(w),w.connect(M),M.connect(this.melodicBus);for(let T of v){let x=r.createOscillator();x.type=y&&T!==0?"square":"sawtooth",x.frequency.setValueAtTime(t*Math.pow(2,T/1200),a);let L=r.createGain();L.gain.value=(y&&T!==0?.45:1)/v.length,x.connect(L),L.connect(A),x.start(a),x.stop(a+o+.04)}return}let l=t;e==="morin_khuur"&&l>360&&(l*=.5);let c={erhu:{f1:840,f2:1950,lp:4200,vibHz:5.8,vibDepth:.017,slide:.963,slideSec:.095,attack:.085},nyckelharpa:{f1:470,f2:1380,lp:4600,vibHz:5.2,vibDepth:.009,slide:.992,slideSec:.045,attack:.055},morin_khuur:{f1:290,f2:820,lp:2800,vibHz:4.6,vibDepth:.014,slide:.975,slideSec:.085,attack:.095},kamancheh:{f1:680,f2:1760,lp:4500,vibHz:6,vibDepth:.016,slide:.972,slideSec:.075,attack:.07}},h=c[e]||c.erhu,d=r.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(l*h.slide,a),d.frequency.exponentialRampToValueAtTime(l,a+h.slideSec);let u=r.createOscillator(),p=r.createGain();u.frequency.value=h.vibHz,p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(l*h.vibDepth,a+.24),u.connect(p),p.connect(d.frequency);let g=r.createBiquadFilter();g.type="peaking",g.frequency.value=h.f1,g.Q.value=2.6,g.gain.value=6.5;let _=r.createBiquadFilter();_.type="peaking",_.frequency.value=h.f2,_.Q.value=2.4,_.gain.value=4.5;let m=r.createBiquadFilter();m.type="lowpass",m.frequency.value=h.lp;let f=r.createGain(),b=.4*i;if(f.gain.setValueAtTime(1e-4,a),f.gain.linearRampToValueAtTime(b,a+h.attack),f.gain.setValueAtTime(b*.88,Math.max(a+h.attack+.05,a+o*.72)),f.gain.exponentialRampToValueAtTime(1e-4,a+o),d.connect(g),g.connect(_),_.connect(m),m.connect(f),f.connect(this.melodicBus),d.start(a),u.start(a),d.stop(a+o+.04),u.stop(a+o+.04),this._playNoiseBurst(a,Math.min(o*.75,.7),h.f2*1.1,2.5,.038*i,this.melodicBus),e==="nyckelharpa"){let y=r.createOscillator(),v=r.createGain();y.type="triangle",y.frequency.setValueAtTime(Ve(l*2,120,6e3),a),v.gain.setValueAtTime(1e-4,a),v.gain.linearRampToValueAtTime(.065*i,a+.14),v.gain.exponentialRampToValueAtTime(1e-4,a+o*1.35),y.connect(v),v.connect(this.melodicBus),y.start(a),y.stop(a+o*1.38)}}_playMembranophone(e,t,i,s,a){let r=this.ctx,o=this.percBus||this.melodicBus;if(e==="tabla"){let _=Ve(t,180,620),m=t<340,f=[{ratio:1,amp:.62,decay:.52},{ratio:1.5,amp:.24,decay:.28},{ratio:2,amp:.28,decay:.34}];for(let b of f){let y=r.createOscillator(),v=r.createGain();y.type="sine",y.frequency.setValueAtTime(_*b.ratio*1.04,a),y.frequency.exponentialRampToValueAtTime(_*b.ratio,a+.04),v.gain.setValueAtTime(1e-4,a),v.gain.linearRampToValueAtTime(b.amp*i*.72,a+.003),v.gain.exponentialRampToValueAtTime(1e-4,a+b.decay),y.connect(v),v.connect(o),y.start(a),y.stop(a+b.decay+.02)}if(m){let b=Ve(t*.34,72,132),y=r.createOscillator(),v=r.createGain();y.type="sine",y.frequency.setValueAtTime(b,a),y.frequency.exponentialRampToValueAtTime(b*1.38,a+.14),y.frequency.exponentialRampToValueAtTime(b*1.12,a+.38),v.gain.setValueAtTime(1e-4,a),v.gain.linearRampToValueAtTime(.62*i,a+.007),v.gain.exponentialRampToValueAtTime(1e-4,a+.45),y.connect(v),v.connect(o),y.start(a),y.stop(a+.48)}this._playNoiseBurst(a,.02,3200,2.5,.16*i,o);return}if(e==="taiko"){let _=Ve(t*.27,54,128),m=r.createOscillator(),f=r.createOscillator(),b=r.createGain();m.type="triangle",f.type="sine",m.frequency.setValueAtTime(_*1.6,a),m.frequency.exponentialRampToValueAtTime(_,a+.11),f.frequency.setValueAtTime(_*1.25,a),f.frequency.exponentialRampToValueAtTime(_*.72,a+.16);let y=r.createBiquadFilter();y.type="lowpass",y.frequency.setValueAtTime(620,a),y.frequency.exponentialRampToValueAtTime(180,a+.55),b.gain.setValueAtTime(1e-4,a),b.gain.linearRampToValueAtTime(.92*i,a+.005),b.gain.exponentialRampToValueAtTime(1e-4,a+.76),m.connect(y),f.connect(y),y.connect(b),b.connect(o),m.start(a),f.start(a),m.stop(a+.8),f.stop(a+.8);let v=t>480;this._playNoiseBurst(a,v?.032:.048,v?2600:580,v?3.5:1.4,(v?.34:.28)*i,o);return}if(e==="darbuka"){let _=t>=380,m=_?Ve(t*.78,260,560):Ve(t*.42,90,175),f=_?.14:.38,b=r.createOscillator(),y=r.createGain();b.type=_?"triangle":"sine",b.frequency.setValueAtTime(m*(_?1.35:1.55),a),b.frequency.exponentialRampToValueAtTime(m,a+(_?.032:.075)),y.gain.setValueAtTime(1e-4,a),y.gain.linearRampToValueAtTime((_?.58:.78)*i,a+.003),y.gain.exponentialRampToValueAtTime(1e-4,a+f),b.connect(y),y.connect(o),b.start(a),b.stop(a+f+.02),this._playNoiseBurst(a,_?.042:.024,_?3500:1200,_?2.4:1.6,(_?.36:.14)*i,o);return}if(e==="bodhran"){let _=Ve(t*.34,78,170),m=r.createOscillator(),f=r.createGain();m.type="sine",m.frequency.setValueAtTime(_*1.25,a),m.frequency.exponentialRampToValueAtTime(_,a+.07),m.frequency.exponentialRampToValueAtTime(_*1.14,a+.24);let b=r.createBiquadFilter();b.type="peaking",b.frequency.value=320,b.Q.value=1.8,b.gain.value=4.5,f.gain.setValueAtTime(1e-4,a),f.gain.linearRampToValueAtTime(.76*i,a+.008),f.gain.exponentialRampToValueAtTime(1e-4,a+.42),m.connect(b),b.connect(f),f.connect(o),m.start(a),m.stop(a+.45),this._playNoiseBurst(a,.035,950,1.5,.18*i,o);return}let l=t>=430,c=t<290,h=c?Ve(t*.38,76,130):l?Ve(t*.65,240,420):Ve(t*.54,155,250),d=c?.44:l?.18:.32,u=r.createOscillator(),p=r.createGain();u.type=l?"triangle":"sine",u.frequency.setValueAtTime(h*1.52,a),u.frequency.exponentialRampToValueAtTime(h,a+.068);let g=r.createBiquadFilter();g.type="peaking",g.frequency.value=250,g.Q.value=1.8,g.gain.value=c?5:2.5,p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime((l?.6:.8)*i,a+.004),p.gain.exponentialRampToValueAtTime(1e-4,a+d),u.connect(g),g.connect(p),p.connect(o),u.start(a),u.stop(a+d+.02),this._playNoiseBurst(a,l?.045:.025,l?2100:1050,l?2:1.5,(l?.38:.16)*i,o)}_playNoiseBurst(e,t,i,s,a,r){if(!this.ctx||!this._whiteNoiseBuf)return;let o=this.ctx,l=o.createBufferSource();l.buffer=this._whiteNoiseBuf;let c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=Ve(i,120,1e4),c.Q.value=s;let h=o.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(a,e+Math.min(.004,t*.2)),h.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(c),c.connect(h),h.connect(r),l.start(e,Math.random()*.4),l.stop(e+t+.02)}playScalePad(e,t,i=0){this.unlock();let s=Tn(e),a=this.getScaleNotes(s),r=(Math.floor(t||0)%a.length+a.length)%a.length,o=a[r],l=qh(e,i,s);return this._lastScale=s,this.playNote(l,o.freqHz,{velocity:.82,duration:1.5}),{index:o.index,label:o.label,degree:o.degree,freqHz:o.freqHz,cents:o.cents,voiceType:l,scaleId:s}}playScaleNote(e,t,i=0){return this.playScalePad(e,t,i)}playTraditionalMelody(e,t={}){this.unlock(),this.stopMelody(),this._stopRadioWhisper(!0);let i=0,s=null,a=null,r=1;typeof t=="string"||typeof t=="number"?i=t:t&&typeof t=="object"&&(i=t.voiceType??t.instrumentId??t.instrumentIndex??0,s=t.onNote||null,a=t.onEnd||null,typeof t.volume=="number"&&Number.isFinite(t.volume)?r=Ve(t.volume,.15,1):t.soft&&(r=.52));let o=Tn(e),l=this.getScaleNotes(o),c=this.getTrackInfo(e,i);this._lastScale=o,this._notesPlayed+=1,this._melodyToken+=1;let h=this._melodyToken;this._melodyPlaying=!0,this._melodyOnEnd=typeof a=="function"?a:null,this._audioSource="recorded",this._currentTrackId=c.trackId,this._currentTrackTitle=c.title,this._currentTrackPerformer=c.performer,this._currentTrackLicense=c.license,this._lastVoice=c.trackId,this.notifyExternalAudioActivity((c.durationSec||12)*1e3,380),this._startRecordedPlayback({token:h,country:e,trackInfo:c,notes:l,scaleId:o,instrumentSpec:i,volumeScale:r,onNote:s})}_finishMelodySession(e){if(e!==this._melodyToken)return;this._padPulseInterval&&(clearInterval(this._padPulseInterval),this._padPulseInterval=null);for(let i of this._melodyTimers)clearTimeout(i);this._melodyTimers=[],this._activeTrackSource=null,this._activeTrackGain=null,this._activeHtmlAudio=null,this._melodyPlaying=!1;let t=this._melodyOnEnd;if(this._melodyOnEnd=null,typeof t=="function")try{t()}catch{}}_startPadEnergyPulses(e,t,i,s,a){if(this._padPulseInterval&&(clearInterval(this._padPulseInterval),this._padPulseInterval=null),typeof a!="function"||!t||!t.length)return;let r=0,o=0,l=0,c=[0,2,4,3,5,4,2,1];this._padPulseInterval=setInterval(()=>{if(e!==this._melodyToken||!this._melodyPlaying){clearInterval(this._padPulseInterval),this._padPulseInterval=null;return}let h=performance.now(),d=0,u=0,p=0;if(this.analyser){this.analyser.getByteFrequencyData(this._padAnalysisBuf);for(let m=1;m<42;m++){let f=this._padAnalysisBuf[m];d+=f*f,u+=m*f,p+=f}d=Math.sqrt(d/41)}let g=d>22&&(d-r>5.5||h-o>460),_=d<=4&&h-o>440;if(r=d*.72+r*.28,(g||_)&&h-o>240){o=h;let m;if(p>60){let b=u/p;m=Ve(Math.round((b-3)/18*(t.length-1)),0,t.length-1)}else m=c[l%c.length]%t.length,l+=1;let f=t[m]||t[0];this._lastFreqHz=f.freqHz||330,this._activeEnergy=Ve(d>4?d/130:.78,.35,1);try{a(m,{...f,scaleId:i,audioSource:this._audioSource,trackId:s.trackId,trackTitle:s.title,trackPerformer:s.performer})}catch{}}},110)}async _startRecordedPlayback({token:e,country:t,trackInfo:i,notes:s,scaleId:a,instrumentSpec:r,volumeScale:o,onNote:l}){let c=i.url;if(c&&this.ctx&&this.directBus)try{let h=await this._loadAudioBuffer(c);if(e!==this._melodyToken)return;if(h){let d=this.ctx;if(d.state==="suspended")try{await d.resume()}catch{}if(e!==this._melodyToken)return;let u=d.createBufferSource();u.buffer=h;let p=d.createGain(),g=d.currentTime+.005,_=Ve(o*.94,.08,1);p.gain.setValueAtTime(1e-4,g),p.gain.linearRampToValueAtTime(_,g+.15),u.connect(p),p.connect(this.directBus),this._activeTrackSource=u,this._activeTrackGain=p,this._audioSource="recorded";let m=Math.round(h.duration*1e3);this.notifyExternalAudioActivity(m+250,380),this._startPadEnergyPulses(e,s,a,i,l),u.onended=()=>{this._finishMelodySession(e)};let f=setTimeout(()=>{this._finishMelodySession(e)},m+650);this._melodyTimers.push(f),u.start(g);return}}catch{}if(e===this._melodyToken){if(c&&typeof Audio<"u")try{if(await this._playTrackViaHtmlAudio(e,c,o,s,a,i,l)||e!==this._melodyToken)return}catch{}e===this._melodyToken&&this._playSynthMelodyFallback(e,t,r,a,o,l)}}_playTrackViaHtmlAudio(e,t,i,s,a,r,o){return new Promise(l=>{if(e!==this._melodyToken){l(!1);return}let c=new Audio;c.preload="auto",c.crossOrigin="anonymous",c.src=t,c.muted=this._muted,c.volume=Ve(i*.86,.05,1);let h=!1,d=p=>{h||(h=!0,l(p))};c.onended=()=>{this._finishMelodySession(e)},c.onerror=()=>{this._activeHtmlAudio===c&&(this._activeHtmlAudio=null),d(!1)},this._activeHtmlAudio=c;let u=c.play();u&&typeof u.then=="function"?u.then(()=>{if(e!==this._melodyToken){try{c.pause()}catch{}d(!1);return}this._audioSource="recorded-html5";let p=Math.round(((Number.isFinite(c.duration)&&c.duration>1?c.duration:r.durationSec)||12)*1e3);this.notifyExternalAudioActivity(p+250,380),this._startPadEnergyPulses(e,s,a,r,o);let g=setTimeout(()=>this._finishMelodySession(e),p+800);this._melodyTimers.push(g),d(!0)}).catch(()=>{this._activeHtmlAudio===c&&(this._activeHtmlAudio=null),d(!1)}):(this._audioSource="recorded-html5",this.notifyExternalAudioActivity(12500,380),this._startPadEnergyPulses(e,s,a,r,o),d(!0))})}_playSynthMelodyFallback(e,t,i,s,a,r){if(e!==this._melodyToken)return;this._audioSource="synth-fallback";let o=Ct[s]||Ct.chinese_pentatonic,l=this.getScaleNotes(s),c=qh(t,i,s),h=Yh.has(c)?null:X0(t,s),d=6e4/(o.tempoBpm||100),u=o.phrase||[],p=20;u.forEach((_,m)=>{let f=Ve(_.pad,0,l.length-1),b=l[f],y=m===0?0:Math.round((Math.random()-.5)*10),v=Math.max(0,Math.round(p+y)),A=setTimeout(()=>{if(e===this._melodyToken){if(this.playNote(c,b.freqHz,{velocity:Ve((_.vel??.82)*a,.08,1),duration:_.dur??1.35}),h&&_.perc){let w=_.perc==="bass"?o.rootHz*.85:_.perc==="slap"?o.rootHz*1.75:o.rootHz*1.25;this.playNote(h,w,{velocity:Ve((_.perc==="bass"?.34:.28)*a,.06,.75),duration:.45})}if(typeof r=="function")try{r(f,{...b,voiceType:c,scaleId:s,stepIndex:m,totalSteps:u.length,audioSource:"synth-fallback"})}catch{}}},v);this._melodyTimers.push(A),p+=(_.beats||.75)*d});let g=setTimeout(()=>{this._finishMelodySession(e)},Math.round(p+420));this._melodyTimers.push(g)}stop(){this.stopMelody(),this._stopRadioWhisper(!0)}isPlaying(){return this._melodyPlaying||performance.now()<this._lastActivityUntil}stopMelody(){this._melodyToken+=1,this._padPulseInterval&&(clearInterval(this._padPulseInterval),this._padPulseInterval=null);for(let i of this._melodyTimers)clearTimeout(i);if(this._melodyTimers=[],this._activeTrackSource){let i=this._activeTrackSource,s=this._activeTrackGain;this._activeTrackSource=null,this._activeTrackGain=null,i.onended=null;try{if(this.ctx&&s){let a=this.ctx.currentTime;s.gain.cancelScheduledValues(a),s.gain.setValueAtTime(Math.max(1e-4,s.gain.value),a),s.gain.linearRampToValueAtTime(1e-4,a+.06),i.stop(a+.07)}else i.stop()}catch{}}if(this._activeHtmlAudio){let i=this._activeHtmlAudio;this._activeHtmlAudio=null,i.onended=null,i.onerror=null;try{i.pause(),i.currentTime=0}catch{}}if(this._activeDroneStop){try{this._activeDroneStop()}catch{}this._activeDroneStop=null}let e=this._melodyPlaying;this._melodyPlaying=!1;let t=this._melodyOnEnd;if(this._melodyOnEnd=null,e&&typeof t=="function")try{t()}catch{}}_stopRadioWhisper(e=!1){this._radioToken+=1;for(let t of this._radioTimers)clearTimeout(t);if(this._radioTimers=[],this._radioSource){let t=this._radioSource,i=this._radioGain;this._radioSource=null,this._radioGain=null;try{if(this.ctx&&i){let s=this.ctx.currentTime,a=e?.08:.35;i.gain.cancelScheduledValues(s),i.gain.setValueAtTime(Math.max(1e-4,i.gain.value),s),i.gain.linearRampToValueAtTime(1e-4,s+a),t.stop(s+a+.02)}else t.stop()}catch{}}if(this._radioHtmlAudio){let t=this._radioHtmlAudio;this._radioHtmlAudio=null;try{t.pause(),t.currentTime=0}catch{}}}playSelectionChime(e){this.unlock();let t=Tn(e),i=this.getScaleNotes(t);this._lastScale=t,this.playNote("harp",i[0].freqHz,{velocity:.24,duration:.95});let s=i[4]||i[2]||i[1];setTimeout(()=>{this._muted||this.playNote("kantele",s.freqHz,{velocity:.18,duration:1.1})},90)}playStampSound(){if(this.unlock(),!this.ctx||!this.percBus)return;let e=this.ctx,t=e.currentTime+.004,i=e.createOscillator(),s=e.createGain();i.type="sine",i.frequency.setValueAtTime(165,t),i.frequency.exponentialRampToValueAtTime(58,t+.085),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.65,t+.004),s.gain.exponentialRampToValueAtTime(1e-4,t+.13),i.connect(s),s.connect(this.percBus),i.start(t),i.stop(t+.15),this._playNoiseBurst(t,.032,1350,1.5,.22,this.percBus),setTimeout(()=>{this.playNote("kantele",523.25,{velocity:.42,duration:.9})},60),setTimeout(()=>{this.playNote("kantele",783.99,{velocity:.46,duration:1.3})},145)}playQuestSuccess(){this.unlock();let e=[261.63,329.63,392,523.25,659.25];e.forEach((t,i)=>{setTimeout(()=>{this.playNote(i===e.length-1?"kantele":"harp",t,{velocity:.56+i*.05,duration:i===e.length-1?1.9:1.15})},i*85)})}playQuestHint(){if(this.unlock(),!this.ctx||!this.melodicBus)return;let e=this.ctx,t=e.currentTime+.004,i=(s,a,r)=>{let o=t+s,l=e.createOscillator(),c=e.createGain();l.type="sine",l.frequency.setValueAtTime(a,o),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(r,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+.65),l.connect(c),c.connect(this.melodicBus),l.start(o),l.stop(o+.68)};i(0,698.46,.34),i(.14,1046.5,.24),this._notesPlayed+=1,this._lastVoice="harp",this.notifyExternalAudioActivity(750,880)}playRadioWhisper(e){if(this._muted||!e)return;let t=performance.now(),i=e.iso2||e.cca2||e.code||e.name||"";if(t-this._lastRadioTime<950||i&&i===this._lastRadioIso&&t-this._lastRadioTime<3e3)return;this._lastRadioTime=t,this._lastRadioIso=i,this.unlock(),this._stopRadioWhisper(!1);let s=this._radioToken,a=Tn(e),r=this.getTrackInfo(e);this._lastScale=a,this._currentTrackId=r.trackId,this._currentTrackTitle=r.title,this._currentTrackPerformer=r.performer,this._currentTrackLicense=r.license,this._audioSource="recorded",(async()=>{if(!r.url||!this.ctx||!this.directBus)return!1;try{let l=await this._loadAudioBuffer(r.url);if(s!==this._radioToken||this._muted||!l||!this.ctx)return!0;let c=this.ctx;if(c.state==="suspended")try{await c.resume()}catch{}if(s!==this._radioToken||this._muted)return!0;let h=Math.min(5,Math.max(2.5,l.duration)),d=Math.max(0,l.duration-h-.4),u=d>.8?Math.min(3,d*.55):0,p=c.createBufferSource();p.buffer=l;let g=c.createGain(),_=c.currentTime+.008,m=.28,f=.45,b=1;return g.gain.setValueAtTime(1e-4,_),g.gain.linearRampToValueAtTime(m,_+f),g.gain.setValueAtTime(m,Math.max(_+f+.1,_+h-b)),g.gain.linearRampToValueAtTime(1e-4,_+h),p.connect(g),g.connect(this.directBus),this._radioSource=p,this._radioGain=g,this.notifyExternalAudioActivity(h*1e3,360),p.onended=()=>{this._radioSource===p&&(this._radioSource=null,this._radioGain=null)},p.start(_,u,h+.05),!0}catch{return!1}})().then(l=>{if(!(l||s!==this._radioToken||this._muted)&&r.url&&typeof Audio<"u"){let c=new Audio(r.url);c.volume=.26,c.muted=this._muted,this._radioHtmlAudio=c,c.play().catch(()=>{});let h=setTimeout(()=>{if(this._radioHtmlAudio===c){try{c.pause()}catch{}this._radioHtmlAudio=null}},5e3);this._radioTimers.push(h)}})}setMuted(e){if(this._muted=!!e,this.ctx&&this.masterGain){let t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this._muted?0:.88,t,.02)}this._activeHtmlAudio&&(this._activeHtmlAudio.muted=this._muted),this._radioHtmlAudio&&(this._radioHtmlAudio.muted=this._muted),this._muted&&this._stopRadioWhisper(!0)}isMuted(){return this._muted}getAnalyserData(){let e=this._analyserBuf;if(this._muted)return e.fill(0),e;let t=0;if(this.analyser){this.analyser.getByteFrequencyData(e);for(let a=0;a<e.length;a++)e[a]>t&&(t=e[a])}let i=performance.now(),s=this._melodyPlaying||i<this._lastActivityUntil;if(t<4&&s){let a=i*.008,r=this._melodyPlaying?.85:Ve((this._lastActivityUntil-i)/1100,.08,1),o=Ve(Math.round(this._lastFreqHz/2200*28)+4,3,40);for(let l=0;l<e.length;l++){let c=(l-o)/4.2,h=(l-Math.min(58,o*2))/6.5,d=Math.exp(-.5*c*c),u=.45*Math.exp(-.5*h*h),p=.72+.28*Math.sin(a+l*.55),g=(d+u)*p*r*this._activeEnergy*215;e[l]=Ve(Math.round(g),0,255)}this._activeEnergy=Math.max(.25,this._activeEnergy*.985)}else!s&&t<4&&e.fill(0);return e}getFrequencyData(e=null){let t=this.getAnalyserData();if(e&&typeof e.length=="number"){let i=Math.min(e.length,t.length);for(let s=0;s<i;s++)e[s]=t[s];return e}return t}getStatus(){let e=this._melodyPlaying||performance.now()<this._lastActivityUntil;return{unlocked:this._unlocked,contextState:this.ctx?this.ctx.state:"uninitialized",muted:this._muted,isPlaying:e,playingMelody:this._melodyPlaying,notesPlayed:this._notesPlayed,lastVoice:this._lastVoice,lastScale:this._lastScale,audioSource:this._audioSource,currentTrackId:this._currentTrackId,currentTrackTitle:this._currentTrackTitle,currentTrackPerformer:this._currentTrackPerformer,currentTrackLicense:this._currentTrackLicense,manifestLoaded:Object.keys(this._musicManifest).length>0,trackCount:Object.keys(this._musicManifest).length}}};function jh(n,e,t){return n<e?e:n>t?t:n}function os(n){return!n||typeof n!="string"?"en-US":n.trim().replace(/_/g,"-")}function Z0(n){if(!n||typeof n!="string")return"";let e=n.trim();return/^(https?:|data:|blob:|\/|\.\.?\/)/i.test(e)?e:`./${e}`}function Zh(n){if(!n)return{iso2:"",nativeText:"Hello",romanizedText:"Hello",langTag:"en-US",words:["Hello"],displayWordCount:1,greetingAudio:null};if(typeof n=="string"){let h=n.trim()||"Hello",d=h.split(/\s+/).filter(Boolean);return{iso2:"",nativeText:h,romanizedText:h,langTag:"en-US",words:d.length?d:["Hello"],displayWordCount:Math.max(1,d.length),greetingAudio:null}}let e=String(n.iso2||n.cca2||n.code||"").trim().toUpperCase(),t=n.greeting,i=t&&typeof t=="object"?t:null,s=String(i?.native||i?.text||i?.script||i?.phrase||(typeof t=="string"?t:"")||n.greetingNative||n.nativeGreeting||"").trim(),a=String(i?.romanized||i?.romanization||i?.phonetic||i?.pronunciation||i?.latin||n.greetingRomanized||n.greetingPhonetic||n.romanizedGreeting||"").trim(),r=String(i?.english||i?.meaning||i?.translation||n.greetingMeaning||"Hello").trim(),o=os(n.greetingAudio?.langTag||i?.langTag||i?.bcp47||i?.locale||i?.lang||n.langTag||n.bcp47||n.languageTag||n.locale||"en-US"),c=(s||a||r||"Hello").split(/\s+/).filter(Boolean);return{iso2:e,nativeText:s||a||r,romanizedText:a||s||r,langTag:o,words:c.length?c:["Hello"],displayWordCount:Math.max(1,c.length),greetingAudio:n.greetingAudio||i?.audio||null}}function j0(n,e,t){if(t<=1||!n||e<=0)return 0;let i=n.slice(0,Math.min(e,n.length)).trim();if(!i)return 0;let s=i.split(/\s+/).length-(/\s$/.test(n.slice(0,e))?0:1);return jh(s,0,t-1)}var Ka=class{constructor(e=null){this.ethnoAudio=e||null,this._fallbackCtx=null,this._manifest={},this._manifestPromise=null,this._bufferCache=new Map,this._fetchPromises=new Map,this._muted=!1,this._speechCalls=0,this._lastLang=null,this._lastMode="idle",this._lastVoiceLabel=null,this._lastVoiceSource=null,this._isSpeaking=!1,this._voices=[],this._sessionId=0,this._timers=[],this._activeOnEnd=null,this._activeSource=null,this._activeGain=null,this._activeHtmlAudio=null,this._activeUtterance=null,this._initVoices()}async setManifest(e="./assets/audio/greetings/manifest.json"){return e&&typeof e=="object"?(this._manifest={...this._manifest,...e},this._manifest):typeof e=="string"&&typeof fetch=="function"?(this._manifestPromise||(this._manifestPromise=fetch(e).then(t=>t.ok?t.json():{}).then(t=>(t&&typeof t=="object"&&(this._manifest={...this._manifest,...t}),this._manifest)).catch(()=>this._manifest)),this._manifestPromise):this._manifest}async _ensureManifestReady(){return Object.keys(this._manifest).length>0?this._manifest:typeof window<"u"&&typeof fetch=="function"?this.setManifest("./assets/audio/greetings/manifest.json"):this._manifest}getGreetingInfo(e){let t=Zh(e),i=t.greetingAudio?.file?t.greetingAudio:t.iso2&&this._manifest[t.iso2]||null;return{...t,file:i?.file||null,voiceLabel:i?.voiceLabel||null,voiceSource:i?.voiceSource||null,spokenText:i?.spokenText||t.nativeText}}_initVoices(){if(!(typeof window>"u"||!window.speechSynthesis))try{let e=()=>{try{let t=window.speechSynthesis.getVoices();Array.isArray(t)&&(this._voices=t)}catch{}};e(),typeof window.speechSynthesis.addEventListener=="function"?window.speechSynthesis.addEventListener("voiceschanged",e):window.speechSynthesis.onvoiceschanged=e}catch{}}_getVoices(){if(typeof window<"u"&&window.speechSynthesis)try{let e=window.speechSynthesis.getVoices();Array.isArray(e)&&e.length>0&&(this._voices=e)}catch{}return this._voices}_selectOsVoice(e){let t=this._getVoices();if(!t||t.length===0)return{voice:null,matchType:"none"};let i=os(e).toLowerCase(),s=i.split("-")[0],a=t.filter(l=>os(l.lang).toLowerCase()===i);if(a.length>0)return{voice:a.find(c=>c.localService)||a[0],matchType:"exact"};let r=t.filter(l=>os(l.lang).toLowerCase().split("-")[0]===s);if(r.length>0)return{voice:r.find(c=>c.localService)||r[0],matchType:"prefix"};let o=t.filter(l=>os(l.lang).toLowerCase().startsWith("en"));return o.length>0?{voice:o.find(c=>os(c.lang).toLowerCase()==="en-us"&&c.localService)||o.find(c=>c.localService)||o[0],matchType:"romanized-english"}:{voice:null,matchType:"none"}}speak(e,t={}){return this.speakGreeting(e,t)}speakGreeting(e,{slow:t=!1,onWord:i=null,onEnd:s=null}={}){this.stop();let a=Zh(e);this._sessionId+=1;let r=this._sessionId;if(this._speechCalls+=1,this._lastLang=a.langTag,this._muted||!!(this.ethnoAudio&&typeof this.ethnoAudio.isMuted=="function"&&this.ethnoAudio.isMuted())){if(this._lastMode="muted",this._isSpeaking=!1,typeof s=="function"){let c=setTimeout(()=>{try{s()}catch{}},0);this._timers.push(c)}return}this._ensureAudioReady(),this._isSpeaking=!0,this._activeOnEnd=typeof s=="function"?s:null;let l=a.greetingAudio?.file?a.greetingAudio:a.iso2&&this._manifest[a.iso2]||null;l?.file&&(this._lastMode="recorded-voice",this._lastVoiceLabel=l.voiceLabel||"Studio Voice",this._lastVoiceSource=l.voiceSource||"Native Studio Voice"),this._runRecordedSpeechPipeline(r,a,l,{slow:t,onWord:i})}async _runRecordedSpeechPipeline(e,t,i,{slow:s,onWord:a}){let r=i;if(!r?.file&&t.iso2){let o=await this._ensureManifestReady();if(e!==this._sessionId)return;r=o?.[t.iso2]||null}if(r?.file){let o=Z0(r.file);if(this._lastMode="recorded-voice",this._lastVoiceLabel=r.voiceLabel||"Studio Voice",this._lastVoiceSource=r.voiceSource||"Native Studio Voice",await this._playClipViaWebAudio(e,o,t,r,{slow:s,onWord:a})||e!==this._sessionId||await this._playClipViaHtmlAudio(e,o,t,r,{slow:s,onWord:a})||e!==this._sessionId)return}e===this._sessionId&&this._playViaOsSpeechSynthesis(e,t,{slow:s,onWord:a})}_scheduleWordHighlights(e,t,i,s){let a=Math.max(1,t||1),r=Math.max(350,Math.round(i*1e3));if(typeof s=="function")try{s(0)}catch{}if(a<=1)return;let l=Math.max(250,r*.88)/a;for(let c=1;c<a;c++){let h=Math.round(c*l),d=setTimeout(()=>{if(e===this._sessionId){if(typeof s=="function")try{s(c)}catch{}this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(Math.max(260,Math.round(l+140)),240+c%3*40)}},h);this._timers.push(d)}}async _loadClipBuffer(e,t){if(!e||!t||typeof fetch!="function")return null;if(this._bufferCache.has(e))return this._bufferCache.get(e);if(this._fetchPromises.has(e))return this._fetchPromises.get(e);let i=fetch(e).then(s=>{if(!s.ok)throw new Error(`HTTP ${s.status} for ${e}`);return s.arrayBuffer()}).then(s=>t.decodeAudioData(s.slice(0))).then(s=>{if(this._fetchPromises.delete(e),s){if(this._bufferCache.size>=48){let a=this._bufferCache.keys().next().value;this._bufferCache.delete(a)}this._bufferCache.set(e,s)}return s}).catch(s=>{throw this._fetchPromises.delete(e),s});return this._fetchPromises.set(e,i),i}async _playClipViaWebAudio(e,t,i,s,{slow:a,onWord:r}){let o=this._ensureAudioReady(),l=this._getOutputDestination(o);if(!o||!l)return!1;try{let c=await this._loadClipBuffer(t,o);if(e!==this._sessionId)return!0;if(!c)return!1;if(o.state==="suspended")try{await o.resume()}catch{}if(e!==this._sessionId)return!0;let h=a?.78:1,d=Math.max(.35,c.duration/h),u=o.createBufferSource();u.buffer=c,u.playbackRate.value=h;let p=o.createGain(),g=o.currentTime+.004;p.gain.setValueAtTime(1e-4,g),p.gain.linearRampToValueAtTime(1,g+.018),u.connect(p),p.connect(l),this._activeSource=u,this._activeGain=p,this._lastMode="recorded-voice",this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(Math.round(d*1e3)+180,265),this._scheduleWordHighlights(e,i.displayWordCount,d,r),u.onended=()=>{this._finishSession(e)};let _=setTimeout(()=>{this._finishSession(e)},Math.round(d*1e3)+550);return this._timers.push(_),u.start(g),!0}catch{return!1}}_playClipViaHtmlAudio(e,t,i,s,{slow:a,onWord:r}){return typeof Audio>"u"?Promise.resolve(!1):new Promise(o=>{if(e!==this._sessionId){o(!0);return}let l=new Audio;l.preload="auto",l.src=t;let c=a?.78:1;l.playbackRate=c,"preservesPitch"in l&&(l.preservesPitch=!0),"webkitPreservesPitch"in l&&(l.webkitPreservesPitch=!0),l.muted=this._muted,l.volume=.96;let h=!1,d=g=>{h||(h=!0,o(g))};l.onended=()=>{this._finishSession(e)},l.onerror=()=>{this._activeHtmlAudio===l&&(this._activeHtmlAudio=null),d(!1)},this._activeHtmlAudio=l;let u=l.play(),p=()=>{if(e!==this._sessionId){try{l.pause()}catch{}d(!0);return}this._lastMode="recorded-voice";let g=Number.isFinite(l.duration)&&l.duration>.2?l.duration:Number(s?.durationSec)||1.8,_=Math.max(.4,g/c);this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(Math.round(_*1e3)+200,265),this._scheduleWordHighlights(e,i.displayWordCount,_,r);let m=setTimeout(()=>this._finishSession(e),Math.round(_*1e3)+700);this._timers.push(m),d(!0)};u&&typeof u.then=="function"?u.then(p).catch(()=>{this._activeHtmlAudio===l&&(this._activeHtmlAudio=null),d(!1)}):p()})}_playViaOsSpeechSynthesis(e,t,{slow:i,onWord:s}){if(e!==this._sessionId)return;let a=typeof window<"u"&&typeof window.speechSynthesis<"u"&&typeof SpeechSynthesisUtterance<"u",{voice:r,matchType:o}=a?this._selectOsVoice(t.langTag):{voice:null,matchType:"none"};if(!a||!r||o==="none"){this._lastMode="unavailable",this._lastVoiceLabel=null,this._lastVoiceSource=null,this._scheduleWordHighlights(e,t.displayWordCount,i?1.6:1.1,s);let h=setTimeout(()=>this._finishSession(e),i?1700:1200);this._timers.push(h);return}let l=o==="romanized-english",c=l?t.romanizedText:t.nativeText;this._lastMode=l?"speech-synthesis-romanized":"speech-synthesis",this._lastVoiceLabel=r.name||t.langTag,this._lastVoiceSource=l?"Phonetic Voice Guide":"OS Studio Voice";try{let h=new SpeechSynthesisUtterance(c);h.voice=r,h.lang=r.lang||t.langTag,h.rate=i?.72:.96,h.pitch=1,h.volume=1,this._activeUtterance=h;let d=!1,u=-1,p=[],g=b=>{if(e!==this._sessionId)return;let y=jh(b,0,t.words.length-1);if(y!==u&&(u=y,typeof s=="function"))try{s(y)}catch{}},_=()=>{for(let b of p)clearTimeout(b);p.length=0},m=Math.max(4200,t.words.length*(i?1200:800)+1800),f=setTimeout(()=>{e===this._sessionId&&(_(),this._finishSession(e))},m);this._timers.push(f),h.onstart=()=>{if(e!==this._sessionId)return;g(0);let b=i?520:340;this.ethnoAudio&&typeof this.ethnoAudio.notifyExternalAudioActivity=="function"&&this.ethnoAudio.notifyExternalAudioActivity(Math.max(650,t.words.length*b+250),250),t.words.forEach((y,v)=>{if(v===0)return;let A=setTimeout(()=>{e!==this._sessionId||d||g(v)},v*b);p.push(A),this._timers.push(A)})},h.onboundary=b=>{e===this._sessionId&&b&&(b.name==="word"||typeof b.charIndex=="number")&&(d=!0,_(),g(j0(c,b.charIndex||0,t.words.length)))},h.onerror=()=>{clearTimeout(f),_(),this._finishSession(e)},h.onend=()=>{clearTimeout(f),_(),this._finishSession(e)},window.speechSynthesis.cancel(),window.speechSynthesis.speak(h)}catch{this._finishSession(e)}}_ensureAudioReady(){if(this.ethnoAudio&&typeof this.ethnoAudio.getContext=="function"){let t=this.ethnoAudio.getContext();if(t)return t}if(typeof window>"u")return null;let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;try{if(this._fallbackCtx||(this._fallbackCtx=new e),this._fallbackCtx.state==="suspended"){let t=this._fallbackCtx.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}return this._fallbackCtx}catch{return null}}_getOutputDestination(e){if(this.ethnoAudio&&typeof this.ethnoAudio.getDirectBus=="function"){let t=this.ethnoAudio.getDirectBus();if(t)return t}if(this.ethnoAudio&&typeof this.ethnoAudio.getMelodicBus=="function"){let t=this.ethnoAudio.getMelodicBus();if(t)return t}return e?e.destination:null}_finishSession(e){if(e!==this._sessionId)return;for(let i of this._timers)clearTimeout(i);this._timers=[],this._activeSource=null,this._activeGain=null,this._activeHtmlAudio=null,this._activeUtterance=null,this._isSpeaking=!1;let t=this._activeOnEnd;if(this._activeOnEnd=null,typeof t=="function")try{t()}catch{}}stop(){this._sessionId+=1;for(let i of this._timers)clearTimeout(i);if(this._timers=[],this._activeUtterance=null,this._activeSource){let i=this._activeSource,s=this._activeGain;this._activeSource=null,this._activeGain=null,i.onended=null;try{let a=this.ethnoAudio?.ctx||this._fallbackCtx;if(a&&s){let r=a.currentTime;s.gain.cancelScheduledValues(r),s.gain.setValueAtTime(Math.max(1e-4,s.gain.value),r),s.gain.linearRampToValueAtTime(1e-4,r+.03),i.stop(r+.04)}else i.stop()}catch{}}if(this._activeHtmlAudio){let i=this._activeHtmlAudio;this._activeHtmlAudio=null,i.onended=null,i.onerror=null;try{i.pause(),i.currentTime=0}catch{}}if(typeof window<"u"&&window.speechSynthesis)try{window.speechSynthesis.cancel()}catch{}let e=this._isSpeaking;this._isSpeaking=!1;let t=this._activeOnEnd;if(this._activeOnEnd=null,e&&typeof t=="function")try{t()}catch{}}setMuted(e){this._muted=!!e,this._activeHtmlAudio&&(this._activeHtmlAudio.muted=this._muted),this._muted&&this.stop()}getStatus(){let e=this._getVoices();return{speechCalls:this._speechCalls,lastLang:this._lastLang,lastMode:this._lastMode,lastVoiceLabel:this._lastVoiceLabel,lastVoiceSource:this._lastVoiceSource,isSpeaking:this._isSpeaking,availableVoices:Array.isArray(e)?e.length:0,manifestCount:Object.keys(this._manifest).length}}};var wn={tropical:{label:"Tropical Rainforest",skyTop:"#082032",skyMid:"#145a5e",skyBot:"#f0b86e",sun:"#ffe39f",hillBack:"#0f3d3e",hillMid:"#185449",hillFront:"#0b2926",accent:"#38d9c0",motif:"tropical",photo:"assets/photos/biome_tropical.jpg",caption:"Emerald rainforest canopy and misty tropical river valleys"},desert:{label:"Arid Desert & Oasis",skyTop:"#161b33",skyMid:"#6e3b46",skyBot:"#e8a25d",sun:"#ffdfa0",hillBack:"#8f4c36",hillMid:"#b56a3c",hillFront:"#5c2d20",accent:"#e5b869",motif:"desert",photo:"assets/photos/biome_desert.jpg",caption:"Sculpted wind-swept dunes and ancient desert horizons"},alpine:{label:"High Alpine Peaks",skyTop:"#0a162b",skyMid:"#234268",skyBot:"#9dc5df",sun:"#f7f1de",hillBack:"#2f4b6e",hillMid:"#1d324d",hillFront:"#101d30",accent:"#8ecae6",motif:"alpine",photo:"assets/photos/biome_alpine.jpg",caption:"Glaciated granite summits and crisp high-altitude valleys"},savanna:{label:"Golden Savanna",skyTop:"#191930",skyMid:"#7d4438",skyBot:"#f3b75c",sun:"#ffe08a",hillBack:"#663c28",hillMid:"#4c2d1e",hillFront:"#291711",accent:"#f2b863",motif:"savanna",photo:"assets/photos/biome_savanna.jpg",caption:"Sun-warmed acacia grasslands and sweeping horizon plains"},mediterranean:{label:"Mediterranean Coast",skyTop:"#0c2340",skyMid:"#28668a",skyBot:"#f2c17d",sun:"#fff0b8",hillBack:"#214e6b",hillMid:"#1c3e52",hillFront:"#122634",accent:"#56cfe1",motif:"coastal",photo:"assets/photos/biome_mediterranean.jpg",caption:"Sunlit limestone cliffs overlooking azure coastal waters"},temperate:{label:"Temperate Highlands & Forests",skyTop:"#0b1c30",skyMid:"#285270",skyBot:"#d9b584",sun:"#ffebb7",hillBack:"#1f4552",hillMid:"#17363d",hillFront:"#0d2026",accent:"#5ad1b6",motif:"temperate",photo:"assets/photos/biome_temperate.jpg",caption:"Lush emerald lakes, seasonal forests, and fertile valleys"},boreal:{label:"Boreal Taiga",skyTop:"#071424",skyMid:"#16384d",skyBot:"#5aa69d",sun:"#d9f7ee",hillBack:"#133140",hillMid:"#0e2633",hillFront:"#081822",accent:"#4de1c1",motif:"boreal",photo:"assets/photos/biome_boreal.jpg",caption:"Northern evergreen taiga forests and glacial rivers"},arctic:{label:"Polar & Sub-Arctic",skyTop:"#050e1d",skyMid:"#143354",skyBot:"#52b8b8",sun:"#e3f9ff",hillBack:"#234c6b",hillMid:"#16354d",hillFront:"#0c2033",accent:"#64dfdf",motif:"arctic",photo:"assets/photos/biome_arctic.jpg",caption:"Sculpted polar icefjords beneath luminous northern skies"},steppe:{label:"Continental Steppe",skyTop:"#101d34",skyMid:"#485d7a",skyBot:"#dfb57b",sun:"#ffebba",hillBack:"#565548",hillMid:"#3d3e34",hillFront:"#22241f",accent:"#e5b869",motif:"steppe",photo:"assets/photos/biome_steppe.jpg",caption:"Vast rolling grasslands stretching beneath endless skies"},island:{label:"Oceanic Island & Reef",skyTop:"#061c33",skyMid:"#106680",skyBot:"#74d6c4",sun:"#fff1b5",hillBack:"#0d4f63",hillMid:"#123e52",hillFront:"#072736",accent:"#38d9c0",motif:"island",photo:"assets/photos/biome_island.jpg",caption:"Turquoise coral lagoons and volcanic island silhouettes"}};function ui(n){return String(n??"").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function yi(n,e){let t=String(n??"").trim();return t.length<=e?t:t.slice(0,Math.max(1,e-1)).trimEnd()+"\u2026"}function Sl(n){let e=String(n?.biome||n?.biomeKey||"").toLowerCase();if(wn[e])return e;for(let i of Object.keys(wn))if(e.includes(i))return i;let t=Math.abs(Number(n?.lat??0));return t>=62?"arctic":t>=52?"boreal":n?.isIsland||Array.isArray(n?.borders)&&n.borders.length===0&&Number(n?.area||0)<25e4?"island":t<=20?"tropical":"temperate"}function K0(n,e){let t=Number(n),i=Number(e);if(!Number.isFinite(t)||!Number.isFinite(i))return"GLOBAL ATLAS EDITION";let s=t>=0?"N":"S",a=i>=0?"E":"W";return`${Math.abs(t).toFixed(1)}\xB0 ${s}  \xB7  ${Math.abs(i).toFixed(1)}\xB0 ${a}`}function J0(n){let e=n?.polygons||n?.rings||n?.geometry?.coordinates;if(!Array.isArray(e)||e.length===0)return[];let t=[];for(let i of e){if(!Array.isArray(i)||i.length===0)continue;let s=i[0];if(Array.isArray(s)&&typeof s[0]=="number"&&typeof s[1]=="number")i.length>=3&&t.push(i);else if(Array.isArray(s)&&Array.isArray(s[0])&&typeof s[0][0]=="number")for(let a of i)Array.isArray(a)&&a.length>=3&&Array.isArray(a[0])&&typeof a[0][0]=="number"&&t.push(a)}return t}function Q0(n,e,t){let c=Number.isFinite(Number(e?.centroid?.[0]))?Number(e.centroid[0]):Number.isFinite(Number(n?.lon??n?.lng))?Number(n.lon??n.lng):0,h=Number.isFinite(Number(e?.centroid?.[1]))?Number(e.centroid[1]):Number.isFinite(Number(n?.lat))?Number(n.lat):0,d=Number.isFinite(Number(n?.capitalLat))?Number(n.capitalLat):h,u=Number.isFinite(Number(n?.capitalLon))?Number(n.capitalLon):c,p=J0(e),g=Math.max(.28,Math.cos(h*Math.PI/180)),_=X=>{let B=X-c;for(;B>180;)B-=360;for(;B<-180;)B+=360;return c+B},m=1/0,f=-1/0,b=1/0,y=-1/0,v=[];for(let X of p){let B=[],Y=X.length>260?Math.ceil(X.length/220):1;for(let G=0;G<X.length;G+=Y){let te=X[G];if(!Array.isArray(te)||te.length<2)continue;let ce=(_(Number(te[0]))-c)*g,K=Number(te[1]);!Number.isFinite(ce)||!Number.isFinite(K)||(ce<m&&(m=ce),ce>f&&(f=ce),K<b&&(b=K),K>y&&(y=K),B.push([ce,K]))}B.length>=3&&v.push(B)}let A=(_(u)-c)*g,w=d,M=v.length>0&&Number.isFinite(m)&&(f-m>1e-4||y-b>1e-4),C="",T=604,x=206;if(M){let X=Math.max(f-m,.25),B=Math.max(y-b,.25),Y=28,G=Math.min((292-Y*2)/X,(264-Y*2)/B),te=(m+f)/2,ce=(b+y)/2,K=(de,ae)=>[604+(de-te)*G,206-(ae-ce)*G],ve=[];for(let de of v){let ae="";for(let ye=0;ye<de.length;ye++){let[Le,Ie]=K(de[ye][0],de[ye][1]);ae+=(ye===0?"M":"L")+Le.toFixed(1)+","+Ie.toFixed(1)}ae+="Z",ve.push(ae)}let se=ve.join(" ");C=`
      <path d="${se}" fill="url(#landGold)" fill-opacity="0.28" stroke="${t.accent}" stroke-width="4.5" stroke-opacity="0.22" stroke-linejoin="round" />
      <path d="${se}" fill="url(#landGold)" fill-opacity="0.86" stroke="#fff3d1" stroke-width="1.5" stroke-linejoin="round" />
    `;let[V,Z]=K(A,w);V>=470&&V<=738&&Z>=86&&Z<=326&&(T=V,x=Z)}else C=`
      <circle cx="604" cy="206" r="66" fill="url(#landGold)" fill-opacity="0.16" stroke="#e5b869" stroke-width="1.2" stroke-dasharray="4 4" />
      <circle cx="604" cy="206" r="36" fill="url(#landGold)" fill-opacity="0.32" stroke="#fff3d1" stroke-width="1.4" />
      <circle cx="604" cy="206" r="14" fill="#e5b869" fill-opacity="0.85" />
    `;let L=yi(Array.isArray(n?.capital)?n.capital[0]:n?.capital||"",18),k=[];for(let X=0;X<10;X++){let B=-Math.PI/2+X*Math.PI/5,Y=X%2===0?7.2:3.2;k.push(`${(T+Math.cos(B)*Y).toFixed(1)},${(x+Math.sin(B)*Y).toFixed(1)}`)}let O=x<302?x+21:x-14;return`
    <g>
      <rect x="458" y="74" width="292" height="264" rx="18" fill="rgba(6, 14, 28, 0.56)" stroke="rgba(229, 184, 105, 0.36)" stroke-width="1.2" />
      <line x1="458" y1="206" x2="750" y2="206" stroke="rgba(244, 239, 230, 0.08)" stroke-dasharray="3 5" />
      <line x1="604" y1="74" x2="604" y2="338" stroke="rgba(244, 239, 230, 0.08)" stroke-dasharray="3 5" />
      <circle cx="604" cy="206" r="110" fill="none" stroke="rgba(229, 184, 105, 0.1)" stroke-width="1" />
      ${C}
      <circle cx="${T.toFixed(1)}" cy="${x.toFixed(1)}" r="13" fill="rgba(240, 109, 91, 0.25)" stroke="#f06d5b" stroke-width="1" stroke-opacity="0.7" />
      <polygon points="${k.join(" ")}" fill="#f06d5b" stroke="#fff7e2" stroke-width="1" />
      ${L?`<text x="${T.toFixed(1)}" y="${O.toFixed(1)}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" letter-spacing="0.8" fill="#fff3d1">${ui(L.toUpperCase())}</text>`:""}
    </g>
  `}function e_(n){switch(n.motif){case"desert":return`
        <path d="M0,360 Q140,315 290,348 T600,330 T800,352 L800,520 L0,520 Z" fill="${n.hillBack}" opacity="0.82" />
        <path d="M0,392 Q210,340 410,388 T800,374 L800,520 L0,520 Z" fill="${n.hillMid}" opacity="0.9" />
        <path d="M0,432 Q180,398 380,430 T800,418 L800,520 L0,520 Z" fill="${n.hillFront}" />
      `;case"alpine":case"arctic":return`
        <path d="M0,375 L95,280 L178,342 L265,250 L360,335 L468,268 L575,340 L675,272 L800,350 L800,520 L0,520 Z" fill="${n.hillBack}" opacity="0.85" />
        <path d="M0,405 L125,328 L215,382 L322,302 L432,386 L552,320 L665,378 L800,334 L800,520 L0,520 Z" fill="${n.hillMid}" opacity="0.92" />
        <path d="M0,438 Q220,412 430,436 T800,425 L800,520 L0,520 Z" fill="${n.hillFront}" />
      `;case"island":case"coastal":return`
        <path d="M0,368 Q160,330 300,364 Q440,382 590,352 Q705,332 800,360 L800,520 L0,520 Z" fill="${n.hillBack}" opacity="0.8" />
        <path d="M0,398 Q200,384 400,398 T800,395 L800,520 L0,520 Z" fill="${n.hillMid}" opacity="0.9" />
        <path d="M0,426 Q140,416 280,426 T560,426 T800,424 L800,520 L0,520 Z" fill="${n.hillFront}" />
        <path d="M60,412 Q180,405 310,412" stroke="${n.accent}" stroke-width="1.4" stroke-opacity="0.45" fill="none" />
        <path d="M460,422 Q610,414 750,421" stroke="${n.accent}" stroke-width="1.2" stroke-opacity="0.35" fill="none" />
      `;default:return`
        <path d="M0,365 Q125,310 260,348 Q390,380 520,322 Q660,285 800,345 L800,520 L0,520 Z" fill="${n.hillBack}" opacity="0.82" />
        <path d="M0,398 Q170,352 340,386 Q510,412 680,362 L800,380 L800,520 L0,520 Z" fill="${n.hillMid}" opacity="0.92" />
        <path d="M0,434 Q240,410 490,432 T800,422 L800,520 L0,520 Z" fill="${n.hillFront}" />
      `}}function Kt(n,e,t=""){if(!n)return t;for(let i of e){let s=i.split("."),a=n;for(let r of s)a=a?.[r];if(typeof a=="string"&&a.trim())return a.trim();if(a&&typeof a=="object"&&typeof a.name=="string"&&a.name.trim())return a.name.trim();if(Array.isArray(a)&&a.length>0&&typeof a[0]=="string"&&a[0].trim())return a[0].trim()}return t}function t_(n,e){let t=Sl(n),i=wn[t]||wn.temperate,s=n?.name||"World Atlas",a=n?.nativeName||n?.endonym||"",r=n?.subregion||n?.continent||n?.region||"World Heritage",o=Kt(n,["capital"],"Capital"),l=Kt(n,["wonder.animal","wonders.animal","wildlife.name","wildlife","nationalAnimal","animal","wonders.wildlife","explorer.wildlife","navigator.wildlife"],i.label),c=Kt(n,["wonder.landmark","media.photoTitle","landmark.name","landmark","wonders.landmark","wonder.unesco","unesco.name","unesco","navigator.landmark"],r),h=s.length>22?30:s.length>15?36:44,d=K0(n?.lat,n?.lon??n?.lng),u=Q0(n,e,i),p=e_(i),g=yi(o,20),_=yi(l,22),m=yi(c,24),f=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="800" height="520" role="img" aria-label="${ui(s)} Cartographic Travel Postcard">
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
  <text x="50" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="700" letter-spacing="2.6" fill="#e5b869">${ui(r.toUpperCase())}</text>
  <line x1="50" y1="88" x2="178" y2="88" stroke="#e5b869" stroke-width="1.5" stroke-opacity="0.7" />
  <text x="50" y="144" font-family="Georgia, 'Times New Roman', serif" font-size="${h}" font-weight="700" fill="#f9f5ec">${ui(yi(s,26))}</text>
  ${a&&a!==s?`<text x="50" y="178" font-family="Georgia, system-ui, serif" font-size="21" fill="rgba(244, 239, 230, 0.86)">${ui(yi(a,28))}</text>`:""}
  <text x="50" y="${a&&a!==s?212:182}" font-family="ui-monospace, Menlo, monospace" font-size="11.5" letter-spacing="1.4" fill="rgba(244, 239, 230, 0.68)">${ui(d)}</text>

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
    <text x="14" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${ui(g)}</text>

    <rect x="234" y="0" width="228" height="54" rx="10" fill="rgba(8, 16, 30, 0.78)" stroke="rgba(56, 217, 192, 0.32)" stroke-width="1" />
    <text x="248" y="20" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#38d9c0">WILDLIFE &amp; BIOME</text>
    <text x="248" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${ui(_)}</text>

    <rect x="478" y="0" width="226" height="54" rx="10" fill="rgba(8, 16, 30, 0.78)" stroke="rgba(229, 184, 105, 0.34)" stroke-width="1" />
    <text x="492" y="20" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#e5b869">ICONIC WONDER</text>
    <text x="492" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${ui(m)}</text>
  </g>
</svg>`;return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(f)}function i_(n){let e=n?.music?.scaleName||n?.scaleName;if(e&&typeof e=="string"&&!e.includes("_"))return e.trim();let t=n?.scaleId||n?.scale||n?.music?.scaleId||n?.music?.scale;if(t&&Ct?.[t]?.name)return Ct[t].name;let i=n?.musicRegionLabel||n?.music?.regionLabel;return i?`${i} modes`:"traditional modal scales"}function n_(n){let e=String(n||"").toLowerCase();return e.includes("natural")||e.includes("mountain")||e.includes("peak")||e.includes("park")||e.includes("reef")||e.includes("fall")||e.includes("desert")?"\u{1F3D4}":e.includes("sacred")||e.includes("temple")||e.includes("shrine")||e.includes("mosque")||e.includes("church")?"\u{1F54C}":e.includes("ancient")||e.includes("ruin")||e.includes("archaeo")||e.includes("pyramid")?"\u{1F3FA}":e.includes("modern")||e.includes("bridge")||e.includes("tower")||e.includes("engineer")?"\u{1F309}":e.includes("palace")||e.includes("castle")||e.includes("fort")?"\u{1F3F0}":"\u{1F3DB}"}function s_(n,e,t){let i=n?.name||"this nation",s=Kt(n,["capital"],"its capital"),a=n?.subregion||n?.continent||"this region",r=Sl(n),o=n?.biomeLabel||wn[r]?.label||"distinctive landscapes",l=n?.wonder||n?.wonders||{},c=Kt(n,["wonder.animal","wonders.animal","wildlife.name","wildlife","nationalAnimal","animal"],`${o.toLowerCase()} fauna`),h=Kt(n,["wonder.dish","wonders.dish","cuisine.name","cuisine","dish","food"],`${i} culinary heritage`),d=Kt(n,["wonder.landmark","wonders.landmark","media.photoTitle","landmark.name","landmark"],e[0]?.title||i),u=Kt(n,["wonder.festival","wonders.festival","festival"],""),p=Kt(n,["wonder.explorerFact","wonders.explorerFact","didYouKnow","funFact"],""),g=Kt(n,["wonder.navigatorSummary","wonders.navigatorSummary","summary"],""),_=Kt(n,["wonder.scholarNote","wonders.scholarNote","scholar.summary"],""),m=Kt(n,["wonder.unesco","wonders.unesco","unesco"],""),f=i_(n),b=Array.isArray(n?.instruments)&&n.instruments.length?n.instruments:Array.isArray(n?.music?.instruments)?n.music.instruments:[],y=typeof b[0]=="string"?b[0]:b[0]?.name||"traditional acoustic ensembles";if(t==="explorer")return[{label:"I. Wonder",caption:p?`${yi(p,165)}`:`Welcome to ${i}! Explore ${d} \u2014 one of the most unforgettable sights in ${a}.`},{label:"II. Wildlife & Taste",caption:`Across ${i}'s ${o.toLowerCase()}, watch for ${c} and taste favorites like ${h}!`},{label:"III. Music & Map",caption:u?`From ${s} to ${u}, hear the ${y} carry ${i}'s joyful sound.`:`From the capital of ${s}, listen as the ${y} brings ${i}'s story to life.`}];if(t==="scholar"){let v=Number(n?.area||0),A=Number(n?.population||0),w=v>0&&A>0?Math.round(A/v):null,M=w?` (${w.toLocaleString()} inhabitants/km\xB2)`:"",C=n?.languageFamily?` within the ${n.languageFamily} linguistic sphere`:"";return[{label:"I. Monograph",caption:_?yi(_,185):`${d} anchors the architectural and cultural landscape of ${i} in ${a}${m?`, recognized via ${m}`:""}.`},{label:"II. Biogeography",caption:`Shaped by ${o.toLowerCase()}, ${i} sustains ${c} alongside gastronomic lineages exemplified by ${h}${u?` and seasonal rites such as ${u}`:""}.`},{label:"III. Ethnomusicology",caption:`Administered from ${s}${M}${C}, its sonic tradition revolves around ${f} voiced on ${y}.`}]}return[{label:"I. Landmark",caption:g?yi(g,175):`Journey into ${i}: ${d} stands as a defining landmark across ${a}.`},{label:"II. Culture & Nature",caption:u?`Home to ${c}, celebrated dishes like ${h}, and vibrant traditions such as ${u}.`:`Shaped by ${o.toLowerCase()}, ${i} is celebrated for ${c} and iconic flavors like ${h}.`},{label:"III. Soundscape",caption:`Centered on ${s}, ${i}'s musical heritage resonates through ${y} tuned in ${f}.`}]}var Ja=class{constructor({ethnoAudio:e=null,onSelectLandmark:t=null}={}){this.ethnoAudio=e,this.onSelectLandmark=t,this._timerId=null,this._rafId=null,this._playing=!1,this._elapsedMs=0,this._durationMs=18e3,this._lastTick=0,this._activeSlideIndex=0,this._slides=[],this._chapters=[],this._country=null,this._postcardUrl="",this._container=null,this._lightboxEl=null,this._keyHandler=null}stop(){this._playing=!1,this._timerId&&(clearInterval(this._timerId),this._timerId=null),this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._closeLightbox()}renderInto(e,t,i,s="navigator",a={}){if(this.stop(),!e||!t)return;let r=a.onSelectLandmark||this.onSelectLandmark;this._container=e,this._country=t,this._elapsedMs=0,this._activeSlideIndex=0;let o=Sl(t),l=wn[o]||wn.temperate,c=t_(t,i);this._postcardUrl=c;let h=t.media?.photoFile||t.media?.photo?.file||l.photo||c,d=t.media?.photoTitle||t.media?.photo?.title||Kt(t,["wonder.landmark","landmark.name","landmark"],t.name),u=t.media?.photoCaption||t.media?.photo?.caption||`Iconic cultural and natural landmark of ${t.name}`,p=t.media?.photoArtist||t.media?.photoCredit||t.media?.photo?.artist||"Wikimedia Commons / NASA",g=t.media?.photoLicense||t.media?.photo?.license||"Open License",_=t.media?.secondaryBiomePhoto||t.media?.biome?.file||l.photo||c,m=t.media?.biomeTitle||l.label,f=t.media?.biomeCaption||l.caption,b=t.media?.biomeCredit||t.media?.biomeArtist||"Wikimedia Commons \xB7 CC BY-SA";this._slides=[{id:"hero",shortLabel:"Landmark",badge:"LANDMARK PHOTO",src:h,title:d,caption:u,credit:`${p} \xB7 ${g}`,kbClass:"kb-pan-right"},{id:"biome",shortLabel:"Biome",badge:"REGIONAL BIOME",src:_,title:m,caption:f,credit:b,kbClass:"kb-zoom-in"},{id:"postcard",shortLabel:"Postcard",badge:"CARTOGRAPHIC POSTCARD",src:c,title:`${t.name} \u2014 Atlas Edition`,caption:`Vintage cartographic silhouette of ${t.name} featuring its Natural Earth border and capital locator.`,credit:"Living World Atlas \xB7 Natural Earth Vector Edition",kbClass:"kb-pan-left"}],this._chapters=s_(t,this._slides,s),e.innerHTML="";let y=document.createElement("div");y.className="media-theater";let v=document.createElement("div");v.className="media-stage";let A=document.createElement("img");A.className="media-stage-img",A.alt=this._slides[0].title,A.decoding="async",A.src=this._slides[0].src,this._attachSafeFallback(A);let w=document.createElement("div");w.className="media-stage-badge",w.textContent=`1 / 3 \xB7 ${this._slides[0].badge}`;let M=document.createElement("button");M.type="button",M.className="media-zoom-btn",M.title="Expand photograph",M.setAttribute("aria-label","Expand photograph"),M.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',M.addEventListener("click",()=>this._openLightbox(this._activeSlideIndex));let C=document.createElement("div");C.className="filmstrip-subtitle-overlay",C.hidden=!0;let T=document.createElement("span");T.className="filmstrip-chapter-tag";let x=document.createElement("p");x.className="filmstrip-subtitle-text",C.append(T,x),v.append(A,w,M,C);let L=document.createElement("div");L.className="media-caption-bar";let k=document.createElement("div");k.className="media-caption-title";let D=document.createElement("div");D.className="media-caption-desc";let O=document.createElement("div");O.className="media-caption-credit",L.append(k,D,O);let X=document.createElement("div");X.className="media-thumbs-row";let B=this._slides.map((Ge,N)=>{let Xe=document.createElement("button");Xe.type="button",Xe.className="media-thumb-btn"+(N===0?" is-active":""),Xe.dataset.slideIndex=String(N);let xe=document.createElement("img");xe.className="media-thumb-img",xe.alt=Ge.shortLabel,xe.src=Ge.src,this._attachSafeFallback(xe);let ke=document.createElement("span");return ke.className="media-thumb-label",ke.textContent=Ge.shortLabel,Xe.append(xe,ke),Xe.addEventListener("click",()=>{this._playing&&(this._elapsedMs=N*(this._durationMs/this._slides.length),this._lastTick=performance.now()),this._selectSlide(N)}),X.appendChild(Xe),Xe}),Y=document.createElement("div");Y.className="filmstrip-card";let G=document.createElement("div");G.className="filmstrip-header";let te=document.createElement("div");te.className="filmstrip-meta";let ce=document.createElement("span");ce.className="filmstrip-eyebrow",ce.textContent="ATLAS FILMSTRIP \xB7 18S SHOWCASE";let K=document.createElement("div");K.className="filmstrip-title",K.textContent=`Cultural Documentary: ${t.name}`,te.append(ce,K);let ve=document.createElement("div");ve.className="filmstrip-controls";let se=document.createElement("button");se.type="button",se.className="filmstrip-play-btn",se.dataset.action="watch-showcase",se.innerHTML='<span class="btn-icon">\u25B6</span><span>Watch Showcase</span>';let V=document.createElement("button");V.type="button",V.className="filmstrip-icon-btn",V.title="Replay Showcase",V.setAttribute("aria-label","Replay Showcase"),V.innerHTML="\u21BA",ve.append(se,V),G.append(te,ve);let Z=document.createElement("div");Z.className="filmstrip-progress-wrap";let de=document.createElement("div");de.className="filmstrip-progress-track";let ae=document.createElement("div");ae.className="filmstrip-progress-fill",de.appendChild(ae);let ye=document.createElement("div");ye.className="filmstrip-footer";let Le=document.createElement("div");Le.className="filmstrip-chapters";let Ie=this._chapters.map((Ge,N)=>{let Xe=document.createElement("span");return Xe.className="filmstrip-chapter-pill"+(N===0?" is-current":""),Xe.textContent=Ge.label,Le.appendChild(Xe),Xe}),Je=document.createElement("span");Je.className="filmstrip-time",Je.textContent="0:00 / 0:18",ye.append(Le,Je),Z.append(de,ye),Y.append(G,Z),y.append(v,L,X,Y);let De=Array.isArray(t.landmarks)?t.landmarks:[];if(De.length>0&&typeof r=="function"){let Ge=document.createElement("div");Ge.className="media-landmarks-card";let N=document.createElement("div");N.className="card-header-row",N.innerHTML=`
        <span class="card-eyebrow">3D GLOBE LANDMARK PINS</span>
        <span class="card-count-badge">${De.length} sight${De.length===1?"":"s"}</span>
      `;let Xe=document.createElement("div");Xe.className="media-landmarks-list",De.forEach((xe,ke)=>{let Me=document.createElement("button");Me.type="button",Me.className="media-landmark-btn",Me.dataset.landmarkIndex=String(ke);let je=xe.icon||n_(xe.category||xe.type),Ee=s==="explorer"?xe.explorerFact||xe.tagline||xe.region||xe.category||"Tap to fly here on the 3D globe":xe.region||xe.era||xe.category||(xe.unesco?"UNESCO World Heritage":"Tap to fly to 3D pin");Me.innerHTML=`
          <span class="media-lm-icon" aria-hidden="true">${je}</span>
          <span class="media-lm-body">
            <span class="media-lm-name">${ui(xe.name||`Landmark ${ke+1}`)}${xe.unesco?' <span class="lm-unesco-dot" title="UNESCO Heritage">\u2605</span>':""}</span>
            <span class="media-lm-sub">${ui(yi(Ee,64))}</span>
          </span>
          <span class="media-lm-go" aria-hidden="true">\u2197</span>
        `,Me.addEventListener("click",()=>{r(xe,ke)}),Xe.appendChild(Me)}),Ge.append(N,Xe),y.appendChild(Ge)}e.appendChild(y),this._els={img:A,badge:w,capTitle:k,capDesc:D,capCredit:O,thumbBtns:B,subtitleOverlay:C,chapterTag:T,subtitleText:x,playBtn:se,progressFill:ae,chapterDots:Ie,timeEl:Je,stage:v},this._selectSlide(0),se.addEventListener("click",()=>{this._playing?this._pauseFilmstrip():this._startFilmstrip(this._elapsedMs>=this._durationMs)}),V.addEventListener("click",()=>{this._startFilmstrip(!0)})}_attachSafeFallback(e){e.addEventListener("error",()=>{e.dataset.fallbackApplied!=="1"&&(e.dataset.fallbackApplied="1",this._postcardUrl&&(e.src=this._postcardUrl))})}_selectSlide(e){if(!this._els||!this._slides[e])return;this._activeSlideIndex=e;let t=this._slides[e],{img:i,badge:s,capTitle:a,capDesc:r,capCredit:o,thumbBtns:l,chapterDots:c,chapterTag:h,subtitleText:d}=this._els;i.dataset.fallbackApplied=t.id==="postcard"?"1":"0",i.src=t.src,i.alt=t.title,s.textContent=`${e+1} / ${this._slides.length} \xB7 ${t.badge}`,a.textContent=t.title,r.textContent=t.caption,o.textContent=t.credit,l.forEach((p,g)=>p.classList.toggle("is-active",g===e)),c.forEach((p,g)=>p.classList.toggle("is-current",g===e));let u=this._chapters[e];u&&(h.textContent=u.label,d.textContent=u.caption),i.classList.remove("kb-pan-right","kb-zoom-in","kb-pan-left"),this._playing&&(i.offsetWidth,i.classList.add(t.kbClass))}_startFilmstrip(e=!1){if(!this._els)return;e&&(this._elapsedMs=0),this._playing=!0,this._lastTick=performance.now();let{playBtn:t,subtitleOverlay:i,stage:s,img:a}=this._els;t.innerHTML='<span class="btn-icon">\u275A\u275A</span><span>Pause</span>',t.classList.add("is-playing"),s.classList.add("is-filmstrip-active"),i.hidden=!1;let r=Math.min(this._slides.length-1,Math.floor(this._elapsedMs/this._durationMs*this._slides.length));a.style.animationPlayState="",this._selectSlide(r),a.classList.add(this._slides[r].kbClass);try{this.ethnoAudio?.playTraditionalMelody?.(this._country)}catch{}let o=l=>{if(!this._playing)return;let c=Math.min(250,Math.max(0,l-this._lastTick));this._lastTick=l,this._elapsedMs=Math.min(this._durationMs,this._elapsedMs+c);let h=this._elapsedMs/this._durationMs*100;this._els.progressFill.style.width=`${h.toFixed(2)}%`;let d=Math.floor(this._elapsedMs/1e3);this._els.timeEl.textContent=`0:${String(d).padStart(2,"0")} / 0:18`;let u=Math.min(this._slides.length-1,Math.floor(this._elapsedMs/this._durationMs*this._slides.length));if(u!==this._activeSlideIndex&&this._selectSlide(u),this._elapsedMs>=this._durationMs){this._finishFilmstrip();return}this._rafId=requestAnimationFrame(o)};this._rafId=requestAnimationFrame(o)}_pauseFilmstrip(){this._playing=!1,this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._els&&(this._els.playBtn.innerHTML='<span class="btn-icon">\u25B6</span><span>Resume</span>',this._els.playBtn.classList.remove("is-playing"),this._els.img.style.animationPlayState="paused")}_finishFilmstrip(){this._playing=!1,this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._els&&(this._els.playBtn.innerHTML='<span class="btn-icon">\u21BA</span><span>Replay Showcase</span>',this._els.playBtn.classList.remove("is-playing"),this._els.stage.classList.remove("is-filmstrip-active"),this._els.img.classList.remove("kb-pan-right","kb-zoom-in","kb-pan-left"),this._els.img.style.animationPlayState="")}_openLightbox(e){this._closeLightbox();let t=e,i=document.createElement("div");i.className="atlas-lightbox-backdrop",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true");let s=document.createElement("div");s.className="atlas-lightbox-card";let a=document.createElement("button");a.type="button",a.className="atlas-lightbox-close",a.setAttribute("aria-label","Close lightbox"),a.textContent="\xD7";let r=document.createElement("div");r.className="atlas-lightbox-img-wrap";let o=document.createElement("img");o.className="atlas-lightbox-img",this._attachSafeFallback(o),r.appendChild(o);let l=document.createElement("div");l.className="atlas-lightbox-footer";let c=document.createElement("div");c.className="atlas-lightbox-info";let h=document.createElement("div");h.className="atlas-lightbox-title";let d=document.createElement("div");d.className="atlas-lightbox-desc";let u=document.createElement("div");u.className="atlas-lightbox-credit",c.append(h,d,u);let p=document.createElement("div");p.className="atlas-lightbox-nav";let g=document.createElement("button");g.type="button",g.className="atlas-lightbox-nav-btn",g.setAttribute("aria-label","Previous slide"),g.textContent="\u2039";let _=document.createElement("button");_.type="button",_.className="atlas-lightbox-nav-btn",_.setAttribute("aria-label","Next slide"),_.textContent="\u203A",p.append(g,_),l.append(c,p),s.append(a,r,l),i.appendChild(s);let m=()=>{let f=this._slides[t];o.dataset.fallbackApplied=f.id==="postcard"?"1":"0",o.src=f.src,o.alt=f.title,h.textContent=`${f.title} (${t+1}/${this._slides.length})`,d.textContent=f.caption,u.textContent=f.credit};m(),g.addEventListener("click",()=>{t=(t-1+this._slides.length)%this._slides.length,m()}),_.addEventListener("click",()=>{t=(t+1)%this._slides.length,m()}),a.addEventListener("click",()=>this._closeLightbox()),i.addEventListener("click",f=>{f.target===i&&this._closeLightbox()}),this._keyHandler=f=>{f.key==="Escape"?this._closeLightbox():f.key==="ArrowLeft"?g.click():f.key==="ArrowRight"&&_.click()},window.addEventListener("keydown",this._keyHandler),document.body.appendChild(i),this._lightboxEl=i}_closeLightbox(){this._keyHandler&&(window.removeEventListener("keydown",this._keyHandler),this._keyHandler=null),this._lightboxEl&&(this._lightboxEl.remove(),this._lightboxEl=null)}};var a_=typeof Intl<"u"&&typeof Intl.DisplayNames=="function"?new Intl.DisplayNames(["en"],{type:"region"}):null,Kh=typeof Intl<"u"?new Intl.NumberFormat("en-US"):null,Jh=["C4","D4","E4","G4","A4","C5","D5","E5"],Qh={south_asian_raga:"South Asian Raga",middle_east_maqam:"Middle Eastern & Maghreb Maqam",east_asian_pentatonic:"East Asian Pentatonic",southeast_asian_gamelan:"Southeast Asian Gamelan & Gong",west_african_polyrhythm:"West African Polyrhythm & Griot",east_south_african:"East & Southern African Harmony",celtic_western_europe:"Celtic & Western European Folk",mediterranean_iberian:"Mediterranean & Iberian Modal",nordic_alpine:"Nordic & Alpine Folk",slavic_balkan:"Slavic & Balkan Aksak",andean_south_america:"Andean & South American Folk",latin_caribbean:"Latin & Caribbean Rhythm",north_american_roots:"North American Roots & Folk",oceanic_polynesian:"Oceanic & Polynesian Tradition"};function nd(n){let e=String(n||"").trim();if(!e)return"World Music";let t=e.toLowerCase();return Qh[t]?Qh[t]:/^[a-z0-9_-]+$/i.test(e)&&(e.includes("_")||e.includes("-"))?e.toLowerCase().replace(/[_-]+/g," ").replace(/\b\w/g,i=>i.toUpperCase()):e}function Ns(n){let e=Number(n);return Number.isFinite(e)?Kh?Kh.format(Math.round(e)):String(Math.round(e)):"\u2014"}function Al(n){let e=Number(n);return!Number.isFinite(e)||e<=0?"\u2014":e>=1e9?`${(e/1e9).toFixed(2)}B`:e>=1e6?`${(e/1e6).toFixed(e>=1e8?1:2)}M`:e>=1e4?`${Math.round(e/1e3).toLocaleString("en-US")}K`:Ns(e)}function ir(n){let e=Number(n);return!Number.isFinite(e)||e<=0?"\u2014":e>=1e6?`${(e/1e6).toFixed(2)}M km\xB2`:e<.05?`${e.toFixed(2)} km\xB2`:e<10?`${e.toFixed(1)} km\xB2`:`${Ns(e)} km\xB2`}function ed(n,e){let t=Number(n),i=Number(e);if(!Number.isFinite(t)||!Number.isFinite(i)||t<=0||i<=0)return"\u2014";let s=t/i;return s<10?`${s.toFixed(1)} / km\xB2`:`${Ns(s)} / km\xB2`}function Qa(n,e,t=2){let i=Number(n),s=Number(e);return!Number.isFinite(i)||!Number.isFinite(s)?"\u2014":`${Math.abs(i).toFixed(t)}\xB0${i>=0?"N":"S"}, ${Math.abs(s).toFixed(t)}\xB0${s>=0?"E":"W"}`}function r_(n,e){let t=String(n||"Region").trim();if(!t)return e===1?"Region":"Regions";if(e===1)return t;let i=t.toLowerCase();return i.endsWith("s")||i.endsWith("ch")||i.endsWith("sh")||i.endsWith("x")?i.endsWith("s")&&!i.endsWith("is")?t:`${t}es`:i.endsWith("y")&&!/[aeiou]y$/i.test(i)?`${t.slice(0,-1)}ies`:`${t}s`}function Ml(n,e){let t=Array.isArray(e?.states)?e.states:[],i=Number(e?.count??t.length??n?.admin1Count??0);if(!Number.isFinite(i)||i<=0)return{count:0,label:"",unit:"Regions",states:[]};let s=n?.admin1Type||"";if(!s&&t.length){let r=new Map;for(let c of t){let h=String(c?.type||"").trim();h&&r.set(h,(r.get(h)||0)+1)}let o="",l=0;for(let[c,h]of r.entries())h>l&&(o=c,l=h);s=o||"Region"}s||(s="Region");let a=r_(s,i);return{count:i,label:`${i} ${a}`,unit:a,states:t}}function o_(n){let e=String(n||"").toLowerCase();return e.includes("natural")||e.includes("mountain")||e.includes("peak")||e.includes("park")||e.includes("reef")||e.includes("fall")||e.includes("desert")?"\u{1F3D4}":e.includes("sacred")||e.includes("temple")||e.includes("shrine")||e.includes("mosque")||e.includes("church")?"\u{1F54C}":e.includes("ancient")||e.includes("ruin")||e.includes("archaeo")||e.includes("pyramid")?"\u{1F3FA}":e.includes("modern")||e.includes("bridge")||e.includes("tower")||e.includes("engineer")?"\u{1F309}":e.includes("palace")||e.includes("castle")||e.includes("fort")?"\u{1F3F0}":"\u{1F3DB}"}function l_(n){if(n?.hornbostelSachs)return String(n.hornbostelSachs);let e=`${n?.id||""} ${n?.name||""} ${n?.family||""}`.toLowerCase();return/(koto|guzheng|gayageum|zither|kantele|cimbalom|santoor|santur|qanun|dan tranh|yangqin)/.test(e)?"312.22 \xB7 Box / Half-Tube Zither (Chordophone)":/(erhu|morin|nyckelharpa|hardanger|fiddle|violin|sarangi|kemenche|rebab|gusle|gadulka|bowed|cello|viola)/.test(e)?"321.322-71 \xB7 Bowed Lute (Chordophone)":/(kora|harp|lyre|nyatiti|krar|begena|valiha)/.test(e)?"322.1 \xB7 Bridge / Frame Harp & Lyre (Chordophone)":/(sitar|oud|pipa|bouzouki|balalaika|charango|banjo|guitar|ukulele|saz|baglama|dombra|shamisen|lute|mandolin|tres|cuatro|rubab|rabab|dotara|berimbau|plucked)/.test(e)?"321.32 \xB7 Plucked Necked Lute (Chordophone)":/(bandoneon|accordion|concertina|harmonium|sheng|khaen|free.?reed)/.test(e)?"412.132 \xB7 Free-Reed Aerophone":/(duduk|bagpipe|zurna|shehnai|suona|oboe|shawm|double.?reed|reed)/.test(e)?"422.1 \xB7 Reedpipe Aerophone":/(didgeridoo|alphorn|horn|trumpet|shofar|conch|brass|vuvuzela)/.test(e)?"423.1 \xB7 Lip-Vibrated Trumpet (Aerophone)":/(shakuhachi|ney|quena|dizi|bansuri|whistle|flute|panpipe|zampona|siku|ocarina|kaval|aerophone|wind)/.test(e)?"421.11 \xB7 Edge-Blown Flute (Aerophone)":/(mbira|kalimba|sansa|lamellophone)/.test(e)?"122.12 \xB7 Plucked Lamellophone (Idiophone)":/(gamelan|metallophone|marimba|balafon|xylophone|steelpan|gong|bell|singing bowl|idiophone)/.test(e)?"111.22 \xB7 Struck Metallophone / Plaque (Idiophone)":/(taiko|tabla|djembe|darbuka|bodhran|talking drum|dhol|mridangam|conga|bongo|cajon|drum|membranophone|percussion)/.test(e)?"211.2 \xB7 Tubular / Kettle Drum (Membranophone)":e.includes("chordophone")?"32 \xB7 Composite Chordophone":e.includes("aerophone")?"42 \xB7 Wind Aerophone":e.includes("membranophone")?"21 \xB7 Struck Membranophone":e.includes("idiophone")?"111 \xB7 Struck Idiophone":"32 / 42 \xB7 Traditional Acoustic Ensemble"}function c_(n){let e=String(n||"").toLowerCase();return e.includes("bowed")||e.includes("fiddle")||e.includes("violin")?"Bowed Strings":e.includes("zither")||e.includes("lute")||e.includes("harp")||e.includes("plucked")||e.includes("chordophone")||e.includes("string")?"Plucked Strings":e.includes("free-reed")||e.includes("accordion")?"Keys & Reeds":e.includes("flute")||e.includes("reed")||e.includes("wind")||e.includes("horn")||e.includes("aerophone")||e.includes("pipe")?"Winds & Flutes":e.includes("drum")||e.includes("membranophone")?"Drums & Beats":e.includes("idiophone")||e.includes("gong")||e.includes("bell")||e.includes("metallophone")||e.includes("marimba")||e.includes("lamellophone")?"Bells & Gongs":String(n||"Traditional").replace(/\s*\([^)]*\)/g,"").trim()||"Traditional"}function h_(n,e,t){let i=typeof t?.getGreetingInfo=="function"?t.getGreetingInfo(n):typeof t?.getGreetingMeta=="function"?t.getGreetingMeta(n):null,s=n?.greetingAudio||i||null,a=!!(s?.file||s?.url||s?.src||i?.file),r=s?.voiceSource||i?.voiceSource||(a?"Recorded Voice":"Studio Voice"),o=s?.voiceLabel||i?.voiceLabel||s?.speaker||s?.voiceName||e?.language||"Native Guide";return{voiceSource:r,voiceLabel:o,hasRecording:a,raw:s}}function Tl(n,e){let t=typeof e?.getTrackInfo=="function"?e.getTrackInfo(n):typeof e?.getMusicTrack=="function"?e.getMusicTrack(n):typeof e?.getTrackForCountry=="function"?e.getTrackForCountry(n):null,i=n?.musicTrack||t||null;if(!i||typeof i!="object")return null;let s=i.title||i.name||"",a=i.file||i.url||i.src||"";return!s&&!a?null:{title:s||`${n?.name||"Regional"} Traditional Performance`,performer:i.performer||i.artist||i.author||i.creator||"Traditional Ensemble",source:i.source||i.archive||"Wikimedia Commons",license:i.license||"CC BY-SA / Public Domain",file:a,pageUrl:i.pageUrl||i.wikiUrl||"",notes:i.notes||i.description||(i.sourceFile?`Archive: ${i.sourceFile}`:"")}}function wl(n,e=42){let t=String(n||"").split(/[;—–(]/)[0].trim();return t?t.length<=e?t:t.slice(0,e-1).trimEnd()+"\u2026":"\u2014"}function td(n,e=0){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){let t=n.trim(),i=Number(t);if(Number.isFinite(i))return i;let s=t.match(/([+-])(\d{1,2})(?::?(\d{2}))?/);if(s){let a=s[1]==="-"?-1:1,r=parseInt(s[2],10),o=s[3]?parseInt(s[3],10):0;return a*(r+o/60)}}return Number.isFinite(Number(e))?Math.round(Number(e)/15):0}function sd(n){let e=n>=0?"+":"\u2212",t=Math.abs(n),i=Math.floor(t),s=Math.round((t-i)*60);return s>0?`UTC${e}${i}:${String(s).padStart(2,"0")}`:`UTC${e}${i}`}function id(n){let e=new Date,t=e.getTime()+e.getTimezoneOffset()*6e4,i=new Date(t+n*36e5),s=i.getHours(),a=i.getMinutes(),r=i.getSeconds(),o=s>=6&&s<19;return{timeStr:`${String(s).padStart(2,"0")}:${String(a).padStart(2,"0")}:${String(r).padStart(2,"0")}`,shortStr:`${String(s).padStart(2,"0")}:${String(a).padStart(2,"0")}`,isDay:o,utcLabel:sd(n)}}function ad(n){if(!n)return"\u2014";if(typeof n=="string")return n;if(Array.isArray(n))return n.map(ad).filter(Boolean).slice(0,2).join(", ")||"\u2014";if(typeof n=="object"){let e=n.symbol?` (${n.symbol})`:"",t=n.code?` ${n.code}`:"";return`${n.name||n.code||"Local Currency"}${e||t}`.trim()}return String(n)}function Qi(n){return n?Array.isArray(n.capital)?n.capital[0]||"\u2014":n.capital||"\u2014":"\u2014"}function tr(n){let e=n?.biomeLabel||n?.biome||"Temperate";return String(e).replace(/[_-]+/g," ").replace(/\b\w/g,t=>t.toUpperCase())}function d_(n,e){if(!n||!e)return null;let t=String(e).toUpperCase();return n[t]?n[t]:n.countries?.[t]?n.countries[t]:n.byIso2?.[t]?n.byIso2[t]:Array.isArray(n)?n.find(i=>String(i.iso2||"").toUpperCase()===t)||null:Array.isArray(n.countries)&&n.countries.find(i=>String(i.iso2||"").toUpperCase()===t)||null}function er(n,e,t=""){let i=String(e||"").toUpperCase(),s=n?.[i]||n?.[i.toLowerCase()],a=typeof s=="string"?s:s?.svg||s?.dataUrl||"";if(a.trim().startsWith("<svg"))return a;if(a.startsWith("data:image/")){let o=String(t||i).replace(/"/g,"&quot;");return`<img src="${a}" alt="${o} flag" class="flag-img-inner" />`}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" rx="3" fill="#132540"/><rect x="2" y="2" width="56" height="36" rx="2" fill="none" stroke="#e5b869" stroke-opacity="0.55"/><text x="30" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#e5b869">${i||"\u2022\u2022"}</text></svg>`}function u_(n){let e=n?.greeting||{},t=e.native||e.phrase||e.text||e.phraseNative||n?.greetingNative||`Hello from ${n?.name||""}`,i=e.phraseNative||"",s=e.romanized||e.pronunciation||e.phonetic||n?.greetingRomanized||"",a=e.english||e.translation||e.meaning||n?.greetingEnglish||"Hello / Welcome",r=e.languageName||e.language||(Array.isArray(n?.languages)?typeof n.languages[0]=="string"?n.languages[0]:n.languages[0]?.name:n?.language)||"Local Language",o=e.languageFamily||n?.languageFamily||e.family||"World Languages",l=e.langTag||e.bcp47||e.lang||n?.langCode||"en-US";return{native:t,phraseNative:i,romanized:s,english:a,language:r,family:o,bcp47:l}}function p_(n,e){let t=typeof e?.getCountryInstruments=="function"?e.getCountryInstruments(n):typeof e?.getInstrumentsForCountry=="function"?e.getInstrumentsForCountry(n):null;return(Array.isArray(n?.instruments)&&n.instruments.length?n.instruments:Array.isArray(n?.music?.instruments)&&n.music.instruments.length?n.music.instruments:Array.isArray(t)&&t.length?t:["Acoustic Lute","Bamboo Flute","Frame Drum"]).slice(0,4).map((s,a)=>{if(typeof s=="string"){let l=typeof e?.getInstrumentMeta=="function"?e.getInstrumentMeta(s):null;return{index:a,id:l?.id||s.toLowerCase().replace(/[^a-z0-9]+/g,"_"),name:l?.name||s,family:l?.family||(a===0?"Chordophone":a===1?"Aerophone":"Percussion"),hornbostelSachs:l?.hornbostelSachs||"",description:l?.shortDesc||l?.description||`Traditional ${nd(n?.musicRegionLabel||n?.music?.region||n?.subregion||"regional")} instrument.`,scholarNote:l?.scholarNote||l?.acoustics||`Integral voice in the ${n?.music?.scaleName||"regional modal"} ensemble tradition.`}}let r=s.id||s.voiceType||s.voice||s.key||String(s.name||`inst_${a}`).toLowerCase().replace(/[^a-z0-9]+/g,"_"),o=typeof e?.getInstrumentMeta=="function"?e.getInstrumentMeta(r):null;return{index:a,id:r,name:s.name||o?.name||r,family:s.family||s.category||o?.family||"Traditional",hornbostelSachs:s.hornbostelSachs||o?.hornbostelSachs||"",description:s.shortDesc||s.description||s.summary||o?.shortDesc||o?.description||`Characteristic sound of ${n?.name||"the region"}.`,scholarNote:s.scholarNote||s.ethnomusicology||s.acoustics||o?.scholarNote||""}})}function f_(n){let e=n?.scaleId||n?.scale||n?.music?.scaleId||n?.music?.scale;if(e&&Ct?.[e])return e;let t=String(n?.subregion||n?.region||n?.continent||"").toLowerCase();return t.includes("south asia")||t.includes("india")?"raga_yaman":t.includes("middle east")||t.includes("west asia")||t.includes("north africa")?"maqam_hijaz":t.includes("east asia")?"chinese_pentatonic":t.includes("south-eastern asia")||t.includes("southeast asia")?"pelog":t.includes("west africa")?"west_african_penta":t.includes("africa")?"mbira_hexatonic":t.includes("northern europe")?"nordic_lydian":t.includes("eastern europe")||t.includes("balkan")?"balkan_aksak":t.includes("southern europe")?"iberian_phrygian":t.includes("europe")?"celtic_dorian":t.includes("caribbean")||t.includes("central america")?"caribbean_major":t.includes("south america")?"andean_minor":t.includes("north america")?"appalachian_mixolydian":t.includes("oceania")||t.includes("pacific")?"polynesian_major":"chinese_pentatonic"}function m_(n,e){let t=f_(n),i=Ct?.[t]||null,s=typeof e?.getScaleNotes=="function"?e.getScaleNotes(t):null,a=n?.music?.scaleName||n?.scaleName||i?.name||`${n?.music?.region||n?.subregion||"Regional"} Modal Scale`,r=Array.isArray(s)&&s.length?s:Array.isArray(i?.labels)&&i.labels.length?i.labels.map((m,f)=>({label:m,degree:i.degrees?.[f]||String(f+1),cents:i.cents?.[f]??0})):Jh.map((m,f)=>({label:m,degree:String(f+1),cents:0})),o=[];for(let m=0;m<8;m++){let f=r[m%r.length];typeof f=="string"?o.push({label:f,degree:String(m+1),cents:0}):o.push({label:f?.label||f?.note||Jh[m],degree:f?.degree||String(m+1),cents:f?.cents??0})}let l=Array.isArray(i?.cents)?i.cents.slice(0,8).map(m=>`${m}\xA2`).join(" \xB7 "):"",c=n?.music?.intervals||l,h=n?.music?.description||n?.music?.ethnomusicology||i?.description||`Explore the signature melodic intervals and rhythmic phrasing of ${n?.name||"this region"}.`,d=n?.music?.scholarNote||n?.scholar?.music||(c?`Tuning intervals: ${c}${i?.origin?` (${i.origin})`:""}.`:`Modal organization draws from historic ${n?.music?.region||n?.continent||"regional"} tonal systems.`),u=nd(n?.musicRegionLabel||n?.music?.regionLabel||n?.music?.region||n?.musicRegion||i?.origin||n?.subregion||n?.continent||"World Music"),p=i?.rootHz?`${i.rootHz.toFixed(1)} Hz`:"",g=Array.isArray(i?.cents)&&i.cents.length>1?i.cents.slice(1,8).map((m,f)=>`${m-i.cents[f]}\xA2`).join(" \u2013 "):"",_=`Tap any glowing pad below to play notes from ${n?.name||"this nation"}'s ${u.toLowerCase()} soundscape \u2014 every note blends together in harmony!`;return{scaleId:t,name:a,notes:o,intervals:c,stepFormula:g,rootHz:p,origin:i?.origin||u,description:h,friendlyMood:_,scholarNote:d,region:u}}function dt(n){return n?typeof n=="string"?n.trim():Array.isArray(n)?n.map(dt).filter(Boolean).join(" \xB7 "):typeof n=="object"?[n.name||n.title,n.description||n.summary||n.detail].filter(Boolean).join(" \u2014 "):String(n):""}function g_(n,e){let t=n?.name||"This nation",i=Qi(n),s=n?.subregion||n?.continent||"the world",a=Number(n?.area||0),r=Number(n?.population||0),o=a>0&&r>0?Math.round(r/a):null,l=n?.wonder||n?.wonders||{},c=n?.[e]||n?.tiers?.[e]||n?.content?.[e]||{},h=typeof c=="string"?c:c.summary||c.narrative||c.overview||c.intro||"",d=dt(l.explorerFact||n?.didYouKnow||n?.funFact||l.didYouKnow||n?.explorer?.funFact||c?.funFact),u=dt(l.navigatorSummary||h||n?.summary),p=dt(l.scholarNote||n?.scholar?.summary||h),g=dt(l.flagStory||n?.flagStory||n?.explorer?.flagStory||c?.flagStory),_=d,m=dt(l.landmark||n?.landmark||n?.media?.photoCaption),f=dt(l.contribution||n?.history||n?.navigator?.history||n?.scholar?.history||c?.history),b=dt(n?.biomeLabel?`${n.biomeLabel} across ${s}`:n?.geography||n?.tectonics||c?.geography),y=dt(n?.geopolitics||n?.scholar?.geopolitics||n?.scholar?.demographics||c?.geopolitics),v=dt(l.unesco||n?.unesco||n?.scholar?.unesco);if(e==="explorer")return{editionLabel:"Explorer Edition",lead:d||h||n?.summary||`Welcome to ${t} in ${s}! Its capital city is ${i}, and it is full of amazing music, wildlife, and stories waiting to be discovered.`,highlights:[g?{label:"Flag Story",text:g}:null,l.animal?{label:"Amazing Wildlife",text:dt(l.animal)}:null,l.dish?{label:"Signature Dish",text:dt(l.dish)}:null,m?{label:"Must-See Sight",text:m}:null].filter(Boolean)};if(e==="scholar"){let A=`${Math.abs(Number(n?.lat||0)).toFixed(2)}\xB0${Number(n?.lat||0)>=0?"N":"S"}, ${Math.abs(Number(n?.lon??n?.lng??0)).toFixed(2)}\xB0${Number(n?.lon??n?.lng??0)>=0?"E":"W"}`,w=o?`Population of ${Al(r)} distributed across ${ir(a)} (~${Ns(o)} inhabitants/km\xB2), centered on ${A}.`:`Situated in ${s} at ${A}, administered from ${i}.`;return{editionLabel:"Scholar Monograph",lead:p||u||`${t} (${n?.officialName||t}) occupies a distinctive physical and cultural position within ${s}.`,highlights:[{label:"Demographics & Spatial Profile",text:y||w},f?{label:"Cultural Legacy & Innovations",text:f}:null,v?{label:"UNESCO Heritage & Recognition",text:v}:null].filter(Boolean)}}return{editionLabel:"Navigator Edition",lead:u||`${t} is a vibrant nation in ${s}, with ${i} as its capital and a rich tapestry of geography, language, and living cultural traditions.`,highlights:[m?{label:"Iconic Landmark",text:m}:null,l.festival?{label:"Signature Festival",text:dt(l.festival)}:null,g?{label:"Flag Symbolism",text:g}:null].filter(Boolean)}}function __(n,e){let t=n?.wonder||n?.wonders||{},i=dt(t.animal||t.wildlife||n?.wildlife||n?.nationalAnimal||n?.animal),s=dt(t.dish||t.cuisine||n?.cuisine||n?.dish||n?.food),a=dt(t.landmark||n?.landmark||n?.media?.photoTitle),r=dt(t.festival||n?.festival||n?.celebration),o=dt(t.contribution||n?.contribution||n?.invention||n?.culturalContribution),l=dt(t.unesco||n?.unesco),c=dt(t.flagStory||n?.flagStory),h=dt(t.explorerFact||t.didYouKnow||n?.didYouKnow||n?.funFact);return[{icon:"\u{1F43E}",accent:"teal",label:e==="explorer"?"Amazing Animal":"National Wildlife",value:i||`Native fauna adapted to ${tr(n).toLowerCase()} habitats.`},{icon:"\u{1F372}",accent:"gold",label:e==="explorer"?"Yummy Dish":"Signature Cuisine",value:s||`Beloved regional culinary traditions of ${n?.name||"the nation"}.`},{icon:"\u{1F3DB}",accent:"gold",label:"Iconic Landmark",value:a||`Historic architecture and natural landscapes of ${n?.name||"the nation"}.`},{icon:"\u{1F389}",accent:"coral",label:"Living Festival",value:r||`Seasonal music, dance, and community celebrations across ${n?.subregion||"the region"}.`},{icon:"\u2726",accent:"teal",label:"Cultural Gift",value:o||"Enduring contributions to art, craftsmanship, storytelling, and world heritage."},{icon:"\u{1F310}",accent:"gold",label:"UNESCO Heritage",value:l||`Celebrated sites of universal cultural and natural value in ${n?.name||"the nation"}.`},{icon:"\u2691",accent:"coral",label:"Flag Story",value:c||`Colors and emblems representing the history, land, and aspirations of ${n?.name||"the nation"}.`},{icon:"\u{1F4A1}",accent:"teal",label:e==="scholar"?"Notable Distinction":"Did You Know?",value:h||`${n?.name||"This nation"} spans ${ir(n?.area)} in ${n?.subregion||n?.continent||"its region"}.`}]}var nr=class{constructor(e,{flagsMap:t={},geoData:i=null,ethnoAudio:s=null,speechEngine:a=null,countries:r=null,onSelectNeighbor:o=null,onSelectLandmark:l=null,onClose:c=null,onStampClick:h=null,onExpandedChange:d=null}={}){this.rootEl=e,this.flagsMap=t||{},this.geoData=i,this.ethnoAudio=s,this.speechEngine=a,this.onSelectNeighbor=o,this.onSelectLandmark=l,this.onClose=c,this.onStampClick=h,this.onExpandedChange=d,this.mediaTheater=new Ja({ethnoAudio:s,onSelectLandmark:(u,p)=>{this.onSelectLandmark?.(u,p)}}),this._country=null,this._admin1Data=null,this._activeLandmarkIndex=-1,this._depthTier="navigator",this._activeTab="overview",this._prevCountry=null,this._distanceKm=null,this._isVisited=!1,this._open=!1,this._expanded=!1,this._melodyPlaying=!1,this._speechActive=!1,this._selectedInstrumentId=null,this._instruments=[],this._scaleInfo=null,this._padEnergy=0,this._clockTimer=null,this._speechTimer=null,this._vizRaf=null,this._vizCanvas=null,this._vizCtx=null,this._freqBuf=new Uint8Array(64),this._melodyStopTimeout=null,this._byIso2=new Map,this._byIso3=new Map,this._allCountries=[],this._indexCountries(r,i),this._onKeyDown=this._handleKeyDown.bind(this),window.addEventListener("keydown",this._onKeyDown),this._initShell()}_indexCountries(e,t){if(Array.isArray(e)){this._allCountries=e;for(let i of e)i?.iso2&&this._byIso2.set(String(i.iso2).toUpperCase(),i),i?.iso3&&this._byIso3.set(String(i.iso3).toUpperCase(),i)}else if(e&&typeof e=="object")for(let[i,s]of Object.entries(e)){if(!s)continue;let a=String(s.iso2||i).toUpperCase();this._byIso2.set(a,s),s.iso3&&this._byIso3.set(String(s.iso3).toUpperCase(),s),this._allCountries.push(s)}if(t&&typeof t=="object"){let i=Array.isArray(t)?t:Array.isArray(t.countries)?t.countries:Object.values(t.countries||t.byIso2||t);for(let s of i){if(!s||typeof s!="object")continue;let a=s.iso2?String(s.iso2).toUpperCase():"",r=s.iso3?String(s.iso3).toUpperCase():"";a&&!this._byIso2.has(a)&&this._byIso2.set(a,s),r&&a&&!this._byIso3.has(r)&&this._byIso3.set(r,{...s,iso2:a})}}}_resolveNeighbor(e){let t=String(e||"").toUpperCase().trim();if(!t)return null;if(this._byIso2.has(t)){let i=this._byIso2.get(t);return{iso2:t,name:i.name||this._displayRegionName(t)}}if(this._byIso3.has(t)){let i=this._byIso3.get(t),s=String(i.iso2||"").toUpperCase();if(s)return{iso2:s,name:i.name||this._displayRegionName(s)}}return t.length===2?{iso2:t,name:this._displayRegionName(t)}:null}_displayRegionName(e){try{return a_?.of(e)||e}catch{return e}}_findRegionalOceanHops(e){if(!e||!this._allCountries.length)return[];let t=Number(e.lat),i=Number(e.lon??e.lng);if(!Number.isFinite(t)||!Number.isFinite(i))return[];let s=String(e.iso2||"").toUpperCase();return this._allCountries.filter(a=>a&&String(a.iso2||"").toUpperCase()!==s&&Number.isFinite(Number(a.lat))).map(a=>{let r=Number(a.lat)-t,o=Number(a.lon??a.lng??0)-i;return o>180&&(o-=360),o<-180&&(o+=360),{c:a,d2:r*r+o*o}}).sort((a,r)=>a.d2-r.d2).slice(0,4).map(a=>({iso2:String(a.c.iso2).toUpperCase(),name:a.c.name||a.c.iso2}))}_initShell(){this.rootEl&&(this.rootEl.classList.add("dossier-drawer"),this.rootEl.setAttribute("aria-hidden","true"))}isOpen(){return this._open}getLayoutOffsets(){if(!this._open)return{dxPx:0,dyPx:0};let e=typeof window<"u"?window.innerWidth:1440,t=typeof window<"u"?window.innerHeight:900;if(e<=860){let i=this._expanded?.72:.47;return{dxPx:0,dyPx:Math.round(t*i*.45)}}return e<=1100?{dxPx:186,dyPx:-14}:{dxPx:212,dyPx:-14}}open(e,{depthTier:t="navigator",prevCountry:i=null,distanceKm:s=null,isVisited:a=!1}={}){if(!e||!this.rootEl)return;let r=this._country?.iso2!==e.iso2;this._stopTimersAndAudio(r),this._country=e,this._depthTier=t||this._depthTier||"navigator",this._prevCountry=i,this._distanceKm=s,this._isVisited=!!a,this._open=!0,r&&(this._selectedInstrumentId=null,this._admin1Data=null,this._activeLandmarkIndex=-1),this._renderAll(),this.rootEl.dataset.tier=this._depthTier,this.rootEl.classList.add("is-open"),this.rootEl.classList.toggle("is-expanded",this._expanded),this.rootEl.setAttribute("aria-hidden","false"),document.body.classList.add("dossier-open"),document.body.classList.toggle("dossier-expanded",this._expanded)}setAdmin1Data(e,t){let i=String(e||"").toUpperCase();if(!this._country||String(this._country.iso2||"").toUpperCase()!==i)return;this._admin1Data=t||null;let s=Ml(this._country,this._admin1Data),a=this.rootEl?.querySelector('[data-role="admin1-count-badge"]');a&&(s.count>0?(a.textContent=s.label,a.hidden=!1):a.hidden=!0),this.rootEl?.querySelectorAll('[data-role="scholar-admin1-value"]').forEach(o=>{o.textContent=s.count>0?s.label:"Unitary / City-State"});let r=this.rootEl?.querySelector('[data-role="admin1-states-preview"]');if(r&&s.states.length>0){let o=s.states.slice(0,6).map(c=>c.name).filter(Boolean),l=s.count>o.length?` +${s.count-o.length} more`:"";r.textContent=`${o.join(" \xB7 ")}${l}`,r.hidden=!1}}setActiveLandmark(e){this._activeLandmarkIndex=Number.isFinite(Number(e))?Number(e):-1,this.rootEl?.querySelectorAll("[data-landmark-index]").forEach(t=>{let i=Number(t.dataset.landmarkIndex);t.classList.toggle("is-active",i===this._activeLandmarkIndex)})}setVisited(e){this._isVisited=!!e;let t=this.rootEl?.querySelector('[data-action="open-stamp"]');t&&(t.classList.toggle("is-stamped",this._isVisited),t.innerHTML=this._isVisited?'<span class="stamp-dot">\u2713</span><span>Stamped</span>':'<span class="stamp-dot">\u2726</span><span>Passport</span>')}setDepthTier(e){if(!(!e||e===this._depthTier)&&(this._depthTier=e,this.rootEl&&(this.rootEl.dataset.tier=this._depthTier),this._open&&this._country)){let t=this._activeTab;this._renderAll(),this.setActiveTab(t)}}setActiveTab(e){if(!["overview","music","media","wonders"].includes(e)||(this._activeTab=e,!this.rootEl))return;this.rootEl.querySelectorAll("[data-dossier-tab]").forEach(a=>{let r=a.dataset.dossierTab===e;a.classList.toggle("is-active",r),a.setAttribute("aria-selected",r?"true":"false")}),this.rootEl.querySelectorAll("[data-dossier-panel]").forEach(a=>{let r=a.dataset.dossierPanel===e;a.hidden=!r}),e!=="media"&&this.mediaTheater.stop(),e==="music"?this._startVisualizerLoop():this._stopVisualizerLoop()}close(){this._closeInternal(!1)}_closeInternal(e){this._stopTimersAndAudio(!0),this._open=!1,this._expanded=!1,this.rootEl&&(this.rootEl.classList.remove("is-open","is-expanded"),this.rootEl.setAttribute("aria-hidden","true")),document.body.classList.remove("dossier-open","dossier-expanded"),e&&this.onClose?.()}_stopTimersAndAudio(e=!0){if(this._clockTimer&&(clearInterval(this._clockTimer),this._clockTimer=null),this._speechTimer&&(clearInterval(this._speechTimer),this._speechTimer=null),this._melodyStopTimeout&&(clearTimeout(this._melodyStopTimeout),this._melodyStopTimeout=null),this._stopVisualizerLoop(),this.mediaTheater.stop(),e){this._melodyPlaying=!1,this._speechActive=!1;try{this.ethnoAudio?.stop?.(),this.ethnoAudio?.stopMelody?.()}catch{}try{this.speechEngine?.stop?.()}catch{}}}_renderAll(){let e=this._country;if(!e||!this.rootEl)return;let t=d_(this.geoData,e.iso2),i=u_(e),s=p_(e,this.ethnoAudio),a=m_(e,this.ethnoAudio);this._instruments=s,this._scaleInfo=a,(!this._selectedInstrumentId||!s.some(y=>y.id===this._selectedInstrumentId))&&(this._selectedInstrumentId=s[0]?.id||null);let r=td(e.utcOffset,e.lon??e.lng),o=id(r),l=e.nativeName||e.endonym||"",c=Qi(e),h=e.subregion||e.continent||e.region||"World",d=e.continent||e.region||"",u=d&&h!==d?`${d} \xB7 ${h}`:h,p=this._prevCountry&&this._prevCountry.iso2!==e.iso2&&Number.isFinite(Number(this._distanceKm)),g=this._prevCountry?Qi(this._prevCountry)!=="\u2014"?Qi(this._prevCountry):this._prevCountry.name:"",_=p?`<span class="dossier-distance-pill">\u2708 ${Ns(this._distanceKm)} km from ${this._escapeHtml(g)}</span>`:"",m=er(this.flagsMap,e.iso2,e.name),f=Tl(e,this.ethnoAudio),b=this._escapeHtml(this._depthTier);this.rootEl.dataset.tier=this._depthTier,this.rootEl.innerHTML=`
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
              <span class="action-sub">${this._escapeHtml(i.romanized||i.native)}</span>
            </span>
            <span class="mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
          <button type="button" class="dossier-action-btn is-music" data-action="play-melody">
            <span class="action-icon" aria-hidden="true">\u{1F3B5}</span>
            <span class="action-text">
              <span class="action-title" data-role="melody-btn-label">Play Music</span>
              <span class="action-sub">${this._escapeHtml(f?.title||s[0]?.name||a.name)}</span>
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
    `,this._renderOverviewPanel(this.rootEl.querySelector('[data-dossier-panel="overview"]'),e,i,o),this._renderMusicPanel(this.rootEl.querySelector('[data-dossier-panel="music"]'),e,s,a,f),this.mediaTheater.renderInto(this.rootEl.querySelector('[data-dossier-panel="media"]'),e,t,this._depthTier,{onSelectLandmark:(y,v)=>this.onSelectLandmark?.(y,v)}),this._renderWondersPanel(this.rootEl.querySelector('[data-dossier-panel="wonders"]'),e,i),this._bindHeaderEvents(e),this._startClock(r),this.setActiveTab(this._activeTab)}_renderOverviewPanel(e,t,i,s){if(!e)return;let a=this._depthTier,r=t?.wonder||t?.wonders||{},o=String(i.native||"").split(/\s+/).filter(Boolean),l=o.length>0?o.map((M,C)=>`<span class="karaoke-word" data-word-idx="${C}">${this._escapeHtml(M)}</span>`).join(" "):`<span class="karaoke-word" data-word-idx="0">${this._escapeHtml(i.native)}</span>`,c=h_(t,i,this.speechEngine),h=g_(t,a),d=Ml(t,this._admin1Data),u=Array.isArray(t?.landmarks)?t.landmarks:[],g=(Array.isArray(t.borders)?t.borders:[]).map(M=>this._resolveNeighbor(M)).filter(M=>M&&M.iso2!==String(t.iso2||"").toUpperCase()),_=g.length===0,m=_?this._findRegionalOceanHops(t):[],f=_?`
        <div class="island-badge">
          <span class="island-icon">\u{1F30A}</span>
          <span>Island Nation \u2014 Surrounded by Ocean</span>
        </div>
        ${m.length?`
          <div class="ocean-hops-label">Nearby Regional Hops</div>
          <div class="neighbor-chips">
            ${m.map(M=>`
              <button type="button" class="neighbor-chip is-ocean-hop" data-neighbor-iso2="${this._escapeHtml(M.iso2)}">
                <span class="neighbor-flag">${er(this.flagsMap,M.iso2,M.name)}</span>
                <span class="neighbor-name">${this._escapeHtml(M.name)}</span>
              </button>
            `).join("")}
          </div>
        `:""}
      `:`
        <div class="neighbor-chips">
          ${g.map(M=>`
            <button type="button" class="neighbor-chip" data-neighbor-iso2="${this._escapeHtml(M.iso2)}">
              <span class="neighbor-flag">${er(this.flagsMap,M.iso2,M.name)}</span>
              <span class="neighbor-name">${this._escapeHtml(M.name)}</span>
            </button>
          `).join("")}
        </div>
      `,b=u.length>0?`
        <div class="landmarks-chip-strip">
          ${u.map((M,C)=>{let T=M.icon||o_(M.category||M.type);return`
              <button type="button" class="landmark-chip ${C===this._activeLandmarkIndex?"is-active":""}" data-landmark-index="${C}" title="Fly to ${this._escapeHtml(M.name||"landmark")} on 3D globe">
                <span class="landmark-chip-icon" aria-hidden="true">${T}</span>
                <span class="landmark-chip-text">
                  <span class="landmark-chip-name">${this._escapeHtml(M.name||`Sight ${C+1}`)}</span>
                  ${a==="explorer"&&(M.tagline||M.explorerFact)?`<span class="landmark-chip-teaser">${this._escapeHtml(wl(M.tagline||M.explorerFact,38))}</span>`:M.region?`<span class="landmark-chip-teaser">${this._escapeHtml(M.region)}</span>`:""}
                </span>
                ${M.unesco?'<span class="landmark-unesco-star" title="UNESCO World Heritage">\u2605</span>':""}
              </button>
            `}).join("")}
        </div>
      `:r.landmark?`<div class="landmark-fallback-note">\u{1F3DB} ${this._escapeHtml(dt(r.landmark))}</div>`:"",y=d.states.slice(0,6).map(M=>M.name).filter(Boolean),v=d.count>y.length?` +${d.count-y.length} more`:"",A=u.length>0||d.count>0||r.landmark?`
        <article class="dossier-card landmarks-map-card">
          <div class="card-header-row">
            <span class="card-eyebrow">${a==="explorer"?"PLACES TO EXPLORE ON MAP":"LANDMARKS & STATES ON MAP"}</span>
            <span class="family-pill is-gold" data-role="admin1-count-badge" ${d.count>0?"":"hidden"}>${this._escapeHtml(d.label)}</span>
          </div>
          ${b}
          <div class="admin1-states-preview" data-role="admin1-states-preview" ${y.length?"":"hidden"}>
            ${y.length?this._escapeHtml(`${y.join(" \xB7 ")}${v}`):""}
          </div>
        </article>
      `:"",w="";if(a==="explorer"){let M=dt(r.explorerFact||t?.didYouKnow||t?.funFact)||`Welcome to ${t.name}! Its capital city is ${Qi(t)}, and its skies, wildlife, and music are waiting to be explored!`,C=dt(r.flagStory||t?.flagStory)||`Every stripe, star, and color on ${t.name}'s flag celebrates its people, nature, and history!`;w=`
        <!-- Explorer: Compact 3-Card Visual Fun Stats (No dense area/density numbers!) -->
        <div class="explorer-fun-stats" role="list" aria-label="Fun country facts">
          <div class="explorer-stat-card is-gold" role="listitem">
            <span class="explorer-stat-emoji" aria-hidden="true">\u{1F3DB}</span>
            <span class="explorer-stat-label">Capital City</span>
            <span class="explorer-stat-val">${this._escapeHtml(Qi(t))}</span>
          </div>
          <div class="explorer-stat-card is-teal" role="listitem">
            <span class="explorer-stat-emoji" aria-hidden="true">\u{1F43E}</span>
            <span class="explorer-stat-label">Famous Animal</span>
            <span class="explorer-stat-val">${this._escapeHtml(wl(r.animal||t.nationalAnimal||tr(t),36))}</span>
          </div>
          <div class="explorer-stat-card is-coral" role="listitem">
            <span class="explorer-stat-emoji" aria-hidden="true">\u{1F372}</span>
            <span class="explorer-stat-label">Yummy Dish</span>
            <span class="explorer-stat-val">${this._escapeHtml(wl(r.dish||t.cuisine||`${t.name} Treats`,36))}</span>
          </div>
        </div>

        <!-- Explorer: Vibrant Illustrated "Did You Know?" & "Flag Story" Highlight Boxes -->
        <article class="dossier-card explorer-highlight-box is-funfact">
          <div class="card-header-row">
            <span class="card-eyebrow">\u{1F4A1} DID YOU KNOW?</span>
            <span class="tier-badge tier-explorer">Explorer Edition</span>
          </div>
          <p class="explorer-story-text">${this._escapeHtml(M)}</p>
        </article>

        <article class="dossier-card explorer-highlight-box is-flagstory">
          <div class="card-header-row">
            <span class="card-eyebrow">\u2691 FLAG STORY</span>
            <span class="explorer-mini-flag">${er(this.flagsMap,t.iso2,t.name)}</span>
          </div>
          <p class="explorer-story-text">${this._escapeHtml(C)}</p>
        </article>

        ${A}
      `}else if(a==="scholar"){let M=Array.isArray(t.languages)?t.languages.map(O=>typeof O=="string"?O:O?.name).filter(Boolean):[],C=t.officialLanguage||M[0]||i.language||"\u2014",T=t.indigenousLanguage||(Array.isArray(t.indigenousLanguages)?t.indigenousLanguages.join(", "):"")||(M.length>1?M.slice(1).join(", "):`${i.family} regional dialects`),x=Qa(t.lat,t.lon??t.lng,3),L=Qa(t.capitalLat??t.lat,t.capitalLon??t.lon??t.lng,3),k=ed(t.population,t.area),D=dt(r.unesco||t.unesco||t.scholar?.unesco)||"Listed sites under UNESCO World Heritage Convention";w=`
        <!-- Scholar: Analytical Cartographic & Linguistic Monograph -->
        <article class="dossier-card scholar-monograph-card">
          <div class="card-header-row">
            <span class="card-eyebrow">CARTOGRAPHIC &amp; LINGUISTIC MONOGRAPH</span>
            <span class="tier-badge tier-scholar">Scholar \xB7 ${this._escapeHtml(t.iso2||"\u2014")}/${this._escapeHtml(t.iso3||"\u2014")}</span>
          </div>
          <dl class="scholar-mono-grid">
            <div class="mono-cell">
              <dt>Population &amp; Density</dt>
              <dd>${this._escapeHtml(Al(t.population))} \xB7 <strong>${this._escapeHtml(k)}</strong></dd>
            </div>
            <div class="mono-cell">
              <dt>Land Area &amp; Biome</dt>
              <dd>${this._escapeHtml(ir(t.area))} \xB7 ${this._escapeHtml(tr(t))}</dd>
            </div>
            <div class="mono-cell">
              <dt>Centroid Coordinates</dt>
              <dd class="is-mono">${this._escapeHtml(x)}</dd>
            </div>
            <div class="mono-cell">
              <dt>Capital (${this._escapeHtml(Qi(t))})</dt>
              <dd class="is-mono">${this._escapeHtml(L)}</dd>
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
            <p>${this._escapeHtml(D)}</p>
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
              ${h.highlights.map(O=>`
                <div class="narrative-highlight-item">
                  <div class="highlight-label">${this._escapeHtml(O.label)}</div>
                  <p class="highlight-text">${this._escapeHtml(O.text)}</p>
                </div>
              `).join("")}
            </div>
          `:""}
        </article>

        ${A}
      `}else w=`
        <!-- Key Atlas Stats Grid -->
        <div class="atlas-stats-grid">
          <div class="atlas-stat-tile">
            <span class="stat-label">Capital</span>
            <span class="stat-value">${this._escapeHtml(Qi(t))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Population</span>
            <span class="stat-value">${this._escapeHtml(Al(t.population))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Area</span>
            <span class="stat-value">${this._escapeHtml(ir(t.area))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Currency</span>
            <span class="stat-value">${this._escapeHtml(ad(t.currency||t.currencies))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Biome</span>
            <span class="stat-value">${this._escapeHtml(tr(t))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Local Time</span>
            <span class="stat-value" data-role="stat-local-time">${s.shortStr} ${s.utcLabel}</span>
          </div>
        </div>

        ${A}

        <!-- Depth-Adapted Narrative Card -->
        <article class="dossier-card narrative-card">
          <div class="card-header-row">
            <span class="card-eyebrow">ATLAS FIELD NOTES</span>
            <span class="tier-badge tier-${this._escapeHtml(a)}">${this._escapeHtml(h.editionLabel)}</span>
          </div>
          <p class="narrative-lead">${this._escapeHtml(h.lead)}</p>
          ${h.highlights.length?`
            <div class="narrative-highlights">
              ${h.highlights.map(M=>`
                <div class="narrative-highlight-item">
                  <div class="highlight-label">${this._escapeHtml(M.label)}</div>
                  <p class="highlight-text">${this._escapeHtml(M.text)}</p>
                </div>
              `).join("")}
            </div>
          `:""}
        </article>
      `;e.innerHTML=`
      <!-- Spoken Greeting Card with Transparent Voice Provenance -->
      <article class="dossier-card greeting-card">
        <div class="card-header-row">
          <span class="card-eyebrow">SPOKEN GREETING \xB7 ${this._escapeHtml(i.language.toUpperCase())}</span>
          <span class="family-pill">${this._escapeHtml(i.family)}</span>
        </div>
        <div class="greeting-provenance-row">
          <span class="audio-provenance-pill ${c.hasRecording?"is-recorded":"is-studio"}" data-role="voice-provenance-badge">
            <span aria-hidden="true">${c.hasRecording?"\u{1F399}":"\u2726"}</span>
            <span>${this._escapeHtml(c.voiceSource)}</span>
            <span class="prov-sep">\xB7</span>
            <span>${this._escapeHtml(c.voiceLabel)}</span>
          </span>
        </div>
        <div class="greeting-native" data-role="greeting-karaoke">${l}</div>
        ${i.romanized?`<div class="greeting-romanized">${this._escapeHtml(i.romanized)}</div>`:""}
        <div class="greeting-english">\u201C${this._escapeHtml(i.english)}\u201D</div>

        <div class="speech-wave" data-role="speech-wave" aria-hidden="true">
          ${Array.from({length:14},(M,C)=>`<span style="--bar-i:${C}"></span>`).join("")}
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

      ${w}

      <!-- Bordering Neighbors -->
      <article class="dossier-card neighbors-card">
        <div class="card-header-row">
          <span class="card-eyebrow">HOP ACROSS BORDERS</span>
          <span class="card-count-badge">${_?"Island":`${g.length} border${g.length===1?"":"s"}`}</span>
        </div>
        ${f}
      </article>
    `,e.querySelector('[data-action="hear-language-card"]')?.addEventListener("click",()=>{this._triggerSpeech(!1)}),e.querySelector('[data-action="hear-language-slow"]')?.addEventListener("click",()=>{this._triggerSpeech(!0)}),e.querySelectorAll("[data-neighbor-iso2]").forEach(M=>{M.addEventListener("click",()=>{let C=M.dataset.neighborIso2;C&&this.onSelectNeighbor?.(C)})}),e.querySelectorAll("[data-landmark-index]").forEach(M=>{M.addEventListener("click",()=>{let C=Number(M.dataset.landmarkIndex),T=u[C];T&&(this.setActiveLandmark(C),this.onSelectLandmark?.(T,C))})})}_renderMusicPanel(e,t,i,s,a=null){if(!e)return;let r=this._depthTier,o=i.find(d=>d.id===this._selectedInstrumentId)||i[0],l=a||Tl(t,this.ethnoAudio),c=l?`
        <article class="dossier-card recording-card ${this._melodyPlaying?"is-playing":""}" data-role="recording-card">
          <div class="card-header-row">
            <span class="card-eyebrow" data-role="recording-eyebrow">${this._melodyPlaying?"NOW PLAYING \u2014 AUTHENTIC RECORDING":"AUTHENTIC RECORDING"}</span>
            <span class="audio-provenance-pill is-recorded">\u{1F3A7} ${this._escapeHtml(l.license)}</span>
          </div>
          <div class="recording-main">
            <div class="recording-info">
              <div class="recording-title">${this._escapeHtml(l.title)}</div>
              <div class="recording-credit">${this._escapeHtml(l.performer)} \xB7 ${this._escapeHtml(l.source)}</div>
              ${r==="scholar"&&l.notes?`<div class="recording-scholar-note">${this._escapeHtml(l.notes)}</div>`:""}
            </div>
            <button type="button" class="recording-play-btn ${this._melodyPlaying?"is-playing":""}" data-action="recording-play-melody" aria-label="${this._melodyPlaying?"Stop authentic recording":"Play authentic recording"}">
              <span class="transport-icon">${this._melodyPlaying?"\u23F9":"\u25B6"}</span>
              <span data-role="recording-btn-label">${this._melodyPlaying?"Stop":"Play"}</span>
            </button>
          </div>
        </article>
      `:`
        <article class="dossier-card recording-card is-synth ${this._melodyPlaying?"is-playing":""}" data-role="recording-card">
          <div class="card-header-row">
            <span class="card-eyebrow" data-role="recording-eyebrow">${this._melodyPlaying?"NOW PLAYING \u2014 STUDIO ENSEMBLE":"AUTHENTIC SCALE PERFORMANCE"}</span>
            <span class="audio-provenance-pill is-studio">\u{1F39B} Acoustic Model</span>
          </div>
          <div class="recording-main">
            <div class="recording-info">
              <div class="recording-title">${this._escapeHtml(s.name)}</div>
              <div class="recording-credit">${this._escapeHtml(o?.name||"Traditional Ensemble")} \xB7 ${this._escapeHtml(s.region)}</div>
            </div>
            <button type="button" class="recording-play-btn ${this._melodyPlaying?"is-playing":""}" data-action="recording-play-melody" aria-label="${this._melodyPlaying?"Stop music":"Play music"}">
              <span class="transport-icon">${this._melodyPlaying?"\u23F9":"\u25B6"}</span>
              <span data-role="recording-btn-label">${this._melodyPlaying?"Stop":"Play"}</span>
            </button>
          </div>
        </article>
      `,h=r==="explorer"?`<p class="music-desc is-explorer-mood">${this._escapeHtml(s.friendlyMood)}</p>`:r==="scholar"?`
          <p class="music-desc">${this._escapeHtml(s.description)}</p>
          <div class="scholar-music-note">
            <span class="scholar-note-tag">Modal Structure &amp; Exact Cents</span>
            <div class="scholar-cents-line">${this._escapeHtml(s.intervals||s.scholarNote)}</div>
            ${s.stepFormula?`<div class="scholar-steps-line">Step intervals: ${this._escapeHtml(s.stepFormula)}${s.rootHz?` \xB7 Reference tonic ${this._escapeHtml(s.rootHz)}`:""}</div>`:""}
            <div class="scholar-origin-line">${this._escapeHtml(s.scholarNote)}</div>
          </div>
        `:`
          <p class="music-desc">${this._escapeHtml(s.description)}</p>
        `;e.innerHTML=`
      ${c}

      <!-- Scale & Ethnomusicology Card -->
      <article class="dossier-card music-scale-card">
        <div class="card-header-row">
          <span class="card-eyebrow">${r==="explorer"?"MUSICAL SOUND":"ETHNOMUSICOLOGY"} \xB7 ${this._escapeHtml(s.region.toUpperCase())}</span>
          <span class="family-pill is-gold">${this._escapeHtml(s.name)}</span>
        </div>
        ${h}
      </article>

      <!-- Traditional Instruments Selector -->
      <article class="dossier-card instruments-card">
        <div class="card-header-row">
          <span class="card-eyebrow">${r==="explorer"?"COOL INSTRUMENTS":"TRADITIONAL INSTRUMENTS"}</span>
          <span class="card-hint-text">Tap to switch voice</span>
        </div>
        <div class="instrument-grid">
          ${i.map(d=>{let u=r==="explorer"?c_(d.family):d.family,p=r==="scholar"?l_(d):"";return`
              <button type="button" class="instrument-card ${d.id===o?.id?"is-selected":""}" data-instrument-id="${this._escapeHtml(d.id)}">
                <div class="instrument-card-top">
                  <span class="instrument-name">${this._escapeHtml(d.name)}</span>
                  <span class="instrument-family">${this._escapeHtml(u)}</span>
                </div>
                ${p?`<div class="instrument-hs-badge">Hornbostel\u2013Sachs: ${this._escapeHtml(p)}</div>`:""}
                <p class="instrument-desc">${this._escapeHtml(d.description)}</p>
                ${r==="scholar"&&d.scholarNote?`<p class="instrument-scholar">${this._escapeHtml(d.scholarNote)}</p>`:""}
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
            <span data-role="studio-melody-label">${this._melodyPlaying?l?"Stop Authentic Music":"Stop Traditional Melody":l?"Play Authentic Music":"Play Traditional Melody"}</span>
          </button>
        </div>

        <div class="scale-pads-header">
          <span>Tap pads or press keys <strong>1\u20138</strong></span>
          <span>${this._escapeHtml(s.name)}</span>
        </div>

        <div class="scale-pads-grid">
          ${s.notes.map((d,u)=>`
            <button type="button" class="scale-pad-btn" data-pad-index="${u}" aria-label="Play note ${u+1}: ${this._escapeHtml(d.label)}">
              <span class="pad-key">${u+1}</span>
              <span class="pad-note">${this._escapeHtml(d.label)}</span>
              <span class="pad-degree">${this._escapeHtml(r==="scholar"&&Number.isFinite(Number(d.cents))?`${d.cents}\xA2`:d.degree)}</span>
            </button>
          `).join("")}
        </div>
      </article>
    `,this._vizCanvas=e.querySelector(".audio-viz"),this._vizCtx=this._vizCanvas?this._vizCanvas.getContext("2d"):null,e.querySelectorAll(".instrument-card").forEach(d=>{d.addEventListener("click",()=>{let u=d.dataset.instrumentId;this._selectedInstrumentId=u,e.querySelectorAll(".instrument-card").forEach(_=>{_.classList.toggle("is-selected",_.dataset.instrumentId===u)});let p=i.find(_=>_.id===u),g=e.querySelector('[data-role="active-voice-label"]');g&&p&&(g.textContent=p.name);try{this.ethnoAudio?.setInstrument?.(u)}catch{}this._playPad(0)})}),e.querySelector('[data-action="studio-play-melody"]')?.addEventListener("click",()=>{this._toggleMelody()}),e.querySelector('[data-action="recording-play-melody"]')?.addEventListener("click",()=>{this._toggleMelody()}),e.querySelectorAll(".scale-pad-btn").forEach(d=>{let u=Number(d.dataset.padIndex||0);d.addEventListener("click",()=>{this._playPad(u,d)})}),this._activeTab==="music"&&this._startVisualizerLoop()}_renderWondersPanel(e,t,i){if(!e)return;let s=this._depthTier,a=__(t,s),r=s==="explorer"?a.filter(m=>m.label!=="UNESCO Heritage"&&m.label!=="Cultural Gift"):a,o=ed(t.population,t.area),l=Number(t.lat),c=Number(t.lon??t.lng),h=Qa(l,c,3),d=Qa(t.capitalLat??l,t.capitalLon??c,3),u=Ml(t,this._admin1Data),p=Array.isArray(t.languages)?t.languages.map(m=>typeof m=="string"?m:m?.name).filter(Boolean):[],g=t.officialLanguage||p[0]||i.language||"\u2014",_=t.indigenousLanguage||(Array.isArray(t.indigenousLanguages)?t.indigenousLanguages.join(", "):"")||(p.length>1?p.slice(1).join(", "):`${i.family} vernaculars`);e.innerHTML=`
      <div class="wonders-grid tier-${this._escapeHtml(s)}">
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

      ${s==="scholar"?`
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
            <div><dt>Time Zone</dt><dd>${this._escapeHtml(sd(td(t.utcOffset,c)))}</dd></div>
          </dl>
        </article>
      `:""}
    `}_bindHeaderEvents(e){this.rootEl&&(this.rootEl.querySelector('[data-action="close-dossier"]')?.addEventListener("click",()=>{this._closeInternal(!0)}),this.rootEl.querySelector('[data-action="toggle-expand"]')?.addEventListener("click",()=>{this._expanded=!this._expanded,this.rootEl.classList.toggle("is-expanded",this._expanded),document.body.classList.toggle("dossier-expanded",this._expanded);let t=this.rootEl.querySelector('[data-action="toggle-expand"]');t&&(t.textContent=this._expanded?"\u2304":"\u2303",t.setAttribute("aria-label",this._expanded?"Compact panel":"Expand panel")),this.onExpandedChange?.(this._expanded)}),this.rootEl.querySelector('[data-action="open-stamp"]')?.addEventListener("click",()=>{this.onStampClick?.(e)}),this.rootEl.querySelector('[data-action="hear-language"]')?.addEventListener("click",()=>{this._triggerSpeech(!1)}),this.rootEl.querySelector('[data-action="play-melody"]')?.addEventListener("click",()=>{this._toggleMelody()}),this.rootEl.querySelectorAll("[data-dossier-tab]").forEach(t=>{t.addEventListener("click",()=>{this.setActiveTab(t.dataset.dossierTab)})}))}_startClock(e){this._clockTimer&&clearInterval(this._clockTimer);let t=()=>{if(!this.rootEl||!this._open)return;let i=id(e),s=this.rootEl.querySelector('[data-role="live-clock"]');if(s){let r=s.querySelector(".clock-sky-icon"),o=s.querySelector(".clock-digits");r&&(r.textContent=i.isDay?"\u2600":"\u263E"),o&&(o.textContent=i.timeStr)}let a=this.rootEl.querySelector('[data-role="stat-local-time"]');a&&(a.textContent=`${i.shortStr} ${i.utcLabel}`)};this._clockTimer=setInterval(t,1e3)}_triggerSpeech(e=!1){if(!this._country)return;this._speechTimer&&(clearInterval(this._speechTimer),this._speechTimer=null),this._speechActive=!0;let t=this.rootEl?.querySelector('[data-action="hear-language"]'),i=this.rootEl?.querySelector('[data-role="speech-wave"]'),s=[...this.rootEl?.querySelectorAll(".karaoke-word")||[]];t?.classList.add("is-active"),i?.classList.add("is-speaking");let a=0,r=!1,o=d=>{if(!s.length)return;let u=Math.max(0,Math.min(s.length-1,Number(d)||0));s.forEach((p,g)=>p.classList.toggle("is-spoken",g===u))};o(0);let l=e?520:320;this._speechTimer=setInterval(()=>{r||(a++,a<s.length?o(a):this._finishSpeechUI())},l);let c=d=>{r=!0,o(d)},h=()=>this._finishSpeechUI();try{typeof this.speechEngine?.speakGreeting=="function"?this.speechEngine.speakGreeting(this._country,{slow:e,onWord:c,onEnd:h}):typeof this.speechEngine?.speak=="function"&&this.speechEngine.speak(this._country,{slow:e,rate:e?.65:.96,onWord:c,onEnd:h})}catch{}}_finishSpeechUI(){this._speechActive=!1,this._speechTimer&&(clearInterval(this._speechTimer),this._speechTimer=null),this.rootEl?.querySelector('[data-action="hear-language"]')?.classList.remove("is-active"),this.rootEl?.querySelector('[data-role="speech-wave"]')?.classList.remove("is-speaking"),this.rootEl?.querySelectorAll(".karaoke-word").forEach(e=>e.classList.remove("is-spoken"))}_toggleMelody(){if(!this._country)return;if(this._melodyPlaying){this._melodyPlaying=!1,this._melodyStopTimeout&&(clearTimeout(this._melodyStopTimeout),this._melodyStopTimeout=null);try{this.ethnoAudio?.stop?.(),this.ethnoAudio?.stopMelody?.()}catch{}this._syncMelodyButtons();return}this._melodyPlaying=!0,this._padEnergy=1,this._syncMelodyButtons();let e=Math.max(0,this._instruments.findIndex(t=>t.id===this._selectedInstrumentId));try{this.ethnoAudio?.playTraditionalMelody?.(this._country,{instrumentIndex:e,onNote:t=>{this._padEnergy=1,this._flashPad(t)},onEnd:()=>{this._melodyPlaying=!1,this._syncMelodyButtons()}})}catch{}this._melodyStopTimeout&&clearTimeout(this._melodyStopTimeout),this._melodyStopTimeout=setTimeout(()=>{!(typeof this.ethnoAudio?.getStatus=="function"?this.ethnoAudio.getStatus().isPlaying:!1)&&this._melodyPlaying&&(this._melodyPlaying=!1,this._syncMelodyButtons())},12e3)}_syncMelodyButtons(){if(!this.rootEl)return;let e=Tl(this._country,this.ethnoAudio),t=this.rootEl.querySelector('[data-action="play-melody"]'),i=this.rootEl.querySelector('[data-role="melody-btn-label"]'),s=this.rootEl.querySelector('[data-action="studio-play-melody"]'),a=this.rootEl.querySelector('[data-role="studio-melody-label"]'),r=s?.querySelector(".transport-icon"),o=this.rootEl.querySelector('[data-role="recording-card"]'),l=this.rootEl.querySelector('[data-role="recording-eyebrow"]'),c=this.rootEl.querySelector('[data-action="recording-play-melody"]'),h=this.rootEl.querySelector('[data-role="recording-btn-label"]'),d=c?.querySelector(".transport-icon");t?.classList.toggle("is-active",this._melodyPlaying),i&&(i.textContent=this._melodyPlaying?"Stop Music":"Play Music"),s?.classList.toggle("is-playing",this._melodyPlaying),a&&(a.textContent=this._melodyPlaying?e?"Stop Authentic Music":"Stop Traditional Melody":e?"Play Authentic Music":"Play Traditional Melody"),r&&(r.textContent=this._melodyPlaying?"\u23F9":"\u25B6"),o?.classList.toggle("is-playing",this._melodyPlaying),l&&(l.textContent=this._melodyPlaying?e?"NOW PLAYING \u2014 AUTHENTIC RECORDING":"NOW PLAYING \u2014 STUDIO ENSEMBLE":e?"AUTHENTIC RECORDING":"AUTHENTIC SCALE PERFORMANCE"),c?.classList.toggle("is-playing",this._melodyPlaying),h&&(h.textContent=this._melodyPlaying?"Stop":"Play"),d&&(d.textContent=this._melodyPlaying?"\u23F9":"\u25B6")}_flashPad(e,t=null){let i=t||this.rootEl?.querySelector(`.scale-pad-btn[data-pad-index="${e}"]`);i&&(i.classList.remove("is-pressed"),i.offsetWidth,i.classList.add("is-pressed"),setTimeout(()=>i.classList.remove("is-pressed"),260))}_playPad(e,t=null){if(!this._country)return;this._flashPad(e,t),this._padEnergy=1;let i=Math.max(0,this._instruments.findIndex(s=>s.id===this._selectedInstrumentId));try{typeof this.ethnoAudio?.playScalePad=="function"?this.ethnoAudio.playScalePad(this._country,e,i):typeof this.ethnoAudio?.playScaleNote=="function"?this.ethnoAudio.playScaleNote(this._country,e,this._selectedInstrumentId):typeof this.ethnoAudio?.playPadNote=="function"?this.ethnoAudio.playPadNote(this._country,e,this._selectedInstrumentId):typeof this.ethnoAudio?.playNote=="function"&&this.ethnoAudio.playNote(this._selectedInstrumentId||"harp",261.63*Math.pow(2,e/7))}catch{}}_handleKeyDown(e){if(!this._open)return;let t=e.target?.tagName;if(!(t==="INPUT"||t==="TEXTAREA"||e.target?.isContentEditable)){if(e.key==="Escape"){!document.querySelector(".atlas-lightbox-backdrop")&&!document.querySelector(".atlas-modal-backdrop")&&!document.body.classList.contains("spotlight-open")&&this._closeInternal(!0);return}if(e.key>="1"&&e.key<="8"&&!e.metaKey&&!e.ctrlKey&&!e.altKey){let i=parseInt(e.key,10)-1;this._playPad(i)}}}_startVisualizerLoop(){this._stopVisualizerLoop();let e=t=>{!this._open||this._activeTab!=="music"||(this._drawVisualizerFrame(t),this._vizRaf=requestAnimationFrame(e))};this._vizRaf=requestAnimationFrame(e)}_stopVisualizerLoop(){this._vizRaf&&(cancelAnimationFrame(this._vizRaf),this._vizRaf=null)}_drawVisualizerFrame(e){let t=this._vizCanvas,i=this._vizCtx;if(!t||!i)return;let s=t.width,a=t.height;i.clearRect(0,0,s,a),i.fillStyle="rgba(6, 13, 24, 0.72)",i.fillRect(0,0,s,a),i.strokeStyle="rgba(229, 184, 105, 0.1)",i.lineWidth=1,i.beginPath(),i.moveTo(0,a/2),i.lineTo(s,a/2),i.stroke();let r=!1,o=this._freqBuf;try{if(typeof this.ethnoAudio?.getAnalyserData=="function"){let g=this.ethnoAudio.getAnalyserData();if(g&&g.length){o=g;for(let _=0;_<Math.min(48,g.length);_++)if(g[_]>4){r=!0;break}}}else{let g=this.ethnoAudio?.getAnalyser?.()||this.ethnoAudio?.getAnalyserNode?.();if(g&&typeof g.getByteFrequencyData=="function"){this._freqBuf.length!==g.frequencyBinCount&&(this._freqBuf=new Uint8Array(g.frequencyBinCount)),g.getByteFrequencyData(this._freqBuf),o=this._freqBuf;for(let _=0;_<Math.min(32,o.length);_++)if(o[_]>4){r=!0;break}}}}catch{}this._padEnergy=Math.max(0,this._padEnergy*.94);let l=this._melodyPlaying?Math.max(.72,this._padEnergy):this._padEnergy,c=28,h=4,d=(s-h*(c+1))/c,u=e*.004,p=i.createLinearGradient(0,0,s,0);p.addColorStop(0,"#e5b869"),p.addColorStop(.55,"#64dfdf"),p.addColorStop(1,"#38d9c0"),i.fillStyle=p;for(let g=0;g<c;g++){let _;if(r){let y=Math.min(o.length-1,Math.floor(g/c*Math.min(48,o.length)));_=o[y]/255}else if(l>.03){let y=.5+.5*Math.sin(u*2.2+g*.55)*Math.cos(u*1.1-g*.25),v=Math.sin(g/(c-1)*Math.PI);_=Math.min(1,(.14+y*.78*v)*l)}else _=.07+.05*Math.sin(u*.7+g*.42);let m=Math.max(4,_*(a-14)),f=h+g*(d+h),b=(a-m)/2;i.beginPath(),i.roundRect?i.roundRect(f,b,d,m,3):i.rect(f,b,d,m),i.fill()}}_escapeHtml(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}};var El=[{id:"satellite",label:"Satellite",icon:"\u{1F30D}",description:"Physically lit NASA Blue & Black Marble Earth with clouds and relief.",legend:[]},{id:"political",label:"Political",icon:"\u{1F5FA}",description:"Sovereign nations shaded in harmonious cartographic palettes.",legend:[{color:"#efb04a",label:"Africa"},{color:"#eb6c59",label:"Asia"},{color:"#6ca2ff",label:"Europe"},{color:"#43c89f",label:"North America"},{color:"#ee77a8",label:"South America"},{color:"#46cae8",label:"Oceania"}]},{id:"biomes",label:"Biomes",icon:"\u{1F33F}",description:"Earth\u2019s major ecological zones from tropical rainforests to polar tundra.",legend:[{color:"#1b9967",label:"Tropical Forest"},{color:"#e0a951",label:"Desert & Arid"},{color:"#c4b049",label:"Savanna & Steppe"},{color:"#58b368",label:"Temperate"},{color:"#2b7a78",label:"Boreal Taiga"},{color:"#7db7d6",label:"Alpine & Polar"},{color:"#38d9c0",label:"Island & Coastal"}]},{id:"languages",label:"Languages",icon:"\u{1F4AC}",description:"Primary linguistic macro-families spoken across sovereign nations.",legend:[{color:"#6ca2ff",label:"Indo-European"},{color:"#eb6c59",label:"Sino-Tibetan & Asian"},{color:"#efb04a",label:"Afroasiatic"},{color:"#43c89f",label:"Niger-Congo"},{color:"#46cae8",label:"Austronesian"},{color:"#c684f5",label:"Turkic, Uralic & Other"}]},{id:"music",label:"Music",icon:"\u{1F3B5}",description:"Global ethnomusicological regions, modal scales, and instrument traditions.",legend:[{color:"#f29e4c",label:"South Asian Raga"},{color:"#e76f51",label:"Middle East Maqam"},{color:"#e9c46a",label:"East Asian Pentatonic"},{color:"#2a9d8f",label:"Gamelan & Oceanic"},{color:"#f4a261",label:"African Polyrhythm"},{color:"#6ca2ff",label:"European & Celtic"},{color:"#d972a6",label:"Americas & Andean"}]},{id:"timezones",label:"Time Zones",icon:"\u{1F552}",description:"Meridian time belts relative to Coordinated Universal Time (UTC).",legend:[{color:"#5b8def",label:"Americas (UTC\u221210 to \u22123)"},{color:"#38d9c0",label:"Atlantic / Europe / Africa (UTC\u22121 to +3)"},{color:"#e5b869",label:"West & Central Asia (UTC+4 to +7)"},{color:"#f06d5b",label:"East Asia & Pacific (UTC+8 to +13)"}]}],rd={day:{icon:"\u2600",label:"Day",title:"Sun Mode: Daylight"},daylight:{icon:"\u2600",label:"Day",title:"Sun Mode: Daylight"},live:{icon:"\u25D0",label:"Live",title:"Sun Mode: Live Terminator"},terminator:{icon:"\u25D0",label:"Live",title:"Sun Mode: Live Terminator"},realtime:{icon:"\u25D0",label:"Live",title:"Sun Mode: Live Terminator"},night:{icon:"\u2726",label:"Night",title:"Sun Mode: Night Lights"}};function rt(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ki(n){return String(n??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}var od={burma:["MM"],holland:["NL"],swaziland:["SZ"],persia:["IR"],siam:["TH"],ceylon:["LK"],zaire:["CD"],cote:["CI"],"cote d'ivoire":["CI"],"cote divoire":["CI"],ivory:["CI"],"ivory coast":["CI"],turkiye:["TR"],turkey:["TR"],uk:["GB"],"u.k.":["GB"],britain:["GB"],"great britain":["GB"],england:["GB"],scotland:["GB"],wales:["GB"],"northern ireland":["GB"],usa:["US"],"u.s.a.":["US"],"u.s.":["US"],america:["US"],"united states":["US"],uae:["AE"],dubai:["AE"],"abu dhabi":["AE"],emirates:["AE"],"czech republic":["CZ"],czechia:["CZ"],"cape verde":["CV"],"cabo verde":["CV"],"east timor":["TL"],"timor leste":["TL"],"timor-leste":["TL"],macedonia:["MK"],"north macedonia":["MK"],congo:["CD","CG"],"dr congo":["CD"],drc:["CD"],korea:["KR","KP"],"south korea":["KR"],"north korea":["KP"],vatican:["VA"],"holy see":["VA"],nippon:["JP"],nihon:["JP"],deutschland:["DE"],espana:["ES"],brasil:["BR"],hellas:["GR"],bharat:["IN"],hindustan:["IN"],misr:["EG"],zhongguo:["CN"],rossiya:["RU"],suomi:["FI"],sverige:["SE"],norge:["NO"],danmark:["DK"],schweiz:["CH"],osterreich:["AT"],polska:["PL"],formosa:["TW"],abyssinia:["ET"],rhodesia:["ZW"],eswatini:["SZ"],myanmar:["MM"]};function y_(n){let e=String(n||"").toLowerCase();return e.includes("natural")||e.includes("mountain")||e.includes("peak")||e.includes("park")||e.includes("reef")||e.includes("fall")||e.includes("desert")?"\u{1F3D4}":e.includes("sacred")||e.includes("temple")||e.includes("shrine")||e.includes("mosque")||e.includes("church")?"\u{1F54C}":e.includes("ancient")||e.includes("ruin")||e.includes("archaeo")||e.includes("pyramid")?"\u{1F3FA}":e.includes("modern")||e.includes("bridge")||e.includes("tower")||e.includes("engineer")?"\u{1F309}":e.includes("palace")||e.includes("castle")||e.includes("fort")?"\u{1F3F0}":"\u{1F3DB}"}function v_(n,e){let t=Number(n),i=Number(e);return!Number.isFinite(t)||!Number.isFinite(i)?"":`${Math.abs(t).toFixed(2)}\xB0${t>=0?"N":"S"}, ${Math.abs(i).toFixed(2)}\xB0${i>=0?"E":"W"}`}function b_(n){let e=[],t=new Set,i=(o,l=-1)=>{let c=String(o||"").trim();if(!c)return;let h=ki(c);!h||t.has(h)||(t.add(h),e.push({label:c,norm:h,landmarkIndex:l}))};Array.isArray(n?.landmarks)&&n.landmarks.forEach((o,l)=>{o&&typeof o=="object"?(i(o.name,l),o.altName&&i(o.altName,l)):typeof o=="string"&&i(o,l)});let s=n?.wonder?.landmark||n?.wonders?.landmark;if(typeof s=="string"&&s.trim()){i(s,-1);for(let o of s.split(/[&,;/]/))o.trim().length>=3&&i(o.trim(),-1)}let a=n?.media?.photoTitle;typeof a=="string"&&a.trim()&&i(a,-1);let r=n?.wonder?.unesco;return typeof r=="string"&&r.trim()&&i(r,-1),e}function Cl(n,e){let t=String(e||"").toUpperCase(),i=n?.[t]||n?.[t.toLowerCase()],s=typeof i=="string"?i:i?.svg||i?.dataUrl||"";return s.trim().startsWith("<svg")?s:s.startsWith("data:image/")?`<img src="${s}" alt="" class="flag-img-inner" />`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="2" fill="#172c4a"/><text x="15" y="13.5" text-anchor="middle" font-size="8" font-weight="700" fill="#e5b869">${rt(t||"\u2022")}</text></svg>`}function x_(n){if(!n)return El;let e=new Map(El.map(i=>[i.id,i])),t=Array.isArray(n)?n:Object.entries(n).map(([i,s])=>({id:i,...s}));return t.length?t.map(i=>{let s=String(i.id||i.key||"satellite").toLowerCase(),a=e.get(s)||{},o=(Array.isArray(i.legend)?i.legend:a.legend||[]).map(l=>({color:l.color||l.hex||"#e5b869",label:l.label||l.name||""})).filter(l=>l.label);return{id:s,label:i.label||i.name||a.label||s,icon:i.icon||a.icon||"\u25C8",description:i.description||a.description||"",legend:o}}):El}function ld(n){return(Array.isArray(n?.music?.instruments)?n.music.instruments:Array.isArray(n?.instruments)?n.instruments:[]).map(t=>typeof t=="string"?t:t?.name||t?.id||"").filter(Boolean)}function Rl(n){return n?Array.isArray(n.capital)?n.capital[0]||"":String(n.capital||""):""}function S_(n){if(!n)return"";if(n.greeting?.languageName)return n.greeting.languageName;if(n.greeting?.language)return n.greeting.language;if(Array.isArray(n.languages)){let e=n.languages[0];return typeof e=="string"?e:e?.name||""}return String(n.language||"")}var sr=class{constructor(e,{countries:t=[],flagsMap:i={},lensConfigs:s=null,onSelectCountry:a=null,onSetLens:r=null,onSetDepth:o=null,onCycleSunMode:l=null,onToggleFog:c=null,onToggleRadioSpin:h=null,onOpenPassport:d=null,onOpenQuests:u=null,onToggleTour:p=null,onToggleMute:g=null,onZoomIn:_=null,onZoomOut:m=null,onResetView:f=null}={}){this.rootEl=e,this.countries=Array.isArray(t)?t:Object.values(t||{}),this.flagsMap=i||{},this.lensConfigs=x_(s),this.callbacks={onSelectCountry:a,onSetLens:r,onSetDepth:o,onCycleSunMode:l,onToggleFog:c,onToggleRadioSpin:h,onOpenPassport:d,onOpenQuests:u,onToggleTour:p,onToggleMute:g,onZoomIn:_,onZoomOut:m,onResetView:f},this._state={depth:"navigator",lens:"satellite",sunMode:"live",fog:!1,radio:!1,radioCountry:null,tour:!1,muted:!1,visitedCount:0,totalCount:this.countries.length||197,rankName:"Armchair Traveler"},this._searchMatches=[],this._searchActiveIdx=-1,this._lensesOpen=!1,this._toolsOpen=!1,this._spotlightState=null,this._aliasesByIso2=new Map;for(let[b,y]of Object.entries(od)){let v=Array.isArray(y)?y:[y];for(let A of v){let w=String(A).toUpperCase();this._aliasesByIso2.has(w)||this._aliasesByIso2.set(w,[]),this._aliasesByIso2.get(w).push(b)}}this._searchIndex=this.countries.map(b=>{let y=String(b.iso2||"").toUpperCase(),v=Rl(b),A=S_(b),w=ld(b),M=b.nativeName||b.endonym||"",C=b.romanizedEndonym||"",T=this._aliasesByIso2.get(y)||[],x=b_(b);return{country:b,iso2:y,name:String(b.name||""),nameNorm:ki(b.name||""),officialNorm:ki(b.officialName||""),endonym:M,endonymNorm:ki(M),romEndonymNorm:ki(C),capital:v,capitalNorm:ki(v),lang:A,langNorm:ki(A),instruments:w,instrumentsNorm:ki(w.join(" ")),aliases:T,landmarks:x}}),this._render(),this._bindEvents(),this.setDepthUI(this._state.depth),this.setLensUI(this._state.lens),this.setSunModeUI(this._state.sunMode),this.updatePassportBadge(0,this._state.totalCount,this._state.rankName)}_render(){this.rootEl&&(this.rootEl.innerHTML=`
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
            placeholder="Search nation, capital, landmark, instrument\u2026"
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
                  <button type="button" class="lens-option-btn" data-lens-id="${rt(e.id)}">
                    <span class="lens-opt-icon" aria-hidden="true">${rt(e.icon)}</span>
                    <span class="lens-opt-body">
                      <span class="lens-opt-name">${rt(e.label)}</span>
                      <span class="lens-opt-desc">${rt(e.description)}</span>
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
    `)}_bindEvents(){if(!this.rootEl)return;let e=this.rootEl.querySelector("#atlas-search"),t=this.rootEl.querySelector('[data-action="clear-search"]');e?.addEventListener("input",()=>{let i=e.value;t&&(t.hidden=!i),this._updateSearch(i)}),e?.addEventListener("focus",()=>{e.value.trim()&&this._updateSearch(e.value)}),e?.addEventListener("keydown",i=>{if(i.key==="ArrowDown")i.preventDefault(),this._searchMatches.length&&(this._searchActiveIdx=(this._searchActiveIdx+1)%this._searchMatches.length,this._highlightSearchItem());else if(i.key==="ArrowUp")i.preventDefault(),this._searchMatches.length&&(this._searchActiveIdx=(this._searchActiveIdx-1+this._searchMatches.length)%this._searchMatches.length,this._highlightSearchItem());else if(i.key==="Enter"){if(this._searchMatches.length){i.preventDefault();let s=this._searchMatches[Math.max(0,this._searchActiveIdx)];s&&this._pickSearchCountry(s.country,s.matchedLandmarkIndex)}}else i.key==="Escape"&&(this._hideSearchResults(),e.blur())}),t?.addEventListener("click",()=>{e&&(e.value="",e.focus()),t.hidden=!0,this._hideSearchResults()}),this.rootEl.querySelectorAll("[data-depth]").forEach(i=>{i.addEventListener("click",()=>{let s=i.dataset.depth;this.setDepthUI(s),this.callbacks.onSetDepth?.(s)})}),this.rootEl.querySelector('[data-action="toggle-lenses"]')?.addEventListener("click",i=>{i.stopPropagation(),this._setLensesOpen(!this._lensesOpen),this._lensesOpen&&this._setToolsOpen(!1)}),this.rootEl.querySelectorAll("[data-lens-id]").forEach(i=>{i.addEventListener("click",()=>{let s=i.dataset.lensId;this.setLensUI(s),this._setLensesOpen(!1),this.callbacks.onSetLens?.(s)})}),this.rootEl.querySelector('[data-action="toggle-tools"]')?.addEventListener("click",i=>{i.stopPropagation(),this._setToolsOpen(!this._toolsOpen),this._toolsOpen&&this._setLensesOpen(!1)}),this.rootEl.querySelectorAll('[data-action="cycle-sun"]').forEach(i=>{i.addEventListener("click",()=>this.callbacks.onCycleSunMode?.())}),this.rootEl.querySelectorAll('[data-action="toggle-fog"]').forEach(i=>{i.addEventListener("click",()=>this.callbacks.onToggleFog?.())}),this.rootEl.querySelectorAll('[data-action="toggle-radio"]').forEach(i=>{i.addEventListener("click",()=>this.callbacks.onToggleRadioSpin?.())}),this.rootEl.querySelectorAll('[data-action="toggle-tour"]').forEach(i=>{i.addEventListener("click",()=>this.callbacks.onToggleTour?.())}),this.rootEl.querySelectorAll('[data-action="toggle-mute"]').forEach(i=>{i.addEventListener("click",()=>this.callbacks.onToggleMute?.())}),this.rootEl.querySelector('[data-action="open-passport"]')?.addEventListener("click",()=>{this._closeAllPopovers(),this.callbacks.onOpenPassport?.()}),this.rootEl.querySelector('[data-action="open-quests"]')?.addEventListener("click",()=>{this._closeAllPopovers(),this.callbacks.onOpenQuests?.()}),this.rootEl.querySelector('[data-action="radio-open-dossier"]')?.addEventListener("click",()=>{this._state.radioCountry?.iso2&&this.callbacks.onSelectCountry?.(this._state.radioCountry.iso2)}),this.rootEl.querySelector('[data-action="zoom-in"]')?.addEventListener("click",()=>this.callbacks.onZoomIn?.()),this.rootEl.querySelector('[data-action="zoom-out"]')?.addEventListener("click",()=>this.callbacks.onZoomOut?.()),this.rootEl.querySelector('[data-action="reset-view"]')?.addEventListener("click",()=>this.callbacks.onResetView?.()),document.addEventListener("pointerdown",i=>{if(!this.rootEl)return;let s=i.target;s.closest?.(".atlas-search-wrap")||this._hideSearchResults(),s.closest?.(".atlas-popover-anchor")||this._closeAllPopovers()}),window.addEventListener("keydown",i=>{if(i.key==="/"&&!i.metaKey&&!i.ctrlKey&&!i.altKey){let s=i.target?.tagName;s!=="INPUT"&&s!=="TEXTAREA"&&!i.target?.isContentEditable&&(i.preventDefault(),e?.focus())}else i.key==="Escape"&&(this._closeAllPopovers(),this._hideSearchResults())})}_setLensesOpen(e){this._lensesOpen=!!e;let t=this.rootEl?.querySelector('[data-role="lens-popover"]'),i=this.rootEl?.querySelector('[data-action="toggle-lenses"]');t&&(t.hidden=!this._lensesOpen),i&&(i.setAttribute("aria-expanded",this._lensesOpen?"true":"false"),i.classList.toggle("is-open",this._lensesOpen))}_setToolsOpen(e){this._toolsOpen=!!e;let t=this.rootEl?.querySelector('[data-role="tools-popover"]'),i=this.rootEl?.querySelector('[data-action="toggle-tools"]');t&&(t.hidden=!this._toolsOpen),i&&(i.setAttribute("aria-expanded",this._toolsOpen?"true":"false"),i.classList.toggle("is-open",this._toolsOpen))}_closeAllPopovers(){this._setLensesOpen(!1),this._setToolsOpen(!1)}_updateSearch(e){let t=this.rootEl?.querySelector('[data-role="search-results"]');if(!t)return;let i=ki(e);if(!i){this._hideSearchResults();return}let s=new Set(od[i]||[]),a=[];for(let r of this._searchIndex){let o=0,l="",c=-1,h=null;for(let u of r.landmarks){if(u.norm===i||u.norm.startsWith(i)){h={...u,exact:!0};break}!h&&u.norm.includes(i)&&(h={...u,exact:!1})}let d="";s.has(r.iso2)?d=e.trim():i.length>=3&&r.aliases.length&&(d=r.aliases.find(u=>u.startsWith(i)||i.length>=4&&u.includes(i))||""),r.iso2.toLowerCase()===i?o=125:s.has(r.iso2)?(o=112,r.nameNorm.includes(i)||(l=`Also known as: ${e.trim()}`)):r.nameNorm.startsWith(i)?o=104:r.endonymNorm&&r.endonymNorm.includes(i)?o=96:r.romEndonymNorm&&r.romEndonymNorm.includes(i)?o=94:d?(o=92,l=`Alias: ${d.replace(/\b\w/g,u=>u.toUpperCase())}`):h&&h.exact?(o=90,l=`Landmark: ${h.label}`,c=h.landmarkIndex):r.capitalNorm.startsWith(i)?(o=86,l=`Capital: ${r.capital}`):r.nameNorm.includes(i)?o=80:h?(o=76,l=`Landmark: ${h.label}`,c=h.landmarkIndex):r.capitalNorm.includes(i)?(o=66,l=`Capital: ${r.capital}`):r.instrumentsNorm.includes(i)?(o=62,l=`Instrument: ${r.instruments.slice(0,2).join(", ")}`):r.langNorm.includes(i)?(o=55,l=`Language: ${r.lang}`):r.officialNorm.includes(i)&&(o=48),o>0&&a.push({...r,score:o,matchTag:l,matchedLandmarkIndex:c})}if(a.sort((r,o)=>o.score-r.score||r.name.localeCompare(o.name)),this._searchMatches=a.slice(0,8),this._searchActiveIdx=this._searchMatches.length?0:-1,!this._searchMatches.length){t.innerHTML=`<div class="search-empty">No countries, landmarks, or instruments matched \u201C${rt(e)}\u201D</div>`,t.hidden=!1;return}t.innerHTML=this._searchMatches.map((r,o)=>{let l=[r.matchTag||r.capital,!r.matchTag&&r.instruments.length?r.instruments[0]:""].filter(Boolean);return`
        <button type="button" class="search-result-item ${o===0?"is-focused":""}" role="option" data-search-idx="${o}">
          <span class="search-result-flag">${Cl(this.flagsMap,r.iso2)}</span>
          <span class="search-result-text">
            <span class="search-result-name">
              ${rt(r.name)}
              ${r.endonym&&r.endonym!==r.name?`<span class="search-result-endonym">${rt(r.endonym)}</span>`:""}
            </span>
            <span class="search-result-sub">${rt(l.join(" \xB7 ")||r.country.continent||"")}</span>
          </span>
        </button>
      `}).join(""),t.querySelectorAll(".search-result-item").forEach(r=>{r.addEventListener("click",()=>{let o=Number(r.dataset.searchIdx||0),l=this._searchMatches[o];l&&this._pickSearchCountry(l.country,l.matchedLandmarkIndex)})}),t.hidden=!1}_highlightSearchItem(){this.rootEl?.querySelectorAll(".search-result-item")?.forEach((t,i)=>{t.classList.toggle("is-focused",i===this._searchActiveIdx)})}_pickSearchCountry(e,t=-1){let i=this.rootEl?.querySelector("#atlas-search"),s=this.rootEl?.querySelector('[data-action="clear-search"]');i&&(i.value="",i.blur()),s&&(s.hidden=!0),this._hideSearchResults(),e?.iso2&&this.callbacks.onSelectCountry?.(e.iso2,{landmarkIndex:Number.isFinite(t)?t:-1})}_hideSearchResults(){let e=this.rootEl?.querySelector('[data-role="search-results"]');e&&(e.hidden=!0),this._searchMatches=[],this._searchActiveIdx=-1}setDepthUI(e){if(e&&(this._state.depth=e,this.rootEl?.querySelectorAll("[data-depth]").forEach(t=>{let i=t.dataset.depth===e;t.classList.toggle("is-active",i),t.setAttribute("aria-pressed",i?"true":"false")}),this._spotlightState)){let{landmark:t,country:i,opts:s}=this._spotlightState;this.showLandmarkSpotlight(t,i,s)}}setLensUI(e){let t=String(e||"satellite").toLowerCase();this._state.lens=t;let i=this.lensConfigs.find(l=>l.id===t)||this.lensConfigs[0],s=this.rootEl?.querySelector('[data-role="lens-btn-icon"]'),a=this.rootEl?.querySelector('[data-role="lens-btn-label"]'),r=this.rootEl?.querySelector('[data-action="toggle-lenses"]');s&&i&&(s.textContent=i.icon),a&&i&&(a.textContent=t==="satellite"?"Lenses":i.label),r?.classList.toggle("is-active",t!=="satellite"),this.rootEl?.querySelectorAll("[data-lens-id]").forEach(l=>{l.classList.toggle("is-active",l.dataset.lensId===t)});let o=this.rootEl?.querySelector('[data-role="lens-legend"]');if(o){if(!i||t==="satellite"||!i.legend?.length){o.hidden=!0,o.innerHTML="";return}o.innerHTML=`
      <div class="legend-header">
        <span class="legend-icon" aria-hidden="true">${rt(i.icon)}</span>
        <div>
          <div class="legend-title">${rt(i.label)} Lens</div>
          ${i.description?`<div class="legend-desc">${rt(i.description)}</div>`:""}
        </div>
      </div>
      <div class="legend-swatches">
        ${i.legend.map(l=>`
          <span class="legend-swatch">
            <i class="legend-dot" style="background:${rt(l.color)}"></i>
            <span>${rt(l.label)}</span>
          </span>
        `).join("")}
      </div>
    `,o.hidden=!1}}setSunModeUI(e){let t=String(e||"live").toLowerCase(),i=rd[t]||rd.live;this._state.sunMode=t;let s=this.rootEl?.querySelector('[data-role="sun-icon"]'),a=this.rootEl?.querySelector('[data-role="sun-label"]'),r=this.rootEl?.querySelector('[data-role="sun-icon-m"]'),o=this.rootEl?.querySelector('[data-role="sun-label-m"]');s&&(s.textContent=i.icon),a&&(a.textContent=i.label),r&&(r.textContent=i.icon),o&&(o.textContent=i.label),this.rootEl?.querySelectorAll('[data-action="cycle-sun"]').forEach(l=>{l.title=i.title,l.classList.toggle("is-active",t==="night")})}setFogUI(e){let t=!!e;this._state.fog=t,this.rootEl?.querySelectorAll('[data-action="toggle-fog"]').forEach(s=>{s.classList.toggle("is-active",t),s.setAttribute("aria-pressed",t?"true":"false")});let i=this.rootEl?.querySelector('[data-role="fog-state-m"]');i&&(i.textContent=t?"On":"Off",i.classList.toggle("is-on",t))}setRadioUI(e,t=null){let i=!!e;this._state.radio=i,this._state.radioCountry=t||null,this.rootEl?.querySelectorAll('[data-action="toggle-radio"]').forEach(c=>{c.classList.toggle("is-active",i),c.setAttribute("aria-pressed",i?"true":"false")});let s=this.rootEl?.querySelector('[data-role="radio-state-m"]');s&&(s.textContent=i?"On":"Off",s.classList.toggle("is-on",i));let a=this.rootEl?.querySelector('[data-role="radio-reticle"]'),r=this.rootEl?.querySelector('[data-role="radio-tuner"]'),o=this.rootEl?.querySelector('[data-role="radio-station"]'),l=this.rootEl?.querySelector('[data-action="radio-open-dossier"]');if(a&&(a.hidden=!i),r&&(r.hidden=!i),i&&o)if(t){let c=ld(t).slice(0,2).join(" & "),h=t.music?.scaleName||t.music?.region||"",d=c||h||Rl(t);o.textContent=`\u{1F3B5} Tuning: ${t.name}${d?` \u2014 ${d}`:""}`,l&&(l.hidden=!1)}else o.textContent="Spin the Earth to tune live regional music\u2026",l&&(l.hidden=!0)}setTourUI(e){let t=!!e;this._state.tour=t,this.rootEl?.querySelectorAll('[data-action="toggle-tour"]').forEach(s=>{s.classList.toggle("is-active",t),s.setAttribute("aria-pressed",t?"true":"false")});let i=this.rootEl?.querySelector('[data-role="tour-state-m"]');i&&(i.textContent=t?"Active":"Off",i.classList.toggle("is-on",t))}setMuteUI(e){let t=!!e;this._state.muted=t;let i=t?"\u{1F507}":"\u{1F50A}",s=this.rootEl?.querySelector('[data-role="mute-icon"]'),a=this.rootEl?.querySelector('[data-role="mute-icon-m"]'),r=this.rootEl?.querySelector('[data-role="mute-label-m"]');s&&(s.textContent=i),a&&(a.textContent=i),r&&(r.textContent=t?"Sound Muted":"Sound On"),this.rootEl?.querySelectorAll('[data-action="toggle-mute"]').forEach(o=>{o.classList.toggle("is-muted",t),o.setAttribute("aria-pressed",t?"true":"false")})}updatePassportBadge(e,t,i){this._state.visitedCount=Number(e||0),this._state.totalCount=Number(t||this._state.totalCount||197),i&&(this._state.rankName=i);let s=this.rootEl?.querySelector('[data-role="passport-badge"]');s&&(s.textContent=`${this._state.visitedCount}/${this._state.totalCount}`);let a=this.rootEl?.querySelector('[data-role="rank-pill"]');a&&this._state.rankName&&(a.textContent=this._state.rankName)}updateHover(e,t,i){let s=this.rootEl?.querySelector('[data-role="hover-tooltip"]');if(!s)return;let a=typeof window<"u"&&window.matchMedia?.("(pointer: coarse) and (hover: none)").matches;if(!e||a||!Number.isFinite(Number(t))||!Number.isFinite(Number(i))){s.hidden=!0;return}let r=e.nativeName||e.endonym||"",o=Rl(e);s.innerHTML=`
      <span class="tooltip-flag">${Cl(this.flagsMap,e.iso2)}</span>
      <span class="tooltip-body">
        <span class="tooltip-name">${rt(e.name)}</span>
        ${r&&r!==e.name?`<span class="tooltip-endonym">${rt(r)}</span>`:""}
        ${o?`<span class="tooltip-capital">\u2605 ${rt(o)}</span>`:""}
      </span>
    `,s.hidden=!1;let l=window.innerWidth,c=window.innerHeight,h=s.offsetWidth||190,d=s.offsetHeight||56,u=Math.max(12,Math.min(l-h-12,t+16)),p=Math.max(72,Math.min(c-d-12,i-d/2));s.style.transform=`translate3d(${Math.round(u)}px, ${Math.round(p)}px, 0)`}showToast(e,t="",i="\u2726"){let s=this.rootEl?.querySelector('[data-role="toast-stack"]');if(!s||!e)return;for(;s.children.length>=1;)s.firstElementChild?.remove();let a=document.createElement("div");a.className="atlas-toast",a.innerHTML=`
      <span class="atlas-toast-icon" aria-hidden="true">${rt(i)}</span>
      <div class="atlas-toast-body">
        <div class="atlas-toast-title">${rt(e)}</div>
        ${t?`<div class="atlas-toast-sub">${rt(t)}</div>`:""}
      </div>
    `,s.appendChild(a),setTimeout(()=>{a.classList.add("is-leaving"),setTimeout(()=>a.remove(),320)},4200)}showLandmarkSpotlight(e,t,i={}){let s=this.rootEl?.querySelector('[data-role="landmark-spotlight"]');if(!s||!e)return;let{index:a=0,total:r=1,onPrev:o=null,onNext:l=null,onClose:c=null}=i||{};this._spotlightState={landmark:e,country:t,opts:i};let h=this._state.depth||"navigator",d=e.kind||e.category||e.type||"landmark",u=e.icon||y_(d),p=String(d).replace(/[_-]+/g," ").replace(/\b\w/g,y=>y.toUpperCase()),g=v_(e.lat,e.lon??e.lng),_=e.tagline||"",m=e.detail||e.description||e.summary||"",f=h==="explorer"?e.explorerFact||_||m||`An unforgettable wonder in ${t?.name||"this nation"}!`:h==="scholar"?e.scholarNote||(_&&m?`${_}. ${m}`:m||_)||`Notable geographic and cultural site in ${t?.name||"this nation"}.`:m||_||`Iconic landmark located in ${t?.name||"this nation"}.`,b=[e.state||e.region||e.city||"",e.era||e.year||"",e.elevation||e.height||"",g].filter(Boolean);s.dataset.tier=h,s.innerHTML=`
      <div class="spotlight-header">
        <div class="spotlight-badges">
          <span class="spotlight-cat-pill">
            <span aria-hidden="true">${rt(u)}</span>
            <span>${rt(p)}</span>
          </span>
          ${e.unesco?'<span class="spotlight-unesco-pill">\u2605 UNESCO</span>':""}
        </div>
        <button type="button" class="spotlight-close-btn" data-action="close-spotlight" aria-label="Close landmark spotlight" title="Close">\xD7</button>
      </div>

      <div class="spotlight-title-row">
        ${t?.iso2?`<span class="spotlight-flag">${Cl(this.flagsMap,t.iso2)}</span>`:""}
        <div class="spotlight-titles">
          <h3 class="spotlight-title">${rt(e.name||"Landmark")}</h3>
          <div class="spotlight-country">${rt(t?.name||"")}${e.region?` \xB7 ${rt(e.region)}`:""}</div>
        </div>
      </div>

      <p class="spotlight-desc">${rt(f)}</p>

      ${b.length?`
        <div class="spotlight-meta-row">
          ${b.map(y=>`<span class="spotlight-meta-chip">${rt(y)}</span>`).join("")}
        </div>
      `:""}

      ${r>1?`
        <div class="spotlight-nav-row">
          <button type="button" class="spotlight-nav-btn" data-action="spotlight-prev" aria-label="Previous landmark">\u2039 Prev</button>
          <span class="spotlight-counter">${a+1} / ${r}</span>
          <button type="button" class="spotlight-nav-btn" data-action="spotlight-next" aria-label="Next landmark">Next \u203A</button>
        </div>
      `:""}
    `,s.querySelector('[data-action="close-spotlight"]')?.addEventListener("click",()=>{this.hideLandmarkSpotlight(!0)}),s.querySelector('[data-action="spotlight-prev"]')?.addEventListener("click",()=>{o?.()}),s.querySelector('[data-action="spotlight-next"]')?.addEventListener("click",()=>{l?.()}),s.hidden=!1,document.body.classList.add("spotlight-open")}hideLandmarkSpotlight(e=!1){let t=this.rootEl?.querySelector('[data-role="landmark-spotlight"]'),i=this._spotlightState;this._spotlightState=null,t&&(t.hidden=!0,t.innerHTML=""),document.body.classList.remove("spotlight-open"),e&&i?.opts?.onClose&&i.opts.onClose()}isLandmarkSpotlightOpen(){return!!this._spotlightState}};var cd="living-world-atlas-save-v1",rr=["Africa","Asia","Europe","North America","South America","Oceania"],Us={Africa:{color:"#efb04a",softBg:"rgba(239, 176, 74, 0.14)",ink:"#f3b756",shape:"diamond",short:"Africa"},Asia:{color:"#eb6c59",softBg:"rgba(235, 108, 89, 0.14)",ink:"#f07967",shape:"scalloped",short:"Asia"},Europe:{color:"#6ca2ff",softBg:"rgba(108, 162, 255, 0.14)",ink:"#7fb0ff",shape:"postmark",short:"Europe"},"North America":{color:"#43c89f",softBg:"rgba(67, 200, 159, 0.14)",ink:"#54d4ad",shape:"hexagonal",short:"N. America"},"South America":{color:"#ee77a8",softBg:"rgba(238, 119, 168, 0.14)",ink:"#f38ab5",shape:"sunburst",short:"S. America"},Oceania:{color:"#46cae8",softBg:"rgba(70, 202, 232, 0.14)",ink:"#62d7f2",shape:"wave",short:"Oceania"}},ar=[{level:1,min:0,nextThreshold:3,name:"Armchair Traveler",motto:"The atlas lies open before you"},{level:2,min:3,nextThreshold:10,name:"Horizon Wayfarer",motto:"Following trade winds across distant seas"},{level:3,min:10,nextThreshold:25,name:"World Cartographer",motto:"Charting borders, rivers, and capitals"},{level:4,min:25,nextThreshold:55,name:"Ethnomusicologist",motto:"Fluent in the scales and rhythms of Earth"},{level:5,min:55,nextThreshold:110,name:"Cultural Envoy",motto:"Ambassador of living heritage and wonder"},{level:6,min:110,nextThreshold:null,name:"Grand Atlas Laureate",motto:"Master chronicler of our living planet"}],M_=["JP","IN","EG","GR","BR","PE","MA","TR","CN","KR","ID","KE","ML","GH","ZA","IE","NO","CH","ES","IT","FR","MX","US","AU","NZ","VN","TH","MN","ET","IS","CU","AR","CO","PT","JO","IR","GE","FJ","NG","SE","RU","PH","JM","PK","BO","TZ","UA","HU","CZ","GB","NP","KH","LK","CA","CL","EC","SN","MG","NA","OM"],T_=[{id:"pt-it",start:"PT",end:"IT",title:"Mediterranean Crossing",subtitle:"Atlantic cliffs of Portugal to the Roman hills of Italy"},{id:"pt-pl",start:"PT",end:"PL",title:"Atlantic to Central Europe",subtitle:"Cross Western and Central Europe from Iberia to the Vistula"},{id:"de-gr",start:"DE",end:"GR",title:"Danube to the Aegean",subtitle:"Journey from Central Europe down to the Greek seas"},{id:"pt-ro",start:"PT",end:"RO",title:"Iberia to the Black Sea",subtitle:"Epic six-border crossing from Atlantic Lisbon to the Carpathians"},{id:"ma-eg",start:"MA",end:"EG",title:"Maghreb to the Nile",subtitle:"Follow the sunlit North African coast overland"},{id:"sn-gh",start:"SN",end:"GH",title:"West African Gold Road",subtitle:"Journey from the Atlantic cape to the Gulf of Guinea"},{id:"ke-za",start:"KE",end:"ZA",title:"Great Rift to Table Mountain",subtitle:"Travel south across eastern savannas to the Cape"},{id:"et-za",start:"ET",end:"ZA",title:"Highlands to Southern Cape",subtitle:"Follow the African Rift southward across four borders"},{id:"tr-in",start:"TR",end:"IN",title:"Caravan to the Ganges",subtitle:"Cross Anatolia, Persia, and the Indus by land"},{id:"in-kh",start:"IN",end:"KH",title:"Monsoon Temple Trail",subtitle:"Traverse great Asian river valleys toward Angkor"},{id:"jo-in",start:"JO",end:"IN",title:"Petra to the Ganges",subtitle:"Follow ancient spice caravans from the Levant to South Asia"},{id:"om-in",start:"OM",end:"IN",title:"Frankincense & Indus Overland",subtitle:"Five-border desert-to-monsoon trek from Arabia to India"},{id:"ar-ec",start:"AR",end:"EC",title:"Spine of the Andes",subtitle:"Follow high Andean passes northward to the Equator"},{id:"uy-ec",start:"UY",end:"EC",title:"Rio de la Plata to the Equator",subtitle:"Cross South America from Uruguay through Amazonia to the Andes"},{id:"ca-hn",start:"CA",end:"HN",title:"Northern Border to Maya Coast",subtitle:"Span North America southward into Central America"},{id:"mx-pa",start:"MX",end:"PA",title:"Mesoamerican Isthmus",subtitle:"Thread the volcanic bridge linking two great oceans"}],w_=[{id:"oud-maqam",title:"Trail of the Oud & Maqam",regionTag:"Maghreb, Levant & Anatolia",description:"Trace the pear-shaped oud lute and expressive maqam scales from the Atlas Mountains to the Bosphorus.",stops:["MA","EG","JO","TR"]},{id:"silk-road-strings",title:"Silk Road & Pentatonic Strings",regionTag:"East & Inner Asia",description:"Journey across silk-stringed zithers, bamboo flutes, and horsehead fiddles of the eastern steppe.",stops:["CN","JP","KR","MN"]},{id:"rhythms-of-africa",title:"Rhythms of Africa",regionTag:"Sub-Saharan Africa",description:"Discover 21-string kora harps, talking drums, Rift Valley lyres, and soaring vocal polyphony.",stops:["ML","GH","KE","ZA"]},{id:"andean-tango",title:"Andean Peaks & Tango",regionTag:"South America",description:"Move from emerald valleys to breathy Andean zampona panpipes and Rio de la Plata bandoneon salons.",stops:["CO","PE","BO","AR"]},{id:"celtic-nordic-alpine",title:"Celtic, Nordic & Alpine Echoes",regionTag:"Northern & Mountain Europe",description:"Hear Atlantic harps, highland drones, resonant Hardanger fiddles, and echoing alpine horns.",stops:["IE","GB","NO","CH"]},{id:"islands-spice-coral",title:"Islands of Spice & Coral",regionTag:"Maritime Asia & Oceania",description:"Sail across shimmering bronze gamelans, island strings, and Pacific voyaging chants.",stops:["ID","PH","FJ","NZ"]}],A_=[{iso2:"JP",wonder:"Mount Fuji, lantern-lit shrines & serene koto pentatonics across an island archipelago."},{iso2:"IN",wonder:"Marble symmetry of the Taj Mahal, Himalayan peaks & cascading sitar ragas."},{iso2:"EG",wonder:"Ancient pyramids of Giza rising beside the timeless green ribbon of the Nile."},{iso2:"GR",wonder:"Sun-bleached Aegean islands, marble sanctuaries & sparkling bouzouki melodies."},{iso2:"NO",wonder:"Glacial emerald fjords, dancing northern lights & resonant Hardanger fiddles."},{iso2:"BR",wonder:"Emerald Amazon rainforests, Rio granite peaks & buoyant samba polyrhythms."},{iso2:"PE",wonder:"Cloud-ringed Inca terraces at Machu Picchu & breathy high-altitude panpipes."},{iso2:"US",wonder:"Layered canyons of the Southwest & a vibrant crossroads of blues, jazz, and folk."},{iso2:"AU",wonder:"Coral reef horizons, ochre desert monoliths & deep resonant didgeridoo drones."},{iso2:"KE",wonder:"Golden acacia savannas of the Great Rift Valley & jubilant East African rhythms."}],E_=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"],Ll=new Set(["explorer","navigator","scholar"]),An=9e3,hd={south_asian_raga:"South Asian Raga",middle_east_maqam:"Middle Eastern & Maghreb Maqam",east_asian_pentatonic:"East Asian Pentatonic",southeast_asian_gamelan:"Southeast Asian Gamelan",west_african_polyrhythm:"West African Polyrhythm",east_south_african:"East & Southern African Harmony",celtic_western_europe:"Celtic & Western European Folk",mediterranean_iberian:"Mediterranean & Iberian Modal",nordic_alpine:"Nordic & Alpine Folk",slavic_balkan:"Slavic & Balkan Aksak",andean_south_america:"Andean & South American Folk",latin_caribbean:"Latin & Caribbean Rhythm",north_american_roots:"North American Roots & Folk",oceanic_polynesian:"Oceanic & Polynesian Tradition"};function C_(n){let e=String(n??"").trim();return e?hd[e]?hd[e]:/^[a-z0-9_-]+$/.test(e)?e.replace(/[_-]+/g," ").replace(/\b\w/g,t=>t.toUpperCase()):e:""}function Fs(n,e){let t=String(n??"").trim();if(!t)return t;let i=[];typeof e=="string"?i.push(e):e&&typeof e=="object"&&i.push(e.name,e.officialName,e.endonym,e.nativeName,e.romanizedEndonym,Array.isArray(e.capital)?e.capital[0]:e.capital);for(let s of i){let a=String(s||"").trim();if(!a||a.length<3)continue;let r=a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");t=t.replace(new RegExp(`\\b${r}(?:ese|ian|ish|an|ic|i)?\\b`,"gi"),o=>o.toLowerCase()===a.toLowerCase()?"this nation":"Native")}return t}function Pe(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function en(n,e){let t=String(n??"").trim();return t.length<=e?t:t.slice(0,Math.max(1,e-1)).trimEnd()+"\u2026"}function R_(n){let e=2166136261,t=String(n||"XX");for(let i=0;i<t.length;i++)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return e>>>0}function L_(n){let t=R_(n)%1001/1e3*10-5;return Math.abs(t)<.8&&(t=t<0?-1.4:1.4),Math.round(t*10)/10}function I_(n){let e=n?new Date(n):new Date;return Number.isNaN(e.getTime())?"DEC 2026":`${E_[e.getUTCMonth()]} ${e.getUTCFullYear()}`}function P_(n,e,t,i){let a=c=>c*Math.PI/180,r=a(t-n),o=a(i-e),l=Math.sin(r/2)**2+Math.cos(a(n))*Math.cos(a(t))*Math.sin(o/2)**2;return 2*6371*Math.atan2(Math.sqrt(l),Math.sqrt(1-l))}function k_(n,e,t,i){let s=p=>p*Math.PI/180,a=p=>p*180/Math.PI,r=s(n),o=s(t),l=s(i-e),c=Math.sin(l)*Math.cos(o),h=Math.cos(r)*Math.sin(o)-Math.sin(r)*Math.cos(o)*Math.cos(l),d=(a(Math.atan2(c,h))+360)%360;return[{name:"North",arrow:"\u2191"},{name:"Northeast",arrow:"\u2197"},{name:"East",arrow:"\u2192"},{name:"Southeast",arrow:"\u2198"},{name:"South",arrow:"\u2193"},{name:"Southwest",arrow:"\u2199"},{name:"West",arrow:"\u2190"},{name:"Northwest",arrow:"\u2196"}][Math.round(d/45)%8]}function Tt(n){return n?typeof n=="string"?n.trim().toUpperCase():String(n.iso2||n.cca2||n.code||n.id||"").trim().toUpperCase():""}function ud(n){return!n||typeof n=="string"?"":String(n.iso3||n.cca3||Tt(n)||"").trim().toUpperCase()}function $e(n){return n?typeof n.name=="string"?n.name:n.name&&typeof n.name.common=="string"?n.name.common:Tt(n)||"Unknown":"Unknown"}function pd(n){if(!n)return"";let e=n.nativeName||n.endonym||n.native||"";return typeof e=="string"?e.trim():""}function Ds(n){return n?Array.isArray(n.capital)?String(n.capital[0]||"").trim():String(n.capital||"").trim():""}function Ni(n){if(!n)return"Europe";let e=String(n.continent||"").trim();for(let s of rr)if(s.toLowerCase()===e.toLowerCase())return s;let t=String(n.region||e||"").toLowerCase(),i=String(n.subregion||"").toLowerCase();return t.includes("africa")?"Africa":t.includes("asia")?"Asia":t.includes("europe")?"Europe":t.includes("oceania")||t.includes("australia")||t.includes("pacific")?"Oceania":t.includes("south america")||i.includes("south america")?"South America":t.includes("north america")||i.includes("north")||i.includes("central america")||i.includes("caribbean")?"North America":t.includes("america")?Number(n.lat??n.latlng?.[0]??0)<12.5?"South America":"North America":"Europe"}function Il(n){if(!n)return{lat:0,lon:0};let e=Number(n.lat??n.latitude??n.latlng?.[0]??0),t=Number(n.lon??n.lng??n.longitude??n.latlng?.[1]??0);return{lat:Number.isFinite(e)?e:0,lon:Number.isFinite(t)?t:0}}function N_(n){let e=typeof n=="string"?n.toLowerCase():`${n?.family||""} ${n?.category||""} ${n?.id||""} ${n?.name||""}`.toLowerCase();return/(bowed|fiddle|violin|viola|cello|erhu|nyckelharpa|hardanger|morin|sarangi|kemenche|rebab|gusle)/.test(e)?"Bowed Strings":/(free.?reed|accordion|bandoneon|concertina|harmonium|sheng|khaen)/.test(e)?"Free-Reed Winds":/(flute|reed|pipe|horn|whistle|bagpipe|wind|duduk|shakuhachi|ney|dizi|didgeridoo|panpipe|zampona|quena|aerophone)/.test(e)?"Woodwinds":/(metallophone|gamelan|marimba|xylophone|balafon|mbira|kalimba|steelpan|gong|bell|idiophone|lamellophone)/.test(e)?"Tuned Percussion":/(drum|tabla|taiko|djembe|darbuka|bodhran|cajon|dhol|membranophone|percussion)/.test(e)?"Hand Drums":/(plucked|lute|zither|harp|lyre|guitar|sitar|oud|koto|kora|banjo|balalaika|bouzouki|charango|ukulele|pipa|guzheng|chordophone|string)/.test(e)?"Plucked Strings":"Traditional Ensemble"}function D_(n){let e=Array.isArray(n?.instruments)&&n.instruments.length?n.instruments:Array.isArray(n?.music?.instruments)?n.music.instruments:[],t=e.length?N_(e[0]):"Traditional Ensemble",i=n?.musicRegionLabel||n?.music?.regionLabel||n?.musicRegion||n?.music?.region||n?.music?.tradition||"",a=`${C_(i)||"Regional Folk Tradition"} \xB7 ${t}`;return Fs(a,n)}function U_(n){let e=n?.greeting;if(!e){let r=Array.isArray(n?.languages)?n.languages[0]:n?.language||"",o=typeof r=="string"?r:r?.name||"";return o?`Spoken language: ${o}`:"Listen to the regional voice"}if(typeof e=="string")return Fs(`"${e}"`,n);let t=String(e.native||e.script||e.text||"").trim(),i=String(e.romanized||e.romanization||e.pronunciation||"").trim();if(i){let r=[n?.name,n?.officialName,n?.endonym,n?.romanizedEndonym].filter(c=>typeof c=="string"&&c.trim().length>=3).map(c=>c.trim().toLowerCase()),o=c=>{let h=c.toLowerCase();return r.some(d=>h.includes(d))},l=i.split(new RegExp("(?<=[!?\\.])\\s+")).filter(Boolean);if(l.length>1&&l.some(o)){let c=[];for(let h of l)if(!o(h))c.push(h);else{let d=h.split(/\s+(?:till|to|of|in|de|von|wa|i|fī|ke|no)\s+/i)[0].trim();d&&!o(d)&&d.length>=3&&d.length<=24&&c.length<2&&c.push(d.endsWith("!")?d:`${d}!`);break}i=c.length?c.slice(0,2).join(" "):l[0]}else l.length>1&&i.length>36&&(i=l[0]);o(i)&&(i=i.split(/\s+(?:till|to|of|in|de|von|wa|i|fī|ke|no)\s+/i)[0].trim())}let s=[];t&&s.push(t),i&&i.toLowerCase()!==t.toLowerCase()&&s.push(`"${en(i,36)}"`);let a=s.join(" \xB7 ")||"Listen to the native greeting";return Fs(a,n)}function F_(n){let e=Ni(n),t="",i=n?.wonder?.animal||n?.nationalAnimal||n?.animal||n?.wonders?.animal||n?.wonders?.wildlife;if(typeof i=="string")t=i;else if(Array.isArray(n?.wildlife)&&n.wildlife.length){let c=n.wildlife[0];t=typeof c=="string"?c:c?.name||""}else if(Array.isArray(n?.animals)&&n.animals.length){let c=n.animals[0];t=typeof c=="string"?c:c?.name||""}let s="",a=n?.wonder?.dish||n?.nationalDish||n?.dish||n?.wonders?.dish||n?.wonders?.cuisine;if(typeof a=="string")s=a;else if(Array.isArray(n?.cuisine)&&n.cuisine.length){let c=n.cuisine[0];s=typeof c=="string"?c:c?.name||""}else if(typeof n?.cuisine=="string")s=n.cuisine;else if(Array.isArray(n?.foods)&&n.foods.length){let c=n.foods[0];s=typeof c=="string"?c:c?.name||""}let r=t?en(t.split(/[,&(]/)[0].trim(),32):"",o=s?en(s.split(/[,&(]/)[0].trim(),34):"",l=[e];return r&&l.push(Fs(r,n)),o&&l.push(Fs(o,n)),l.join(" \xB7 ")}function B_(n,e,t,i,s){let a=s*8,r="";for(let o=0;o<=a;o++){let l=o/a*Math.PI*2,c=t+Math.abs(Math.sin(l*s/2))*i,h=n+Math.cos(l)*c,d=e+Math.sin(l)*c;r+=(o===0?"M":"L")+h.toFixed(2)+" "+d.toFixed(2)+" "}return r+"Z"}function O_(n,e,t,i,s){let a=s*10,r="";for(let o=0;o<=a;o++){let l=o/a*Math.PI*2,c=t+Math.sin(l*s)*i,h=n+Math.cos(l)*c,d=e+Math.sin(l)*c;r+=(o===0?"M":"L")+h.toFixed(2)+" "+d.toFixed(2)+" "}return r+"Z"}function z_(n,e,t,i,s){let a="";for(let r=0;r<s;r++){let o=r/s*Math.PI*2,l=r%2===0?7.5:4.2,c=n+Math.cos(o)*(t+1.5),h=e+Math.sin(o)*(i+1.5),d=n+Math.cos(o)*(t+1.5+l),u=e+Math.sin(o)*(i+1.5+l*.78);a+=`<line x1="${c.toFixed(1)}" y1="${h.toFixed(1)}" x2="${d.toFixed(1)}" y2="${u.toFixed(1)}" stroke-width="${r%2===0?1.5:1}"/>`}return a}function H_(n,e,t,i,s){let a="";for(let r=0;r<s;r++){let o=r/s*Math.PI*2,l=n+Math.cos(o)*t,c=e+Math.sin(o)*t,h=n+Math.cos(o)*i,d=e+Math.sin(o)*i;a+=`<line x1="${l.toFixed(1)}" y1="${c.toFixed(1)}" x2="${h.toFixed(1)}" y2="${d.toFixed(1)}" stroke-width="0.9" stroke-opacity="0.55"/>`}return a}function dd(n,e={}){let t=Tt(n),i=ud(n)||t||"WLD",s=Ni(n),a=Us[s]||Us.Europe,r=a.ink,o=L_(t),l=$e(n),c=en(l.toUpperCase(),19),h=pd(n),d=h&&h.toLowerCase()!==l.toLowerCase()?en(h,18):"",u=en((Ds(n)||s).toUpperCase(),18),p=I_(e?.firstVisitedAt),g=Number(e?.visits||1),_=c.length>15?8.2:c.length>12?9.1:10.2,m=u.length>14?6.8:7.5,f="";a.shape==="scalloped"?f=`
      <path d="${B_(92,64,51,5.2,18)}" fill="${a.softBg}" stroke="${r}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="92" cy="64" r="46.5" fill="none" stroke="${r}" stroke-width="1.2" stroke-opacity="0.82"/>
      <circle cx="92" cy="64" r="42.5" fill="none" stroke="${r}" stroke-width="0.85" stroke-dasharray="2.5 2.5" stroke-opacity="0.65"/>
      <line x1="56" y1="45" x2="128" y2="45" stroke="${r}" stroke-width="0.85" stroke-opacity="0.55"/>
      <line x1="56" y1="83" x2="128" y2="83" stroke="${r}" stroke-width="0.85" stroke-opacity="0.55"/>
      <circle cx="49" cy="64" r="1.8" fill="${r}" fill-opacity="0.75"/>
      <circle cx="135" cy="64" r="1.8" fill="${r}" fill-opacity="0.75"/>
    `:a.shape==="postmark"?f=`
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
      <circle cx="92" cy="64" r="53" fill="${a.softBg}" stroke="${r}" stroke-width="2.1"/>
      <circle cx="92" cy="64" r="46" fill="none" stroke="${r}" stroke-width="1.2" stroke-opacity="0.85"/>
      <g stroke="${r}">${H_(92,64,46.5,51.8,36)}</g>
      <line x1="49" y1="47" x2="135" y2="47" stroke="${r}" stroke-width="0.9" stroke-opacity="0.6"/>
      <line x1="49" y1="81" x2="135" y2="81" stroke="${r}" stroke-width="0.9" stroke-opacity="0.6"/>
      <text x="48" y="67" fill="${r}" font-size="8" text-anchor="middle" opacity="0.8">\u2605</text>
      <text x="136" y="67" fill="${r}" font-size="8" text-anchor="middle" opacity="0.8">\u2605</text>
    `:a.shape==="diamond"?f=`
      <polygon points="92,7 171,64 92,121 13,64" fill="${a.softBg}" stroke="${r}" stroke-width="2.2" stroke-linejoin="miter"/>
      <polygon points="92,14 161,64 92,114 23,64" fill="none" stroke="${r}" stroke-width="1.1" stroke-opacity="0.85"/>
      <polygon points="92,19 154,64 92,109 30,64" fill="none" stroke="${r}" stroke-width="0.8" stroke-dasharray="3 2.5" stroke-opacity="0.62"/>
      <path d="M 85 18 L 92 12 L 99 18 M 85 110 L 92 116 L 99 110" fill="none" stroke="${r}" stroke-width="1.3"/>
      <line x1="44" y1="47" x2="140" y2="47" stroke="${r}" stroke-width="0.85" stroke-opacity="0.52"/>
      <line x1="44" y1="81" x2="140" y2="81" stroke="${r}" stroke-width="0.85" stroke-opacity="0.52"/>
    `:a.shape==="hexagonal"?f=`
      <polygon points="44,12 140,12 173,64 140,116 44,116 11,64" fill="${a.softBg}" stroke="${r}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="48,18 136,18 165,64 136,110 48,110 19,64" fill="none" stroke="${r}" stroke-width="1.15" stroke-opacity="0.84"/>
      <polygon points="51,22 133,22 160,64 133,106 51,106 24,64" fill="none" stroke="${r}" stroke-width="0.75" stroke-dasharray="4 3" stroke-opacity="0.55"/>
      <line x1="34" y1="45" x2="150" y2="45" stroke="${r}" stroke-width="0.95" stroke-opacity="0.6"/>
      <line x1="34" y1="83" x2="150" y2="83" stroke="${r}" stroke-width="0.95" stroke-opacity="0.6"/>
      <circle cx="31" cy="64" r="2.2" fill="${r}" fill-opacity="0.75"/>
      <circle cx="153" cy="64" r="2.2" fill="${r}" fill-opacity="0.75"/>
    `:a.shape==="sunburst"?f=`
      <g stroke="${r}" stroke-opacity="0.78">${z_(92,64,67,43,30)}</g>
      <ellipse cx="92" cy="64" rx="67" ry="43" fill="${a.softBg}" stroke="${r}" stroke-width="2.1"/>
      <ellipse cx="92" cy="64" rx="61" ry="37.5" fill="none" stroke="${r}" stroke-width="1.15" stroke-opacity="0.82"/>
      <ellipse cx="92" cy="64" rx="56.5" ry="33.5" fill="none" stroke="${r}" stroke-width="0.8" stroke-dasharray="2.5 2.5" stroke-opacity="0.58"/>
      <line x1="42" y1="47" x2="142" y2="47" stroke="${r}" stroke-width="0.85" stroke-opacity="0.55"/>
      <line x1="42" y1="81" x2="142" y2="81" stroke="${r}" stroke-width="0.85" stroke-opacity="0.55"/>
    `:f=`
      <path d="${O_(92,64,52,3.6,16)}" fill="${a.softBg}" stroke="${r}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="92" cy="64" r="45.5" fill="none" stroke="${r}" stroke-width="1.2" stroke-opacity="0.84"/>
      <circle cx="92" cy="64" r="41.5" fill="none" stroke="${r}" stroke-width="0.8" stroke-dasharray="3 2.5" stroke-opacity="0.6"/>
      <path d="M 55 46 Q 64 42 73 46 T 92 46 T 111 46 T 129 46" fill="none" stroke="${r}" stroke-width="1" stroke-opacity="0.65"/>
      <path d="M 55 82 Q 64 78 73 82 T 92 82 T 111 82 T 129 82" fill="none" stroke="${r}" stroke-width="1" stroke-opacity="0.65"/>
    `;let b=a.shape==="diamond",y=b?"35.5":"34",v=b?"6.4":"7.2",A=b?"43":"42.5",w=b?en(u,14):u,M=b?"6.2":m,C=b?"88.5":"91.5",T=b&&d?en(d,13):d,x=b?T?"7.0":"6.4":d?"8.2":"7.2",L=b?"96.5":"100.5",k=b?"5.6":g>1?"6.4":"6.2",D=b?"0.8":g>1?"1":"1.2";return`
    <svg class="pq-stamp-svg" viewBox="0 0 184 128" role="img" aria-label="Passport stamp for ${Pe(l)}">
      <g transform="rotate(${o} 92 64)" opacity="0.94">
        ${f}
        <text x="92" y="${y}" fill="${r}" font-family="'Georgia', 'Times New Roman', serif" font-size="${v}" font-weight="700" letter-spacing="1.5" text-anchor="middle" opacity="0.88">${Pe(p)}</text>
        <text x="92" y="${A}" fill="${r}" font-family="system-ui, -apple-system, sans-serif" font-size="${M}" font-weight="600" letter-spacing="1.0" text-anchor="middle" opacity="0.82">${Pe(w)}</text>
        <text x="92" y="64" fill="${r}" font-family="'Georgia', 'Times New Roman', serif" font-size="22" font-weight="800" letter-spacing="3.2" text-anchor="middle">${Pe(i)}</text>
        <text x="92" y="76.5" fill="${r}" font-family="system-ui, -apple-system, sans-serif" font-size="${_}" font-weight="700" letter-spacing="1.1" text-anchor="middle">${Pe(c)}</text>
        ${T?`<text x="92" y="${C}" fill="${r}" font-family="system-ui, -apple-system, sans-serif" font-size="${x}" font-weight="600" text-anchor="middle" opacity="0.88">${Pe(T)}</text>`:`<text x="92" y="${C}" fill="${r}" font-family="'Georgia', serif" font-size="${x}" font-weight="600" letter-spacing="1.2" text-anchor="middle" opacity="0.76">${Pe(a.short.toUpperCase())}</text>`}
        ${g>1?`<text x="92" y="${L}" fill="${r}" font-family="system-ui, sans-serif" font-size="${k}" font-weight="700" letter-spacing="${D}" text-anchor="middle" opacity="0.72">\u2605 ${g} VISITS</text>`:`<text x="92" y="${L}" fill="${r}" font-family="system-ui, sans-serif" font-size="${k}" font-weight="600" letter-spacing="${D}" text-anchor="middle" opacity="0.65">ATLAS ENTRY</text>`}
      </g>
    </svg>
  `}function V_(){if(typeof document>"u"||document.getElementById("lwa-passport-quests-style"))return;let n=document.createElement("style");n.id="lwa-passport-quests-style",n.textContent=`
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
  `,document.head.appendChild(n)}var or=class{constructor({modalRootEl:e,bannerRootEl:t,countries:i=[],flagsMap:s={},globeEngine:a=null,ethnoAudio:r=null,speechEngine:o=null,onSelectCountry:l=null,onPassportChange:c=null,onToast:h=null}={}){V_(),this.modalRootEl=e||null,this.bannerRootEl=t||null,this.countries=Array.isArray(i)?i:[],this.flagsMap=s||{},this.globeEngine=a,this.ethnoAudio=r,this.speechEngine=o,this.onSelectCountry=typeof l=="function"?l:null,this.onPassportChange=typeof c=="function"?c:null,this.onToast=typeof h=="function"?h:null,this.byIso2=new Map,this.byIso3=new Map,this.continentTotals={};for(let d of rr)this.continentTotals[d]=0;for(let d of this.countries){let u=Tt(d),p=ud(d);u&&this.byIso2.set(u,d),p&&this.byIso3.set(p,d);let g=Ni(d);this.continentTotals[g]!=null&&(this.continentTotals[g]+=1)}this.borderGraph=this._buildBorderGraph(),this.verifiedBorderRoutes=this._verifyBorderHopRoutes(),this.verifiedTrails=this._verifyTrails(),this.tourStops=this._buildTourStops(),this.state=this._loadState(),this.activeModal=null,this.passportFilter="ALL",this.resetConfirmArmed=!1,this.activeQuest=null,this.lastMysteryIso2=null,this.tourState={active:!1,paused:!1,index:0,timerId:null,startedAt:0,remainingMs:An},this._onModalClick=this._handleModalClick.bind(this),this._onBannerClick=this._handleBannerClick.bind(this),this._onKeyDown=this._handleKeyDown.bind(this),this.modalRootEl&&this.modalRootEl.addEventListener("click",this._onModalClick),this.bannerRootEl&&this.bannerRootEl.addEventListener("click",this._onBannerClick),typeof window<"u"&&window.addEventListener("keydown",this._onKeyDown);try{this.globeEngine?.updateVisitedSet?.(this.getVisitedSet())}catch{}}_defaultState(){return{visited:{},completedQuests:[],mysteryStreak:0,bestMysteryStreak:0,depthTier:"navigator"}}_loadState(){let e=this._defaultState();try{if(typeof localStorage>"u")return e;let t=localStorage.getItem(cd);if(!t)return e;let i=JSON.parse(t);if(!i||typeof i!="object")return e;let s={};if(i.visited&&typeof i.visited=="object")for(let[o,l]of Object.entries(i.visited)){let c=String(o).toUpperCase();l&&typeof l=="object"&&(s[c]={firstVisitedAt:typeof l.firstVisitedAt=="string"?l.firstVisitedAt:new Date().toISOString(),visits:Math.max(1,Number(l.visits)||1)})}let a=Array.isArray(i.completedQuests)?[...new Set(i.completedQuests.map(String))]:[],r=Ll.has(i.depthTier)?i.depthTier:"navigator";return{visited:s,completedQuests:a,mysteryStreak:Math.max(0,Number(i.mysteryStreak)||0),bestMysteryStreak:Math.max(0,Number(i.bestMysteryStreak)||0),depthTier:r}}catch{return e}}_saveState(){try{if(typeof localStorage>"u")return;localStorage.setItem(cd,JSON.stringify(this.state))}catch{}}_notifyPassportChange(){let e=this.getVisitedSet(),t=this.getRank(),i=this.getContinentalProgress();try{this.globeEngine?.updateVisitedSet?.(e)}catch{}try{this.onPassportChange?.({visitedSet:e,rank:t,continentalProgress:i})}catch{}}getVisitedSet(){return new Set(Object.keys(this.state.visited))}getRank(){let e=Object.keys(this.state.visited).length,t=this.countries.length||197,i=this.state.completedQuests.length,s=e+i,a=ar[0];for(let r of ar)s>=r.min&&(a=r);return{name:a.name,level:a.level,nextThreshold:a.nextThreshold,visitedCount:e,totalCount:t,completedCount:i,points:s,motto:a.motto}}getContinentalProgress(){let e={};for(let t of rr)e[t]=0;for(let t of Object.keys(this.state.visited)){let i=this.byIso2.get(t);if(!i)continue;let s=Ni(i);e[s]!=null&&(e[s]+=1)}return rr.map(t=>{let i=e[t]||0,s=this.continentTotals[t]||0,a=s>0?Math.round(i/s*100):0;return{continent:t,visited:i,total:s,percent:a,color:Us[t].color}})}getSavedDepth(){return Ll.has(this.state.depthTier)?this.state.depthTier:"navigator"}saveDepth(e){Ll.has(e)&&(this.state.depthTier=e,this._saveState())}recordVisit(e){let t=this._resolveCountry(e);if(!t)return;let i=Tt(t);if(!i)return;let s=this.getRank().level,a=this.state.visited[i],r=!a;if(r?this.state.visited[i]={firstVisitedAt:new Date().toISOString(),visits:1}:this.state.visited[i]={firstVisitedAt:a.firstVisitedAt||new Date().toISOString(),visits:(a.visits||1)+1},this._saveState(),this._notifyPassportChange(),r){this._playStampSound();let o=$e(t),l=pd(t),c=Ds(t),h=Ni(t),d=[];l&&l.toLowerCase()!==o.toLowerCase()&&d.push(l),c&&d.push(c),h&&d.push(h);let u=this.getRank();u.level>s&&d.push(`Rank Up: ${u.name}!`);try{this.onToast?.(`Passport Stamped: ${o}`,d.join(" \xB7 "))}catch{}}this.activeModal==="passport"&&this._renderModal()}renderStampSvg(e,t){let i=this._resolveCountry(e)||e,s=Tt(i),a=t||this.state.visited[s]||{firstVisitedAt:new Date().toISOString(),visits:1};return dd(i,a)}_resolveCountry(e){if(!e)return null;if(typeof e=="string"){let i=e.trim().toUpperCase();return this.byIso2.get(i)||this.byIso3.get(i)||null}let t=Tt(e);return t&&this.byIso2.get(t)||e}_buildBorderGraph(){let e=new Map;for(let t of this.countries){let i=Tt(t);i&&(e.has(i)||e.set(i,new Set))}for(let t of this.countries){let i=Tt(t);if(!i)continue;let s=Array.isArray(t.borders)?t.borders:[];for(let a of s){let r=String(a||"").trim().toUpperCase(),o=this.byIso2.get(r)||this.byIso3.get(r),l=o?Tt(o):"";!l||l===i||(e.get(i).add(l),e.has(l)||e.set(l,new Set),e.get(l).add(i))}}return e}_findShortestLandPath(e,t){let i=String(e||"").toUpperCase(),s=String(t||"").toUpperCase();if(!i||!s)return null;if(i===s)return[i];if(!this.borderGraph.has(i)||!this.borderGraph.has(s))return null;let a=[[i]],r=new Set([i]);for(;a.length>0;){let o=a.shift(),l=o[o.length-1],c=this.borderGraph.get(l);if(c)for(let h of c){if(h===s)return[...o,h];r.has(h)||(r.add(h),a.push([...o,h]))}}return null}_verifyBorderHopRoutes(){let e=[],t=[];for(let i of T_){let s=this._findShortestLandPath(i.start,i.end);if(!s)continue;let a=s.length-1,r={...i,parHops:a,samplePath:s};a>=3&&a<=6?e.push(r):a>=2&&t.push(r)}return e.length?e:t}_generateRandomBorderRoute(){let e=this.countries.filter(t=>{let i=Tt(t),s=Number(t?.area||0),a=this.borderGraph.get(i);return i&&a&&a.size>=1&&(s===0||s>=8e3)});if(e.length<2)return null;for(let t=0;t<40;t++){let i=e[Math.floor(Math.random()*e.length)],s=Tt(i),a=new Map([[s,[s]]]),r=[s],o=[];for(;r.length>0;){let l=r.shift(),c=a.get(l);if(!(c.length-1>=5))for(let d of this.borderGraph.get(l)||[]){if(a.has(d))continue;let u=[...c,d];a.set(d,u),r.push(d);let p=u.length-1,g=this.byIso2.get(d),_=Number(g?.area||0);p>=3&&p<=5&&(_===0||_>=8e3)&&o.push({end:d,path:u,parHops:p})}}if(o.length>0){let l=o[Math.floor(Math.random()*o.length)],c=this.byIso2.get(l.end);return{id:`rand-${s.toLowerCase()}-${l.end.toLowerCase()}`,start:s,end:l.end,title:"Random Overland Journey",subtitle:`Chart a ${l.parHops}-hop land crossing from ${$e(i)} to ${$e(c)}`,parHops:l.parHops,samplePath:l.path}}}return null}_verifyTrails(){return w_.map(e=>{let t=e.stops.filter(i=>this.byIso2.has(i));return{...e,stops:t.length?t:e.stops}})}_buildTourStops(){let e=[];for(let t of A_){let i=this.byIso2.get(t.iso2);i&&e.push({iso2:t.iso2,country:i,name:$e(i),capital:Ds(i),continent:Ni(i),wonder:t.wonder})}return e}_renderFlagMarkup(e,t="pq-flag-inline"){let i=String(e||"").toUpperCase(),s=this.flagsMap?.[i]||this.flagsMap?.[i.toLowerCase()],a=typeof s=="string"?s:s?.svg||s?.dataUrl||"";if(typeof a=="string"&&a.trim()){let r=a.trim();if(r.startsWith("<svg"))return`<span class="${t}" aria-hidden="true">${r}</span>`;if(r.startsWith("data:")||r.startsWith("http")||r.startsWith(".")||r.startsWith("/")||r.startsWith("assets/"))return`<span class="${t}" aria-hidden="true"><img src="${Pe(r)}" alt="${Pe(i)} flag"></span>`}return`
      <span class="${t}" aria-hidden="true">
        <svg viewBox="0 0 36 24" xmlns="http://www.w3.org/2000/svg">
          <rect width="36" height="24" rx="2" fill="#183254"/>
          <text x="18" y="15.5" fill="#f3d085" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle">${Pe(i||"??")}</text>
        </svg>
      </span>
    `}_playStampSound(){try{this.ethnoAudio?.playStampSound?.()}catch{}}_playQuestSuccess(){try{this.ethnoAudio?.playQuestSuccess?.()}catch{}}_playQuestHint(){try{this.ethnoAudio?.playQuestHint?.()}catch{}}_playMelody(e,t={}){if(!(!e||!this.ethnoAudio))try{typeof this.ethnoAudio.playTraditionalMelody=="function"&&this.ethnoAudio.playTraditionalMelody(e,{instrumentIndex:0,...t})}catch{}}_stopAudio(){try{this.ethnoAudio?.stopMelody?.(),this.ethnoAudio?.stop?.()}catch{}try{this.speechEngine?.stop?.()}catch{}}_speakGreeting(e){if(!(!e||!this.speechEngine))try{typeof this.speechEngine.speakGreeting=="function"?this.speechEngine.speakGreeting(e,{greetingOnly:!0}):typeof this.speechEngine.speak=="function"&&this.speechEngine.speak(e,{greetingOnly:!0})}catch{}}_flyToCountry(e,t={}){let i=this._resolveCountry(e);if(!i||!this.globeEngine)return;let s=Tt(i),{lat:a,lon:r}=Il(i);try{typeof this.globeEngine.flyToCountry=="function"?this.globeEngine.flyToCountry(s,t):typeof this.globeEngine.flyTo=="function"&&this.globeEngine.flyTo(a,r,t)}catch{}}_clearGlobeQuestVisuals(){try{this.globeEngine?.setBorderHopPath?.([])}catch{}try{this.globeEngine?.setConstellationArcs?.([])}catch{}}_markQuestCompleted(e){e&&(this.state.completedQuests.includes(e)||(this.state.completedQuests.push(e),this._saveState(),this._notifyPassportChange()))}openPassport(){this.activeModal="passport",this.resetConfirmArmed=!1,this._renderModal()}openQuests(){this.activeModal="quests",this.resetConfirmArmed=!1,this._renderModal()}closeModal(){!this.activeModal&&(!this.modalRootEl||!this.modalRootEl.innerHTML)||(this.activeModal=null,this.resetConfirmArmed=!1,this.modalRootEl&&(this.modalRootEl.innerHTML=""))}isModalOpen(){return this.activeModal!==null}_handleKeyDown(e){e.key==="Escape"&&this.isModalOpen()&&(e.preventDefault(),this.closeModal())}_renderModal(){if(this.modalRootEl){if(!this.activeModal){this.modalRootEl.innerHTML="";return}this.activeModal==="passport"?this.modalRootEl.innerHTML=this._buildPassportModalHtml():this.activeModal==="quests"&&(this.modalRootEl.innerHTML=this._buildQuestsModalHtml())}}_buildContinentRingSvg(e){let i=2*Math.PI*24,s=e.total>0?Math.min(1,e.visited/e.total):0,a=i*(1-s);return`
      <svg viewBox="0 0 64 64" width="58" height="58" aria-hidden="true">
        <circle cx="32" cy="32" r="24" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="5"/>
        <circle
          cx="32" cy="32" r="24"
          fill="none"
          stroke="${e.color}"
          stroke-width="5"
          stroke-linecap="round"
          stroke-dasharray="${i.toFixed(2)}"
          stroke-dashoffset="${a.toFixed(2)}"
          transform="rotate(-90 32 32)"
        />
        <text x="32" y="31" fill="#f5f9fe" font-size="11.5" font-weight="700" text-anchor="middle">${e.visited}</text>
        <text x="32" y="42" fill="rgba(205,222,240,0.72)" font-size="8.5" font-weight="600" text-anchor="middle">/${e.total}</text>
      </svg>
    `}_buildPassportModalHtml(){let e=this.getRank(),t=this.getContinentalProgress(),i=ar.find(p=>p.level===e.level)?.min??0,s=e.nextThreshold?Math.max(0,Math.min(100,Math.round((e.points-i)/(e.nextThreshold-i)*100))):100,a=ar.find(p=>p.level===e.level+1),r=a?`${Math.max(0,e.nextThreshold-e.points)} more stamps or quests to reach ${a.name}`:"Highest Explorer Honors Achieved",o=Object.entries(this.state.visited).map(([p,g])=>({iso2:p,info:g,country:this.byIso2.get(p)})).filter(p=>!!p.country).sort((p,g)=>{let _=Date.parse(p.info.firstVisitedAt||0)||0;return(Date.parse(g.info.firstVisitedAt||0)||0)-_}),l=this.passportFilter==="ALL"?o:o.filter(p=>Ni(p.country)===this.passportFilter),c=t.map(p=>{let g=Us[p.continent],_=this.passportFilter===p.continent?"is-active":"";return`
        <button
          type="button"
          class="pq-ring-btn ${_}"
          data-pq-action="filter-continent"
          data-continent="${Pe(p.continent)}"
          aria-pressed="${_?"true":"false"}"
          title="Filter stamps by ${Pe(p.continent)} (${p.visited}/${p.total})"
        >
          ${this._buildContinentRingSvg(p)}
          <span class="pq-ring-label">${Pe(g.short)}</span>
        </button>
      `}).join(""),h=[`<button type="button" class="pq-pill-btn ${this.passportFilter==="ALL"?"is-active":""}" data-pq-action="filter-continent" data-continent="ALL">All (${o.length})</button>`,...t.map(p=>`<button type="button" class="pq-pill-btn ${this.passportFilter===p.continent?"is-active":""}" data-pq-action="filter-continent" data-continent="${Pe(p.continent)}">${Pe(Us[p.continent].short)} (${p.visited})</button>`)].join(""),d=l.length>0?`<div class="stamp-grid">
          ${l.map(({iso2:p,info:g,country:_})=>`
            <button
              type="button"
              class="stamp-card"
              data-pq-action="fly-stamp"
              data-iso2="${Pe(p)}"
              title="Fly back to ${Pe($e(_))}"
            >
              ${dd(_,g)}
            </button>
          `).join("")}
        </div>`:`<div class="pq-empty-passport">
          <svg viewBox="0 0 184 100" width="160" height="86" aria-hidden="true" opacity="0.55">
            <circle cx="92" cy="50" r="38" fill="none" stroke="#e5b85b" stroke-width="1.6" stroke-dasharray="4 4"/>
            <text x="92" y="48" fill="#e5b85b" font-family="Georgia, serif" font-size="11" font-weight="700" letter-spacing="2" text-anchor="middle">PASSPORT</text>
            <text x="92" y="62" fill="#e5b85b" font-family="system-ui, sans-serif" font-size="8" letter-spacing="1.4" text-anchor="middle">AWAITING STAMP</text>
          </svg>
          <div style="font-size:0.95rem;font-weight:600;color:#fff2ce;">
            ${this.passportFilter==="ALL"?"Your World Passport is ready for its first ink stamp!":`No stamps collected in ${Pe(this.passportFilter)} yet.`}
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
                  <div class="pq-rank-name">${Pe(e.name)}</div>
                  <div class="pq-rank-sub">${Pe(r)}</div>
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

            ${d}

            <div class="pq-modal-footer">
              <button type="button" class="pq-btn pq-btn-teal" data-pq-action="switch-quests">\u{1F9ED} Discovery Quests</button>
              ${u}
            </div>
          </div>
        </div>
      </div>
    `}_buildQuestsModalHtml(){let e=this.getActiveQuestState(),t=new Set(this.state.completedQuests),i=this.getVisitedSet(),s=e?`
        <div class="pq-rank-card" style="padding:12px 16px;">
          <div>
            <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.08em;color:#5ce1e6;font-weight:700;">Active Expedition</div>
            <div style="font-size:0.96rem;font-weight:700;color:#fff6df;margin-top:2px;">${Pe(e.summary)}</div>
          </div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-action="close-modal">Resume on Globe</button>
            <button type="button" class="pq-btn pq-btn-danger" data-pq-action="stop-quest">End Quest</button>
          </div>
        </div>
      `:"",a=this.verifiedBorderRoutes.slice(0,15).map((o,l)=>{let c=this.byIso2.get(o.start),h=this.byIso2.get(o.end),d=t.has(`borderhop:${o.id}`);return`
        <div class="quest-card ${d?"is-complete":""}">
          <div>
            <div class="pq-banner-top" style="margin-bottom:6px;">
              <span class="pq-card-title">${Pe($e(c))} \u2192 ${Pe($e(h))}</span>
              <span class="pq-banner-badge">${d?"\u2713 ":""}${o.parHops} hops</span>
            </div>
            <div class="pq-card-desc">${Pe(o.subtitle)}</div>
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
            <span>${Pe(d?$e(d):h)}</span>
          </span>
        `}).join("");return`
        <div class="quest-card ${l?"is-complete":""}">
          <div>
            <div class="pq-banner-top" style="margin-bottom:6px;">
              <span class="pq-card-title">${Pe(o.title)}</span>
              <span class="pq-banner-badge">${l?"\u2713 Complete":`${o.stops.length} stops`}</span>
            </div>
            <div class="pq-card-desc" style="margin-bottom:8px;">${Pe(o.description)}</div>
            <div class="pq-stops-row">${c}</div>
          </div>
          <div class="pq-actions-row" style="justify-content:space-between;align-items:center;margin-top:4px;">
            <span style="font-size:0.75rem;color:rgba(205,222,240,0.68);">${Pe(o.regionTag)}</span>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-action="start-trail" data-trail-id="${Pe(o.id)}">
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
                <div>
                  <h3>\u{1F9ED} Border-Hop Overland Journeys</h3>
                  <span>${Math.min(15,this.verifiedBorderRoutes.length)} curated overland routes (3\u20136 hops) \u2014 click countries sharing a real land border</span>
                </div>
                <button type="button" class="pq-btn pq-btn-primary" data-pq-action="start-random-borderhop">
                  \u{1F3B2} Random Overland Journey
                </button>
              </div>
              <div class="pq-quest-grid">
                ${a}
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
    `}_handleModalClick(e){if(e.target&&e.target.dataset&&e.target.dataset.pqBackdrop==="true"){this.closeModal();return}let t=e.target?.closest?.("[data-pq-action]");if(!t)return;let i=t.dataset.pqAction;if(i==="close-modal")this.closeModal();else if(i==="filter-continent"){let s=t.dataset.continent||"ALL";this.passportFilter=this.passportFilter===s&&s!=="ALL"?"ALL":s,this._renderModal()}else if(i==="fly-stamp"){let s=t.dataset.iso2;this.closeModal(),s&&(this.onSelectCountry?this.onSelectCountry(s,{fly:!0,openDossier:!0,source:"passport"}):this._flyToCountry(s))}else if(i==="arm-reset")this.resetConfirmArmed=!0,this._renderModal();else if(i==="cancel-reset")this.resetConfirmArmed=!1,this._renderModal();else if(i==="confirm-reset")this._resetProgress();else if(i==="switch-quests")this.openQuests();else if(i==="switch-passport")this.openPassport();else if(i==="start-mystery")this.startMysteryQuest();else if(i==="start-borderhop"){let s=Number(t.dataset.routeIdx);this.startBorderHopQuest(Number.isFinite(s)?s:0)}else i==="start-random-borderhop"?this.startRandomBorderHopQuest():i==="start-trail"?this.startTrailQuest(t.dataset.trailId):i==="stop-quest"?(this.stopQuest(),this._renderModal()):i==="launch-tour"&&(this.closeModal(),this.startTour())}_resetProgress(){this.state={...this._defaultState(),depthTier:this.state.depthTier},this.passportFilter="ALL",this.resetConfirmArmed=!1,this._saveState(),this._notifyPassportChange(),this.onToast?.("World Passport Reset","All stamps cleared \u2014 a fresh journey begins."),this.activeModal==="passport"&&this._renderModal()}startMysteryQuest(){this.closeModal(),this.tourState.active&&this.stopTour(),this._clearGlobeQuestVisuals();let e=M_.map(r=>this.byIso2.get(r)).filter(Boolean),t=e.length>0?e:this.countries;if(!t.length)return;let i=t.length>1?t.filter(r=>Tt(r)!==this.lastMysteryIso2):t,s=i[Math.floor(Math.random()*i.length)]||t[0],a=Tt(s);this.lastMysteryIso2=a,this.activeQuest={type:"mystery",target:s,targetIso2:a,clueLevel:1,guesses:[],feedback:null,solved:!1},this._playMelody(s),this._renderBanner()}_handleMysteryClick(e){let t=this.activeQuest;if(!t||t.type!=="mystery")return{consumed:!1};if(t.solved)return{consumed:!1};let i=Tt(e),s=t.target;if(i===t.targetIso2)return t.solved=!0,t.clueLevel=4,t.feedback=`Brilliant! You found ${$e(s)} (${Ds(s)||Ni(s)}) in ${t.guesses.length+1} ${t.guesses.length===0?"try":"tries"}!`,this.state.mysteryStreak+=1,this.state.mysteryStreak>this.state.bestMysteryStreak&&(this.state.bestMysteryStreak=this.state.mysteryStreak),this._saveState(),this._markQuestCompleted(`mystery:${t.targetIso2}`),this._playQuestSuccess(),this.recordVisit(s),this.onSelectCountry?this.onSelectCountry(t.targetIso2,{openDossier:!1,fly:!0,source:"quest-win"}):this._flyToCountry(s),this._renderBanner(),{consumed:!0};let a=Il(e),r=Il(s),o=Math.round(P_(a.lat,a.lon,r.lat,r.lon)),l=k_(a.lat,a.lon,r.lat,r.lon);return t.guesses.push({iso2:i,name:$e(e),distKm:o,dir:l}),t.clueLevel=Math.min(4,t.clueLevel+1),t.feedback=`Not ${$e(e)} \u2014 try ${o.toLocaleString()} km ${l.name}! (${l.arrow})`,this._playQuestHint(),this._renderBanner(),{consumed:!0}}startBorderHopQuest(e){if(this.closeModal(),this.tourState.active&&this.stopTour(),this._clearGlobeQuestVisuals(),!this.verifiedBorderRoutes.length){this.onToast?.("Overland Routes Unavailable","Border data is not loaded yet.");return}let t=Number(e);if(!Number.isFinite(t)||t<0||t>=this.verifiedBorderRoutes.length){let s=this.verifiedBorderRoutes.findIndex(a=>!this.state.completedQuests.includes(`borderhop:${a.id}`));t=s>=0?s:Math.floor(Math.random()*this.verifiedBorderRoutes.length)}let i=this.verifiedBorderRoutes[t];this._launchBorderHopRoute(i,t)}startRandomBorderHopQuest(){this.closeModal(),this.tourState.active&&this.stopTour(),this._clearGlobeQuestVisuals();let e=this._generateRandomBorderRoute();e?this._launchBorderHopRoute(e,-1):this.startBorderHopQuest()}_launchBorderHopRoute(e,t=-1){if(!e)return;let i=this.byIso2.get(e.start);this.activeQuest={type:"borderhop",routeIdx:t,route:e,chain:[e.start],feedback:`Starting in ${$e(i)}. Click a country sharing a land border to head toward ${$e(this.byIso2.get(e.end))}!`,solved:!1};try{this.globeEngine?.setBorderHopPath?.(this.activeQuest.chain)}catch{}this._flyToCountry(e.start),this._renderBanner()}_handleBorderHopClick(e){let t=this.activeQuest;if(!t||t.type!=="borderhop")return{consumed:!1};if(t.solved)return{consumed:!1};let i=Tt(e),s=t.chain[t.chain.length-1],a=this.byIso2.get(s),r=this.byIso2.get(t.route.end);if(i===s)return t.feedback=`You are already in ${$e(a)} \u2014 click a land-bordering neighbor!`,this._renderBanner(),{consumed:!0};let o=this.borderGraph.get(s);if(o&&o.has(i)){t.chain.push(i);try{this.globeEngine?.setBorderHopPath?.(t.chain)}catch{}if(this.recordVisit(e),i===t.route.end){t.solved=!0;let l=t.chain.length-1;t.feedback=`Overland Route Complete! Reached ${$e(r)} in ${l} ${l===1?"hop":"hops"} (Optimal: ${t.route.parHops}).`,this._markQuestCompleted(`borderhop:${t.route.id}`),this._playQuestSuccess(),this._flyToCountry(e)}else t.feedback=`Crossed into ${$e(e)}! Continue overland toward ${$e(r)}.`,this._playQuestHint(),this._flyToCountry(e);return this._renderBanner(),{consumed:!0}}return t.feedback=`${$e(e)} doesn't border ${$e(a)}. Click a country sharing a land border with ${$e(a)}!`,this._playQuestHint(),this._renderBanner(),{consumed:!0}}startTrailQuest(e){this.closeModal(),this.tourState.active&&this.stopTour(),this._clearGlobeQuestVisuals();let t=this.verifiedTrails.find(i=>i.id===e)||this.verifiedTrails[0];if(t){this.activeQuest={type:"trail",trail:t,foundStops:[],solved:!1,feedback:`Click the ${t.stops.length} nations below on the 3D globe in any order to light up the constellation!`};try{this.globeEngine?.setConstellationArcs?.([])}catch{}this._renderBanner()}}_handleTrailClick(e){let t=this.activeQuest;if(!t||t.type!=="trail")return{consumed:!1};let i=Tt(e);if(t.trail.stops.includes(i)&&!t.foundStops.includes(i)){t.foundStops.push(i);try{this.globeEngine?.setConstellationArcs?.(t.foundStops)}catch{}t.foundStops.length>=t.trail.stops.length?(t.solved=!0,t.feedback=`Constellation Complete! All ${t.trail.stops.length} cultural stops of ${t.trail.title} illuminated!`,this._markQuestCompleted(`trail:${t.trail.id}`),this._playQuestSuccess(),this.onToast?.(`Trail Complete: ${t.trail.title}`,`All ${t.trail.stops.length} cultural stops illuminated across the globe!`)):t.feedback=`Illuminated ${$e(e)} (${t.foundStops.length}/${t.trail.stops.length}). Keep exploring!`,this._renderBanner()}return{consumed:!1}}stopQuest(){this.activeQuest=null,this._stopAudio(),this._clearGlobeQuestVisuals(),this._renderBanner()}handleCountryClick(e){let t=this._resolveCountry(e);return t?this.tourState.active?(this.stopTour(),{consumed:!1}):this.activeQuest?this.activeQuest.type==="mystery"?this._handleMysteryClick(t):this.activeQuest.type==="borderhop"?this._handleBorderHopClick(t):this.activeQuest.type==="trail"?this._handleTrailClick(t):{consumed:!1}:{consumed:!1}:{consumed:!1}}getActiveQuestState(){let e=this.activeQuest;if(!e)return null;if(e.type==="mystery")return{type:"mystery",summary:"Audio & Flag Mystery",progress:{clueLevel:e.clueLevel,guesses:e.guesses.length,solved:e.solved,streak:this.state.mysteryStreak}};if(e.type==="borderhop"){let t=$e(this.byIso2.get(e.route.start)),i=$e(this.byIso2.get(e.route.end));return{type:"borderhop",summary:`${t} \u2192 ${i}`,progress:{hops:e.chain.length-1,parHops:e.route.parHops,chain:[...e.chain],solved:e.solved}}}return e.type==="trail"?{type:"trail",summary:e.trail.title,progress:{found:e.foundStops.length,total:e.trail.stops.length,foundStops:[...e.foundStops],stops:[...e.trail.stops],solved:e.solved}}:null}startTour(){this.tourStops.length&&(this.closeModal(),this.activeQuest&&this.stopQuest(),this._clearTourTimer(),this.tourState.active=!0,this.tourState.paused=!1,this.tourState.index=0,this.tourState.remainingMs=An,this._visitTourStop(0))}stopTour(){this.tourState.active&&(this._clearTourTimer(),this.tourState.active=!1,this.tourState.paused=!1,this._stopAudio(),this._clearGlobeQuestVisuals(),this._renderBanner())}toggleTour(){this.tourState.active?this.stopTour():this.startTour()}isTourActive(){return this.tourState.active}_clearTourTimer(){this.tourState.timerId!=null&&(clearTimeout(this.tourState.timerId),this.tourState.timerId=null)}_scheduleNextTourStop(e=An){this._clearTourTimer(),!(!this.tourState.active||this.tourState.paused)&&(this.tourState.startedAt=Date.now(),this.tourState.remainingMs=e,this.tourState.timerId=setTimeout(()=>{if(!this.tourState.active||this.tourState.paused)return;let t=(this.tourState.index+1)%this.tourStops.length;this._visitTourStop(t)},e))}_visitTourStop(e){if(!this.tourStops.length)return;this.tourState.index=(e%this.tourStops.length+this.tourStops.length)%this.tourStops.length;let t=this.tourStops[this.tourState.index],i=this.tourStops.slice(0,this.tourState.index+1).map(s=>s.iso2);try{this.globeEngine?.setConstellationArcs?.(i)}catch{}this.onSelectCountry?this.onSelectCountry(t.iso2,{openDossier:!1,fly:!0,source:"tour"}):this._flyToCountry(t.country),this._stopAudio(),this._playMelody(t.country),this._renderBanner(),this._scheduleNextTourStop(An)}_toggleTourPause(){if(this.tourState.active)if(this.tourState.paused)this.tourState.paused=!1,this._renderBanner(),this._scheduleNextTourStop(Math.max(1500,this.tourState.remainingMs||An));else{let e=Date.now()-(this.tourState.startedAt||Date.now());this.tourState.remainingMs=Math.max(1500,(this.tourState.remainingMs||An)-e),this.tourState.paused=!0,this._clearTourTimer(),this._stopAudio(),this._renderBanner()}}_renderBanner(){if(this.bannerRootEl){if(this.tourState.active){this.bannerRootEl.innerHTML=this._buildTourCardHtml(),this._animateTourProgressBar();return}if(!this.activeQuest){this.bannerRootEl.innerHTML="";return}this.activeQuest.type==="mystery"?this.bannerRootEl.innerHTML=this._buildMysteryBannerHtml():this.activeQuest.type==="borderhop"?this.bannerRootEl.innerHTML=this._buildBorderHopBannerHtml():this.activeQuest.type==="trail"&&(this.bannerRootEl.innerHTML=this._buildTrailBannerHtml())}}_buildMysteryBannerHtml(){let e=this.activeQuest,t=e.target;if(e.solved)return`
        <div class="quest-banner" role="region" aria-label="Mystery Solved">
          <div class="pq-banner-top">
            <div style="display:flex;align-items:center;gap:10px;">
              ${this._renderFlagMarkup(e.targetIso2,"pq-flag-clue")}
              <div>
                <div class="pq-banner-title">\u{1F389} ${Pe($e(t))} Discovered!</div>
                <div style="font-size:0.78rem;color:rgba(213,227,243,0.8);">
                  ${Pe(Ds(t))} \xB7 ${Pe(Ni(t))}
                </div>
              </div>
            </div>
            <span class="pq-banner-badge">\u{1F525} Streak ${this.state.mysteryStreak}</span>
          </div>
          <div class="pq-feedback is-win">${Pe(e.feedback)}</div>
          <div class="pq-actions-row">
            <button type="button" class="pq-btn pq-btn-primary" data-pq-banner="next-mystery">\u{1F3B5} Next Mystery</button>
            <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="open-target-dossier">\u{1F4D6} Open Dossier</button>
            <button type="button" class="pq-btn" data-pq-banner="stop-quest">Done</button>
          </div>
        </div>
      `;let i=D_(t),s=U_(t),a=F_(t);return`
      <div class="quest-banner" role="region" aria-label="Audio and Flag Mystery Quest">
        <div class="pq-banner-top">
          <div class="pq-banner-title">\u{1F50A} Mystery Signal \u2014 Listen &amp; click the country on the globe!</div>
          <span class="pq-banner-badge">Streak ${this.state.mysteryStreak}</span>
        </div>

        <div class="pq-clues-wrap">
          <span class="pq-clue-chip">\u{1F3B5} ${Pe(i)}</span>
          ${e.clueLevel>=2?`<span class="pq-clue-chip">\u{1F4AC} ${Pe(s)}</span>`:'<span class="pq-clue-chip is-locked">\u{1F512} Clue 2: Greeting</span>'}
          ${e.clueLevel>=3?`<span class="pq-clue-chip">\u{1F30D} ${Pe(a)}</span>`:'<span class="pq-clue-chip is-locked">\u{1F512} Clue 3: Region &amp; Culture</span>'}
          ${e.clueLevel>=4?`<span class="pq-clue-chip" style="padding:3px 8px;">Flag: ${this._renderFlagMarkup(e.targetIso2,"pq-flag-clue")}</span>`:'<span class="pq-clue-chip is-locked">\u{1F512} Clue 4: Flag Crest</span>'}
        </div>

        ${e.feedback?`<div class="pq-feedback">${Pe(e.feedback)}</div>`:""}

        <div class="pq-actions-row">
          <button type="button" class="pq-btn pq-btn-teal" data-pq-banner="replay-music">\u{1F3B5} Replay Music</button>
          <button type="button" class="pq-btn" data-pq-banner="hear-greeting">\u{1F5E3} Hear Greeting</button>
          ${e.clueLevel<4?'<button type="button" class="pq-btn" data-pq-banner="mystery-hint">\u{1F4A1} Hint</button>':""}
          <button type="button" class="pq-btn" data-pq-banner="skip-mystery">\u23ED Skip</button>
          <button type="button" class="pq-btn" data-pq-banner="stop-quest">\u2715 Exit</button>
        </div>
      </div>
    `}_buildBorderHopBannerHtml(){let e=this.activeQuest,t=this.byIso2.get(e.route.start),i=this.byIso2.get(e.route.end),s=e.chain.length-1,a=e.chain.map(r=>{let o=this.byIso2.get(r);return`<span class="pq-stop-chip is-found">${this._renderFlagMarkup(r)} ${Pe(o?$e(o):r)}</span>`}).join('<span style="opacity:0.6;align-self:center;">\u2192</span>');return`
      <div class="quest-banner" role="region" aria-label="Border-Hop Overland Quest">
        <div class="pq-banner-top">
          <div class="pq-banner-title">
            \u{1F9ED} Overland: ${Pe($e(t))} \u2192 ${Pe($e(i))}
          </div>
          <span class="pq-banner-badge">Hops: ${s} (Par ${e.route.parHops})</span>
        </div>

        <div class="pq-stops-row" style="align-items:center;">
          ${a}
          ${e.solved?"":`<span style="opacity:0.6;">\u2192 \u2026 \u2192</span><span class="pq-stop-chip">${this._renderFlagMarkup(e.route.end)} ${Pe($e(i))}</span>`}
        </div>

        ${e.feedback?`<div class="pq-feedback ${e.solved?"is-win":""}">${Pe(e.feedback)}</div>`:""}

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
    `}_buildTrailBannerHtml(){let e=this.activeQuest,t=e.trail.stops.map(i=>{let s=this.byIso2.get(i),a=e.foundStops.includes(i);return`
        <button
          type="button"
          class="pq-stop-chip ${a?"is-found":""}"
          style="min-height:44px;cursor:pointer;"
          data-pq-banner="trail-fly-stop"
          data-iso2="${Pe(i)}"
          title="Locate ${Pe(s?$e(s):i)}"
        >
          ${this._renderFlagMarkup(i)}
          <span>${a?"\u2713 ":""}${Pe(s?$e(s):i)}</span>
        </button>
      `}).join("");return`
      <div class="quest-banner" role="region" aria-label="Ethnomusicology Wonder Trail">
        <div class="pq-banner-top">
          <div class="pq-banner-title">\u2728 ${Pe(e.trail.title)}</div>
          <span class="pq-banner-badge">${e.foundStops.length} / ${e.trail.stops.length}</span>
        </div>

        <div class="pq-stops-row">
          ${t}
        </div>

        ${e.feedback?`<div class="pq-feedback ${e.solved?"is-win":""}">${Pe(e.feedback)}</div>`:""}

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
            <div class="pq-tour-kicker">Grand Voyage \xB7 Stop ${t} of ${i} \xB7 ${Pe(e.continent)}</div>
            <div class="pq-tour-title">${Pe(e.name)}${e.capital?` \u2014 ${Pe(e.capital)}`:""}</div>
          </div>
        </div>
        <div class="pq-tour-caption">${Pe(e.wonder)}</div>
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
    `}_animateTourProgressBar(){if(!this.bannerRootEl||!this.tourState.active)return;let e=this.bannerRootEl.querySelector("#pq-tour-bar-fill");if(e){if(this.tourState.paused){let t=Math.max(0,Math.min(100,Math.round((1-this.tourState.remainingMs/An)*100)));e.style.transition="none",e.style.width=`${t}%`;return}e.style.transition="none",e.style.width="0%",requestAnimationFrame(()=>{e.isConnected&&(e.style.transition=`width ${this.tourState.remainingMs}ms linear`,e.style.width="100%")})}}_handleBannerClick(e){let t=e.target?.closest?.("[data-pq-banner]");if(!t)return;let i=t.dataset.pqBanner,s=this.activeQuest;if(i==="replay-music"&&s?.type==="mystery")this._playMelody(s.target);else if(i==="hear-greeting"&&s?.type==="mystery")this._speakGreeting(s.target),s.clueLevel<2&&(s.clueLevel=2,this._renderBanner());else if(i==="mystery-hint"&&s?.type==="mystery")s.clueLevel<4&&(s.clueLevel+=1,this._playQuestHint(),this._renderBanner());else if(i==="skip-mystery"&&s?.type==="mystery"){let a=$e(s.target);this.state.mysteryStreak=0,this._saveState(),this.onToast?.(`Mystery Revealed: ${a}`,"Loading a fresh musical signal\u2026"),this.startMysteryQuest()}else if(i==="next-mystery")this.startMysteryQuest();else if(i==="open-target-dossier"&&s?.type==="mystery"){let a=s.targetIso2;this.stopQuest(),this.onSelectCountry?.(a,{openDossier:!0,fly:!0})}else if(i==="borderhop-hint"&&s?.type==="borderhop"){let a=s.chain[s.chain.length-1],r=this._findShortestLandPath(a,s.route.end);if(r&&r.length>=2){let o=r[1],l=this.byIso2.get(o);s.feedback=`Hint: Try crossing into ${$e(l)} next!`,this._playQuestHint(),this._renderBanner()}}else if(i==="borderhop-undo"&&s?.type==="borderhop"){if(s.chain.length>1){s.chain.pop();let a=s.chain[s.chain.length-1];try{this.globeEngine?.setBorderHopPath?.(s.chain)}catch{}s.feedback=`Stepped back to ${$e(this.byIso2.get(a))}.`,this._flyToCountry(a),this._renderBanner()}}else if(i==="borderhop-focus"&&s?.type==="borderhop"){let a=s.chain[s.chain.length-1];this._flyToCountry(a)}else if(i==="next-borderhop"&&s?.type==="borderhop"){let a=s.routeIdx>=0?(s.routeIdx+1)%Math.max(1,this.verifiedBorderRoutes.length):0;this.startBorderHopQuest(a)}else if(i==="random-borderhop"&&s?.type==="borderhop")this.startRandomBorderHopQuest();else if(i==="open-border-end-dossier"&&s?.type==="borderhop"){let a=s.route.end;this.stopQuest(),this.onSelectCountry?.(a,{openDossier:!0,fly:!0})}else if(i==="trail-fly-stop"&&s?.type==="trail"){let a=t.dataset.iso2;a&&this._flyToCountry(a)}else if(i==="open-quests")this.openQuests();else if(i==="stop-quest")this.stopQuest();else if(i==="tour-prev"&&this.tourState.active)this._visitTourStop(this.tourState.index-1);else if(i==="tour-next"&&this.tourState.active)this._visitTourStop(this.tourState.index+1);else if(i==="tour-pause"&&this.tourState.active)this._toggleTourPause();else if(i==="tour-explore"&&this.tourState.active){let a=this.tourStops[this.tourState.index];this.stopTour(),a&&(this.onSelectCountry?this.onSelectCountry(a.iso2,{openDossier:!0,fly:!0,source:"tour-breakaway"}):this._flyToCountry(a.country))}else i==="tour-exit"&&this.stopTour()}};function G_(n,e,t){return n<e?e:n>t?t:n}function W_(n,e,t=0){if(!Number.isFinite(n)||!Number.isFinite(e)||n<=0||e<=0)return{ratio:1,smoothLog:Number.isFinite(t)?t:0};let i=G_(Math.log(n/e),-.24,.24),a=(Number.isFinite(t)?t:0)*.22+i*.78;return{ratio:Math.exp(a),smoothLog:a}}function fd(n){if(!n||typeof n!="object")return!1;let e=(n.tagName||"").toUpperCase();return!!(e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||n.isContentEditable)}var lr=class{constructor(e,t={}){this.canvasEl=e,this.callbacks=t,this.pointers=new Map,this._wasPinching=!1,this._prevPinchDist=0,this._smoothPinchLog=0,this._pinchGuardUntil=0,this._tapCandidate=null,this._lastTap=null,this._disposed=!1,this.canvasEl&&this.canvasEl.style&&(this.canvasEl.style.touchAction="none"),this._onPointerDown=this._handlePointerDown.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerUp=this._handlePointerUp.bind(this),this._onPointerCancel=this._handlePointerCancel.bind(this),this._onPointerLeave=this._handlePointerLeave.bind(this),this._onTouchPrevent=this._handleTouchPrevent.bind(this),this._onGesturePrevent=this._handleGesturePrevent.bind(this),this._onWheel=this._handleWheel.bind(this),this._onKeyDown=this._handleKeyDown.bind(this),this._bindEvents()}_bindEvents(){let e=this.canvasEl;e&&(e.addEventListener("pointerdown",this._onPointerDown),e.addEventListener("pointermove",this._onPointerMove),e.addEventListener("pointerup",this._onPointerUp),e.addEventListener("pointercancel",this._onPointerCancel),e.addEventListener("pointerleave",this._onPointerLeave),e.addEventListener("touchstart",this._onTouchPrevent,{passive:!1}),e.addEventListener("touchmove",this._onTouchPrevent,{passive:!1}),e.addEventListener("gesturestart",this._onGesturePrevent,{passive:!1}),e.addEventListener("gesturechange",this._onGesturePrevent,{passive:!1}),e.addEventListener("wheel",this._onWheel,{passive:!1}),window.addEventListener("keydown",this._onKeyDown))}_handleTouchPrevent(e){e.cancelable&&e.preventDefault()}_handleGesturePrevent(e){e.cancelable&&e.preventDefault()}_getTwoPointerMetrics(){let e=this.pointers.values(),t=e.next().value,i=e.next().value;if(!t||!i)return null;let s=Math.hypot(i.x-t.x,i.y-t.y),a=(t.x+i.x)*.5,r=(t.y+i.y)*.5;return{dist:s,midX:a,midY:r}}_handlePointerDown(e){if(this._disposed||e.pointerType==="mouse"&&e.button!==0)return;let t=performance.now();try{this.canvasEl.setPointerCapture(e.pointerId)}catch{}let i={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,pointerType:e.pointerType||"mouse",downTime:t,totalTravel:0,dragStarted:!1};if(this.pointers.set(e.pointerId,i),this.pointers.size>=2){this._wasPinching=!0,this._tapCandidate=null,this._smoothPinchLog=0;let s=this._getTwoPointerMetrics();this._prevPinchDist=s?s.dist:0;for(let a of this.pointers.values())a.dragStarted=!1;return}this.pointers.size===1&&t>=this._pinchGuardUntil?this._tapCandidate={id:e.pointerId,startX:e.clientX,startY:e.clientY,downTime:t,totalTravel:0}:this._tapCandidate=null}_handlePointerMove(e){if(this._disposed)return;if(e.pointerType==="mouse"&&e.buttons===0&&this.pointers.size===0){this.callbacks.onHover?.(e.clientX,e.clientY);return}let t=this.pointers.get(e.pointerId);if(!t)return;let i=e.clientX-t.x,s=e.clientY-t.y,a=Math.hypot(i,s);if(t.x=e.clientX,t.y=e.clientY,t.totalTravel+=a,this.pointers.size>=2){this._wasPinching=!0,this._tapCandidate=null;let o=this._getTwoPointerMetrics();if(o&&o.dist>1)if(this._prevPinchDist>1){let{ratio:l,smoothLog:c}=W_(this._prevPinchDist,o.dist,this._smoothPinchLog);this._smoothPinchLog=c,this._prevPinchDist=o.dist,this.callbacks.onPinch?.(l,o.midX,o.midY)}else this._prevPinchDist=o.dist;return}let r=performance.now();if(this._tapCandidate&&this._tapCandidate.id===e.pointerId){this._tapCandidate.totalTravel+=a;let o=Math.hypot(e.clientX-this._tapCandidate.startX,e.clientY-this._tapCandidate.startY);(this._tapCandidate.totalTravel>=12||o>=12)&&(this._tapCandidate=null)}r<this._pinchGuardUntil||(t.dragStarted?(i!==0||s!==0)&&this.callbacks.onDrag?.(i,s):t.totalTravel>=2.5&&(t.dragStarted=!0,this.callbacks.onDrag?.(i,s)))}_finishPointer(e,t){if(this._disposed)return;let i=this.pointers.size,s=this.pointers.delete(e.pointerId);try{this.canvasEl.hasPointerCapture?.(e.pointerId)&&this.canvasEl.releasePointerCapture(e.pointerId)}catch{}if(!s)return;let a=performance.now();if(i>=2||this._wasPinching){this._pinchGuardUntil=a+180,this._prevPinchDist=0,this._smoothPinchLog=0,this._tapCandidate=null;for(let o of this.pointers.values())o.startX=o.x,o.startY=o.y,o.totalTravel=0,o.dragStarted=!1;this.pointers.size===0&&(this._wasPinching=!1);return}let r=this._tapCandidate;if(this._tapCandidate=null,!t&&r&&r.id===e.pointerId&&a>=this._pinchGuardUntil){let o=a-r.downTime,l=Math.hypot(e.clientX-r.startX,e.clientY-r.startY);if(r.totalTravel<12&&l<12&&o<320){let c=this._lastTap;c&&a-c.time<360&&Math.hypot(e.clientX-c.x,e.clientY-c.y)<40?(this._lastTap=null,this.callbacks.onDoubleTap?.(e.clientX,e.clientY)):(this._lastTap={time:a,x:e.clientX,y:e.clientY},this.callbacks.onTap?.(e.clientX,e.clientY))}}}_handlePointerUp(e){this._finishPointer(e,!1)}_handlePointerCancel(e){this._finishPointer(e,!0)}_handlePointerLeave(e){this._disposed||e.pointerType==="mouse"&&this.pointers.size===0&&this.callbacks.onHover?.(null,null)}_handleWheel(e){if(this._disposed)return;e.cancelable&&e.preventDefault();let t=e.deltaY;e.deltaMode===1?t*=18:e.deltaMode===2&&(t*=120),this.callbacks.onWheel?.(t,e.clientX,e.clientY)}_handleKeyDown(e){if(this._disposed||e.metaKey||e.ctrlKey||e.altKey||fd(e.target)||fd(document.activeElement))return;let t=e.key,i=null;if(t==="ArrowLeft"?i={type:"spin",dx:1,dy:0,key:t}:t==="ArrowRight"?i={type:"spin",dx:-1,dy:0,key:t}:t==="ArrowUp"?i={type:"spin",dx:0,dy:1,key:t}:t==="ArrowDown"?i={type:"spin",dx:0,dy:-1,key:t}:t==="+"||t==="="?i={type:"zoom",direction:"in",key:t}:t==="-"||t==="_"?i={type:"zoom",direction:"out",key:t}:t==="Escape"?i={type:"escape",key:t}:t>="1"&&t<="8"&&(i={type:"pad",index:Number(t)-1,key:t}),!i)return;this.callbacks.onKeyAction?.(i)!==!1&&(i.type==="spin"||i.type==="zoom")&&e.preventDefault()}dispose(){if(this._disposed)return;this._disposed=!0,this.pointers.clear(),this._tapCandidate=null,this._lastTap=null;let e=this.canvasEl;e&&(e.removeEventListener("pointerdown",this._onPointerDown),e.removeEventListener("pointermove",this._onPointerMove),e.removeEventListener("pointerup",this._onPointerUp),e.removeEventListener("pointercancel",this._onPointerCancel),e.removeEventListener("pointerleave",this._onPointerLeave),e.removeEventListener("touchstart",this._onTouchPrevent),e.removeEventListener("touchmove",this._onTouchPrevent),e.removeEventListener("gesturestart",this._onGesturePrevent),e.removeEventListener("gesturechange",this._onGesturePrevent),e.removeEventListener("wheel",this._onWheel)),window.removeEventListener("keydown",this._onKeyDown)}};var cr=["daylight","realtime","night"],q_=new Set(["explorer","navigator","scholar"]);function $_(n){return Array.isArray(n)?n:n&&Array.isArray(n.countries)?n.countries:n&&typeof n=="object"?Object.values(n):[]}function X_(n){return Array.isArray(n?.music?.instruments)&&n.music.instruments.length?n.music.instruments:Array.isArray(n?.instruments)&&n.instruments.length?n.instruments:[]}function Pl(n,e){if(typeof e=="number"&&Number.isFinite(e))return Math.max(0,Math.floor(e));if(!e||typeof e!="string")return 0;let t=e.toLowerCase().trim(),i=X_(n);for(let s=0;s<i.length;s++){let a=i[s];if(typeof a=="string"){let r=a.toLowerCase().replace(/[^a-z0-9]+/g,"_");if(a.toLowerCase()===t||r===t)return s}else if(a&&typeof a=="object"&&[a.id,a.voice,a.voiceType,a.key,a.name,a.name?String(a.name).toLowerCase().replace(/[^a-z0-9]+/g,"_"):""].filter(Boolean).some(o=>String(o).toLowerCase()===t))return s}return 0}function Y_(n){let e=0,t=-1,i=(s,a,r=0)=>{let o=Math.max(0,Math.min(7,Number(a)||0)),l=performance.now();if(o===t&&l-e<35)return;t=o,e=l,n.unlock();let c=Pl(s,r);return n.playScalePad(s,o,c)};return{unlock:()=>n.unlock(),getContext:()=>n.getContext(),getMelodicBus:()=>n.getMelodicBus(),notifyExternalAudioActivity:(s,a)=>n.notifyExternalAudioActivity(s,a),getScaleNotes:s=>n.getScaleNotes(s),playNote:(s,a,r)=>(n.unlock(),n.playNote(s,a,r)),playScalePad:(s,a,r=0)=>i(s,a,r),playScaleNote:(s,a,r=0)=>i(s,a,r),playPadNote:(s,a,r=0)=>i(s,a,r),playTraditionalMelody:(s,a=void 0)=>{if(n.unlock(),typeof a=="string"||typeof a=="number")return n.playTraditionalMelody(s,{instrumentIndex:Pl(s,a)});if(a&&typeof a=="object"){let r=a.instrumentIndex!=null?Pl(s,a.instrumentIndex):0;return n.playTraditionalMelody(s,{...a,instrumentIndex:r})}return n.playTraditionalMelody(s)},stop:()=>n.stopMelody(),stopMelody:()=>n.stopMelody(),isPlaying:()=>!!n.getStatus?.().playingMelody,playSelectionChime:s=>(n.unlock(),n.playSelectionChime(s)),playStampSound:()=>(n.unlock(),n.playStampSound()),playQuestSuccess:()=>(n.unlock(),n.playQuestSuccess()),playQuestHint:()=>(n.unlock(),n.playQuestHint()),playRadioWhisper:s=>(n.unlock(),n.playRadioWhisper(s)),setMuted:s=>n.setMuted(s),isMuted:()=>n.isMuted(),getTrackInfo:(s,a=null)=>typeof n.getTrackInfo=="function"?n.getTrackInfo(s,a):s?.musicTrack||null,getMusicTrack:s=>typeof n.getTrackInfo=="function"?n.getTrackInfo(s):typeof n.getMusicTrack=="function"?n.getMusicTrack(s):s?.musicTrack||null,getTrackForCountry:s=>typeof n.getTrackInfo=="function"?n.getTrackInfo(s):typeof n.getTrackForCountry=="function"?n.getTrackForCountry(s):s?.musicTrack||null,getInstrumentMeta:s=>typeof n.getInstrumentMeta=="function"?n.getInstrumentMeta(s):null,getCountryInstruments:s=>typeof n.getCountryInstruments=="function"?n.getCountryInstruments(s):null,setInstrument:s=>n.setInstrument?.(s),getAnalyserData:()=>n.getAnalyserData(),getFrequencyData:s=>{let a=n.getAnalyserData();if(s&&a&&s.length){let r=Math.min(s.length,a.length);for(let o=0;o<r;o++)s[o]=a[o];return s}return a},getStatus:()=>n.getStatus(),wasRecentlyTriggeredPad:s=>s===t&&performance.now()-e<45}}function Z_(){if(typeof navigator>"u"||!("serviceWorker"in navigator))return;let{protocol:n,hostname:e}=window.location;(n==="https:"||e==="localhost"||e==="127.0.0.1")&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}function j_(){let n=document.getElementById("atlas-loader");n&&(n.classList.add("is-hidden","hidden"),n.setAttribute("aria-hidden","true"))}function K_(n){let e=document.getElementById("atlas-loader");if(!e)return;let t=e.querySelector(".loader-sub");t&&(t.textContent=`Unable to initialize atlas: ${n?.message||"Load error"}`)}async function kl(n){let e=await fetch(n);if(!e.ok)throw new Error(`Failed to fetch ${n} (${e.status})`);return e.json()}async function Bs(n){try{let e=await fetch(n);return e.ok?await e.json():null}catch{return null}}function md(n){let e=new Map;if(!n||typeof n!="object")return e;let t=n.byIso2||n.countries||n.tracks||n.greetings||n;if(Array.isArray(t))for(let i of t){let s=String(i?.iso2||i?.code||"").toUpperCase();s&&e.set(s,i)}else if(t&&typeof t=="object")for(let[i,s]of Object.entries(t)){if(!s||typeof s!="object")continue;let a=String(s.iso2||i).toUpperCase();a.length===2&&e.set(a,s)}return e}async function J_(){let n=document.getElementById("globe-container"),e=document.getElementById("label-canvas"),t=document.getElementById("atlas-hud"),i=document.getElementById("quest-banner-root"),s=document.getElementById("dossier-root"),a=document.getElementById("modal-root"),[r,o,l,c,h,d,u]=await Promise.all([kl("./data/countries.json"),kl("./data/world-geo.json"),kl("./data/flags.json"),Bs("./data/audio-music.json"),Bs("./assets/audio/music/manifest.json"),Bs("./data/audio-greetings.json"),Bs("./assets/audio/greetings/manifest.json")]),p=c||h||null,g=d||u||null,_=md(p),m=md(g),f=$_(r),b=new Map;for(let I of f){if(!I)continue;let z=String(I.iso2||I.code||I.cca2||"").toUpperCase();if(!z)continue;let ne={...I,iso2:z};!ne.musicTrack&&_.has(z)&&(ne.musicTrack=_.get(z)),!ne.greetingAudio&&m.has(z)&&(ne.greetingAudio=m.get(z)),b.set(z,ne)}let y=[...b.values()],v=!1,A=null,w=null,M="satellite",C="navigator",T="daylight",x=!1,L=!1,k=null,D=!1,O=new Map,X=0,B={iso2:null,admin1:null,landmarks:[],activeLandmarkIndex:-1,activeLandmark:null},Y=new ja;if(p)try{Y.loadManifests?.(p)}catch{}let G=Y_(Y),te=new Ka(Y);if(g)try{te.setManifest?.(g)}catch{}let ce=()=>{Y.unlock()};document.addEventListener("pointerdown",ce,{capture:!0,once:!0});let K=null,ve=null,se=null,V=null,Z=null,de=null;function ae(){if(!K||!se)return;let{dxPx:I=0,dyPx:z=0}=se.getLayoutOffsets();K.setViewportOffset(I,z)}async function ye(I){let z=String(I||"").trim().toUpperCase();if(!z)return null;if(O.has(z))return O.get(z);let ne=Bs(`./data/admin1/${z}.json`).then(fe=>(O.set(z,fe||null),fe||null));return O.set(z,ne),ne}function Le(){X+=1,B={iso2:null,admin1:null,landmarks:[],activeLandmarkIndex:-1,activeLandmark:null},V?.hideLandmarkSpotlight?.(),typeof K?.clearCountryDetail=="function"?K.clearCountryDetail():K?.setCountryDetail?.(null,null),typeof ve?.clearCountryDetail=="function"?ve.clearCountryDetail():ve?.setCountryDetail?.(null,null)}function Ie(I,z=null){let ne=z||(A?b.get(A):null);if(!ne)return null;let fe=Array.isArray(ne.landmarks)?ne.landmarks:[],re=-1,be=null;if(typeof I=="number"&&Number.isFinite(I))re=Math.floor(I),be=fe[re]||null;else if(I&&typeof I=="object"){let Re=I.landmark||I;be=Re,typeof I.index=="number"&&I.index>=0?re=I.index:re=fe.findIndex(He=>He===Re||He?.name&&Re?.name&&He.name===Re.name),re<0&&(re=0)}return be?(B.activeLandmarkIndex=re,B.activeLandmark=be,Y.unlock(),Y.playSelectionChime(ne),typeof K?.focusLandmark=="function"?K.focusLandmark(be,{fly:!0,notify:!1}):Number.isFinite(Number(be.lat))&&Number.isFinite(Number(be.lon??be.lng))&&K?.flyToLatLon?.(Number(be.lat),Number(be.lon??be.lng),13.8,{durationMs:750}),se?.setActiveLandmark?.(re),V?.showLandmarkSpotlight?.(be,ne,{index:re,total:Math.max(1,fe.length),onPrev:()=>{fe.length>1&&Ie((re-1+fe.length)%fe.length,ne)},onNext:()=>{fe.length>1&&Ie((re+1)%fe.length,ne)},onClose:()=>{B.activeLandmarkIndex=-1,B.activeLandmark=null,se?.setActiveLandmark?.(-1)}}),be):null}function Je(I){if(!I)return;let z=I.iso2,ne=++X,fe=Array.isArray(I.landmarks)?I.landmarks:[],re=O.get(z),be=re&&typeof re.then!="function"?re:null;B={iso2:z,admin1:be,landmarks:fe,activeLandmarkIndex:-1,activeLandmark:null},K?.setCountryDetail?.(z,{admin1:be,landmarks:fe}),ve?.setCountryDetail?.(z,{admin1:be,landmarks:fe}),be&&se?.setAdmin1Data?.(z,be),be||ye(z).then(Re=>{ne!==X||A!==z||(B.admin1=Re,K?.setCountryDetail?.(z,{admin1:Re,landmarks:fe}),ve?.setCountryDetail?.(z,{admin1:Re,landmarks:fe}),se?.setAdmin1Data?.(z,Re))}).catch(()=>{})}function De(){A=null,Le(),K&&(K.setViewportOffset(0,0),K.clearSelection()),ve?.setSelected?.(null),Y.stopMelody(),te.stop()}function Ge(){se?.isOpen()&&se.close(),De()}function N(I,z={}){let{fly:ne=!0,openDossier:fe=!0,silent:re=!1,recordStamp:be=!0,source:Re=null,landmarkIndex:He=-1}=z||{},P=String(I||"").trim().toUpperCase(),oe=b.get(P);if(!oe)return null;let j=w&&w.iso2!==P?w:null,ee=j?Math.round(Oh(j.lat,j.lon,oe.lat,oe.lon)):null;if(be&&Z?.recordVisit(oe),!re&&Re!=="tour"&&Re!=="quest-win"&&(Y.unlock(),Y.playSelectionChime(oe)),A=P,w=oe,V?.updateHover(null,null,null),V?.hideLandmarkSpotlight?.(),fe){let pe=Z?Z.getVisitedSet().has(P):!1;se?.open(oe,{depthTier:C,prevCountry:j,distanceKm:ee,isVisited:pe}),ae()}else se?.isOpen()&&(se.close(),K?.setViewportOffset(0,0));return K?.selectCountry(P,{fly:ne,prevIso2:j?j.iso2:null}),ve?.setSelected?.(P),Je(oe),Number.isFinite(He)&&He>=0&&Array.isArray(oe.landmarks)&&oe.landmarks[He]&&setTimeout(()=>{A===P&&Ie(He,oe)},360),Z&&V?.setTourUI(Z.isTourActive()),oe}function Xe(I){let z=String(I||"navigator").toLowerCase();return q_.has(z)&&(C=z,Z?.saveDepth(z),V?.setDepthUI(z),se?.setDepthTier(z)),C}function xe(I){let z=String(I||"satellite").toLowerCase(),ne=Xa[z]?z:"satellite";return M=ne,K?.setLens(ne),V?.setLensUI(ne),M}function ke(I){let z=String(I||"daylight").toLowerCase(),ne=z==="day"?"daylight":z==="live"||z==="terminator"?"realtime":cr.includes(z)?z:"daylight";return T=ne,K?.setSunMode(ne),V?.setSunModeUI(ne),T}function Me(){let I=cr.indexOf(T),z=cr[(I+1)%cr.length];return ke(z)}function je(I){x=!!I;let z=Z?Z.getVisitedSet():new Set;return K?.setFogOfWar(x,z),V?.setFogUI(x),x}function Ee(I){return L=!!I,k=null,L&&Y.unlock(),K?.setRadioSpinEnabled(L),V?.setRadioUI(L,null),L}function R(){return D=!D,Y.setMuted(D),te.setMuted(D),V?.setMuteUI(D),D}function S(I){Y.unlock();let z=String(I||"").toLowerCase();z==="passport"?Z?.openPassport():z==="quests"&&Z?.openQuests()}function W(){Z?.closeModal()}function Q(I){Y.unlock(),se?.isOpen()&&Ge();let z=String(I||"mystery").toLowerCase();z==="borderhop"||z==="border-hop"?Z?.startBorderHopQuest():z==="trail"||z==="instrument-trail"?Z?.startTrailQuest():Z?.startMysteryQuest(),V?.setTourUI(!!Z?.isTourActive())}function ie(){if(Y.unlock(),!Z)return!1;!Z.isTourActive()&&se?.isOpen()&&Ge(),Z.toggleTour();let I=Z.isTourActive();return V?.setTourUI(I),I}K=new $a(n,{countries:y,geoData:o,onHoverCountry:(I,z,ne)=>{V?.updateHover(I,z,ne),ve?.setHovered?.(I?I.iso2:null)},onSelectLandmark:(I,z)=>{let ne=z||(A?b.get(A):null);Ie(I,ne)},onReticleCountry:I=>{if(!L)return;V?.setRadioUI(!0,I||null);let z=I?.iso2||null;z&&z!==k?(k=z,Y.playRadioWhisper(I)):z||(k=null)}}),await K.init(),ve=new Ya(e,K,y),se=new nr(s,{flagsMap:l,geoData:o,ethnoAudio:G,speechEngine:te,countries:y,onSelectNeighbor:I=>{Y.unlock(),N(I,{fly:!0})},onSelectLandmark:(I,z)=>{let ne=A?b.get(A):null;Ie(Number.isFinite(z)?z:I,ne)},onClose:()=>{De()},onStampClick:()=>{S("passport")},onExpandedChange:()=>{ae()}}),V=new sr(t,{countries:y,flagsMap:l,lensConfigs:Xa,onSelectCountry:(I,z={})=>{Y.unlock(),N(I,{fly:!0,landmarkIndex:Number.isFinite(z?.landmarkIndex)?z.landmarkIndex:-1})},onSetLens:I=>xe(I),onSetDepth:I=>Xe(I),onCycleSunMode:()=>Me(),onToggleFog:()=>je(!x),onToggleRadioSpin:()=>Ee(!L),onOpenPassport:()=>S("passport"),onOpenQuests:()=>S("quests"),onToggleTour:()=>ie(),onToggleMute:()=>R(),onZoomIn:()=>{Y.unlock(),K.zoomBy(.78)},onZoomOut:()=>{Y.unlock(),K.zoomBy(1.28)},onResetView:()=>{K.resetNorth()}}),Z=new or({modalRootEl:a,bannerRootEl:i,countries:y,flagsMap:l,globeEngine:K,ethnoAudio:G,speechEngine:te,onSelectCountry:(I,z)=>{N(I,z)},onPassportChange:({visitedSet:I,rank:z})=>{V?.updatePassportBadge(I?.size||0,y.length,z?.name),K?.updateVisitedSet(I),A&&se?.isOpen()&&se.setVisited(!!I?.has(A))},onToast:(I,z)=>{V?.showToast(I,z)}}),i&&i.addEventListener("click",()=>{queueMicrotask(()=>{V?.setTourUI(!!Z?.isTourActive())})});let J=Z.getSavedDepth();Xe(J||"navigator"),xe("satellite"),ke("daylight"),je(!1),Ee(!1),V.setMuteUI(!1),V.setTourUI(!1);let Se=Z.getVisitedSet(),ue=Z.getRank();V.updatePassportBadge(Se.size,y.length,ue?.name),K.updateVisitedSet(Se);let _e=K.renderer?.domElement||n;de=new lr(_e,{onDrag:(I,z)=>{K.applyDragDelta(I,z)},onPinch:I=>{K.applyPinchScale(I)},onWheel:I=>{K.applyWheelDelta(I)},onHover:(I,z)=>{K.hoverAtScreen(I,z)},onTap:(I,z)=>{Y.unlock();let ne=ve?.pickLandmarkLabelAtScreen?.(I,z);if(ne){let He=ne.country||(A?b.get(A):null);Ie(ne,He);return}let fe=K?.pickLandmarkAtScreen?.(I,z);if(fe){let He=fe.country||(A?b.get(A):null);Ie(fe,He);return}let re=K.pickAtScreen(I,z);if(!re)return;let be=b.get(re);if(!be)return;let Re=Z.handleCountryClick(be);V.setTourUI(Z.isTourActive()),Re?.consumed||N(re,{fly:!0})},onDoubleTap:(I,z)=>{Y.unlock();let ne=K.pickAtScreen(I,z),fe=K.getCameraState();if(ne&&b.has(ne)){let re=b.get(ne),be=Math.max(12.2,(fe.distance||22)*.68);K.flyToLatLon(re.lat,re.lon,be,{durationMs:620})}else K.zoomBy(.72)},onKeyAction:I=>{if(!I)return!1;if(I.type==="spin")return K.applyDragDelta(I.dx*36,I.dy*26),!0;if(I.type==="zoom")return K.zoomBy(I.direction==="in"?.84:1.19),!0;if(I.type==="escape")return Z.isModalOpen()?(Z.closeModal(),!0):V?.isLandmarkSpotlightOpen?.()?(V.hideLandmarkSpotlight(!0),!0):se.isOpen()?(Ge(),!0):!1;if(I.type==="pad"&&se.isOpen()&&A){let z=b.get(A);if(!z)return!1;let ne=s?.querySelector(`.scale-pad-btn[data-pad-index="${I.index}"]`);return ne&&(ne.classList.remove("is-pressed"),ne.offsetWidth,ne.classList.add("is-pressed"),setTimeout(()=>ne.classList.remove("is-pressed"),260)),G.wasRecentlyTriggeredPad(I.index)||G.playScaleNote(z,I.index,se._selectedInstrumentId),!0}return!1}});let We=()=>{K.resize(),ve.resize(),ae()};window.addEventListener("resize",We),window.addEventListener("orientationchange",()=>{setTimeout(We,120)}),Z_(),v=!0,j_(),window.__ATLAS__={isReady:()=>v,getState:()=>{let I=Z?Z.getVisitedSet():new Set;return{ready:v,countryCount:y.length,selectedIso2:A,lens:M,depthTier:C,sunMode:T,fogOfWar:x,radioSpin:L,tourActive:!!Z?.isTourActive(),visitedCount:I.size,rank:Z?Z.getRank():null,camera:K?K.getCameraState():null,activeQuest:Z?Z.getActiveQuestState():null}},getCountry:I=>{let z=String(I||"").trim().toUpperCase();return b.get(z)||null},selectCountry:(I,z)=>N(I,z),closeDossier:()=>Ge(),getCountryDetailState:()=>({iso2:B.iso2,admin1Loaded:!!B.admin1,admin1Count:B.admin1?.count??B.admin1?.states?.length??0,admin1:B.admin1,landmarks:B.landmarks,landmarkCount:B.landmarks.length,activeLandmarkIndex:B.activeLandmarkIndex,activeLandmark:B.activeLandmark,spotlightOpen:!!V?.isLandmarkSpotlightOpen?.()}),selectLandmark:I=>Ie(I),closeLandmarkSpotlight:()=>V?.hideLandmarkSpotlight?.(!0),setLens:I=>xe(I),setDepth:I=>Xe(I),setSunMode:I=>ke(I),setFogOfWar:I=>je(I),setRadioSpin:I=>Ee(I),openModal:I=>S(I),closeModal:()=>W(),startQuest:I=>Q(I),toggleTour:()=>ie(),focusLatLonImmediate:(I,z,ne=22)=>K.focusLatLonImmediate(I,z,ne),projectLatLon:(I,z)=>K.projectLatLon(I,z),pickAtScreen:(I,z)=>K.pickAtScreen(I,z),getAudioStatus:()=>({ethno:Y.getStatus(),speech:te.getStatus()}),_dispose:()=>{de?.dispose(),ve?.dispose(),K?.dispose()}}}J_().catch(n=>{console.error("[Living World Atlas] Boot failed:",n),K_(n)});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
