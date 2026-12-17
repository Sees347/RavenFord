/**
 * Three.js r171 | Copyright (c) 2010-2024 three.js authors
 * SPDX-License-Identifier: MIT
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
const THREE=(()=>{ "use strict";var t4=0,TP=1,i4=2;var Xl=1,a4=2,Gn=3,Tn=0,na=1,ai=2,xs=0,or=1,po=2,RP=3,IP=4,n4=5,R0=100,s4=101,r4=102,d4=103,o4=104,c4=200,l4=201,f4=202,h4=203,np=204,sp=205,p4=206,u4=207,D4=208,L4=209,P4=210,A4=211,b4=212,$4=213,H4=214,Cp=0,Ep=1,Sp=2,cr=3,Fp=4,gp=5,Qp=6,Xp=7,MP=0,m4=1,B4=2,ys=0,T4=1,R4=2,I4=3,M4=4,C4=5,E4=6,S4=7,lP="attached",F4="detached",CP=300,$r=301,Hr=302,Jp=303,xp=304,Jl=306,Yn=1e3,Un=1001,wd=1002,ji=1003,yp=1004;var mr=1005;var ia=1006,uo=1007;var Rn=1008;var On=1009,EP=1010,SP=1011,Do=1012,Up=1013,F0=1014,dn=1015,Lo=1016,Np=1017,Yp=1018,Br=1020,FP=35902,gP=1021,QP=1022,Ua=1023,XP=1024,JP=1025,dr=1026,lr=1027,_p=1028,vp=1029,xP=1030,jp=1031;var qp=1033,xl=33776,yl=33777,Ul=33778,Nl=33779,Kp=35840,Vp=35841,Zp=35842,Gp=35843,Op=36196,kp=37492,wp=37496,zp=37808,Wp=37809,eu=37810,tu=37811,iu=37812,au=37813,nu=37814,su=37815,ru=37816,du=37817,ou=37818,cu=37819,lu=37820,fu=37821,Yl=36492,hu=36494,pu=36495,yP=36283,uu=36284,Du=36285,Lu=36286;var fr=2300,hr=2301,ap=2302,fP=2400,hP=2401,pP=2402,g4=2500;var UP=0,_l=1,Po=2,Q4=3200,X4=3201;var NP=0,J4=1,In="",pi="srgb",qi="srgb-linear",wc="linear",Xt="srgb";var rr=7680;var uP=519,x4=512,y4=513,U4=514,YP=515,N4=516,Y4=517,_4=518,v4=519,rp=35044;var _P="300 es",Nn=2e3,zc=2001,Es=class{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(i)===-1&&a[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;let a=this._listeners;return a[e]!==void 0&&a[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let s=n.indexOf(i);s!==-1&&n.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let a=this._listeners[e.type];if(a!==void 0){e.target=this;let n=a.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,e);e.target=null}}},Zi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pB=1234567,Zc=Math.PI/180,pr=180/Math.PI;function sn(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Zi[t&255]+Zi[t>>8&255]+Zi[t>>16&255]+Zi[t>>24&255]+"-"+Zi[e&255]+Zi[e>>8&255]+"-"+Zi[e>>16&15|64]+Zi[e>>24&255]+"-"+Zi[i&63|128]+Zi[i>>8&255]+"-"+Zi[i>>16&255]+Zi[i>>24&255]+Zi[a&255]+Zi[a>>8&255]+Zi[a>>16&255]+Zi[a>>24&255]).toLowerCase()}function ft(t,e,i){return Math.max(e,Math.min(i,t))}function vP(t,e){return(t%e+e)%e}function m3(t,e,i,a,n){return a+(t-e)*(n-a)/(i-e)}function B3(t,e,i){return t!==e?(i-t)/(e-t):0}function Gc(t,e,i){return(1-i)*t+i*e}function T3(t,e,i,a){return Gc(t,e,1-Math.exp(-i*a))}function R3(t,e=1){return e-Math.abs(vP(t,e*2)-e)}function I3(t,e,i){return t<=e?0:t>=i?1:(t=(t-e)/(i-e),t*t*(3-2*t))}function M3(t,e,i){return t<=e?0:t>=i?1:(t=(t-e)/(i-e),t*t*t*(t*(t*6-15)+10))}function C3(t,e){return t+Math.floor(Math.random()*(e-t+1))}function E3(t,e){return t+Math.random()*(e-t)}function S3(t){return t*(.5-Math.random())}function F3(t){t!==void 0&&(pB=t);let e=pB+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function g3(t){return t*Zc}function Q3(t){return t*pr}function X3(t){return(t&t-1)===0&&t!==0}function J3(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function x3(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function y3(t,e,i,a,n){let s=Math.cos,r=Math.sin,d=s(i/2),o=r(i/2),c=s((e+a)/2),l=r((e+a)/2),f=s((e-a)/2),h=r((e-a)/2),p=s((a-e)/2),D=r((a-e)/2);switch(n){case"XYX":t.set(d*l,o*f,o*h,d*c);break;case"YZY":t.set(o*h,d*l,o*f,d*c);break;case"ZXZ":t.set(o*f,o*h,d*l,d*c);break;case"XZX":t.set(d*l,o*D,o*p,d*c);break;case"YXY":t.set(o*p,d*l,o*D,d*c);break;case"ZYZ":t.set(o*D,o*p,d*l,d*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Bn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Qt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Tr={DEG2RAD:Zc,RAD2DEG:pr,generateUUID:sn,clamp:ft,euclideanModulo:vP,mapLinear:m3,inverseLerp:B3,lerp:Gc,damp:T3,pingpong:R3,smoothstep:I3,smootherstep:M3,randInt:C3,randFloat:E3,randFloatSpread:S3,seededRandom:F3,degToRad:g3,radToDeg:Q3,isPowerOfTwo:X3,ceilPowerOfTwo:J3,floorPowerOfTwo:x3,setQuaternionFromProperEuler:y3,normalize:Qt,denormalize:Bn},le=class t{constructor(e=0,i=0){t.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let i=this.x,a=this.y,n=e.elements;return this.x=n[0]*i+n[3]*a+n[6],this.y=n[1]*i+n[4]*a+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ft(this.x,e.x,i.x),this.y=ft(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ft(this.x,e,i),this.y=ft(this.y,e,i),this}clampLength(e,i){let a=this.length();return this.divideScalar(a||1).multiplyScalar(ft(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let a=this.dot(e)/i;return Math.acos(ft(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,a=this.y-e.y;return i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){let a=Math.cos(i),n=Math.sin(i),s=this.x-e.x,r=this.y-e.y;return this.x=s*a-r*n+e.x,this.y=s*n+r*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class t{constructor(e,i,a,n,s,r,d,o,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,a,n,s,r,d,o,c)}set(e,i,a,n,s,r,d,o,c){let l=this.elements;return l[0]=e,l[1]=n,l[2]=d,l[3]=i,l[4]=s,l[5]=o,l[6]=a,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let i=this.elements,a=e.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],this}extractBasis(e,i,a){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let a=e.elements,n=i.elements,s=this.elements,r=a[0],d=a[3],o=a[6],c=a[1],l=a[4],f=a[7],h=a[2],p=a[5],D=a[8],b=n[0],L=n[3],u=n[6],P=n[1],A=n[4],$=n[7],B=n[2],M=n[5],R=n[8];return s[0]=r*b+d*P+o*B,s[3]=r*L+d*A+o*M,s[6]=r*u+d*$+o*R,s[1]=c*b+l*P+f*B,s[4]=c*L+l*A+f*M,s[7]=c*u+l*$+f*R,s[2]=h*b+p*P+D*B,s[5]=h*L+p*A+D*M,s[8]=h*u+p*$+D*R,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){let e=this.elements,i=e[0],a=e[1],n=e[2],s=e[3],r=e[4],d=e[5],o=e[6],c=e[7],l=e[8];return i*r*l-i*d*c-a*s*l+a*d*o+n*s*c-n*r*o}invert(){let e=this.elements,i=e[0],a=e[1],n=e[2],s=e[3],r=e[4],d=e[5],o=e[6],c=e[7],l=e[8],f=l*r-d*c,h=d*o-l*s,p=c*s-r*o,D=i*f+a*h+n*p;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/D;return e[0]=f*b,e[1]=(n*c-l*a)*b,e[2]=(d*a-n*r)*b,e[3]=h*b,e[4]=(l*i-n*o)*b,e[5]=(n*s-d*i)*b,e[6]=p*b,e[7]=(a*o-c*i)*b,e[8]=(r*i-a*s)*b,this}transpose(){let e,i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,a,n,s,r,d){let o=Math.cos(s),c=Math.sin(s);return this.set(a*o,a*c,-a*(o*r+c*d)+r+e,-n*c,n*o,-n*(-c*r+o*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(xL.makeScale(e,i)),this}rotate(e){return this.premultiply(xL.makeRotation(-e)),this}translate(e,i){return this.premultiply(xL.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){let i=Math.cos(e),a=Math.sin(e);return this.set(i,-a,0,a,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){let i=this.elements,a=e.elements;for(let n=0;n<9;n++)if(i[n]!==a[n])return!1;return!0}fromArray(e,i=0){for(let a=0;a<9;a++)this.elements[a]=e[a+i];return this}toArray(e=[],i=0){let a=this.elements;return e[i]=a[0],e[i+1]=a[1],e[i+2]=a[2],e[i+3]=a[3],e[i+4]=a[4],e[i+5]=a[5],e[i+6]=a[6],e[i+7]=a[7],e[i+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xL=new rt;function jP(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function zd(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function j4(){let t=zd("canvas");return t.style.display="block",t}var uB={};function Rr(t){t in uB||(uB[t]=!0,console.warn(t))}function q4(t,e,i){return new Promise(function(a,n){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:n();break;case t.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:a()}}setTimeout(s,i)})}function K4(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function V4(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var DB=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),LB=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U3(){let t={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Xt&&(n.r=Ms(n.r),n.g=Ms(n.g),n.b=Ms(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Xt&&(n.r=kd(n.r),n.g=kd(n.g),n.b=kd(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===In?wc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],a=[.3127,.329];return t.define({[qi]:{primaries:e,whitePoint:a,transfer:wc,toXYZ:DB,fromXYZ:LB,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:e,whitePoint:a,transfer:Xt,toXYZ:DB,fromXYZ:LB,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),t}var At=U3();function Ms(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function kd(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var xd,dp=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xd===void 0&&(xd=zd("canvas")),xd.width=e.width,xd.height=e.height;let a=xd.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=xd}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let i=zd("canvas");i.width=e.width,i.height=e.height;let a=i.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let n=a.getImageData(0,0,e.width,e.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Ms(s[r]/255)*255;return a.putImageData(n,0,0),i}else if(e.data){let i=e.data.slice(0);for(let a=0;a<i.length;a++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[a]=Math.floor(Ms(i[a]/255)*255):i[a]=Ms(i[a]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},N3=0,Wc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:N3++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,d=n.length;r<d;r++)n[r].isDataTexture?s.push(yL(n[r].image)):s.push(yL(n[r]))}else s=yL(n);a.url=s}return i||(e.images[this.uuid]=a),a}};function yL(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?dp.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Y3=0,Mi=class t extends Es{constructor(e=t.DEFAULT_IMAGE,i=t.DEFAULT_MAPPING,a=Un,n=Un,s=ia,r=Rn,d=Ua,o=On,c=t.DEFAULT_ANISOTROPY,l=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y3++}),this.uuid=sn(),this.name="",this.source=new Wc(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=d,this.internalFormat=null,this.type=o,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let a={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==CP)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case wd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case wd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=CP;Mi.DEFAULT_ANISOTROPY=1;var $t=class t{constructor(e=0,i=0,a=0,n=1){t.prototype.isVector4=!0,this.x=e,this.y=i,this.z=a,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,a,n){return this.x=e,this.y=i,this.z=a,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let i=this.x,a=this.y,n=this.z,s=this.w,r=e.elements;return this.x=r[0]*i+r[4]*a+r[8]*n+r[12]*s,this.y=r[1]*i+r[5]*a+r[9]*n+r[13]*s,this.z=r[2]*i+r[6]*a+r[10]*n+r[14]*s,this.w=r[3]*i+r[7]*a+r[11]*n+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,a,n,s,o=e.elements,c=o[0],l=o[4],f=o[8],h=o[1],p=o[5],D=o[9],b=o[2],L=o[6],u=o[10];if(Math.abs(l-h)<.01&&Math.abs(f-b)<.01&&Math.abs(D-L)<.01){if(Math.abs(l+h)<.1&&Math.abs(f+b)<.1&&Math.abs(D+L)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let A=(c+1)/2,$=(p+1)/2,B=(u+1)/2,M=(l+h)/4,R=(f+b)/4,S=(D+L)/4;return A>$&&A>B?A<.01?(a=0,n=.707106781,s=.707106781):(a=Math.sqrt(A),n=M/a,s=R/a):$>B?$<.01?(a=.707106781,n=0,s=.707106781):(n=Math.sqrt($),a=M/n,s=S/n):B<.01?(a=.707106781,n=.707106781,s=0):(s=Math.sqrt(B),a=R/s,n=S/s),this.set(a,n,s,i),this}let P=Math.sqrt((L-D)*(L-D)+(f-b)*(f-b)+(h-l)*(h-l));return Math.abs(P)<.001&&(P=1),this.x=(L-D)/P,this.y=(f-b)/P,this.z=(h-l)/P,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ft(this.x,e.x,i.x),this.y=ft(this.y,e.y,i.y),this.z=ft(this.z,e.z,i.z),this.w=ft(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ft(this.x,e,i),this.y=ft(this.y,e,i),this.z=ft(this.z,e,i),this.w=ft(this.w,e,i),this}clampLength(e,i){let a=this.length();return this.divideScalar(a||1).multiplyScalar(ft(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this.z=e.z+(i.z-e.z)*a,this.w=e.w+(i.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},op=class extends Es{constructor(e=1,i=1,a={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new $t(0,0,e,i),this.scissorTest=!1,this.viewport=new $t(0,0,e,i);let n={width:e,height:i,depth:1};a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ia,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},a);let s=new Mi(n,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace);s.flipY=!1,s.generateMipmaps=a.generateMipmaps,s.internalFormat=a.internalFormat,this.textures=[];let r=a.count;for(let d=0;d<r;d++)this.textures[d]=s.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.depthTexture=a.depthTexture,this.samples=a.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,a=1){if(this.width!==e||this.height!==i||this.depth!==a){this.width=e,this.height=i,this.depth=a;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=i,this.textures[n].image.depth=a;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++)this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0;let i=Object.assign({},e.texture.image);return this.texture.source=new Wc(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends op{constructor(e=1,i=1,a={}){super(e,i,a),this.isWebGLRenderTarget=!0}},el=class extends Mi{constructor(e=null,i=1,a=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:a,depth:n},this.magFilter=ji,this.minFilter=ji,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cp=class extends Mi{constructor(e=null,i=1,a=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:a,depth:n},this.magFilter=ji,this.minFilter=ji,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(e=0,i=0,a=0,n=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=a,this._w=n}static slerpFlat(e,i,a,n,s,r,d){let o=a[n+0],c=a[n+1],l=a[n+2],f=a[n+3],h=s[r+0],p=s[r+1],D=s[r+2],b=s[r+3];if(d===0){e[i+0]=o,e[i+1]=c,e[i+2]=l,e[i+3]=f;return}if(d===1){e[i+0]=h,e[i+1]=p,e[i+2]=D,e[i+3]=b;return}if(f!==b||o!==h||c!==p||l!==D){let L=1-d,u=o*h+c*p+l*D+f*b,P=u>=0?1:-1,A=1-u*u;if(A>Number.EPSILON){let B=Math.sqrt(A),M=Math.atan2(B,u*P);L=Math.sin(L*M)/B,d=Math.sin(d*M)/B}let $=d*P;if(o=o*L+h*$,c=c*L+p*$,l=l*L+D*$,f=f*L+b*$,L===1-d){let B=1/Math.sqrt(o*o+c*c+l*l+f*f);o*=B,c*=B,l*=B,f*=B}}e[i]=o,e[i+1]=c,e[i+2]=l,e[i+3]=f}static multiplyQuaternionsFlat(e,i,a,n,s,r){let d=a[n],o=a[n+1],c=a[n+2],l=a[n+3],f=s[r],h=s[r+1],p=s[r+2],D=s[r+3];return e[i]=d*D+l*f+o*p-c*h,e[i+1]=o*D+l*h+c*f-d*p,e[i+2]=c*D+l*p+d*h-o*f,e[i+3]=l*D-d*f-o*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,a,n){return this._x=e,this._y=i,this._z=a,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){let a=e._x,n=e._y,s=e._z,r=e._order,d=Math.cos,o=Math.sin,c=d(a/2),l=d(n/2),f=d(s/2),h=o(a/2),p=o(n/2),D=o(s/2);switch(r){case"XYZ":this._x=h*l*f+c*p*D,this._y=c*p*f-h*l*D,this._z=c*l*D+h*p*f,this._w=c*l*f-h*p*D;break;case"YXZ":this._x=h*l*f+c*p*D,this._y=c*p*f-h*l*D,this._z=c*l*D-h*p*f,this._w=c*l*f+h*p*D;break;case"ZXY":this._x=h*l*f-c*p*D,this._y=c*p*f+h*l*D,this._z=c*l*D+h*p*f,this._w=c*l*f-h*p*D;break;case"ZYX":this._x=h*l*f-c*p*D,this._y=c*p*f+h*l*D,this._z=c*l*D-h*p*f,this._w=c*l*f+h*p*D;break;case"YZX":this._x=h*l*f+c*p*D,this._y=c*p*f+h*l*D,this._z=c*l*D-h*p*f,this._w=c*l*f-h*p*D;break;case"XZY":this._x=h*l*f-c*p*D,this._y=c*p*f-h*l*D,this._z=c*l*D+h*p*f,this._w=c*l*f+h*p*D;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){let a=i/2,n=Math.sin(a);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let i=e.elements,a=i[0],n=i[4],s=i[8],r=i[1],d=i[5],o=i[9],c=i[2],l=i[6],f=i[10],h=a+d+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(l-o)*p,this._y=(s-c)*p,this._z=(r-n)*p}else if(a>d&&a>f){let p=2*Math.sqrt(1+a-d-f);this._w=(l-o)/p,this._x=.25*p,this._y=(n+r)/p,this._z=(s+c)/p}else if(d>f){let p=2*Math.sqrt(1+d-a-f);this._w=(s-c)/p,this._x=(n+r)/p,this._y=.25*p,this._z=(o+l)/p}else{let p=2*Math.sqrt(1+f-a-d);this._w=(r-n)/p,this._x=(s+c)/p,this._y=(o+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let a=e.dot(i)+1;return a<Number.EPSILON?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,i){let a=this.angleTo(e);if(a===0)return this;let n=Math.min(1,i/a);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){let a=e._x,n=e._y,s=e._z,r=e._w,d=i._x,o=i._y,c=i._z,l=i._w;return this._x=a*l+r*d+n*c-s*o,this._y=n*l+r*o+s*d-a*c,this._z=s*l+r*c+a*o-n*d,this._w=r*l-a*d-n*o-s*c,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);let a=this._x,n=this._y,s=this._z,r=this._w,d=r*e._w+a*e._x+n*e._y+s*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=r,this._x=a,this._y=n,this._z=s,this;let o=1-d*d;if(o<=Number.EPSILON){let p=1-i;return this._w=p*r+i*this._w,this._x=p*a+i*this._x,this._y=p*n+i*this._y,this._z=p*s+i*this._z,this.normalize(),this}let c=Math.sqrt(o),l=Math.atan2(c,d),f=Math.sin((1-i)*l)/c,h=Math.sin(i*l)/c;return this._w=r*f+this._w*h,this._x=a*f+this._x*h,this._y=n*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,i,a){return this.copy(e).slerp(i,a)}random(){let e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),a=Math.random(),n=Math.sqrt(1-a),s=Math.sqrt(a);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(i),s*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class t{constructor(e=0,i=0,a=0){t.prototype.isVector3=!0,this.x=e,this.y=i,this.z=a}set(e,i,a){return a===void 0&&(a=this.z),this.x=e,this.y=i,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(PB.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(PB.setFromAxisAngle(e,i))}applyMatrix3(e){let i=this.x,a=this.y,n=this.z,s=e.elements;return this.x=s[0]*i+s[3]*a+s[6]*n,this.y=s[1]*i+s[4]*a+s[7]*n,this.z=s[2]*i+s[5]*a+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let i=this.x,a=this.y,n=this.z,s=e.elements,r=1/(s[3]*i+s[7]*a+s[11]*n+s[15]);return this.x=(s[0]*i+s[4]*a+s[8]*n+s[12])*r,this.y=(s[1]*i+s[5]*a+s[9]*n+s[13])*r,this.z=(s[2]*i+s[6]*a+s[10]*n+s[14])*r,this}applyQuaternion(e){let i=this.x,a=this.y,n=this.z,s=e.x,r=e.y,d=e.z,o=e.w,c=2*(r*n-d*a),l=2*(d*i-s*n),f=2*(s*a-r*i);return this.x=i+o*c+r*f-d*l,this.y=a+o*l+d*c-s*f,this.z=n+o*f+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let i=this.x,a=this.y,n=this.z,s=e.elements;return this.x=s[0]*i+s[4]*a+s[8]*n,this.y=s[1]*i+s[5]*a+s[9]*n,this.z=s[2]*i+s[6]*a+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ft(this.x,e.x,i.x),this.y=ft(this.y,e.y,i.y),this.z=ft(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ft(this.x,e,i),this.y=ft(this.y,e,i),this.z=ft(this.z,e,i),this}clampLength(e,i){let a=this.length();return this.divideScalar(a||1).multiplyScalar(ft(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this.z=e.z+(i.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){let a=e.x,n=e.y,s=e.z,r=i.x,d=i.y,o=i.z;return this.x=n*o-s*d,this.y=s*r-a*o,this.z=a*d-n*r,this}projectOnVector(e){let i=e.lengthSq();if(i===0)return this.set(0,0,0);let a=e.dot(this)/i;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return UL.copy(this).projectOnVector(e),this.sub(UL)}reflect(e){return this.sub(UL.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let a=this.dot(e)/i;return Math.acos(ft(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,a=this.y-e.y,n=this.z-e.z;return i*i+a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,a){let n=Math.sin(i)*e;return this.x=n*Math.sin(a),this.y=Math.cos(i)*e,this.z=n*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,a){return this.x=e*Math.sin(i),this.y=a,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){let i=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=a,this.z=n,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,i=Math.random()*2-1,a=Math.sqrt(1-i*i);return this.x=a*Math.cos(e),this.y=i,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},UL=new X,PB=new Oi,Xa=class{constructor(e=new X(1/0,1/0,1/0),i=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,a=e.length;i<a;i+=3)this.expandByPoint($n.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,a=e.count;i<a;i++)this.expandByPoint($n.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,a=e.length;i<a;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){let a=$n.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let s=a.getAttribute("position");if(i===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,d=s.count;r<d;r++)e.isMesh===!0?e.getVertexPosition(r,$n):$n.fromBufferAttribute(s,r),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sh.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Sh.copy(a.boundingBox)),Sh.applyMatrix4(e.matrixWorld),this.union(Sh)}let n=e.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,a;return e.normal.x>0?(i=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),i<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nc),Fh.subVectors(this.max,Nc),yd.subVectors(e.a,Nc),Ud.subVectors(e.b,Nc),Nd.subVectors(e.c,Nc),A0.subVectors(Ud,yd),b0.subVectors(Nd,Ud),ir.subVectors(yd,Nd);let i=[0,-A0.z,A0.y,0,-b0.z,b0.y,0,-ir.z,ir.y,A0.z,0,-A0.x,b0.z,0,-b0.x,ir.z,0,-ir.x,-A0.y,A0.x,0,-b0.y,b0.x,0,-ir.y,ir.x,0];return!NL(i,yd,Ud,Nd,Fh)||(i=[1,0,0,0,1,0,0,0,1],!NL(i,yd,Ud,Nd,Fh))?!1:(gh.crossVectors(A0,b0),i=[gh.x,gh.y,gh.z],NL(i,yd,Ud,Nd,Fh))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$s=[new X,new X,new X,new X,new X,new X,new X,new X],$n=new X,Sh=new Xa,yd=new X,Ud=new X,Nd=new X,A0=new X,b0=new X,ir=new X,Nc=new X,Fh=new X,gh=new X,ar=new X;function NL(t,e,i,a,n){for(let s=0,r=t.length-3;s<=r;s+=3){ar.fromArray(t,s);let d=n.x*Math.abs(ar.x)+n.y*Math.abs(ar.y)+n.z*Math.abs(ar.z),o=e.dot(ar),c=i.dot(ar),l=a.dot(ar);if(Math.max(-Math.max(o,c,l),Math.min(o,c,l))>d)return!1}return!0}var _3=new Xa,Yc=new X,YL=new X,La=class{constructor(e=new X,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){let a=this.center;i!==void 0?a.copy(i):_3.setFromPoints(e).getCenter(a);let n=0;for(let s=0,r=e.length;s<r;s++)n=Math.max(n,a.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){let a=this.center.distanceToSquared(e);return i.copy(e),a>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yc.subVectors(e,this.center);let i=Yc.lengthSq();if(i>this.radius*this.radius){let a=Math.sqrt(i),n=(a-this.radius)*.5;this.center.addScaledVector(Yc,n/a),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(YL.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yc.copy(e.center).add(YL)),this.expandByPoint(Yc.copy(e.center).sub(YL))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hs=new X,_L=new X,Qh=new X,$0=new X,vL=new X,Xh=new X,jL=new X,I0=class{constructor(e=new X,i=new X(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hs)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);let a=i.dot(this.direction);return a<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let i=Hs.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Hs.copy(this.origin).addScaledVector(this.direction,i),Hs.distanceToSquared(e))}distanceSqToSegment(e,i,a,n){_L.copy(e).add(i).multiplyScalar(.5),Qh.copy(i).sub(e).normalize(),$0.copy(this.origin).sub(_L);let s=e.distanceTo(i)*.5,r=-this.direction.dot(Qh),d=$0.dot(this.direction),o=-$0.dot(Qh),c=$0.lengthSq(),l=Math.abs(1-r*r),f,h,p,D;if(l>0)if(f=r*o-d,h=r*d-o,D=s*l,f>=0)if(h>=-D)if(h<=D){let b=1/l;f*=b,h*=b,p=f*(f+r*h+2*d)+h*(r*f+h+2*o)+c}else h=s,f=Math.max(0,-(r*h+d)),p=-f*f+h*(h+2*o)+c;else h=-s,f=Math.max(0,-(r*h+d)),p=-f*f+h*(h+2*o)+c;else h<=-D?(f=Math.max(0,-(-r*s+d)),h=f>0?-s:Math.min(Math.max(-s,-o),s),p=-f*f+h*(h+2*o)+c):h<=D?(f=0,h=Math.min(Math.max(-s,-o),s),p=h*(h+2*o)+c):(f=Math.max(0,-(r*s+d)),h=f>0?s:Math.min(Math.max(-s,-o),s),p=-f*f+h*(h+2*o)+c);else h=r>0?-s:s,f=Math.max(0,-(r*h+d)),p=-f*f+h*(h+2*o)+c;return a&&a.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(_L).addScaledVector(Qh,h),p}intersectSphere(e,i){Hs.subVectors(e.center,this.origin);let a=Hs.dot(this.direction),n=Hs.dot(Hs)-a*a,s=e.radius*e.radius;if(n>s)return null;let r=Math.sqrt(s-n),d=a-r,o=a+r;return o<0?null:d<0?this.at(o,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(e.normal)+e.constant)/i;return a>=0?a:null}intersectPlane(e,i){let a=this.distanceToPlane(e);return a===null?null:this.at(a,i)}intersectsPlane(e){let i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let a,n,s,r,d,o,c=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(a=(e.min.x-h.x)*c,n=(e.max.x-h.x)*c):(a=(e.max.x-h.x)*c,n=(e.min.x-h.x)*c),l>=0?(s=(e.min.y-h.y)*l,r=(e.max.y-h.y)*l):(s=(e.max.y-h.y)*l,r=(e.min.y-h.y)*l),a>r||s>n||((s>a||isNaN(a))&&(a=s),(r<n||isNaN(n))&&(n=r),f>=0?(d=(e.min.z-h.z)*f,o=(e.max.z-h.z)*f):(d=(e.max.z-h.z)*f,o=(e.min.z-h.z)*f),a>o||d>n)||((d>a||a!==a)&&(a=d),(o<n||n!==n)&&(n=o),n<0)?null:this.at(a>=0?a:n,i)}intersectsBox(e){return this.intersectBox(e,Hs)!==null}intersectTriangle(e,i,a,n,s){vL.subVectors(i,e),Xh.subVectors(a,e),jL.crossVectors(vL,Xh);let r=this.direction.dot(jL),d;if(r>0){if(n)return null;d=1}else if(r<0)d=-1,r=-r;else return null;$0.subVectors(this.origin,e);let o=d*this.direction.dot(Xh.crossVectors($0,Xh));if(o<0)return null;let c=d*this.direction.dot(vL.cross($0));if(c<0||o+c>r)return null;let l=-d*$0.dot(jL);return l<0?null:this.at(l/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class t{constructor(e,i,a,n,s,r,d,o,c,l,f,h,p,D,b,L){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,a,n,s,r,d,o,c,l,f,h,p,D,b,L)}set(e,i,a,n,s,r,d,o,c,l,f,h,p,D,b,L){let u=this.elements;return u[0]=e,u[4]=i,u[8]=a,u[12]=n,u[1]=s,u[5]=r,u[9]=d,u[13]=o,u[2]=c,u[6]=l,u[10]=f,u[14]=h,u[3]=p,u[7]=D,u[11]=b,u[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let i=this.elements,a=e.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(e){let i=this.elements,a=e.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(e){let i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,a){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(e,i,a){return this.set(e.x,i.x,a.x,0,e.y,i.y,a.y,0,e.z,i.z,a.z,0,0,0,0,1),this}extractRotation(e){let i=this.elements,a=e.elements,n=1/Yd.setFromMatrixColumn(e,0).length(),s=1/Yd.setFromMatrixColumn(e,1).length(),r=1/Yd.setFromMatrixColumn(e,2).length();return i[0]=a[0]*n,i[1]=a[1]*n,i[2]=a[2]*n,i[3]=0,i[4]=a[4]*s,i[5]=a[5]*s,i[6]=a[6]*s,i[7]=0,i[8]=a[8]*r,i[9]=a[9]*r,i[10]=a[10]*r,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){let i=this.elements,a=e.x,n=e.y,s=e.z,r=Math.cos(a),d=Math.sin(a),o=Math.cos(n),c=Math.sin(n),l=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=r*l,p=r*f,D=d*l,b=d*f;i[0]=o*l,i[4]=-o*f,i[8]=c,i[1]=p+D*c,i[5]=h-b*c,i[9]=-d*o,i[2]=b-h*c,i[6]=D+p*c,i[10]=r*o}else if(e.order==="YXZ"){let h=o*l,p=o*f,D=c*l,b=c*f;i[0]=h+b*d,i[4]=D*d-p,i[8]=r*c,i[1]=r*f,i[5]=r*l,i[9]=-d,i[2]=p*d-D,i[6]=b+h*d,i[10]=r*o}else if(e.order==="ZXY"){let h=o*l,p=o*f,D=c*l,b=c*f;i[0]=h-b*d,i[4]=-r*f,i[8]=D+p*d,i[1]=p+D*d,i[5]=r*l,i[9]=b-h*d,i[2]=-r*c,i[6]=d,i[10]=r*o}else if(e.order==="ZYX"){let h=r*l,p=r*f,D=d*l,b=d*f;i[0]=o*l,i[4]=D*c-p,i[8]=h*c+b,i[1]=o*f,i[5]=b*c+h,i[9]=p*c-D,i[2]=-c,i[6]=d*o,i[10]=r*o}else if(e.order==="YZX"){let h=r*o,p=r*c,D=d*o,b=d*c;i[0]=o*l,i[4]=b-h*f,i[8]=D*f+p,i[1]=f,i[5]=r*l,i[9]=-d*l,i[2]=-c*l,i[6]=p*f+D,i[10]=h-b*f}else if(e.order==="XZY"){let h=r*o,p=r*c,D=d*o,b=d*c;i[0]=o*l,i[4]=-f,i[8]=c*l,i[1]=h*f+b,i[5]=r*l,i[9]=p*f-D,i[2]=D*f-p,i[6]=d*l,i[10]=b*f+h}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(v3,e,j3)}lookAt(e,i,a){let n=this.elements;return ga.subVectors(e,i),ga.lengthSq()===0&&(ga.z=1),ga.normalize(),H0.crossVectors(a,ga),H0.lengthSq()===0&&(Math.abs(a.z)===1?ga.x+=1e-4:ga.z+=1e-4,ga.normalize(),H0.crossVectors(a,ga)),H0.normalize(),Jh.crossVectors(ga,H0),n[0]=H0.x,n[4]=Jh.x,n[8]=ga.x,n[1]=H0.y,n[5]=Jh.y,n[9]=ga.y,n[2]=H0.z,n[6]=Jh.z,n[10]=ga.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let a=e.elements,n=i.elements,s=this.elements,r=a[0],d=a[4],o=a[8],c=a[12],l=a[1],f=a[5],h=a[9],p=a[13],D=a[2],b=a[6],L=a[10],u=a[14],P=a[3],A=a[7],$=a[11],B=a[15],M=n[0],R=n[4],S=n[8],m=n[12],H=n[1],C=n[5],x=n[9],J=n[13],K=n[2],N=n[6],j=n[10],ee=n[14],w=n[3],he=n[7],Ie=n[11],Se=n[15];return s[0]=r*M+d*H+o*K+c*w,s[4]=r*R+d*C+o*N+c*he,s[8]=r*S+d*x+o*j+c*Ie,s[12]=r*m+d*J+o*ee+c*Se,s[1]=l*M+f*H+h*K+p*w,s[5]=l*R+f*C+h*N+p*he,s[9]=l*S+f*x+h*j+p*Ie,s[13]=l*m+f*J+h*ee+p*Se,s[2]=D*M+b*H+L*K+u*w,s[6]=D*R+b*C+L*N+u*he,s[10]=D*S+b*x+L*j+u*Ie,s[14]=D*m+b*J+L*ee+u*Se,s[3]=P*M+A*H+$*K+B*w,s[7]=P*R+A*C+$*N+B*he,s[11]=P*S+A*x+$*j+B*Ie,s[15]=P*m+A*J+$*ee+B*Se,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){let e=this.elements,i=e[0],a=e[4],n=e[8],s=e[12],r=e[1],d=e[5],o=e[9],c=e[13],l=e[2],f=e[6],h=e[10],p=e[14],D=e[3],b=e[7],L=e[11],u=e[15];return D*(+s*o*f-n*c*f-s*d*h+a*c*h+n*d*p-a*o*p)+b*(+i*o*p-i*c*h+s*r*h-n*r*p+n*c*l-s*o*l)+L*(+i*c*f-i*d*p-s*r*f+a*r*p+s*d*l-a*c*l)+u*(-n*d*l-i*o*f+i*d*h+n*r*f-a*r*h+a*o*l)}transpose(){let e=this.elements,i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,a){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=i,n[14]=a),this}invert(){let e=this.elements,i=e[0],a=e[1],n=e[2],s=e[3],r=e[4],d=e[5],o=e[6],c=e[7],l=e[8],f=e[9],h=e[10],p=e[11],D=e[12],b=e[13],L=e[14],u=e[15],P=f*L*c-b*h*c+b*o*p-d*L*p-f*o*u+d*h*u,A=D*h*c-l*L*c-D*o*p+r*L*p+l*o*u-r*h*u,$=l*b*c-D*f*c+D*d*p-r*b*p-l*d*u+r*f*u,B=D*f*o-l*b*o-D*d*h+r*b*h+l*d*L-r*f*L,M=i*P+a*A+n*$+s*B;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=P*R,e[1]=(b*h*s-f*L*s-b*n*p+a*L*p+f*n*u-a*h*u)*R,e[2]=(d*L*s-b*o*s+b*n*c-a*L*c-d*n*u+a*o*u)*R,e[3]=(f*o*s-d*h*s-f*n*c+a*h*c+d*n*p-a*o*p)*R,e[4]=A*R,e[5]=(l*L*s-D*h*s+D*n*p-i*L*p-l*n*u+i*h*u)*R,e[6]=(D*o*s-r*L*s-D*n*c+i*L*c+r*n*u-i*o*u)*R,e[7]=(r*h*s-l*o*s+l*n*c-i*h*c-r*n*p+i*o*p)*R,e[8]=$*R,e[9]=(D*f*s-l*b*s-D*a*p+i*b*p+l*a*u-i*f*u)*R,e[10]=(r*b*s-D*d*s+D*a*c-i*b*c-r*a*u+i*d*u)*R,e[11]=(l*d*s-r*f*s-l*a*c+i*f*c+r*a*p-i*d*p)*R,e[12]=B*R,e[13]=(l*b*n-D*f*n+D*a*h-i*b*h-l*a*L+i*f*L)*R,e[14]=(D*d*n-r*b*n-D*a*o+i*b*o+r*a*L-i*d*L)*R,e[15]=(r*f*n-l*d*n+l*a*o-i*f*o-r*a*h+i*d*h)*R,this}scale(e){let i=this.elements,a=e.x,n=e.y,s=e.z;return i[0]*=a,i[4]*=n,i[8]*=s,i[1]*=a,i[5]*=n,i[9]*=s,i[2]*=a,i[6]*=n,i[10]*=s,i[3]*=a,i[7]*=n,i[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,a,n))}makeTranslation(e,i,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(e){let i=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(e){let i=Math.cos(e),a=Math.sin(e);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(e){let i=Math.cos(e),a=Math.sin(e);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){let a=Math.cos(i),n=Math.sin(i),s=1-a,r=e.x,d=e.y,o=e.z,c=s*r,l=s*d;return this.set(c*r+a,c*d-n*o,c*o+n*d,0,c*d+n*o,l*d+a,l*o-n*r,0,c*o-n*d,l*o+n*r,s*o*o+a,0,0,0,0,1),this}makeScale(e,i,a){return this.set(e,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,i,a,n,s,r){return this.set(1,a,s,0,e,1,r,0,i,n,1,0,0,0,0,1),this}compose(e,i,a){let n=this.elements,s=i._x,r=i._y,d=i._z,o=i._w,c=s+s,l=r+r,f=d+d,h=s*c,p=s*l,D=s*f,b=r*l,L=r*f,u=d*f,P=o*c,A=o*l,$=o*f,B=a.x,M=a.y,R=a.z;return n[0]=(1-(b+u))*B,n[1]=(p+$)*B,n[2]=(D-A)*B,n[3]=0,n[4]=(p-$)*M,n[5]=(1-(h+u))*M,n[6]=(L+P)*M,n[7]=0,n[8]=(D+A)*R,n[9]=(L-P)*R,n[10]=(1-(h+b))*R,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,i,a){let n=this.elements,s=Yd.set(n[0],n[1],n[2]).length(),r=Yd.set(n[4],n[5],n[6]).length(),d=Yd.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Hn.copy(this);let c=1/s,l=1/r,f=1/d;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=l,Hn.elements[5]*=l,Hn.elements[6]*=l,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,i.setFromRotationMatrix(Hn),a.x=s,a.y=r,a.z=d,this}makePerspective(e,i,a,n,s,r,d=Nn){let o=this.elements,c=2*s/(i-e),l=2*s/(a-n),f=(i+e)/(i-e),h=(a+n)/(a-n),p,D;if(d===Nn)p=-(r+s)/(r-s),D=-2*r*s/(r-s);else if(d===zc)p=-r/(r-s),D=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return o[0]=c,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=l,o[9]=h,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=D,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,i,a,n,s,r,d=Nn){let o=this.elements,c=1/(i-e),l=1/(a-n),f=1/(r-s),h=(i+e)*c,p=(a+n)*l,D,b;if(d===Nn)D=(r+s)*f,b=-2*f;else if(d===zc)D=s*f,b=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-h,o[1]=0,o[5]=2*l,o[9]=0,o[13]=-p,o[2]=0,o[6]=0,o[10]=b,o[14]=-D,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let i=this.elements,a=e.elements;for(let n=0;n<16;n++)if(i[n]!==a[n])return!1;return!0}fromArray(e,i=0){for(let a=0;a<16;a++)this.elements[a]=e[a+i];return this}toArray(e=[],i=0){let a=this.elements;return e[i]=a[0],e[i+1]=a[1],e[i+2]=a[2],e[i+3]=a[3],e[i+4]=a[4],e[i+5]=a[5],e[i+6]=a[6],e[i+7]=a[7],e[i+8]=a[8],e[i+9]=a[9],e[i+10]=a[10],e[i+11]=a[11],e[i+12]=a[12],e[i+13]=a[13],e[i+14]=a[14],e[i+15]=a[15],e}},Yd=new X,Hn=new ke,v3=new X(0,0,0),j3=new X(1,1,1),H0=new X,Jh=new X,ga=new X,AB=new ke,bB=new Oi,aa=class t{constructor(e=0,i=0,a=0,n=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=a,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,a,n=this._order){return this._x=e,this._y=i,this._z=a,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,a=!0){let n=e.elements,s=n[0],r=n[4],d=n[8],o=n[1],c=n[5],l=n[9],f=n[2],h=n[6],p=n[10];switch(i){case"XYZ":this._y=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(d,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(d,p));break;case"XZY":this._z=Math.asin(-ft(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(d,s)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,a){return AB.makeRotationFromQuaternion(e),this.setFromRotationMatrix(AB,i,a)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return bB.setFromEuler(this),this.setFromQuaternion(bB,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};aa.DEFAULT_ORDER="XYZ";var Wd=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},q3=0,$B=new X,_d=new Oi,ms=new ke,xh=new X,_c=new X,K3=new X,V3=new Oi,HB=new X(1,0,0),mB=new X(0,1,0),BB=new X(0,0,1),TB={type:"added"},Z3={type:"removed"},vd={type:"childadded",child:null},qL={type:"childremoved",child:null},yt=class t extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q3++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new X,i=new aa,a=new Oi,n=new X(1,1,1);function s(){a.setFromEuler(i,!1)}function r(){i.setFromQuaternion(a,void 0,!1)}i._onChange(s),a._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ke},normalMatrix:{value:new rt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return _d.setFromAxisAngle(e,i),this.quaternion.multiply(_d),this}rotateOnWorldAxis(e,i){return _d.setFromAxisAngle(e,i),this.quaternion.premultiply(_d),this}rotateX(e){return this.rotateOnAxis(HB,e)}rotateY(e){return this.rotateOnAxis(mB,e)}rotateZ(e){return this.rotateOnAxis(BB,e)}translateOnAxis(e,i){return $B.copy(e).applyQuaternion(this.quaternion),this.position.add($B.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(HB,e)}translateY(e){return this.translateOnAxis(mB,e)}translateZ(e){return this.translateOnAxis(BB,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,i,a){e.isVector3?xh.copy(e):xh.set(e,i,a);let n=this.parent;this.updateWorldMatrix(!0,!1),_c.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(_c,xh,this.up):ms.lookAt(xh,_c,this.up),this.quaternion.setFromRotationMatrix(ms),n&&(ms.extractRotation(n.matrixWorld),_d.setFromRotationMatrix(ms),this.quaternion.premultiply(_d.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(TB),vd.child=e,this.dispatchEvent(vd),vd.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Z3),qL.child=e,this.dispatchEvent(qL),qL.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(TB),vd.child=e,this.dispatchEvent(vd),vd.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let a=0,n=this.children.length;a<n;a++){let r=this.children[a].getObjectByProperty(e,i);if(r!==void 0)return r}}getObjectsByProperty(e,i,a=[]){this[e]===i&&a.push(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(e,i,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_c,e,K3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_c,V3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);let i=this.children;for(let a=0,n=i.length;a<n;a++)i[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let i=this.children;for(let a=0,n=i.length;a<n;a++)i[a].traverseVisible(e)}traverseAncestors(e){let i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let i=this.children;for(let a=0,n=i.length;a<n;a++)i[a].updateMatrixWorld(e)}updateWorldMatrix(e,i){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let i=e===void 0||typeof e=="string",a={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(d,o){return d[o.uuid]===void 0&&(d[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){let o=d.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let f=o[c];s(e.shapes,f)}else s(e.shapes,o)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let d=[];for(let o=0,c=this.material.length;o<c;o++)d.push(s(e.materials,this.material[o]));n.material=d}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let d=0;d<this.children.length;d++)n.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let d=0;d<this.animations.length;d++){let o=this.animations[d];n.animations.push(s(e.animations,o))}}if(i){let d=r(e.geometries),o=r(e.materials),c=r(e.textures),l=r(e.images),f=r(e.shapes),h=r(e.skeletons),p=r(e.animations),D=r(e.nodes);d.length>0&&(a.geometries=d),o.length>0&&(a.materials=o),c.length>0&&(a.textures=c),l.length>0&&(a.images=l),f.length>0&&(a.shapes=f),h.length>0&&(a.skeletons=h),p.length>0&&(a.animations=p),D.length>0&&(a.nodes=D)}return a.object=n,a;function r(d){let o=[];for(let c in d){let l=d[c];delete l.metadata,o.push(l)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let a=0;a<e.children.length;a++){let n=e.children[a];this.add(n.clone())}return this}};yt.DEFAULT_UP=new X(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new X,Bs=new X,KL=new X,Ts=new X,jd=new X,qd=new X,RB=new X,VL=new X,ZL=new X,GL=new X,OL=new $t,kL=new $t,wL=new $t,T0=class t{constructor(e=new X,i=new X,a=new X){this.a=e,this.b=i,this.c=a}static getNormal(e,i,a,n){n.subVectors(a,i),mn.subVectors(e,i),n.cross(mn);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,i,a,n,s){mn.subVectors(n,i),Bs.subVectors(a,i),KL.subVectors(e,i);let r=mn.dot(mn),d=mn.dot(Bs),o=mn.dot(KL),c=Bs.dot(Bs),l=Bs.dot(KL),f=r*c-d*d;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(c*o-d*l)*h,D=(r*l-d*o)*h;return s.set(1-p-D,D,p)}static containsPoint(e,i,a,n){return this.getBarycoord(e,i,a,n,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,i,a,n,s,r,d,o){return this.getBarycoord(e,i,a,n,Ts)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,Ts.x),o.addScaledVector(r,Ts.y),o.addScaledVector(d,Ts.z),o)}static getInterpolatedAttribute(e,i,a,n,s,r){return OL.setScalar(0),kL.setScalar(0),wL.setScalar(0),OL.fromBufferAttribute(e,i),kL.fromBufferAttribute(e,a),wL.fromBufferAttribute(e,n),r.setScalar(0),r.addScaledVector(OL,s.x),r.addScaledVector(kL,s.y),r.addScaledVector(wL,s.z),r}static isFrontFacing(e,i,a,n){return mn.subVectors(a,i),Bs.subVectors(e,i),mn.cross(Bs).dot(n)<0}set(e,i,a){return this.a.copy(e),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(e,i,a,n){return this.a.copy(e[i]),this.b.copy(e[a]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,i,a,n){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Bs.subVectors(this.a,this.b),mn.cross(Bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return t.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,a,n,s){return t.getInterpolation(e,this.a,this.b,this.c,i,a,n,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){let a=this.a,n=this.b,s=this.c,r,d;jd.subVectors(n,a),qd.subVectors(s,a),VL.subVectors(e,a);let o=jd.dot(VL),c=qd.dot(VL);if(o<=0&&c<=0)return i.copy(a);ZL.subVectors(e,n);let l=jd.dot(ZL),f=qd.dot(ZL);if(l>=0&&f<=l)return i.copy(n);let h=o*f-l*c;if(h<=0&&o>=0&&l<=0)return r=o/(o-l),i.copy(a).addScaledVector(jd,r);GL.subVectors(e,s);let p=jd.dot(GL),D=qd.dot(GL);if(D>=0&&p<=D)return i.copy(s);let b=p*c-o*D;if(b<=0&&c>=0&&D<=0)return d=c/(c-D),i.copy(a).addScaledVector(qd,d);let L=l*D-p*f;if(L<=0&&f-l>=0&&p-D>=0)return RB.subVectors(s,n),d=(f-l)/(f-l+(p-D)),i.copy(n).addScaledVector(RB,d);let u=1/(L+b+h);return r=b*u,d=h*u,i.copy(a).addScaledVector(jd,r).addScaledVector(qd,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Z4={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},m0={h:0,s:0,l:0},yh={h:0,s:0,l:0};function zL(t,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?t+(e-t)*6*i:i<1/2?e:i<2/3?t+(e-t)*6*(2/3-i):t}var xe=class{constructor(e,i,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,a)}set(e,i,a){if(i===void 0&&a===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,i,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,i),this}setRGB(e,i,a,n=At.workingColorSpace){return this.r=e,this.g=i,this.b=a,At.toWorkingColorSpace(this,n),this}setHSL(e,i,a,n=At.workingColorSpace){if(e=vP(e,1),i=ft(i,0,1),a=ft(a,0,1),i===0)this.r=this.g=this.b=a;else{let s=a<=.5?a*(1+i):a+i-a*i,r=2*a-s;this.r=zL(r,s,e+1/3),this.g=zL(r,s,e),this.b=zL(r,s,e-1/3)}return At.toWorkingColorSpace(this,n),this}setStyle(e,i=pi){function a(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=n[1],d=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return a(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,i);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return a(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,i);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return a(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,i);if(r===6)return this.setHex(parseInt(s,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=pi){let a=Z4[e.toLowerCase()];return a!==void 0?this.setHex(a,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=kd(e.r),this.g=kd(e.g),this.b=kd(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pi){return At.fromWorkingColorSpace(Gi.copy(this),e),Math.round(ft(Gi.r*255,0,255))*65536+Math.round(ft(Gi.g*255,0,255))*256+Math.round(ft(Gi.b*255,0,255))}getHexString(e=pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=At.workingColorSpace){At.fromWorkingColorSpace(Gi.copy(this),i);let a=Gi.r,n=Gi.g,s=Gi.b,r=Math.max(a,n,s),d=Math.min(a,n,s),o,c,l=(d+r)/2;if(d===r)o=0,c=0;else{let f=r-d;switch(c=l<=.5?f/(r+d):f/(2-r-d),r){case a:o=(n-s)/f+(n<s?6:0);break;case n:o=(s-a)/f+2;break;case s:o=(a-n)/f+4;break}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,i=At.workingColorSpace){return At.fromWorkingColorSpace(Gi.copy(this),i),e.r=Gi.r,e.g=Gi.g,e.b=Gi.b,e}getStyle(e=pi){At.fromWorkingColorSpace(Gi.copy(this),e);let i=Gi.r,a=Gi.g,n=Gi.b;return e!==pi?`color(${e} ${i.toFixed(3)} ${a.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(a*255)},${Math.round(n*255)})`}offsetHSL(e,i,a){return this.getHSL(m0),this.setHSL(m0.h+e,m0.s+i,m0.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,a){return this.r=e.r+(i.r-e.r)*a,this.g=e.g+(i.g-e.g)*a,this.b=e.b+(i.b-e.b)*a,this}lerpHSL(e,i){this.getHSL(m0),e.getHSL(yh);let a=Gc(m0.h,yh.h,i),n=Gc(m0.s,yh.s,i),s=Gc(m0.l,yh.l,i);return this.setHSL(a,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let i=this.r,a=this.g,n=this.b,s=e.elements;return this.r=s[0]*i+s[3]*a+s[6]*n,this.g=s[1]*i+s[4]*a+s[7]*n,this.b=s[2]*i+s[5]*a+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gi=new xe;xe.NAMES=Z4;var G3=0,Pa=class extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G3++}),this.uuid=sn(),this.name="",this.type="Material",this.blending=or,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=np,this.blendDst=sp,this.blendEquation=R0,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uP,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let i in e){let a=e[i];if(a===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}let n=this[i];if(n===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(a):n&&n.isVector3&&a&&a.isVector3?n.copy(a):this[i]=a}}toJSON(e){let i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});let a={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(a.blending=this.blending),this.side!==Tn&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==np&&(a.blendSrc=this.blendSrc),this.blendDst!==sp&&(a.blendDst=this.blendDst),this.blendEquation!==R0&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uP&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function n(s){let r=[];for(let d in s){let o=s[d];delete o.metadata,r.push(o)}return r}if(i){let s=n(e.textures),r=n(e.images);s.length>0&&(a.textures=s),r.length>0&&(a.images=r)}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let i=e.clippingPlanes,a=null;if(i!==null){let n=i.length;a=new Array(n);for(let s=0;s!==n;++s)a[s]=i[s].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vt=class extends Pa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.combine=MP,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Hi=new X,Uh=new le,ui=class{constructor(e,i,a=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=a,this.usage=rp,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,a){e*=this.itemSize,a*=i.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=i.array[a+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,a=this.count;i<a;i++)Uh.fromBufferAttribute(this,i),Uh.applyMatrix3(e),this.setXY(i,Uh.x,Uh.y);else if(this.itemSize===3)for(let i=0,a=this.count;i<a;i++)Hi.fromBufferAttribute(this,i),Hi.applyMatrix3(e),this.setXYZ(i,Hi.x,Hi.y,Hi.z);return this}applyMatrix4(e){for(let i=0,a=this.count;i<a;i++)Hi.fromBufferAttribute(this,i),Hi.applyMatrix4(e),this.setXYZ(i,Hi.x,Hi.y,Hi.z);return this}applyNormalMatrix(e){for(let i=0,a=this.count;i<a;i++)Hi.fromBufferAttribute(this,i),Hi.applyNormalMatrix(e),this.setXYZ(i,Hi.x,Hi.y,Hi.z);return this}transformDirection(e){for(let i=0,a=this.count;i<a;i++)Hi.fromBufferAttribute(this,i),Hi.transformDirection(e),this.setXYZ(i,Hi.x,Hi.y,Hi.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let a=this.array[e*this.itemSize+i];return this.normalized&&(a=Bn(a,this.array)),a}setComponent(e,i,a){return this.normalized&&(a=Qt(a,this.array)),this.array[e*this.itemSize+i]=a,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Bn(i,this.array)),i}setX(e,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Bn(i,this.array)),i}setY(e,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Bn(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Bn(i,this.array)),i}setW(e,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,a){return e*=this.itemSize,this.normalized&&(i=Qt(i,this.array),a=Qt(a,this.array)),this.array[e+0]=i,this.array[e+1]=a,this}setXYZ(e,i,a,n){return e*=this.itemSize,this.normalized&&(i=Qt(i,this.array),a=Qt(a,this.array),n=Qt(n,this.array)),this.array[e+0]=i,this.array[e+1]=a,this.array[e+2]=n,this}setXYZW(e,i,a,n,s){return e*=this.itemSize,this.normalized&&(i=Qt(i,this.array),a=Qt(a,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.array[e+0]=i,this.array[e+1]=a,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rp&&(e.usage=this.usage),e}};var tl=class extends ui{constructor(e,i,a){super(new Uint16Array(e),i,a)}};var il=class extends ui{constructor(e,i,a){super(new Uint32Array(e),i,a)}};var ot=class extends ui{constructor(e,i,a){super(new Float32Array(e),i,a)}},O3=0,an=new ke,WL=new yt,Kd=new X,Qa=new Xa,vc=new Xa,Ji=new X,zt=class t extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O3++}),this.uuid=sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jP(e)?il:tl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,a=0){this.groups.push({start:e,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let s=new rt().getNormalMatrix(e);a.applyNormalMatrix(s),a.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,i,a){return an.makeTranslation(e,i,a),this.applyMatrix4(an),this}scale(e,i,a){return an.makeScale(e,i,a),this.applyMatrix4(an),this}lookAt(e){return WL.lookAt(e),WL.updateMatrix(),this.applyMatrix4(WL.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kd).negate(),this.translate(Kd.x,Kd.y,Kd.z),this}setFromPoints(e){let i=this.getAttribute("position");if(i===void 0){let a=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];a.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ot(a,3))}else{let a=Math.min(e.length,i.count);for(let n=0;n<a;n++){let s=e[n];i.setXYZ(n,s.x,s.y,s.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xa);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let a=0,n=i.length;a<n;a++){let s=i[a];Qa.setFromBufferAttribute(s),this.morphTargetsRelative?(Ji.addVectors(this.boundingBox.min,Qa.min),this.boundingBox.expandByPoint(Ji),Ji.addVectors(this.boundingBox.max,Qa.max),this.boundingBox.expandByPoint(Ji)):(this.boundingBox.expandByPoint(Qa.min),this.boundingBox.expandByPoint(Qa.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new La);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let a=this.boundingSphere.center;if(Qa.setFromBufferAttribute(e),i)for(let s=0,r=i.length;s<r;s++){let d=i[s];vc.setFromBufferAttribute(d),this.morphTargetsRelative?(Ji.addVectors(Qa.min,vc.min),Qa.expandByPoint(Ji),Ji.addVectors(Qa.max,vc.max),Qa.expandByPoint(Ji)):(Qa.expandByPoint(vc.min),Qa.expandByPoint(vc.max))}Qa.getCenter(a);let n=0;for(let s=0,r=e.count;s<r;s++)Ji.fromBufferAttribute(e,s),n=Math.max(n,a.distanceToSquared(Ji));if(i)for(let s=0,r=i.length;s<r;s++){let d=i[s],o=this.morphTargetsRelative;for(let c=0,l=d.count;c<l;c++)Ji.fromBufferAttribute(d,c),o&&(Kd.fromBufferAttribute(e,c),Ji.add(Kd)),n=Math.max(n,a.distanceToSquared(Ji))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=i.position,n=i.normal,s=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ui(new Float32Array(4*a.count),4));let r=this.getAttribute("tangent"),d=[],o=[];for(let S=0;S<a.count;S++)d[S]=new X,o[S]=new X;let c=new X,l=new X,f=new X,h=new le,p=new le,D=new le,b=new X,L=new X;function u(S,m,H){c.fromBufferAttribute(a,S),l.fromBufferAttribute(a,m),f.fromBufferAttribute(a,H),h.fromBufferAttribute(s,S),p.fromBufferAttribute(s,m),D.fromBufferAttribute(s,H),l.sub(c),f.sub(c),p.sub(h),D.sub(h);let C=1/(p.x*D.y-D.x*p.y);isFinite(C)&&(b.copy(l).multiplyScalar(D.y).addScaledVector(f,-p.y).multiplyScalar(C),L.copy(f).multiplyScalar(p.x).addScaledVector(l,-D.x).multiplyScalar(C),d[S].add(b),d[m].add(b),d[H].add(b),o[S].add(L),o[m].add(L),o[H].add(L))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let S=0,m=P.length;S<m;++S){let H=P[S],C=H.start,x=H.count;for(let J=C,K=C+x;J<K;J+=3)u(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let A=new X,$=new X,B=new X,M=new X;function R(S){B.fromBufferAttribute(n,S),M.copy(B);let m=d[S];A.copy(m),A.sub(B.multiplyScalar(B.dot(m))).normalize(),$.crossVectors(M,m);let C=$.dot(o[S])<0?-1:1;r.setXYZW(S,A.x,A.y,A.z,C)}for(let S=0,m=P.length;S<m;++S){let H=P[S],C=H.start,x=H.count;for(let J=C,K=C+x;J<K;J+=3)R(e.getX(J+0)),R(e.getX(J+1)),R(e.getX(J+2))}}computeVertexNormals(){let e=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new ui(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let h=0,p=a.count;h<p;h++)a.setXYZ(h,0,0,0);let n=new X,s=new X,r=new X,d=new X,o=new X,c=new X,l=new X,f=new X;if(e)for(let h=0,p=e.count;h<p;h+=3){let D=e.getX(h+0),b=e.getX(h+1),L=e.getX(h+2);n.fromBufferAttribute(i,D),s.fromBufferAttribute(i,b),r.fromBufferAttribute(i,L),l.subVectors(r,s),f.subVectors(n,s),l.cross(f),d.fromBufferAttribute(a,D),o.fromBufferAttribute(a,b),c.fromBufferAttribute(a,L),d.add(l),o.add(l),c.add(l),a.setXYZ(D,d.x,d.y,d.z),a.setXYZ(b,o.x,o.y,o.z),a.setXYZ(L,c.x,c.y,c.z)}else for(let h=0,p=i.count;h<p;h+=3)n.fromBufferAttribute(i,h+0),s.fromBufferAttribute(i,h+1),r.fromBufferAttribute(i,h+2),l.subVectors(r,s),f.subVectors(n,s),l.cross(f),a.setXYZ(h+0,l.x,l.y,l.z),a.setXYZ(h+1,l.x,l.y,l.z),a.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let i=0,a=e.count;i<a;i++)Ji.fromBufferAttribute(e,i),Ji.normalize(),e.setXYZ(i,Ji.x,Ji.y,Ji.z)}toNonIndexed(){function e(d,o){let c=d.array,l=d.itemSize,f=d.normalized,h=new c.constructor(o.length*l),p=0,D=0;for(let b=0,L=o.length;b<L;b++){d.isInterleavedBufferAttribute?p=o[b]*d.data.stride+d.offset:p=o[b]*l;for(let u=0;u<l;u++)h[D++]=c[p++]}return new ui(h,l,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new t,a=this.index.array,n=this.attributes;for(let d in n){let o=n[d],c=e(o,a);i.setAttribute(d,c)}let s=this.morphAttributes;for(let d in s){let o=[],c=s[d];for(let l=0,f=c.length;l<f;l++){let h=c[l],p=e(h,a);o.push(p)}i.morphAttributes[d]=o}i.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let d=0,o=r.length;d<o;d++){let c=r[d];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let a=this.attributes;for(let o in a){let c=a[o];e.data.attributes[o]=c.toJSON(e.data)}let n={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];l.push(p.toJSON(e.data))}l.length>0&&(n[o]=l,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=e.name;let a=e.index;a!==null&&this.setIndex(a.clone(i));let n=e.attributes;for(let c in n){let l=n[c];this.setAttribute(c,l.clone(i))}let s=e.morphAttributes;for(let c in s){let l=[],f=s[c];for(let h=0,p=f.length;h<p;h++)l.push(f[h].clone(i));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},IB=new ke,nr=new I0,Nh=new La,MB=new X,Yh=new X,_h=new X,vh=new X,eP=new X,jh=new X,CB=new X,qh=new X,ye=class extends yt{constructor(e=new zt,i=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){let n=i[a[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let d=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=s}}}}getVertexPosition(e,i){let a=this.geometry,n=a.attributes.position,s=a.morphAttributes.position,r=a.morphTargetsRelative;i.fromBufferAttribute(n,e);let d=this.morphTargetInfluences;if(s&&d){jh.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let l=d[o],f=s[o];l!==0&&(eP.fromBufferAttribute(f,e),r?jh.addScaledVector(eP,l):jh.addScaledVector(eP.sub(i),l))}i.add(jh)}return i}raycast(e,i){let a=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Nh.copy(a.boundingSphere),Nh.applyMatrix4(s),nr.copy(e.ray).recast(e.near),!(Nh.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Nh,MB)===null||nr.origin.distanceToSquared(MB)>(e.far-e.near)**2))&&(IB.copy(s).invert(),nr.copy(e.ray).applyMatrix4(IB),!(a.boundingBox!==null&&nr.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,i,nr)))}_computeIntersections(e,i,a){let n,s=this.geometry,r=this.material,d=s.index,o=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(d!==null)if(Array.isArray(r))for(let D=0,b=h.length;D<b;D++){let L=h[D],u=r[L.materialIndex],P=Math.max(L.start,p.start),A=Math.min(d.count,Math.min(L.start+L.count,p.start+p.count));for(let $=P,B=A;$<B;$+=3){let M=d.getX($),R=d.getX($+1),S=d.getX($+2);n=Kh(this,u,e,a,c,l,f,M,R,S),n&&(n.faceIndex=Math.floor($/3),n.face.materialIndex=L.materialIndex,i.push(n))}}else{let D=Math.max(0,p.start),b=Math.min(d.count,p.start+p.count);for(let L=D,u=b;L<u;L+=3){let P=d.getX(L),A=d.getX(L+1),$=d.getX(L+2);n=Kh(this,r,e,a,c,l,f,P,A,$),n&&(n.faceIndex=Math.floor(L/3),i.push(n))}}else if(o!==void 0)if(Array.isArray(r))for(let D=0,b=h.length;D<b;D++){let L=h[D],u=r[L.materialIndex],P=Math.max(L.start,p.start),A=Math.min(o.count,Math.min(L.start+L.count,p.start+p.count));for(let $=P,B=A;$<B;$+=3){let M=$,R=$+1,S=$+2;n=Kh(this,u,e,a,c,l,f,M,R,S),n&&(n.faceIndex=Math.floor($/3),n.face.materialIndex=L.materialIndex,i.push(n))}}else{let D=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let L=D,u=b;L<u;L+=3){let P=L,A=L+1,$=L+2;n=Kh(this,r,e,a,c,l,f,P,A,$),n&&(n.faceIndex=Math.floor(L/3),i.push(n))}}}};function k3(t,e,i,a,n,s,r,d){let o;if(e.side===na?o=a.intersectTriangle(r,s,n,!0,d):o=a.intersectTriangle(n,s,r,e.side===Tn,d),o===null)return null;qh.copy(d),qh.applyMatrix4(t.matrixWorld);let c=i.ray.origin.distanceTo(qh);return c<i.near||c>i.far?null:{distance:c,point:qh.clone(),object:t}}function Kh(t,e,i,a,n,s,r,d,o,c){t.getVertexPosition(d,Yh),t.getVertexPosition(o,_h),t.getVertexPosition(c,vh);let l=k3(t,e,i,a,Yh,_h,vh,CB);if(l){let f=new X;T0.getBarycoord(CB,Yh,_h,vh,f),n&&(l.uv=T0.getInterpolatedAttribute(n,d,o,c,f,new le)),s&&(l.uv1=T0.getInterpolatedAttribute(s,d,o,c,f,new le)),r&&(l.normal=T0.getInterpolatedAttribute(r,d,o,c,f,new X),l.normal.dot(a.direction)>0&&l.normal.multiplyScalar(-1));let h={a:d,b:o,c,normal:new X,materialIndex:0};T0.getNormal(Yh,_h,vh,h.normal),l.face=h,l.barycoord=f}return l}var qt=class t extends zt{constructor(e=1,i=1,a=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:a,widthSegments:n,heightSegments:s,depthSegments:r};let d=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],l=[],f=[],h=0,p=0;D("z","y","x",-1,-1,a,i,e,r,s,0),D("z","y","x",1,-1,a,i,-e,r,s,1),D("x","z","y",1,1,e,a,i,n,r,2),D("x","z","y",1,-1,e,a,-i,n,r,3),D("x","y","z",1,-1,e,i,a,n,s,4),D("x","y","z",-1,-1,e,i,-a,n,s,5),this.setIndex(o),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(f,2));function D(b,L,u,P,A,$,B,M,R,S,m){let H=$/R,C=B/S,x=$/2,J=B/2,K=M/2,N=R+1,j=S+1,ee=0,w=0,he=new X;for(let Ie=0;Ie<j;Ie++){let Se=Ie*C-J;for(let We=0;We<N;We++){let Bt=We*H-x;he[b]=Bt*P,he[L]=Se*A,he[u]=K,c.push(he.x,he.y,he.z),he[b]=0,he[L]=0,he[u]=M>0?1:-1,l.push(he.x,he.y,he.z),f.push(We/R),f.push(1-Ie/S),ee+=1}}for(let Ie=0;Ie<S;Ie++)for(let Se=0;Se<R;Se++){let We=h+Se+N*Ie,Bt=h+Se+N*(Ie+1),ae=h+(Se+1)+N*(Ie+1),ue=h+(Se+1)+N*Ie;o.push(We,Bt,ue),o.push(Bt,ae,ue),w+=6}d.addGroup(p,w,m),p+=w,h+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ir(t){let e={};for(let i in t){e[i]={};for(let a in t[i]){let n=t[i][a];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][a]=null):e[i][a]=n.clone():Array.isArray(n)?e[i][a]=n.slice():e[i][a]=n}}return e}function ki(t){let e={};for(let i=0;i<t.length;i++){let a=Ir(t[i]);for(let n in a)e[n]=a[n]}return e}function w3(t){let e=[];for(let i=0;i<t.length;i++)e.push(t[i].clone());return e}function qP(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var G4={clone:Ir,merge:ki},z3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ja=class extends Pa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z3,this.fragmentShader=W3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=w3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?i.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?i.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?i.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?i.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?i.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?i.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?i.uniforms[n]={type:"m4",value:r.toArray()}:i.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let a={};for(let n in this.extensions)this.extensions[n]===!0&&(a[n]=!0);return Object.keys(a).length>0&&(i.extensions=a),i}},al=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Nn}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},B0=new X,EB=new le,SB=new le,mi=class extends al{constructor(e=50,i=1,a=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=n,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let i=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(Zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,a){B0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(B0.x,B0.y).multiplyScalar(-e/B0.z),B0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(B0.x,B0.y).multiplyScalar(-e/B0.z)}getViewSize(e,i){return this.getViewBounds(e,EB,SB),i.subVectors(SB,EB)}setViewOffset(e,i,a,n,s,r){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,i=e*Math.tan(Zc*.5*this.fov)/this.zoom,a=2*i,n=this.aspect*a,s=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/o,i-=r.offsetY*a/c,n*=r.width/o,a*=r.height/c}let d=this.filmOffset;d!==0&&(s+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,i,i-a,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}},Vd=-90,Zd=1,lp=class extends yt{constructor(e,i,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new mi(Vd,Zd,e,i);n.layers=this.layers,this.add(n);let s=new mi(Vd,Zd,e,i);s.layers=this.layers,this.add(s);let r=new mi(Vd,Zd,e,i);r.layers=this.layers,this.add(r);let d=new mi(Vd,Zd,e,i);d.layers=this.layers,this.add(d);let o=new mi(Vd,Zd,e,i);o.layers=this.layers,this.add(o);let c=new mi(Vd,Zd,e,i);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,i=this.children.concat(),[a,n,s,r,d,o]=i;for(let c of i)this.remove(c);if(e===Nn)a.up.set(0,1,0),a.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===zc)a.up.set(0,-1,0),a.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of i)this.add(c),c.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,d,o,c,l]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),D=e.xr.enabled;e.xr.enabled=!1;let b=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,e.setRenderTarget(a,0,n),e.render(i,s),e.setRenderTarget(a,1,n),e.render(i,r),e.setRenderTarget(a,2,n),e.render(i,d),e.setRenderTarget(a,3,n),e.render(i,o),e.setRenderTarget(a,4,n),e.render(i,c),a.texture.generateMipmaps=b,e.setRenderTarget(a,5,n),e.render(i,l),e.setRenderTarget(f,h,p),e.xr.enabled=D,a.texture.needsPMREMUpdate=!0}},nl=class extends Mi{constructor(e,i,a,n,s,r,d,o,c,l){e=e!==void 0?e:[],i=i!==void 0?i:$r,super(e,i,a,n,s,r,d,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fp=class extends _n{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;let a={width:e,height:e,depth:1},n=[a,a,a,a,a,a];this.texture=new nl(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ia}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new qt(5,5,5),s=new Ja({name:"CubemapFromEquirect",uniforms:Ir(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:na,blending:xs});s.uniforms.tEquirect.value=i;let r=new ye(n,s),d=i.minFilter;return i.minFilter===Rn&&(i.minFilter=ia),new lp(1,10,this).update(e,r),i.minFilter=d,r.geometry.dispose(),r.material.dispose(),this}clear(e,i,a,n){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(i,a,n);e.setRenderTarget(s)}};var sl=class t{constructor(e,i=1,a=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=i,this.far=a}clone(){return new t(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rl=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new aa,this.environmentIntensity=1,this.environmentRotation=new aa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}},eo=class{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=rp,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,a){e*=this.stride,a*=i.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=i.array[a+n];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ta=new X,to=class t{constructor(e,i,a,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=a,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,a=this.data.count;i<a;i++)ta.fromBufferAttribute(this,i),ta.applyMatrix4(e),this.setXYZ(i,ta.x,ta.y,ta.z);return this}applyNormalMatrix(e){for(let i=0,a=this.count;i<a;i++)ta.fromBufferAttribute(this,i),ta.applyNormalMatrix(e),this.setXYZ(i,ta.x,ta.y,ta.z);return this}transformDirection(e){for(let i=0,a=this.count;i<a;i++)ta.fromBufferAttribute(this,i),ta.transformDirection(e),this.setXYZ(i,ta.x,ta.y,ta.z);return this}getComponent(e,i){let a=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(a=Bn(a,this.array)),a}setComponent(e,i,a){return this.normalized&&(a=Qt(a,this.array)),this.data.array[e*this.data.stride+this.offset+i]=a,this}setX(e,i){return this.normalized&&(i=Qt(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=Qt(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=Qt(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=Qt(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Bn(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Bn(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Bn(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Bn(i,this.array)),i}setXY(e,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(i=Qt(i,this.array),a=Qt(a,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=a,this}setXYZ(e,i,a,n){return e=e*this.data.stride+this.offset,this.normalized&&(i=Qt(i,this.array),a=Qt(a,this.array),n=Qt(n,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=a,this.data.array[e+2]=n,this}setXYZW(e,i,a,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=Qt(i,this.array),a=Qt(a,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=a,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let a=0;a<this.count;a++){let n=a*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)i.push(this.data.array[n+s])}return new ui(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let a=0;a<this.count;a++){let n=a*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)i.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var FB=new X,gB=new $t,QB=new $t,eE=new X,XB=new ke,Vh=new X,tP=new La,JB=new ke,iP=new I0,dl=class extends ye{constructor(e,i){super(e,i),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lP,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xa),this.boundingBox.makeEmpty();let i=e.getAttribute("position");for(let a=0;a<i.count;a++)this.getVertexPosition(a,Vh),this.boundingBox.expandByPoint(Vh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new La),this.boundingSphere.makeEmpty();let i=e.getAttribute("position");for(let a=0;a<i.count;a++)this.getVertexPosition(a,Vh),this.boundingSphere.expandByPoint(Vh)}copy(e,i){return super.copy(e,i),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,i){let a=this.material,n=this.matrixWorld;a!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tP.copy(this.boundingSphere),tP.applyMatrix4(n),e.ray.intersectsSphere(tP)!==!1&&(JB.copy(n).invert(),iP.copy(e.ray).applyMatrix4(JB),!(this.boundingBox!==null&&iP.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,i,iP)))}getVertexPosition(e,i){return super.getVertexPosition(e,i),this.applyBoneTransform(e,i),i}bind(e,i){this.skeleton=e,i===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld),this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,i=this.geometry.attributes.skinWeight;for(let a=0,n=i.count;a<n;a++){e.fromBufferAttribute(i,a);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),i.setXYZW(a,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lP?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===F4?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,i){let a=this.skeleton,n=this.geometry;gB.fromBufferAttribute(n.attributes.skinIndex,e),QB.fromBufferAttribute(n.attributes.skinWeight,e),FB.copy(i).applyMatrix4(this.bindMatrix),i.set(0,0,0);for(let s=0;s<4;s++){let r=QB.getComponent(s);if(r!==0){let d=gB.getComponent(s);XB.multiplyMatrices(a.bones[d].matrixWorld,a.boneInverses[d]),i.addScaledVector(eE.copy(FB).applyMatrix4(XB),r)}}return i.applyMatrix4(this.bindMatrixInverse)}},io=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ol=class extends Mi{constructor(e=null,i=1,a=1,n,s,r,d,o,c=ji,l=ji,f,h){super(null,r,d,o,c,l,n,s,f,h),this.isDataTexture=!0,this.image={data:e,width:i,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xB=new ke,tE=new ke,cl=class t{constructor(e=[],i=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),i.length===0)this.calculateInverses();else if(e.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let a=0,n=this.bones.length;a<n;a++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,i=this.bones.length;e<i;e++){let a=new ke;this.bones[e]&&a.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(a)}}pose(){for(let e=0,i=this.bones.length;e<i;e++){let a=this.bones[e];a&&a.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,i=this.bones.length;e<i;e++){let a=this.bones[e];a&&(a.parent&&a.parent.isBone?(a.matrix.copy(a.parent.matrixWorld).invert(),a.matrix.multiply(a.matrixWorld)):a.matrix.copy(a.matrixWorld),a.matrix.decompose(a.position,a.quaternion,a.scale))}}update(){let e=this.bones,i=this.boneInverses,a=this.boneMatrices,n=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let d=e[s]?e[s].matrixWorld:tE;xB.multiplyMatrices(d,i[s]),xB.toArray(a,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new t(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let i=new Float32Array(e*e*4);i.set(this.boneMatrices);let a=new ol(i,e,e,Ua,dn);return a.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=a,this}getBoneByName(e){for(let i=0,a=this.bones.length;i<a;i++){let n=this.bones[i];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,i){this.uuid=e.uuid;for(let a=0,n=e.bones.length;a<n;a++){let s=e.bones[a],r=i[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new io),this.bones.push(r),this.boneInverses.push(new ke().fromArray(e.boneInverses[a]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let i=this.bones,a=this.boneInverses;for(let n=0,s=i.length;n<s;n++){let r=i[n];e.bones.push(r.uuid);let d=a[n];e.boneInverses.push(d.toArray())}return e}},M0=class extends ui{constructor(e,i,a,n=1){super(e,i,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gd=new ke,yB=new ke,Zh=[],UB=new Xa,iE=new ke,jc=new ye,qc=new La,vn=class extends ye{constructor(e,i,a){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new M0(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<a;n++)this.setMatrixAt(n,iE)}computeBoundingBox(){let e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Xa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<i;a++)this.getMatrixAt(a,Gd),UB.copy(e.boundingBox).applyMatrix4(Gd),this.boundingBox.union(UB)}computeBoundingSphere(){let e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new La),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<i;a++)this.getMatrixAt(a,Gd),qc.copy(e.boundingSphere).applyMatrix4(Gd),this.boundingSphere.union(qc)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){let a=i.morphTargetInfluences,n=this.morphTexture.source.data.data,s=a.length+1,r=e*s+1;for(let d=0;d<a.length;d++)a[d]=n[r+d]}raycast(e,i){let a=this.matrixWorld,n=this.count;if(jc.geometry=this.geometry,jc.material=this.material,jc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qc.copy(this.boundingSphere),qc.applyMatrix4(a),e.ray.intersectsSphere(qc)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Gd),yB.multiplyMatrices(a,Gd),jc.matrixWorld=yB,jc.raycast(e,Zh);for(let r=0,d=Zh.length;r<d;r++){let o=Zh[r];o.instanceId=s,o.object=this,i.push(o)}Zh.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new M0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){let a=i.morphTargetInfluences,n=a.length+1;this.morphTexture===null&&(this.morphTexture=new ol(new Float32Array(n*this.count),n,this.count,_p,dn));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<a.length;c++)r+=a[c];let d=this.geometry.morphTargetsRelative?1:1-r,o=n*e;s[o]=d,s.set(a,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},aP=new X,aE=new X,nE=new rt,nn=class{constructor(e=new X(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,a,n){return this.normal.set(e,i,a),this.constant=n,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,a){let n=aP.subVectors(a,i).cross(aE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){let a=e.delta(aP),n=this.normal.dot(a);if(n===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:i.copy(e.start).addScaledVector(a,s)}intersectsLine(e){let i=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return i<0&&a>0||a<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){let a=i||nE.getNormalMatrix(e),n=this.coplanarPoint(aP).applyMatrix4(e),s=this.normal.applyMatrix3(a).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new La,Gh=new X,ao=class{constructor(e=new nn,i=new nn,a=new nn,n=new nn,s=new nn,r=new nn){this.planes=[e,i,a,n,s,r]}set(e,i,a,n,s,r){let d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(a),d[3].copy(n),d[4].copy(s),d[5].copy(r),this}copy(e){let i=this.planes;for(let a=0;a<6;a++)i[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,i=Nn){let a=this.planes,n=e.elements,s=n[0],r=n[1],d=n[2],o=n[3],c=n[4],l=n[5],f=n[6],h=n[7],p=n[8],D=n[9],b=n[10],L=n[11],u=n[12],P=n[13],A=n[14],$=n[15];if(a[0].setComponents(o-s,h-c,L-p,$-u).normalize(),a[1].setComponents(o+s,h+c,L+p,$+u).normalize(),a[2].setComponents(o+r,h+l,L+D,$+P).normalize(),a[3].setComponents(o-r,h-l,L-D,$-P).normalize(),a[4].setComponents(o-d,h-f,L-b,$-A).normalize(),i===Nn)a[5].setComponents(o+d,h+f,L+b,$+A).normalize();else if(i===zc)a[5].setComponents(d,f,b,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),sr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let i=this.planes,a=e.center,n=-e.radius;for(let s=0;s<6;s++)if(i[s].distanceToPoint(a)<n)return!1;return!0}intersectsBox(e){let i=this.planes;for(let a=0;a<6;a++){let n=i[a];if(Gh.x=n.normal.x>0?e.max.x:e.min.x,Gh.y=n.normal.y>0?e.max.y:e.min.y,Gh.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Gh)<0)return!1}return!0}containsPoint(e){let i=this.planes;for(let a=0;a<6;a++)if(i[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var no=class extends Pa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hp=new X,pp=new X,NB=new ke,Kc=new I0,Oh=new La,nP=new X,YB=new X,ur=class extends yt{constructor(e=new zt,i=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let i=e.attributes.position,a=[0];for(let n=1,s=i.count;n<s;n++)hp.fromBufferAttribute(i,n-1),pp.fromBufferAttribute(i,n),a[n]=a[n-1],a[n]+=hp.distanceTo(pp);e.setAttribute("lineDistance",new ot(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){let a=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,r=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Oh.copy(a.boundingSphere),Oh.applyMatrix4(n),Oh.radius+=s,e.ray.intersectsSphere(Oh)===!1)return;NB.copy(n).invert(),Kc.copy(e.ray).applyMatrix4(NB);let d=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=d*d,c=this.isLineSegments?2:1,l=a.index,h=a.attributes.position;if(l!==null){let p=Math.max(0,r.start),D=Math.min(l.count,r.start+r.count);for(let b=p,L=D-1;b<L;b+=c){let u=l.getX(b),P=l.getX(b+1),A=kh(this,e,Kc,o,u,P);A&&i.push(A)}if(this.isLineLoop){let b=l.getX(D-1),L=l.getX(p),u=kh(this,e,Kc,o,b,L);u&&i.push(u)}}else{let p=Math.max(0,r.start),D=Math.min(h.count,r.start+r.count);for(let b=p,L=D-1;b<L;b+=c){let u=kh(this,e,Kc,o,b,b+1);u&&i.push(u)}if(this.isLineLoop){let b=kh(this,e,Kc,o,D-1,p);b&&i.push(b)}}}updateMorphTargets(){let i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){let n=i[a[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let d=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=s}}}}};function kh(t,e,i,a,n,s){let r=t.geometry.attributes.position;if(hp.fromBufferAttribute(r,n),pp.fromBufferAttribute(r,s),i.distanceSqToSegment(hp,pp,nP,YB)>a)return;nP.applyMatrix4(t.matrixWorld);let o=e.ray.origin.distanceTo(nP);if(!(o<e.near||o>e.far))return{distance:o,point:YB.clone().applyMatrix4(t.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:t}}var _B=new X,vB=new X,ll=class extends ur{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let i=e.attributes.position,a=[];for(let n=0,s=i.count;n<s;n+=2)_B.fromBufferAttribute(i,n),vB.fromBufferAttribute(i,n+1),a[n]=n===0?0:a[n-1],a[n+1]=a[n]+_B.distanceTo(vB);e.setAttribute("lineDistance",new ot(a,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fl=class extends ur{constructor(e,i){super(e,i),this.isLineLoop=!0,this.type="LineLoop"}},so=class extends Pa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jB=new ke,DP=new I0,wh=new La,zh=new X,hl=class extends yt{constructor(e=new zt,i=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){let a=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,r=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),wh.copy(a.boundingSphere),wh.applyMatrix4(n),wh.radius+=s,e.ray.intersectsSphere(wh)===!1)return;jB.copy(n).invert(),DP.copy(e.ray).applyMatrix4(jB);let d=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=d*d,c=a.index,f=a.attributes.position;if(c!==null){let h=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let D=h,b=p;D<b;D++){let L=c.getX(D);zh.fromBufferAttribute(f,L),qB(zh,L,o,n,e,i,this)}}else{let h=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let D=h,b=p;D<b;D++)zh.fromBufferAttribute(f,D),qB(zh,D,o,n,e,i,this)}}updateMorphTargets(){let i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){let n=i[a[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let d=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=s}}}}};function qB(t,e,i,a,n,s,r){let d=DP.distanceSqToPoint(t);if(d<i){let o=new X;DP.closestPointToPoint(t,o),o.applyMatrix4(a);let c=n.ray.origin.distanceTo(o);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(d),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Ut=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var pl=class extends Mi{constructor(e,i,a,n,s,r,d,o,c){super(e,i,a,n,s,r,d,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ul=class extends Mi{constructor(e,i,a,n,s,r,d,o,c,l=dr){if(l!==dr&&l!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");a===void 0&&l===dr&&(a=F0),a===void 0&&l===lr&&(a=Br),super(null,n,s,r,d,o,l,a,c),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:ji,this.minFilter=o!==void 0?o:ji,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}},xa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,i){let a=this.getUtoTmapping(e);return this.getPoint(a,i)}getPoints(e=5){let i=[];for(let a=0;a<=e;a++)i.push(this.getPoint(a/e));return i}getSpacedPoints(e=5){let i=[];for(let a=0;a<=e;a++)i.push(this.getPointAt(a/e));return i}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let i=[],a,n=this.getPoint(0),s=0;i.push(0);for(let r=1;r<=e;r++)a=this.getPoint(r/e),s+=a.distanceTo(n),i.push(s),n=a;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i){let a=this.getLengths(),n=0,s=a.length,r;i?r=i:r=e*a[s-1];let d=0,o=s-1,c;for(;d<=o;)if(n=Math.floor(d+(o-d)/2),c=a[n]-r,c<0)d=n+1;else if(c>0)o=n-1;else{o=n;break}if(n=o,a[n]===r)return n/(s-1);let l=a[n],h=a[n+1]-l,p=(r-l)/h;return(n+p)/(s-1)}getTangent(e,i){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let r=this.getPoint(n),d=this.getPoint(s),o=i||(r.isVector2?new le:new X);return o.copy(d).sub(r).normalize(),o}getTangentAt(e,i){let a=this.getUtoTmapping(e);return this.getTangent(a,i)}computeFrenetFrames(e,i){let a=new X,n=[],s=[],r=[],d=new X,o=new ke;for(let p=0;p<=e;p++){let D=p/e;n[p]=this.getTangentAt(D,new X)}s[0]=new X,r[0]=new X;let c=Number.MAX_VALUE,l=Math.abs(n[0].x),f=Math.abs(n[0].y),h=Math.abs(n[0].z);l<=c&&(c=l,a.set(1,0,0)),f<=c&&(c=f,a.set(0,1,0)),h<=c&&a.set(0,0,1),d.crossVectors(n[0],a).normalize(),s[0].crossVectors(n[0],d),r[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),d.crossVectors(n[p-1],n[p]),d.length()>Number.EPSILON){d.normalize();let D=Math.acos(ft(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(o.makeRotationAxis(d,D))}r[p].crossVectors(n[p],s[p])}if(i===!0){let p=Math.acos(ft(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(d.crossVectors(s[0],s[e]))>0&&(p=-p);for(let D=1;D<=e;D++)s[D].applyMatrix4(o.makeRotationAxis(n[D],p*D)),r[D].crossVectors(n[D],s[D])}return{tangents:n,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ro=class extends xa{constructor(e=0,i=0,a=1,n=1,s=0,r=Math.PI*2,d=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=a,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=d,this.aRotation=o}getPoint(e,i=new le){let a=i,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(r?s=0:s=n),this.aClockwise===!0&&!r&&(s===n?s=-n:s=s-n);let d=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(d),c=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){let l=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=o-this.aX,p=c-this.aY;o=h*l-p*f+this.aX,c=h*f+p*l+this.aY}return a.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},up=class extends ro{constructor(e,i,a,n,s,r){super(e,i,a,a,n,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function KP(){let t=0,e=0,i=0,a=0;function n(s,r,d,o){t=s,e=d,i=-3*s+3*r-2*d-o,a=2*s-2*r+d+o}return{initCatmullRom:function(s,r,d,o,c){n(r,d,c*(d-s),c*(o-r))},initNonuniformCatmullRom:function(s,r,d,o,c,l,f){let h=(r-s)/c-(d-s)/(c+l)+(d-r)/l,p=(d-r)/l-(o-r)/(l+f)+(o-d)/f;h*=l,p*=l,n(r,d,h,p)},calc:function(s){let r=s*s,d=r*s;return t+e*s+i*r+a*d}}}var Wh=new X,sP=new KP,rP=new KP,dP=new KP,oo=class extends xa{constructor(e=[],i=!1,a="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=a,this.tension=n}getPoint(e,i=new X){let a=i,n=this.points,s=n.length,r=(s-(this.closed?0:1))*e,d=Math.floor(r),o=r-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/s)+1)*s:o===0&&d===s-1&&(d=s-2,o=1);let c,l;this.closed||d>0?c=n[(d-1)%s]:(Wh.subVectors(n[0],n[1]).add(n[0]),c=Wh);let f=n[d%s],h=n[(d+1)%s];if(this.closed||d+2<s?l=n[(d+2)%s]:(Wh.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=Wh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,D=Math.pow(c.distanceToSquared(f),p),b=Math.pow(f.distanceToSquared(h),p),L=Math.pow(h.distanceToSquared(l),p);b<1e-4&&(b=1),D<1e-4&&(D=b),L<1e-4&&(L=b),sP.initNonuniformCatmullRom(c.x,f.x,h.x,l.x,D,b,L),rP.initNonuniformCatmullRom(c.y,f.y,h.y,l.y,D,b,L),dP.initNonuniformCatmullRom(c.z,f.z,h.z,l.z,D,b,L)}else this.curveType==="catmullrom"&&(sP.initCatmullRom(c.x,f.x,h.x,l.x,this.tension),rP.initCatmullRom(c.y,f.y,h.y,l.y,this.tension),dP.initCatmullRom(c.z,f.z,h.z,l.z,this.tension));return a.set(sP.calc(o),rP.calc(o),dP.calc(o)),a}copy(e){super.copy(e),this.points=[];for(let i=0,a=e.points.length;i<a;i++){let n=e.points[i];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let i=0,a=this.points.length;i<a;i++){let n=this.points[i];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,a=e.points.length;i<a;i++){let n=e.points[i];this.points.push(new X().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function KB(t,e,i,a,n){let s=(a-e)*.5,r=(n-i)*.5,d=t*t,o=t*d;return(2*i-2*a+s+r)*o+(-3*i+3*a-2*s-r)*d+s*t+i}function sE(t,e){let i=1-t;return i*i*e}function rE(t,e){return 2*(1-t)*t*e}function dE(t,e){return t*t*e}function Oc(t,e,i,a){return sE(t,e)+rE(t,i)+dE(t,a)}function oE(t,e){let i=1-t;return i*i*i*e}function cE(t,e){let i=1-t;return 3*i*i*t*e}function lE(t,e){return 3*(1-t)*t*t*e}function fE(t,e){return t*t*t*e}function kc(t,e,i,a,n){return oE(t,e)+cE(t,i)+lE(t,a)+fE(t,n)}var Dl=class extends xa{constructor(e=new le,i=new le,a=new le,n=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=a,this.v3=n}getPoint(e,i=new le){let a=i,n=this.v0,s=this.v1,r=this.v2,d=this.v3;return a.set(kc(e,n.x,s.x,r.x,d.x),kc(e,n.y,s.y,r.y,d.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dp=class extends xa{constructor(e=new X,i=new X,a=new X,n=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=a,this.v3=n}getPoint(e,i=new X){let a=i,n=this.v0,s=this.v1,r=this.v2,d=this.v3;return a.set(kc(e,n.x,s.x,r.x,d.x),kc(e,n.y,s.y,r.y,d.y),kc(e,n.z,s.z,r.z,d.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends xa{constructor(e=new le,i=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new le){let a=i;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new le){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lp=class extends xa{constructor(e=new X,i=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new X){let a=i;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new X){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends xa{constructor(e=new le,i=new le,a=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=a}getPoint(e,i=new le){let a=i,n=this.v0,s=this.v1,r=this.v2;return a.set(Oc(e,n.x,s.x,r.x),Oc(e,n.y,s.y,r.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends xa{constructor(e=new X,i=new X,a=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=a}getPoint(e,i=new X){let a=i,n=this.v0,s=this.v1,r=this.v2;return a.set(Oc(e,n.x,s.x,r.x),Oc(e,n.y,s.y,r.y),Oc(e,n.z,s.z,r.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends xa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new le){let a=i,n=this.points,s=(n.length-1)*e,r=Math.floor(s),d=s-r,o=n[r===0?r:r-1],c=n[r],l=n[r>n.length-2?n.length-1:r+1],f=n[r>n.length-3?n.length-1:r+2];return a.set(KB(d,o.x,c.x,l.x,f.x),KB(d,o.y,c.y,l.y,f.y)),a}copy(e){super.copy(e),this.points=[];for(let i=0,a=e.points.length;i<a;i++){let n=e.points[i];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let i=0,a=this.points.length;i<a;i++){let n=this.points[i];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,a=e.points.length;i<a;i++){let n=e.points[i];this.points.push(new le().fromArray(n))}return this}},Pp=Object.freeze({__proto__:null,ArcCurve:up,CatmullRomCurve3:oo,CubicBezierCurve:Dl,CubicBezierCurve3:Dp,EllipseCurve:ro,LineCurve:Ll,LineCurve3:Lp,QuadraticBezierCurve:Pl,QuadraticBezierCurve3:Al,SplineCurve:bl}),Ap=class extends xa{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(i)){let a=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pp[a](i,e))}return this}getPoint(e,i){let a=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=a){let r=n[s]-a,d=this.curves[s],o=d.getLength(),c=o===0?0:1-r/o;return d.getPointAt(c,i)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],i=0;for(let a=0,n=this.curves.length;a<n;a++)i+=this.curves[a].getLength(),e.push(i);return this.cacheLengths=e,e}getSpacedPoints(e=40){let i=[];for(let a=0;a<=e;a++)i.push(this.getPoint(a/e));return this.autoClose&&i.push(i[0]),i}getPoints(e=12){let i=[],a;for(let n=0,s=this.curves;n<s.length;n++){let r=s[n],d=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(d);for(let c=0;c<o.length;c++){let l=o[c];a&&a.equals(l)||(i.push(l),a=l)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(e){super.copy(e),this.curves=[];for(let i=0,a=e.curves.length;i<a;i++){let n=e.curves[i];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let i=0,a=this.curves.length;i<a;i++){let n=this.curves[i];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let i=0,a=e.curves.length;i<a;i++){let n=e.curves[i];this.curves.push(new Pp[n.type]().fromJSON(n))}return this}},$l=class extends Ap{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let i=1,a=e.length;i<a;i++)this.lineTo(e[i].x,e[i].y);return this}moveTo(e,i){return this.currentPoint.set(e,i),this}lineTo(e,i){let a=new Ll(this.currentPoint.clone(),new le(e,i));return this.curves.push(a),this.currentPoint.set(e,i),this}quadraticCurveTo(e,i,a,n){let s=new Pl(this.currentPoint.clone(),new le(e,i),new le(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}bezierCurveTo(e,i,a,n,s,r){let d=new Dl(this.currentPoint.clone(),new le(e,i),new le(a,n),new le(s,r));return this.curves.push(d),this.currentPoint.set(s,r),this}splineThru(e){let i=[this.currentPoint.clone()].concat(e),a=new bl(i);return this.curves.push(a),this.currentPoint.copy(e[e.length-1]),this}arc(e,i,a,n,s,r){let d=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+d,i+o,a,n,s,r),this}absarc(e,i,a,n,s,r){return this.absellipse(e,i,a,a,n,s,r),this}ellipse(e,i,a,n,s,r,d,o){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,i+l,a,n,s,r,d,o),this}absellipse(e,i,a,n,s,r,d,o){let c=new ro(e,i,a,n,s,r,d,o);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Dr=class t extends zt{constructor(e=1,i=32,a=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:a,thetaLength:n},i=Math.max(3,i);let s=[],r=[],d=[],o=[],c=new X,l=new le;r.push(0,0,0),d.push(0,0,1),o.push(.5,.5);for(let f=0,h=3;f<=i;f++,h+=3){let p=a+f/i*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),d.push(0,0,1),l.x=(r[h]/e+1)/2,l.y=(r[h+1]/e+1)/2,o.push(l.x,l.y)}for(let f=1;f<=i;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class t extends zt{constructor(e=1,i=1,a=1,n=32,s=1,r=!1,d=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:a,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:d,thetaLength:o};let c=this;n=Math.floor(n),s=Math.floor(s);let l=[],f=[],h=[],p=[],D=0,b=[],L=a/2,u=0;P(),r===!1&&(e>0&&A(!0),i>0&&A(!1)),this.setIndex(l),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(p,2));function P(){let $=new X,B=new X,M=0,R=(i-e)/a;for(let S=0;S<=s;S++){let m=[],H=S/s,C=H*(i-e)+e;for(let x=0;x<=n;x++){let J=x/n,K=J*o+d,N=Math.sin(K),j=Math.cos(K);B.x=C*N,B.y=-H*a+L,B.z=C*j,f.push(B.x,B.y,B.z),$.set(N,R,j).normalize(),h.push($.x,$.y,$.z),p.push(J,1-H),m.push(D++)}b.push(m)}for(let S=0;S<n;S++)for(let m=0;m<s;m++){let H=b[m][S],C=b[m+1][S],x=b[m+1][S+1],J=b[m][S+1];(e>0||m!==0)&&(l.push(H,C,J),M+=3),(i>0||m!==s-1)&&(l.push(C,x,J),M+=3)}c.addGroup(u,M,0),u+=M}function A($){let B=D,M=new le,R=new X,S=0,m=$===!0?e:i,H=$===!0?1:-1;for(let x=1;x<=n;x++)f.push(0,L*H,0),h.push(0,H,0),p.push(.5,.5),D++;let C=D;for(let x=0;x<=n;x++){let K=x/n*o+d,N=Math.cos(K),j=Math.sin(K);R.x=m*j,R.y=L*H,R.z=m*N,f.push(R.x,R.y,R.z),h.push(0,H,0),M.x=N*.5+.5,M.y=j*.5*H+.5,p.push(M.x,M.y),D++}for(let x=0;x<n;x++){let J=B+x,K=C+x;$===!0?l.push(K,K+1,J):l.push(K+1,K,J),S+=3}c.addGroup(u,S,$===!0?1:2),u+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ht=class t extends Zt{constructor(e=1,i=1,a=32,n=1,s=!1,r=0,d=Math.PI*2){super(0,e,i,a,n,s,r,d),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:d}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},co=class t extends zt{constructor(e=[],i=[],a=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:a,detail:n};let s=[],r=[];d(n),c(a),l(),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(s.slice(),3)),this.setAttribute("uv",new ot(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function d(P){let A=new X,$=new X,B=new X;for(let M=0;M<i.length;M+=3)p(i[M+0],A),p(i[M+1],$),p(i[M+2],B),o(A,$,B,P)}function o(P,A,$,B){let M=B+1,R=[];for(let S=0;S<=M;S++){R[S]=[];let m=P.clone().lerp($,S/M),H=A.clone().lerp($,S/M),C=M-S;for(let x=0;x<=C;x++)x===0&&S===M?R[S][x]=m:R[S][x]=m.clone().lerp(H,x/C)}for(let S=0;S<M;S++)for(let m=0;m<2*(M-S)-1;m++){let H=Math.floor(m/2);m%2===0?(h(R[S][H+1]),h(R[S+1][H]),h(R[S][H])):(h(R[S][H+1]),h(R[S+1][H+1]),h(R[S+1][H]))}}function c(P){let A=new X;for(let $=0;$<s.length;$+=3)A.x=s[$+0],A.y=s[$+1],A.z=s[$+2],A.normalize().multiplyScalar(P),s[$+0]=A.x,s[$+1]=A.y,s[$+2]=A.z}function l(){let P=new X;for(let A=0;A<s.length;A+=3){P.x=s[A+0],P.y=s[A+1],P.z=s[A+2];let $=L(P)/2/Math.PI+.5,B=u(P)/Math.PI+.5;r.push($,1-B)}D(),f()}function f(){for(let P=0;P<r.length;P+=6){let A=r[P+0],$=r[P+2],B=r[P+4],M=Math.max(A,$,B),R=Math.min(A,$,B);M>.9&&R<.1&&(A<.2&&(r[P+0]+=1),$<.2&&(r[P+2]+=1),B<.2&&(r[P+4]+=1))}}function h(P){s.push(P.x,P.y,P.z)}function p(P,A){let $=P*3;A.x=e[$+0],A.y=e[$+1],A.z=e[$+2]}function D(){let P=new X,A=new X,$=new X,B=new X,M=new le,R=new le,S=new le;for(let m=0,H=0;m<s.length;m+=9,H+=6){P.set(s[m+0],s[m+1],s[m+2]),A.set(s[m+3],s[m+4],s[m+5]),$.set(s[m+6],s[m+7],s[m+8]),M.set(r[H+0],r[H+1]),R.set(r[H+2],r[H+3]),S.set(r[H+4],r[H+5]),B.copy(P).add(A).add($).divideScalar(3);let C=L(B);b(M,H+0,P,C),b(R,H+2,A,C),b(S,H+4,$,C)}}function b(P,A,$,B){B<0&&P.x===1&&(r[A]=P.x-1),$.x===0&&$.z===0&&(r[A]=B/2/Math.PI+.5)}function L(P){return Math.atan2(P.z,-P.x)}function u(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}},C0=class t extends co{constructor(e=1,i=0){let a=(1+Math.sqrt(5))/2,n=1/a,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-a,0,-n,a,0,n,-a,0,n,a,-n,-a,0,-n,a,0,n,-a,0,n,a,0,-a,0,-n,a,0,-n,-a,0,n,a,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new t(e.radius,e.detail)}};var Lr=class extends $l{constructor(e){super(e),this.uuid=sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let i=[];for(let a=0,n=this.holes.length;a<n;a++)i[a]=this.holes[a].getPoints(e);return i}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let i=0,a=e.holes.length;i<a;i++){let n=e.holes[i];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let i=0,a=this.holes.length;i<a;i++){let n=this.holes[i];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let i=0,a=e.holes.length;i<a;i++){let n=e.holes[i];this.holes.push(new $l().fromJSON(n))}return this}},hE={triangulate:function(t,e,i=2){let a=e&&e.length,n=a?e[0]*i:t.length,s=O4(t,0,n,i,!0),r=[];if(!s||s.next===s.prev)return r;let d,o,c,l,f,h,p;if(a&&(s=PE(t,e,s,i)),t.length>80*i){d=c=t[0],o=l=t[1];for(let D=i;D<n;D+=i)f=t[D],h=t[D+1],f<d&&(d=f),h<o&&(o=h),f>c&&(c=f),h>l&&(l=h);p=Math.max(c-d,l-o),p=p!==0?32767/p:0}return Hl(s,r,i,d,o,p,0),r}};function O4(t,e,i,a,n){let s,r;if(n===CE(t,e,i,a)>0)for(s=e;s<i;s+=a)r=VB(s,t[s],t[s+1],r);else for(s=i-a;s>=e;s-=a)r=VB(s,t[s],t[s+1],r);return r&&Pu(r,r.next)&&(Bl(r),r=r.next),r}function Pr(t,e){if(!t)return t;e||(e=t);let i=t,a;do if(a=!1,!i.steiner&&(Pu(i,i.next)||ni(i.prev,i,i.next)===0)){if(Bl(i),i=e=i.prev,i===i.next)break;a=!0}else i=i.next;while(a||i!==e);return e}function Hl(t,e,i,a,n,s,r){if(!t)return;!r&&s&&mE(t,a,n,s);let d=t,o,c;for(;t.prev!==t.next;){if(o=t.prev,c=t.next,s?uE(t,a,n,s):pE(t)){e.push(o.i/i|0),e.push(t.i/i|0),e.push(c.i/i|0),Bl(t),t=c.next,d=c.next;continue}if(t=c,t===d){r?r===1?(t=DE(Pr(t),e,i),Hl(t,e,i,a,n,s,2)):r===2&&LE(t,e,i,a,n,s):Hl(Pr(t),e,i,a,n,s,1);break}}}function pE(t){let e=t.prev,i=t,a=t.next;if(ni(e,i,a)>=0)return!1;let n=e.x,s=i.x,r=a.x,d=e.y,o=i.y,c=a.y,l=n<s?n<r?n:r:s<r?s:r,f=d<o?d<c?d:c:o<c?o:c,h=n>s?n>r?n:r:s>r?s:r,p=d>o?d>c?d:c:o>c?o:c,D=a.next;for(;D!==e;){if(D.x>=l&&D.x<=h&&D.y>=f&&D.y<=p&&Od(n,d,s,o,r,c,D.x,D.y)&&ni(D.prev,D,D.next)>=0)return!1;D=D.next}return!0}function uE(t,e,i,a){let n=t.prev,s=t,r=t.next;if(ni(n,s,r)>=0)return!1;let d=n.x,o=s.x,c=r.x,l=n.y,f=s.y,h=r.y,p=d<o?d<c?d:c:o<c?o:c,D=l<f?l<h?l:h:f<h?f:h,b=d>o?d>c?d:c:o>c?o:c,L=l>f?l>h?l:h:f>h?f:h,u=LP(p,D,e,i,a),P=LP(b,L,e,i,a),A=t.prevZ,$=t.nextZ;for(;A&&A.z>=u&&$&&$.z<=P;){if(A.x>=p&&A.x<=b&&A.y>=D&&A.y<=L&&A!==n&&A!==r&&Od(d,l,o,f,c,h,A.x,A.y)&&ni(A.prev,A,A.next)>=0||(A=A.prevZ,$.x>=p&&$.x<=b&&$.y>=D&&$.y<=L&&$!==n&&$!==r&&Od(d,l,o,f,c,h,$.x,$.y)&&ni($.prev,$,$.next)>=0))return!1;$=$.nextZ}for(;A&&A.z>=u;){if(A.x>=p&&A.x<=b&&A.y>=D&&A.y<=L&&A!==n&&A!==r&&Od(d,l,o,f,c,h,A.x,A.y)&&ni(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;$&&$.z<=P;){if($.x>=p&&$.x<=b&&$.y>=D&&$.y<=L&&$!==n&&$!==r&&Od(d,l,o,f,c,h,$.x,$.y)&&ni($.prev,$,$.next)>=0)return!1;$=$.nextZ}return!0}function DE(t,e,i){let a=t;do{let n=a.prev,s=a.next.next;!Pu(n,s)&&k4(n,a,a.next,s)&&ml(n,s)&&ml(s,n)&&(e.push(n.i/i|0),e.push(a.i/i|0),e.push(s.i/i|0),Bl(a),Bl(a.next),a=t=s),a=a.next}while(a!==t);return Pr(a)}function LE(t,e,i,a,n,s){let r=t;do{let d=r.next.next;for(;d!==r.prev;){if(r.i!==d.i&&RE(r,d)){let o=w4(r,d);r=Pr(r,r.next),o=Pr(o,o.next),Hl(r,e,i,a,n,s,0),Hl(o,e,i,a,n,s,0);return}d=d.next}r=r.next}while(r!==t)}function PE(t,e,i,a){let n=[],s,r,d,o,c;for(s=0,r=e.length;s<r;s++)d=e[s]*a,o=s<r-1?e[s+1]*a:t.length,c=O4(t,d,o,a,!1),c===c.next&&(c.steiner=!0),n.push(TE(c));for(n.sort(AE),s=0;s<n.length;s++)i=bE(n[s],i);return i}function AE(t,e){return t.x-e.x}function bE(t,e){let i=$E(t,e);if(!i)return e;let a=w4(i,t);return Pr(a,a.next),Pr(i,i.next)}function $E(t,e){let i=e,a=-1/0,n,s=t.x,r=t.y;do{if(r<=i.y&&r>=i.next.y&&i.next.y!==i.y){let h=i.x+(r-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(h<=s&&h>a&&(a=h,n=i.x<i.next.x?i:i.next,h===s))return n}i=i.next}while(i!==e);if(!n)return null;let d=n,o=n.x,c=n.y,l=1/0,f;i=n;do s>=i.x&&i.x>=o&&s!==i.x&&Od(r<c?s:a,r,o,c,r<c?a:s,r,i.x,i.y)&&(f=Math.abs(r-i.y)/(s-i.x),ml(i,t)&&(f<l||f===l&&(i.x>n.x||i.x===n.x&&HE(n,i)))&&(n=i,l=f)),i=i.next;while(i!==d);return n}function HE(t,e){return ni(t.prev,t,e.prev)<0&&ni(e.next,t,t.next)<0}function mE(t,e,i,a){let n=t;do n.z===0&&(n.z=LP(n.x,n.y,e,i,a)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==t);n.prevZ.nextZ=null,n.prevZ=null,BE(n)}function BE(t){let e,i,a,n,s,r,d,o,c=1;do{for(i=t,t=null,s=null,r=0;i;){for(r++,a=i,d=0,e=0;e<c&&(d++,a=a.nextZ,!!a);e++);for(o=c;d>0||o>0&&a;)d!==0&&(o===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,d--):(n=a,a=a.nextZ,o--),s?s.nextZ=n:t=n,n.prevZ=s,s=n;i=a}s.nextZ=null,c*=2}while(r>1);return t}function LP(t,e,i,a,n){return t=(t-i)*n|0,e=(e-a)*n|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function TE(t){let e=t,i=t;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==t);return i}function Od(t,e,i,a,n,s,r,d){return(n-r)*(e-d)>=(t-r)*(s-d)&&(t-r)*(a-d)>=(i-r)*(e-d)&&(i-r)*(s-d)>=(n-r)*(a-d)}function RE(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!IE(t,e)&&(ml(t,e)&&ml(e,t)&&ME(t,e)&&(ni(t.prev,t,e.prev)||ni(t,e.prev,e))||Pu(t,e)&&ni(t.prev,t,t.next)>0&&ni(e.prev,e,e.next)>0)}function ni(t,e,i){return(e.y-t.y)*(i.x-e.x)-(e.x-t.x)*(i.y-e.y)}function Pu(t,e){return t.x===e.x&&t.y===e.y}function k4(t,e,i,a){let n=tp(ni(t,e,i)),s=tp(ni(t,e,a)),r=tp(ni(i,a,t)),d=tp(ni(i,a,e));return!!(n!==s&&r!==d||n===0&&ep(t,i,e)||s===0&&ep(t,a,e)||r===0&&ep(i,t,a)||d===0&&ep(i,e,a))}function ep(t,e,i){return e.x<=Math.max(t.x,i.x)&&e.x>=Math.min(t.x,i.x)&&e.y<=Math.max(t.y,i.y)&&e.y>=Math.min(t.y,i.y)}function tp(t){return t>0?1:t<0?-1:0}function IE(t,e){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==e.i&&i.next.i!==e.i&&k4(i,i.next,t,e))return!0;i=i.next}while(i!==t);return!1}function ml(t,e){return ni(t.prev,t,t.next)<0?ni(t,e,t.next)>=0&&ni(t,t.prev,e)>=0:ni(t,e,t.prev)<0||ni(t,t.next,e)<0}function ME(t,e){let i=t,a=!1,n=(t.x+e.x)/2,s=(t.y+e.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&n<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(a=!a),i=i.next;while(i!==t);return a}function w4(t,e){let i=new PP(t.i,t.x,t.y),a=new PP(e.i,e.x,e.y),n=t.next,s=e.prev;return t.next=e,e.prev=t,i.next=n,n.prev=i,a.next=i,i.prev=a,s.next=a,a.prev=s,a}function VB(t,e,i,a){let n=new PP(t,e,i);return a?(n.next=a.next,n.prev=a,a.next.prev=n,a.next=n):(n.prev=n,n.next=n),n}function Bl(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function PP(t,e,i){this.i=t,this.x=e,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function CE(t,e,i,a){let n=0;for(let s=e,r=i-a;s<i;s+=a)n+=(t[r]-t[s])*(t[s+1]+t[r+1]),r=s;return n}var Cs=class t{static area(e){let i=e.length,a=0;for(let n=i-1,s=0;s<i;n=s++)a+=e[n].x*e[s].y-e[s].x*e[n].y;return a*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,i){let a=[],n=[],s=[];ZB(e),GB(a,e);let r=e.length;i.forEach(ZB);for(let o=0;o<i.length;o++)n.push(r),r+=i[o].length,GB(a,i[o]);let d=hE.triangulate(a,n);for(let o=0;o<d.length;o+=3)s.push(d.slice(o,o+3));return s}};function ZB(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function GB(t,e){for(let i=0;i<e.length;i++)t.push(e[i].x),t.push(e[i].y)}var lo=class t extends zt{constructor(e=new Lr([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:i},e=Array.isArray(e)?e:[e];let a=this,n=[],s=[];for(let d=0,o=e.length;d<o;d++){let c=e[d];r(c)}this.setAttribute("position",new ot(n,3)),this.setAttribute("uv",new ot(s,2)),this.computeVertexNormals();function r(d){let o=[],c=i.curveSegments!==void 0?i.curveSegments:12,l=i.steps!==void 0?i.steps:1,f=i.depth!==void 0?i.depth:1,h=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,D=i.bevelSize!==void 0?i.bevelSize:p-.1,b=i.bevelOffset!==void 0?i.bevelOffset:0,L=i.bevelSegments!==void 0?i.bevelSegments:3,u=i.extrudePath,P=i.UVGenerator!==void 0?i.UVGenerator:EE,A,$=!1,B,M,R,S;u&&(A=u.getSpacedPoints(l),$=!0,h=!1,B=u.computeFrenetFrames(l,!1),M=new X,R=new X,S=new X),h||(L=0,p=0,D=0,b=0);let m=d.extractPoints(c),H=m.shape,C=m.holes;if(!Cs.isClockWise(H)){H=H.reverse();for(let se=0,pe=C.length;se<pe;se++){let Q=C[se];Cs.isClockWise(Q)&&(C[se]=Q.reverse())}}let J=Cs.triangulateShape(H,C),K=H;for(let se=0,pe=C.length;se<pe;se++){let Q=C[se];H=H.concat(Q)}function N(se,pe,Q){return pe||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(pe,Q)}let j=H.length,ee=J.length;function w(se,pe,Q){let Fe,de,Be,oe=se.x-pe.x,Ye=se.y-pe.y,be=Q.x-se.x,F=Q.y-se.y,T=oe*oe+Ye*Ye,Z=oe*F-Ye*be;if(Math.abs(Z)>Number.EPSILON){let ie=Math.sqrt(T),re=Math.sqrt(be*be+F*F),te=pe.x-Ye/ie,Xe=pe.y+oe/ie,He=Q.x-F/re,Te=Q.y+be/re,ht=((He-te)*F-(Te-Xe)*be)/(oe*F-Ye*be);Fe=te+oe*ht-se.x,de=Xe+Ye*ht-se.y;let ce=Fe*Fe+de*de;if(ce<=2)return new le(Fe,de);Be=Math.sqrt(ce/2)}else{let ie=!1;oe>Number.EPSILON?be>Number.EPSILON&&(ie=!0):oe<-Number.EPSILON?be<-Number.EPSILON&&(ie=!0):Math.sign(Ye)===Math.sign(F)&&(ie=!0),ie?(Fe=-Ye,de=oe,Be=Math.sqrt(T)):(Fe=oe,de=Ye,Be=Math.sqrt(T/2))}return new le(Fe/Be,de/Be)}let he=[];for(let se=0,pe=K.length,Q=pe-1,Fe=se+1;se<pe;se++,Q++,Fe++)Q===pe&&(Q=0),Fe===pe&&(Fe=0),he[se]=w(K[se],K[Q],K[Fe]);let Ie=[],Se,We=he.concat();for(let se=0,pe=C.length;se<pe;se++){let Q=C[se];Se=[];for(let Fe=0,de=Q.length,Be=de-1,oe=Fe+1;Fe<de;Fe++,Be++,oe++)Be===de&&(Be=0),oe===de&&(oe=0),Se[Fe]=w(Q[Fe],Q[Be],Q[oe]);Ie.push(Se),We=We.concat(Se)}for(let se=0;se<L;se++){let pe=se/L,Q=p*Math.cos(pe*Math.PI/2),Fe=D*Math.sin(pe*Math.PI/2)+b;for(let de=0,Be=K.length;de<Be;de++){let oe=N(K[de],he[de],Fe);Le(oe.x,oe.y,-Q)}for(let de=0,Be=C.length;de<Be;de++){let oe=C[de];Se=Ie[de];for(let Ye=0,be=oe.length;Ye<be;Ye++){let F=N(oe[Ye],Se[Ye],Fe);Le(F.x,F.y,-Q)}}}let Bt=D+b;for(let se=0;se<j;se++){let pe=h?N(H[se],We[se],Bt):H[se];$?(R.copy(B.normals[0]).multiplyScalar(pe.x),M.copy(B.binormals[0]).multiplyScalar(pe.y),S.copy(A[0]).add(R).add(M),Le(S.x,S.y,S.z)):Le(pe.x,pe.y,0)}for(let se=1;se<=l;se++)for(let pe=0;pe<j;pe++){let Q=h?N(H[pe],We[pe],Bt):H[pe];$?(R.copy(B.normals[se]).multiplyScalar(Q.x),M.copy(B.binormals[se]).multiplyScalar(Q.y),S.copy(A[se]).add(R).add(M),Le(S.x,S.y,S.z)):Le(Q.x,Q.y,f/l*se)}for(let se=L-1;se>=0;se--){let pe=se/L,Q=p*Math.cos(pe*Math.PI/2),Fe=D*Math.sin(pe*Math.PI/2)+b;for(let de=0,Be=K.length;de<Be;de++){let oe=N(K[de],he[de],Fe);Le(oe.x,oe.y,f+Q)}for(let de=0,Be=C.length;de<Be;de++){let oe=C[de];Se=Ie[de];for(let Ye=0,be=oe.length;Ye<be;Ye++){let F=N(oe[Ye],Se[Ye],Fe);$?Le(F.x,F.y+A[l-1].y,A[l-1].x+Q):Le(F.x,F.y,f+Q)}}}ae(),ue();function ae(){let se=n.length/3;if(h){let pe=0,Q=j*pe;for(let Fe=0;Fe<ee;Fe++){let de=J[Fe];Ne(de[2]+Q,de[1]+Q,de[0]+Q)}pe=l+L*2,Q=j*pe;for(let Fe=0;Fe<ee;Fe++){let de=J[Fe];Ne(de[0]+Q,de[1]+Q,de[2]+Q)}}else{for(let pe=0;pe<ee;pe++){let Q=J[pe];Ne(Q[2],Q[1],Q[0])}for(let pe=0;pe<ee;pe++){let Q=J[pe];Ne(Q[0]+j*l,Q[1]+j*l,Q[2]+j*l)}}a.addGroup(se,n.length/3-se,0)}function ue(){let se=n.length/3,pe=0;Qe(K,pe),pe+=K.length;for(let Q=0,Fe=C.length;Q<Fe;Q++){let de=C[Q];Qe(de,pe),pe+=de.length}a.addGroup(se,n.length/3-se,1)}function Qe(se,pe){let Q=se.length;for(;--Q>=0;){let Fe=Q,de=Q-1;de<0&&(de=se.length-1);for(let Be=0,oe=l+L*2;Be<oe;Be++){let Ye=j*Be,be=j*(Be+1),F=pe+Fe+Ye,T=pe+de+Ye,Z=pe+de+be,ie=pe+Fe+be;Ve(F,T,Z,ie)}}}function Le(se,pe,Q){o.push(se),o.push(pe),o.push(Q)}function Ne(se,pe,Q){Ze(se),Ze(pe),Ze(Q);let Fe=n.length/3,de=P.generateTopUV(a,n,Fe-3,Fe-2,Fe-1);Lt(de[0]),Lt(de[1]),Lt(de[2])}function Ve(se,pe,Q,Fe){Ze(se),Ze(pe),Ze(Fe),Ze(pe),Ze(Q),Ze(Fe);let de=n.length/3,Be=P.generateSideWallUV(a,n,de-6,de-3,de-2,de-1);Lt(Be[0]),Lt(Be[1]),Lt(Be[3]),Lt(Be[1]),Lt(Be[2]),Lt(Be[3])}function Ze(se){n.push(o[se*3+0]),n.push(o[se*3+1]),n.push(o[se*3+2])}function Lt(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes,a=this.parameters.options;return SE(i,a,e)}static fromJSON(e,i){let a=[];for(let s=0,r=e.shapes.length;s<r;s++){let d=i[e.shapes[s]];a.push(d)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Pp[n.type]().fromJSON(n)),new t(a,e.options)}},EE={generateTopUV:function(t,e,i,a,n){let s=e[i*3],r=e[i*3+1],d=e[a*3],o=e[a*3+1],c=e[n*3],l=e[n*3+1];return[new le(s,r),new le(d,o),new le(c,l)]},generateSideWallUV:function(t,e,i,a,n,s){let r=e[i*3],d=e[i*3+1],o=e[i*3+2],c=e[a*3],l=e[a*3+1],f=e[a*3+2],h=e[n*3],p=e[n*3+1],D=e[n*3+2],b=e[s*3],L=e[s*3+1],u=e[s*3+2];return Math.abs(d-l)<Math.abs(r-c)?[new le(r,1-o),new le(c,1-f),new le(h,1-D),new le(b,1-u)]:[new le(d,1-o),new le(l,1-f),new le(p,1-D),new le(L,1-u)]}};function SE(t,e,i){if(i.shapes=[],Array.isArray(t))for(let a=0,n=t.length;a<n;a++){let s=t[a];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},e),e.extrudePath!==void 0&&(i.options.extrudePath=e.extrudePath.toJSON()),i}var E0=class t extends co{constructor(e=1,i=0){let a=(1+Math.sqrt(5))/2,n=[-1,a,0,1,a,0,-1,-a,0,1,-a,0,0,-1,a,0,1,a,0,-1,-a,0,1,-a,a,0,-1,a,0,1,-a,0,-1,-a,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new t(e.radius,e.detail)}},Ss=class t extends co{constructor(e=1,i=0){let a=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(a,n,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new t(e.radius,e.detail)}},rn=class t extends zt{constructor(e=1,i=1,a=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:a,heightSegments:n};let s=e/2,r=i/2,d=Math.floor(a),o=Math.floor(n),c=d+1,l=o+1,f=e/d,h=i/o,p=[],D=[],b=[],L=[];for(let u=0;u<l;u++){let P=u*h-r;for(let A=0;A<c;A++){let $=A*f-s;D.push($,-P,0),b.push(0,0,1),L.push(A/d),L.push(1-u/o)}}for(let u=0;u<o;u++)for(let P=0;P<d;P++){let A=P+c*u,$=P+c*(u+1),B=P+1+c*(u+1),M=P+1+c*u;p.push(A,$,M),p.push($,B,M)}this.setIndex(p),this.setAttribute("position",new ot(D,3)),this.setAttribute("normal",new ot(b,3)),this.setAttribute("uv",new ot(L,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},fo=class t extends zt{constructor(e=.5,i=1,a=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:a,phiSegments:n,thetaStart:s,thetaLength:r},a=Math.max(3,a),n=Math.max(1,n);let d=[],o=[],c=[],l=[],f=e,h=(i-e)/n,p=new X,D=new le;for(let b=0;b<=n;b++){for(let L=0;L<=a;L++){let u=s+L/a*r;p.x=f*Math.cos(u),p.y=f*Math.sin(u),o.push(p.x,p.y,p.z),c.push(0,0,1),D.x=(p.x/i+1)/2,D.y=(p.y/i+1)/2,l.push(D.x,D.y)}f+=h}for(let b=0;b<n;b++){let L=b*(a+1);for(let u=0;u<a;u++){let P=u+L,A=P,$=P+a+1,B=P+a+2,M=P+1;d.push(A,$,M),d.push($,B,M)}}this.setIndex(d),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},S0=class t extends zt{constructor(e=new Lr([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:i};let a=[],n=[],s=[],r=[],d=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let l=0;l<e.length;l++)c(e[l]),this.addGroup(d,o,l),d+=o,o=0;this.setIndex(a),this.setAttribute("position",new ot(n,3)),this.setAttribute("normal",new ot(s,3)),this.setAttribute("uv",new ot(r,2));function c(l){let f=n.length/3,h=l.extractPoints(i),p=h.shape,D=h.holes;Cs.isClockWise(p)===!1&&(p=p.reverse());for(let L=0,u=D.length;L<u;L++){let P=D[L];Cs.isClockWise(P)===!0&&(D[L]=P.reverse())}let b=Cs.triangulateShape(p,D);for(let L=0,u=D.length;L<u;L++){let P=D[L];p=p.concat(P)}for(let L=0,u=p.length;L<u;L++){let P=p[L];n.push(P.x,P.y,0),s.push(0,0,1),r.push(P.x,P.y)}for(let L=0,u=b.length;L<u;L++){let P=b[L],A=P[0]+f,$=P[1]+f,B=P[2]+f;a.push(A,$,B),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes;return FE(i,e)}static fromJSON(e,i){let a=[];for(let n=0,s=e.shapes.length;n<s;n++){let r=i[e.shapes[n]];a.push(r)}return new t(a,e.curveSegments)}};function FE(t,e){if(e.shapes=[],Array.isArray(t))for(let i=0,a=t.length;i<a;i++){let n=t[i];e.shapes.push(n.uuid)}else e.shapes.push(t.uuid);return e}var Bi=class t extends zt{constructor(e=1,i=32,a=16,n=0,s=Math.PI*2,r=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:a,phiStart:n,phiLength:s,thetaStart:r,thetaLength:d},i=Math.max(3,Math.floor(i)),a=Math.max(2,Math.floor(a));let o=Math.min(r+d,Math.PI),c=0,l=[],f=new X,h=new X,p=[],D=[],b=[],L=[];for(let u=0;u<=a;u++){let P=[],A=u/a,$=0;u===0&&r===0?$=.5/i:u===a&&o===Math.PI&&($=-.5/i);for(let B=0;B<=i;B++){let M=B/i;f.x=-e*Math.cos(n+M*s)*Math.sin(r+A*d),f.y=e*Math.cos(r+A*d),f.z=e*Math.sin(n+M*s)*Math.sin(r+A*d),D.push(f.x,f.y,f.z),h.copy(f).normalize(),b.push(h.x,h.y,h.z),L.push(M+$,1-A),P.push(c++)}l.push(P)}for(let u=0;u<a;u++)for(let P=0;P<i;P++){let A=l[u][P+1],$=l[u][P],B=l[u+1][P],M=l[u+1][P+1];(u!==0||r>0)&&p.push(A,$,M),(u!==a-1||o<Math.PI)&&p.push($,B,M)}this.setIndex(p),this.setAttribute("position",new ot(D,3)),this.setAttribute("normal",new ot(b,3)),this.setAttribute("uv",new ot(L,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jn=class t extends zt{constructor(e=1,i=.4,a=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:a,tubularSegments:n,arc:s},a=Math.floor(a),n=Math.floor(n);let r=[],d=[],o=[],c=[],l=new X,f=new X,h=new X;for(let p=0;p<=a;p++)for(let D=0;D<=n;D++){let b=D/n*s,L=p/a*Math.PI*2;f.x=(e+i*Math.cos(L))*Math.cos(b),f.y=(e+i*Math.cos(L))*Math.sin(b),f.z=i*Math.sin(L),d.push(f.x,f.y,f.z),l.x=e*Math.cos(b),l.y=e*Math.sin(b),h.subVectors(f,l).normalize(),o.push(h.x,h.y,h.z),c.push(D/n),c.push(p/a)}for(let p=1;p<=a;p++)for(let D=1;D<=n;D++){let b=(n+1)*p+D-1,L=(n+1)*(p-1)+D-1,u=(n+1)*(p-1)+D,P=(n+1)*p+D;r.push(b,L,P),r.push(L,u,P)}this.setIndex(r),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Tl=class t extends zt{constructor(e=new Al(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),i=64,a=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:a,radialSegments:n,closed:s};let r=e.computeFrenetFrames(i,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let d=new X,o=new X,c=new le,l=new X,f=[],h=[],p=[],D=[];b(),this.setIndex(D),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(p,2));function b(){for(let A=0;A<i;A++)L(A);L(s===!1?i:0),P(),u()}function L(A){l=e.getPointAt(A/i,l);let $=r.normals[A],B=r.binormals[A];for(let M=0;M<=n;M++){let R=M/n*Math.PI*2,S=Math.sin(R),m=-Math.cos(R);o.x=m*$.x+S*B.x,o.y=m*$.y+S*B.y,o.z=m*$.z+S*B.z,o.normalize(),h.push(o.x,o.y,o.z),d.x=l.x+a*o.x,d.y=l.y+a*o.y,d.z=l.z+a*o.z,f.push(d.x,d.y,d.z)}}function u(){for(let A=1;A<=i;A++)for(let $=1;$<=n;$++){let B=(n+1)*(A-1)+($-1),M=(n+1)*A+($-1),R=(n+1)*A+$,S=(n+1)*(A-1)+$;D.push(B,M,S),D.push(M,R,S)}}function P(){for(let A=0;A<=i;A++)for(let $=0;$<=n;$++)c.x=A/i,c.y=$/n,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new Pp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Nt=class extends Pa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=NP,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Aa=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var bp=class extends Pa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q4,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$p=class extends Pa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ip(t,e,i){return!t||!i&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function gE(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function QE(t){function e(n,s){return t[n]-t[s]}let i=t.length,a=new Array(i);for(let n=0;n!==i;++n)a[n]=n;return a.sort(e),a}function OB(t,e,i){let a=t.length,n=new t.constructor(a);for(let s=0,r=0;r!==a;++s){let d=i[s]*e;for(let o=0;o!==e;++o)n[r++]=t[d+o]}return n}function z4(t,e,i,a){let n=1,s=t[0];for(;s!==void 0&&s[a]===void 0;)s=t[n++];if(s===void 0)return;let r=s[a];if(r!==void 0)if(Array.isArray(r))do r=s[a],r!==void 0&&(e.push(s.time),i.push.apply(i,r)),s=t[n++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[a],r!==void 0&&(e.push(s.time),r.toArray(i,i.length)),s=t[n++];while(s!==void 0);else do r=s[a],r!==void 0&&(e.push(s.time),i.push(r)),s=t[n++];while(s!==void 0)}var Fs=class{constructor(e,i,a,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new i.constructor(a),this.sampleValues=i,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let i=this.parameterPositions,a=this._cachedIndex,n=i[a],s=i[a-1];e:{t:{let r;i:{a:if(!(e<n)){for(let d=a+2;;){if(n===void 0){if(e<s)break a;return a=i.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===d)break;if(s=n,n=i[++a],e<n)break t}r=i.length;break i}if(!(e>=s)){let d=i[1];e<d&&(a=2,s=d);for(let o=a-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===o)break;if(n=s,s=i[--a-1],e>=s)break t}r=a,a=0;break i}break e}for(;a<r;){let d=a+r>>>1;e<i[d]?r=d:a=d+1}if(n=i[a],s=i[a-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return a=i.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,s,n)}return this.interpolate_(a,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let i=this.resultBuffer,a=this.sampleValues,n=this.valueSize,s=e*n;for(let r=0;r!==n;++r)i[r]=a[s+r];return i}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hp=class extends Fs{constructor(e,i,a,n){super(e,i,a,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fP,endingEnd:fP}}intervalChanged_(e,i,a){let n=this.parameterPositions,s=e-2,r=e+1,d=n[s],o=n[r];if(d===void 0)switch(this.getSettings_().endingStart){case hP:s=e,d=2*i-a;break;case pP:s=n.length-2,d=i+n[s]-n[s+1];break;default:s=e,d=a}if(o===void 0)switch(this.getSettings_().endingEnd){case hP:r=e,o=2*a-i;break;case pP:r=1,o=a+n[1]-n[0];break;default:r=e-1,o=i}let c=(a-i)*.5,l=this.valueSize;this._weightPrev=c/(i-d),this._weightNext=c/(o-a),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,i,a,n){let s=this.resultBuffer,r=this.sampleValues,d=this.valueSize,o=e*d,c=o-d,l=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,D=(a-i)/(n-i),b=D*D,L=b*D,u=-h*L+2*h*b-h*D,P=(1+h)*L+(-1.5-2*h)*b+(-.5+h)*D+1,A=(-1-p)*L+(1.5+p)*b+.5*D,$=p*L-p*b;for(let B=0;B!==d;++B)s[B]=u*r[l+B]+P*r[c+B]+A*r[o+B]+$*r[f+B];return s}},mp=class extends Fs{constructor(e,i,a,n){super(e,i,a,n)}interpolate_(e,i,a,n){let s=this.resultBuffer,r=this.sampleValues,d=this.valueSize,o=e*d,c=o-d,l=(a-i)/(n-i),f=1-l;for(let h=0;h!==d;++h)s[h]=r[c+h]*f+r[o+h]*l;return s}},Bp=class extends Fs{constructor(e,i,a,n){super(e,i,a,n)}interpolate_(e){return this.copySampleValue_(e-1)}},ya=class{constructor(e,i,a,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ip(i,this.TimeBufferType),this.values=ip(a,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let i=e.constructor,a;if(i.toJSON!==this.toJSON)a=i.toJSON(e);else{a={name:e.name,times:ip(e.times,Array),values:ip(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(a.interpolation=n)}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new Bp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let i;switch(e){case fr:i=this.InterpolantFactoryMethodDiscrete;break;case hr:i=this.InterpolantFactoryMethodLinear;break;case ap:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return console.warn("THREE.KeyframeTrack:",a),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return ap}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let i=this.times;for(let a=0,n=i.length;a!==n;++a)i[a]+=e}return this}scale(e){if(e!==1){let i=this.times;for(let a=0,n=i.length;a!==n;++a)i[a]*=e}return this}trim(e,i){let a=this.times,n=a.length,s=0,r=n-1;for(;s!==n&&a[s]<e;)++s;for(;r!==-1&&a[r]>i;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);let d=this.getValueSize();this.times=a.slice(s,r),this.values=this.values.slice(s*d,r*d)}return this}validate(){let e=!0,i=this.getValueSize();i-Math.floor(i)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let a=this.times,n=this.values,s=a.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let d=0;d!==s;d++){let o=a[d];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,d,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,d,o,r),e=!1;break}r=o}if(n!==void 0&&gE(n))for(let d=0,o=n.length;d!==o;++d){let c=n[d];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,d,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),i=this.values.slice(),a=this.getValueSize(),n=this.getInterpolation()===ap,s=e.length-1,r=1;for(let d=1;d<s;++d){let o=!1,c=e[d],l=e[d+1];if(c!==l&&(d!==1||c!==e[0]))if(n)o=!0;else{let f=d*a,h=f-a,p=f+a;for(let D=0;D!==a;++D){let b=i[f+D];if(b!==i[h+D]||b!==i[p+D]){o=!0;break}}}if(o){if(d!==r){e[r]=e[d];let f=d*a,h=r*a;for(let p=0;p!==a;++p)i[h+p]=i[f+p]}++r}}if(s>0){e[r]=e[s];for(let d=s*a,o=r*a,c=0;c!==a;++c)i[o+c]=i[d+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=i.slice(0,r*a)):(this.times=e,this.values=i),this}clone(){let e=this.times.slice(),i=this.values.slice(),a=this.constructor,n=new a(this.name,e,i);return n.createInterpolant=this.createInterpolant,n}};ya.prototype.TimeBufferType=Float32Array;ya.prototype.ValueBufferType=Float32Array;ya.prototype.DefaultInterpolation=hr;var gs=class extends ya{constructor(e,i,a){super(e,i,a)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=fr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends ya{};Rl.prototype.ValueTypeName="color";var qn=class extends ya{};qn.prototype.ValueTypeName="number";var Tp=class extends Fs{constructor(e,i,a,n){super(e,i,a,n)}interpolate_(e,i,a,n){let s=this.resultBuffer,r=this.sampleValues,d=this.valueSize,o=(a-i)/(n-i),c=e*d;for(let l=c+d;c!==l;c+=4)Oi.slerpFlat(s,0,r,c-d,r,c,o);return s}},Kn=class extends ya{InterpolantFactoryMethodLinear(e){return new Tp(this.times,this.values,this.getValueSize(),e)}};Kn.prototype.ValueTypeName="quaternion";Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends ya{constructor(e,i,a){super(e,i,a)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=fr;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vn=class extends ya{};Vn.prototype.ValueTypeName="vector";var Il=class{constructor(e="",i=-1,a=[],n=g4){this.name=e,this.tracks=a,this.duration=i,this.blendMode=n,this.uuid=sn(),this.duration<0&&this.resetDuration()}static parse(e){let i=[],a=e.tracks,n=1/(e.fps||1);for(let r=0,d=a.length;r!==d;++r)i.push(JE(a[r]).scale(n));let s=new this(e.name,e.duration,i,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let i=[],a=e.tracks,n={name:e.name,duration:e.duration,tracks:i,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=a.length;s!==r;++s)i.push(ya.toJSON(a[s]));return n}static CreateFromMorphTargetSequence(e,i,a,n){let s=i.length,r=[];for(let d=0;d<s;d++){let o=[],c=[];o.push((d+s-1)%s,d,(d+1)%s),c.push(0,1,0);let l=QE(o);o=OB(o,1,l),c=OB(c,1,l),!n&&o[0]===0&&(o.push(s),c.push(c[0])),r.push(new qn(".morphTargetInfluences["+i[d].name+"]",o,c).scale(1/a))}return new this(e,-1,r)}static findByName(e,i){let a=e;if(!Array.isArray(e)){let n=e;a=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<a.length;n++)if(a[n].name===i)return a[n];return null}static CreateClipsFromMorphTargetSequences(e,i,a){let n={},s=/^([\w-]*?)([\d]+)$/;for(let d=0,o=e.length;d<o;d++){let c=e[d],l=c.name.match(s);if(l&&l.length>1){let f=l[1],h=n[f];h||(n[f]=h=[]),h.push(c)}}let r=[];for(let d in n)r.push(this.CreateFromMorphTargetSequence(d,n[d],i,a));return r}static parseAnimation(e,i){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let a=function(f,h,p,D,b){if(p.length!==0){let L=[],u=[];z4(p,L,u,D),L.length!==0&&b.push(new f(h,L,u))}},n=[],s=e.name||"default",r=e.fps||30,d=e.blendMode,o=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let h=c[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let p={},D;for(D=0;D<h.length;D++)if(h[D].morphTargets)for(let b=0;b<h[D].morphTargets.length;b++)p[h[D].morphTargets[b]]=-1;for(let b in p){let L=[],u=[];for(let P=0;P!==h[D].morphTargets.length;++P){let A=h[D];L.push(A.time),u.push(A.morphTarget===b?1:0)}n.push(new qn(".morphTargetInfluence["+b+"]",L,u))}o=p.length*r}else{let p=".bones["+i[f].name+"]";a(Vn,p+".position",h,"pos",n),a(Kn,p+".quaternion",h,"rot",n),a(Vn,p+".scale",h,"scl",n)}}return n.length===0?null:new this(s,o,n,d)}resetDuration(){let e=this.tracks,i=0;for(let a=0,n=e.length;a!==n;++a){let s=this.tracks[a];i=Math.max(i,s.times[s.times.length-1])}return this.duration=i,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let i=0;i<this.tracks.length;i++)e=e&&this.tracks[i].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function XE(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qn;case"vector":case"vector2":case"vector3":case"vector4":return Vn;case"color":return Rl;case"quaternion":return Kn;case"bool":case"boolean":return gs;case"string":return Qs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function JE(t){if(t.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=XE(t.type);if(t.times===void 0){let i=[],a=[];z4(t.keys,i,a,"value"),t.times=i,t.values=a}return e.parse!==void 0?e.parse(t):new e(t.name,t.times,t.values,t.interpolation)}var Is={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},Rp=class{constructor(e,i,a){let n=this,s=!1,r=0,d=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=a,this.itemStart=function(l){d++,s===!1&&n.onStart!==void 0&&n.onStart(l,r,d),s=!0},this.itemEnd=function(l){r++,n.onProgress!==void 0&&n.onProgress(l,r,d),r===d&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(l){n.onError!==void 0&&n.onError(l)},this.resolveURL=function(l){return o?o(l):l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,f){return c.push(l,f),this},this.removeHandler=function(l){let f=c.indexOf(l);return f!==-1&&c.splice(f,2),this},this.getHandler=function(l){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],D=c[f+1];if(p.global&&(p.lastIndex=0),p.test(l))return D}return null}}},W4=new Rp,Zn=class{constructor(e){this.manager=e!==void 0?e:W4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){let a=this;return new Promise(function(n,s){a.load(e,n,i,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs={},AP=class extends Error{constructor(e,i){super(e),this.response=i}},ho=class extends Zn{constructor(e){super(e)}load(e,i,a,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Is.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{i&&i(s),this.manager.itemEnd(e)},0),s;if(Rs[e]!==void 0){Rs[e].push({onLoad:i,onProgress:a,onError:n});return}Rs[e]=[],Rs[e].push({onLoad:i,onProgress:a,onError:n});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),d=this.mimeType,o=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=Rs[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,D=p!==0,b=0,L=new ReadableStream({start(u){P();function P(){f.read().then(({done:A,value:$})=>{if(A)u.close();else{b+=$.byteLength;let B=new ProgressEvent("progress",{lengthComputable:D,loaded:b,total:p});for(let M=0,R=l.length;M<R;M++){let S=l[M];S.onProgress&&S.onProgress(B)}u.enqueue($),P()}},A=>{u.error(A)})}}});return new Response(L)}else throw new AP(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(l=>new DOMParser().parseFromString(l,d));case"json":return c.json();default:if(d===void 0)return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(d),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(D=>p.decode(D))}}}).then(c=>{Is.add(e,c);let l=Rs[e];delete Rs[e];for(let f=0,h=l.length;f<h;f++){let p=l[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let l=Rs[e];if(l===void 0)throw this.manager.itemError(e),c;delete Rs[e];for(let f=0,h=l.length;f<h;f++){let p=l[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ip=class extends Zn{constructor(e){super(e)}load(e,i,a,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Is.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){i&&i(r),s.manager.itemEnd(e)},0),r;let d=zd("img");function o(){l(),Is.add(e,this),i&&i(this),s.manager.itemEnd(e)}function c(f){l(),n&&n(f),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){d.removeEventListener("load",o,!1),d.removeEventListener("error",c,!1)}return d.addEventListener("load",o,!1),d.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),s.manager.itemStart(e),d.src=e,d}};var Ml=class extends Zn{constructor(e){super(e)}load(e,i,a,n){let s=new Mi,r=new Ip(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(d){s.image=d,s.needsUpdate=!0,i!==void 0&&i(s)},a,n),s}},Ar=class extends yt{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}},Cl=class extends Ar{constructor(e,i,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}},oP=new ke,kB=new X,wB=new X,El=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let i=this.camera,a=this.matrix;kB.setFromMatrixPosition(e.matrixWorld),i.position.copy(kB),wB.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(wB),i.updateMatrixWorld(),oP.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oP),a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(oP)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bP=class extends El{constructor(){super(new mi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let i=this.camera,a=pr*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=e.distance||i.far;(a!==i.fov||n!==i.aspect||s!==i.far)&&(i.fov=a,i.aspect=n,i.far=s,i.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Sl=class extends Ar{constructor(e,i,a=0,n=Math.PI/3,s=0,r=2){super(e,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=a,this.angle=n,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new bP}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zB=new ke,Vc=new X,cP=new X,$P=class extends El{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,i=0){let a=this.camera,n=this.matrix,s=e.distance||a.far;s!==a.far&&(a.far=s,a.updateProjectionMatrix()),Vc.setFromMatrixPosition(e.matrixWorld),a.position.copy(Vc),cP.copy(a.position),cP.add(this._cubeDirections[i]),a.up.copy(this._cubeUps[i]),a.lookAt(cP),a.updateMatrixWorld(),n.makeTranslation(-Vc.x,-Vc.y,-Vc.z),zB.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zB)}},Fl=class extends Ar{constructor(e,i,a=0,n=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=n,this.shadow=new $P}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xs=class extends al{constructor(e=-1,i=1,a=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=a,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,a,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=a-e,r=a+e,d=n+i,o=n-i;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,d-=l*this.view.offsetY,o=d-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,d,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}},HP=class extends El{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Ar{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new HP}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Js=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let i="";for(let a=0,n=e.length;a<n;a++)i+=String.fromCharCode(e[a]);try{return decodeURIComponent(escape(i))}catch{return i}}static extractUrlBase(e){let i=e.lastIndexOf("/");return i===-1?"./":e.slice(0,i+1)}static resolveURL(e,i){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(i)&&/^\//.test(e)&&(i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:i+e)}};var gl=class extends Zn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,i,a,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Is.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{i&&i(c),s.manager.itemEnd(e)}).catch(c=>{n&&n(c)});return}return setTimeout(function(){i&&i(r),s.manager.itemEnd(e)},0),r}let d={};d.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",d.headers=this.requestHeader;let o=fetch(e,d).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Is.add(e,c),i&&i(c),s.manager.itemEnd(e),c}).catch(function(c){n&&n(c),Is.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Is.add(e,o),s.manager.itemStart(e)}};var Mp=class extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var VP="\\[\\]\\.:\\/",xE=new RegExp("["+VP+"]","g"),ZP="[^"+VP+"]",yE="[^"+VP.replace("\\.","")+"]",UE=/((?:WC+[\/:])*)/.source.replace("WC",ZP),NE=/(WCOD+)?/.source.replace("WCOD",yE),YE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ZP),_E=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ZP),vE=new RegExp("^"+UE+NE+YE+_E+"$"),jE=["material","materials","bones","map"],mP=class{constructor(e,i,a){let n=a||jt.parseTrackName(i);this._targetGroup=e,this._bindings=e.subscribe_(i,n)}getValue(e,i){this.bind();let a=this._targetGroup.nCachedObjects_,n=this._bindings[a];n!==void 0&&n.getValue(e,i)}setValue(e,i){let a=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=a.length;n!==s;++n)a[n].setValue(e,i)}bind(){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=e.length;i!==a;++i)e[i].bind()}unbind(){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=e.length;i!==a;++i)e[i].unbind()}},jt=class t{constructor(e,i,a){this.path=i,this.parsedPath=a||t.parseTrackName(i),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,a){return e&&e.isAnimationObjectGroup?new t.Composite(e,i,a):new t(e,i,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xE,"")}static parseTrackName(e){let i=vE.exec(e);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let a={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},n=a.nodeName&&a.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=a.nodeName.substring(n+1);jE.indexOf(s)!==-1&&(a.nodeName=a.nodeName.substring(0,n),a.objectName=s)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){let a=e.skeleton.getBoneByName(i);if(a!==void 0)return a}if(e.children){let a=function(s){for(let r=0;r<s.length;r++){let d=s[r];if(d.name===i||d.uuid===i)return d;let o=a(d.children);if(o)return o}return null},n=a(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){let a=this.resolvedProperty;for(let n=0,s=a.length;n!==s;++n)e[i++]=a[n]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){let a=this.resolvedProperty;for(let n=0,s=a.length;n!==s;++n)a[n]=e[i++]}_setValue_array_setNeedsUpdate(e,i){let a=this.resolvedProperty;for(let n=0,s=a.length;n!==s;++n)a[n]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){let a=this.resolvedProperty;for(let n=0,s=a.length;n!==s;++n)a[n]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node,i=this.parsedPath,a=i.objectName,n=i.propertyName,s=i.propertyIndex;if(e||(e=t.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let c=i.objectIndex;switch(a){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[n];if(r===void 0){let c=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let d=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?d=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(d=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=mP;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GJ=new Float32Array(1);var WB=new ke,Ql=class{constructor(e,i,a=0,n=1/0){this.ray=new I0(e,i),this.near=a,this.far=n,this.camera=null,this.layers=new Wd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return WB.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(WB),this}intersectObject(e,i=!0,a=[]){return BP(e,this,a,i),a.sort(e4),a}intersectObjects(e,i=!0,a=[]){for(let n=0,s=e.length;n<s;n++)BP(e[n],this,a,i);return a.sort(e4),a}};function e4(t,e){return t.distance-e.distance}function BP(t,e,i,a){let n=!0;if(t.layers.test(e.layers)&&t.raycast(e,i)===!1&&(n=!1),n===!0&&a===!0){let s=t.children;for(let r=0,d=s.length;r<d;r++)BP(s[r],e,i,!0)}}function GP(t,e,i,a){let n=qE(a);switch(i){case gP:return t*e;case XP:return t*e;case JP:return t*e*2;case _p:return t*e/n.components*n.byteLength;case vp:return t*e/n.components*n.byteLength;case xP:return t*e*2/n.components*n.byteLength;case jp:return t*e*2/n.components*n.byteLength;case QP:return t*e*3/n.components*n.byteLength;case Ua:return t*e*4/n.components*n.byteLength;case qp:return t*e*4/n.components*n.byteLength;case xl:case yl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Nl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Vp:case Gp:return Math.max(t,16)*Math.max(e,8)/4;case Kp:case Zp:return Math.max(t,8)*Math.max(e,8)/2;case Op:case kp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case zp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Wp:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case eu:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case tu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case iu:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case au:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case nu:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case su:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ru:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case du:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ou:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case cu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case lu:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case fu:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Yl:case hu:case pu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case yP:case uu:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Du:case Lu:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function qE(t){switch(t){case On:case EP:return{byteLength:1,components:1};case Do:case SP:case Lo:return{byteLength:2,components:1};case Np:case Yp:return{byteLength:2,components:4};case F0:case Up:case dn:return{byteLength:4,components:1};case FP:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function BT(){let t=null,e=!1,i=null,a=null;function n(s,r){i(s,r),a=t.requestAnimationFrame(n)}return{start:function(){e!==!0&&i!==null&&(a=t.requestAnimationFrame(n),e=!0)},stop:function(){t.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(s){i=s},setContext:function(s){t=s}}}function VE(t){let e=new WeakMap;function i(d,o){let c=d.array,l=d.usage,f=c.byteLength,h=t.createBuffer();t.bindBuffer(o,h),t.bufferData(o,c,l),d.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)d.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:d.version,size:f}}function a(d,o,c){let l=o.array,f=o.updateRanges;if(t.bindBuffer(c,d),f.length===0)t.bufferSubData(c,0,l);else{f.sort((p,D)=>p.start-D.start);let h=0;for(let p=1;p<f.length;p++){let D=f[h],b=f[p];b.start<=D.start+D.count+1?D.count=Math.max(D.count,b.start+b.count-D.start):(++h,f[h]=b)}f.length=h+1;for(let p=0,D=f.length;p<D;p++){let b=f[p];t.bufferSubData(c,b.start*l.BYTES_PER_ELEMENT,l,b.start,b.count)}o.clearUpdateRanges()}o.onUploadCallback()}function n(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function s(d){d.isInterleavedBufferAttribute&&(d=d.data);let o=e.get(d);o&&(t.deleteBuffer(o.buffer),e.delete(d))}function r(d,o){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){let l=e.get(d);(!l||l.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let c=e.get(d);if(c===void 0)e.set(d,i(d,o));else if(c.version<d.version){if(c.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(c.buffer,d,o),c.version=d.version}}return{get:n,remove:s,update:r}}var ZE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GE=`#ifdef USE_ALPHAHASH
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
#endif`,OE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WE=`#ifdef USE_AOMAP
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
#endif`,eS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tS=`#ifdef USE_BATCHING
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
#endif`,iS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rS=`#ifdef USE_IRIDESCENCE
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
#endif`,dS=`#ifdef USE_BUMPMAP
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
#endif`,oS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,DS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,LS=`#define PI 3.141592653589793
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
} // validated`,PS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,AS=`vec3 transformedNormal = objectNormal;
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
#endif`,bS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$S=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,BS="gl_FragColor = linearToOutputTexel( gl_FragColor );",TS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RS=`#ifdef USE_ENVMAP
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
#endif`,IS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,MS=`#ifdef USE_ENVMAP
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
#endif`,CS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ES=`#ifdef USE_ENVMAP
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
#endif`,SS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,QS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XS=`#ifdef USE_GRADIENTMAP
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
}`,JS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,US=`uniform bool receiveShadow;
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
#endif`,NS=`#ifdef USE_ENVMAP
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
#endif`,YS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_S=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,jS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qS=`PhysicalMaterial material;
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
#endif`,KS=`struct PhysicalMaterial {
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
}`,VS=`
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
#endif`,ZS=`#if defined( RE_IndirectDiffuse )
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
#endif`,GS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e8=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t8=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i8=`#if defined( USE_POINTS_UV )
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
#endif`,a8=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n8=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s8=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r8=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d8=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o8=`#ifdef USE_MORPHTARGETS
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
#endif`,c8=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l8=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f8=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h8=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p8=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u8=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D8=`#ifdef USE_NORMALMAP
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
#endif`,L8=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P8=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A8=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b8=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$8=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H8=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m8=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B8=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T8=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R8=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I8=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M8=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C8=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E8=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S8=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F8=`float getShadowMask() {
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
}`,g8=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q8=`#ifdef USE_SKINNING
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
#endif`,X8=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J8=`#ifdef USE_SKINNING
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
#endif`,x8=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y8=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U8=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N8=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y8=`#ifdef USE_TRANSMISSION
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
#endif`,_8=`#ifdef USE_TRANSMISSION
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
#endif`,v8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K8=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V8=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z8=`uniform sampler2D t2D;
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
}`,G8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O8=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w8=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z8=`#include <common>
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
}`,W8=`#if DEPTH_PACKING == 3200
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
}`,eF=`#define DISTANCE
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
}`,tF=`#define DISTANCE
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
}`,iF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aF=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nF=`uniform float scale;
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
}`,sF=`uniform vec3 diffuse;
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
}`,rF=`#include <common>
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
}`,dF=`uniform vec3 diffuse;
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
}`,oF=`#define LAMBERT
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
}`,cF=`#define LAMBERT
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
}`,lF=`#define MATCAP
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
}`,fF=`#define MATCAP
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
}`,hF=`#define NORMAL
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
}`,pF=`#define NORMAL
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
}`,uF=`#define PHONG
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
}`,DF=`#define PHONG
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
}`,LF=`#define STANDARD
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
}`,PF=`#define STANDARD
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
}`,AF=`#define TOON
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
}`,bF=`#define TOON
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
}`,$F=`uniform float size;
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
}`,HF=`uniform vec3 diffuse;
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
}`,mF=`#include <common>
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
}`,BF=`uniform vec3 color;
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
}`,TF=`uniform float rotation;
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
}`,RF=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:ZE,alphahash_pars_fragment:GE,alphamap_fragment:OE,alphamap_pars_fragment:kE,alphatest_fragment:wE,alphatest_pars_fragment:zE,aomap_fragment:WE,aomap_pars_fragment:eS,batching_pars_vertex:tS,batching_vertex:iS,begin_vertex:aS,beginnormal_vertex:nS,bsdfs:sS,iridescence_fragment:rS,bumpmap_pars_fragment:dS,clipping_planes_fragment:oS,clipping_planes_pars_fragment:cS,clipping_planes_pars_vertex:lS,clipping_planes_vertex:fS,color_fragment:hS,color_pars_fragment:pS,color_pars_vertex:uS,color_vertex:DS,common:LS,cube_uv_reflection_fragment:PS,defaultnormal_vertex:AS,displacementmap_pars_vertex:bS,displacementmap_vertex:$S,emissivemap_fragment:HS,emissivemap_pars_fragment:mS,colorspace_fragment:BS,colorspace_pars_fragment:TS,envmap_fragment:RS,envmap_common_pars_fragment:IS,envmap_pars_fragment:MS,envmap_pars_vertex:CS,envmap_physical_pars_fragment:NS,envmap_vertex:ES,fog_vertex:SS,fog_pars_vertex:FS,fog_fragment:gS,fog_pars_fragment:QS,gradientmap_pars_fragment:XS,lightmap_pars_fragment:JS,lights_lambert_fragment:xS,lights_lambert_pars_fragment:yS,lights_pars_begin:US,lights_toon_fragment:YS,lights_toon_pars_fragment:_S,lights_phong_fragment:vS,lights_phong_pars_fragment:jS,lights_physical_fragment:qS,lights_physical_pars_fragment:KS,lights_fragment_begin:VS,lights_fragment_maps:ZS,lights_fragment_end:GS,logdepthbuf_fragment:OS,logdepthbuf_pars_fragment:kS,logdepthbuf_pars_vertex:wS,logdepthbuf_vertex:zS,map_fragment:WS,map_pars_fragment:e8,map_particle_fragment:t8,map_particle_pars_fragment:i8,metalnessmap_fragment:a8,metalnessmap_pars_fragment:n8,morphinstance_vertex:s8,morphcolor_vertex:r8,morphnormal_vertex:d8,morphtarget_pars_vertex:o8,morphtarget_vertex:c8,normal_fragment_begin:l8,normal_fragment_maps:f8,normal_pars_fragment:h8,normal_pars_vertex:p8,normal_vertex:u8,normalmap_pars_fragment:D8,clearcoat_normal_fragment_begin:L8,clearcoat_normal_fragment_maps:P8,clearcoat_pars_fragment:A8,iridescence_pars_fragment:b8,opaque_fragment:$8,packing:H8,premultiplied_alpha_fragment:m8,project_vertex:B8,dithering_fragment:T8,dithering_pars_fragment:R8,roughnessmap_fragment:I8,roughnessmap_pars_fragment:M8,shadowmap_pars_fragment:C8,shadowmap_pars_vertex:E8,shadowmap_vertex:S8,shadowmask_pars_fragment:F8,skinbase_vertex:g8,skinning_pars_vertex:Q8,skinning_vertex:X8,skinnormal_vertex:J8,specularmap_fragment:x8,specularmap_pars_fragment:y8,tonemapping_fragment:U8,tonemapping_pars_fragment:N8,transmission_fragment:Y8,transmission_pars_fragment:_8,uv_pars_fragment:v8,uv_pars_vertex:j8,uv_vertex:q8,worldpos_vertex:K8,background_vert:V8,background_frag:Z8,backgroundCube_vert:G8,backgroundCube_frag:O8,cube_vert:k8,cube_frag:w8,depth_vert:z8,depth_frag:W8,distanceRGBA_vert:eF,distanceRGBA_frag:tF,equirect_vert:iF,equirect_frag:aF,linedashed_vert:nF,linedashed_frag:sF,meshbasic_vert:rF,meshbasic_frag:dF,meshlambert_vert:oF,meshlambert_frag:cF,meshmatcap_vert:lF,meshmatcap_frag:fF,meshnormal_vert:hF,meshnormal_frag:pF,meshphong_vert:uF,meshphong_frag:DF,meshphysical_vert:LF,meshphysical_frag:PF,meshtoon_vert:AF,meshtoon_frag:bF,points_vert:$F,points_frag:HF,shadow_vert:mF,shadow_frag:BF,sprite_vert:TF,sprite_frag:RF},me={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},kn={basic:{uniforms:ki([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:ki([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new xe(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:ki([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:ki([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:ki([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new xe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:ki([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:ki([me.points,me.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:ki([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:ki([me.common,me.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:ki([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:ki([me.sprite,me.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:ki([me.common,me.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:ki([me.lights,me.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};kn.physical={uniforms:ki([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Au={r:0,b:0,g:0},Mr=new aa,IF=new ke;function MF(t,e,i,a,n,s,r){let d=new xe(0),o=s===!0?0:1,c,l,f=null,h=0,p=null;function D(A){let $=A.isScene===!0?A.background:null;return $&&$.isTexture&&($=(A.backgroundBlurriness>0?i:e).get($)),$}function b(A){let $=!1,B=D(A);B===null?u(d,o):B&&B.isColor&&(u(B,1),$=!0);let M=t.xr.getEnvironmentBlendMode();M==="additive"?a.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,r),(t.autoClear||$)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function L(A,$){let B=D($);B&&(B.isCubeTexture||B.mapping===Jl)?(l===void 0&&(l=new ye(new qt(1,1,1),new Ja({name:"BackgroundCubeMaterial",uniforms:Ir(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:na,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Mr.copy($.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),l.material.uniforms.envMap.value=B,l.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=$.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=$.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(IF.makeRotationFromEuler(Mr)),l.material.toneMapped=At.getTransfer(B.colorSpace)!==Xt,(f!==B||h!==B.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,f=B,h=B.version,p=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):B&&B.isTexture&&(c===void 0&&(c=new ye(new rn(2,2),new Ja({name:"BackgroundMaterial",uniforms:Ir(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=B,c.material.uniforms.backgroundIntensity.value=$.backgroundIntensity,c.material.toneMapped=At.getTransfer(B.colorSpace)!==Xt,B.matrixAutoUpdate===!0&&B.updateMatrix(),c.material.uniforms.uvTransform.value.copy(B.matrix),(f!==B||h!==B.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=B,h=B.version,p=t.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function u(A,$){A.getRGB(Au,qP(t)),a.buffers.color.setClear(Au.r,Au.g,Au.b,$,r)}function P(){l!==void 0&&(l.geometry.dispose(),l.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(A,$=1){d.set(A),o=$,u(d,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,u(d,o)},render:b,addToRenderList:L,dispose:P}}function CF(t,e){let i=t.getParameter(t.MAX_VERTEX_ATTRIBS),a={},n=h(null),s=n,r=!1;function d(H,C,x,J,K){let N=!1,j=f(J,x,C);s!==j&&(s=j,c(s.object)),N=p(H,J,x,K),N&&D(H,J,x,K),K!==null&&e.update(K,t.ELEMENT_ARRAY_BUFFER),(N||r)&&(r=!1,$(H,C,x,J),K!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function o(){return t.createVertexArray()}function c(H){return t.bindVertexArray(H)}function l(H){return t.deleteVertexArray(H)}function f(H,C,x){let J=x.wireframe===!0,K=a[H.id];K===void 0&&(K={},a[H.id]=K);let N=K[C.id];N===void 0&&(N={},K[C.id]=N);let j=N[J];return j===void 0&&(j=h(o()),N[J]=j),j}function h(H){let C=[],x=[],J=[];for(let K=0;K<i;K++)C[K]=0,x[K]=0,J[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:x,attributeDivisors:J,object:H,attributes:{},index:null}}function p(H,C,x,J){let K=s.attributes,N=C.attributes,j=0,ee=x.getAttributes();for(let w in ee)if(ee[w].location>=0){let Ie=K[w],Se=N[w];if(Se===void 0&&(w==="instanceMatrix"&&H.instanceMatrix&&(Se=H.instanceMatrix),w==="instanceColor"&&H.instanceColor&&(Se=H.instanceColor)),Ie===void 0||Ie.attribute!==Se||Se&&Ie.data!==Se.data)return!0;j++}return s.attributesNum!==j||s.index!==J}function D(H,C,x,J){let K={},N=C.attributes,j=0,ee=x.getAttributes();for(let w in ee)if(ee[w].location>=0){let Ie=N[w];Ie===void 0&&(w==="instanceMatrix"&&H.instanceMatrix&&(Ie=H.instanceMatrix),w==="instanceColor"&&H.instanceColor&&(Ie=H.instanceColor));let Se={};Se.attribute=Ie,Ie&&Ie.data&&(Se.data=Ie.data),K[w]=Se,j++}s.attributes=K,s.attributesNum=j,s.index=J}function b(){let H=s.newAttributes;for(let C=0,x=H.length;C<x;C++)H[C]=0}function L(H){u(H,0)}function u(H,C){let x=s.newAttributes,J=s.enabledAttributes,K=s.attributeDivisors;x[H]=1,J[H]===0&&(t.enableVertexAttribArray(H),J[H]=1),K[H]!==C&&(t.vertexAttribDivisor(H,C),K[H]=C)}function P(){let H=s.newAttributes,C=s.enabledAttributes;for(let x=0,J=C.length;x<J;x++)C[x]!==H[x]&&(t.disableVertexAttribArray(x),C[x]=0)}function A(H,C,x,J,K,N,j){j===!0?t.vertexAttribIPointer(H,C,x,K,N):t.vertexAttribPointer(H,C,x,J,K,N)}function $(H,C,x,J){b();let K=J.attributes,N=x.getAttributes(),j=C.defaultAttributeValues;for(let ee in N){let w=N[ee];if(w.location>=0){let he=K[ee];if(he===void 0&&(ee==="instanceMatrix"&&H.instanceMatrix&&(he=H.instanceMatrix),ee==="instanceColor"&&H.instanceColor&&(he=H.instanceColor)),he!==void 0){let Ie=he.normalized,Se=he.itemSize,We=e.get(he);if(We===void 0)continue;let Bt=We.buffer,ae=We.type,ue=We.bytesPerElement,Qe=ae===t.INT||ae===t.UNSIGNED_INT||he.gpuType===Up;if(he.isInterleavedBufferAttribute){let Le=he.data,Ne=Le.stride,Ve=he.offset;if(Le.isInstancedInterleavedBuffer){for(let Ze=0;Ze<w.locationSize;Ze++)u(w.location+Ze,Le.meshPerAttribute);H.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let Ze=0;Ze<w.locationSize;Ze++)L(w.location+Ze);t.bindBuffer(t.ARRAY_BUFFER,Bt);for(let Ze=0;Ze<w.locationSize;Ze++)A(w.location+Ze,Se/w.locationSize,ae,Ie,Ne*ue,(Ve+Se/w.locationSize*Ze)*ue,Qe)}else{if(he.isInstancedBufferAttribute){for(let Le=0;Le<w.locationSize;Le++)u(w.location+Le,he.meshPerAttribute);H.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Le=0;Le<w.locationSize;Le++)L(w.location+Le);t.bindBuffer(t.ARRAY_BUFFER,Bt);for(let Le=0;Le<w.locationSize;Le++)A(w.location+Le,Se/w.locationSize,ae,Ie,Se*ue,Se/w.locationSize*Le*ue,Qe)}}else if(j!==void 0){let Ie=j[ee];if(Ie!==void 0)switch(Ie.length){case 2:t.vertexAttrib2fv(w.location,Ie);break;case 3:t.vertexAttrib3fv(w.location,Ie);break;case 4:t.vertexAttrib4fv(w.location,Ie);break;default:t.vertexAttrib1fv(w.location,Ie)}}}}P()}function B(){S();for(let H in a){let C=a[H];for(let x in C){let J=C[x];for(let K in J)l(J[K].object),delete J[K];delete C[x]}delete a[H]}}function M(H){if(a[H.id]===void 0)return;let C=a[H.id];for(let x in C){let J=C[x];for(let K in J)l(J[K].object),delete J[K];delete C[x]}delete a[H.id]}function R(H){for(let C in a){let x=a[C];if(x[H.id]===void 0)continue;let J=x[H.id];for(let K in J)l(J[K].object),delete J[K];delete x[H.id]}}function S(){m(),r=!0,s!==n&&(s=n,c(s.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:d,reset:S,resetDefaultState:m,dispose:B,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:L,disableUnusedAttributes:P}}function EF(t,e,i){let a;function n(c){a=c}function s(c,l){t.drawArrays(a,c,l),i.update(l,a,1)}function r(c,l,f){f!==0&&(t.drawArraysInstanced(a,c,l,f),i.update(l,a,f))}function d(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,c,0,l,0,f);let p=0;for(let D=0;D<f;D++)p+=l[D];i.update(p,a,1)}function o(c,l,f,h){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let D=0;D<c.length;D++)r(c[D],l[D],h[D]);else{p.multiDrawArraysInstancedWEBGL(a,c,0,l,0,h,0,f);let D=0;for(let b=0;b<f;b++)D+=l[b]*h[b];i.update(D,a,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=d,this.renderMultiDrawInstances=o}function SF(t,e,i,a){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");n=t.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){return!(R!==Ua&&a.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(R){let S=R===Lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==On&&a.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==dn&&!S)}function o(R){if(R==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",l=o(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let f=i.logarithmicDepthBuffer===!0,h=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),D=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),L=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),P=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),A=t.getParameter(t.MAX_VARYING_VECTORS),$=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),B=D>0,M=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:d,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:D,maxTextureSize:b,maxCubemapSize:L,maxAttributes:u,maxVertexUniforms:P,maxVaryings:A,maxFragmentUniforms:$,vertexTextures:B,maxSamples:M}}function FF(t){let e=this,i=null,a=0,n=!1,s=!1,r=new nn,d=new rt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||a!==0||n;return n=h,a=f.length,p},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){i=l(f,h,0)},this.setState=function(f,h,p){let D=f.clippingPlanes,b=f.clipIntersection,L=f.clipShadows,u=t.get(f);if(!n||D===null||D.length===0||s&&!L)s?l(null):c();else{let P=s?0:a,A=P*4,$=u.clippingState||null;o.value=$,$=l(D,h,A,p);for(let B=0;B!==A;++B)$[B]=i[B];u.clippingState=$,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=P}};function c(){o.value!==i&&(o.value=i,o.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function l(f,h,p,D){let b=f!==null?f.length:0,L=null;if(b!==0){if(L=o.value,D!==!0||L===null){let u=p+b*4,P=h.matrixWorldInverse;d.getNormalMatrix(P),(L===null||L.length<u)&&(L=new Float32Array(u));for(let A=0,$=p;A!==b;++A,$+=4)r.copy(f[A]).applyMatrix4(P,d),r.normal.toArray(L,$),L[$+3]=r.constant}o.value=L,o.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,L}}function gF(t){let e=new WeakMap;function i(r,d){return d===Jp?r.mapping=$r:d===xp&&(r.mapping=Hr),r}function a(r){if(r&&r.isTexture){let d=r.mapping;if(d===Jp||d===xp)if(e.has(r)){let o=e.get(r).texture;return i(o,r.mapping)}else{let o=r.image;if(o&&o.height>0){let c=new fp(o.height);return c.fromEquirectangularTexture(t,r),e.set(r,c),r.addEventListener("dispose",n),i(c.texture,r.mapping)}else return null}}return r}function n(r){let d=r.target;d.removeEventListener("dispose",n);let o=e.get(d);o!==void 0&&(e.delete(d),o.dispose())}function s(){e=new WeakMap}return{get:a,dispose:s}}var bo=4,eT=[.125,.215,.35,.446,.526,.582],Sr=20,OP=new Xs,tT=new xe,kP=null,wP=0,zP=0,WP=!1,Er=(1+Math.sqrt(5))/2,Ao=1/Er,iT=[new X(-Er,Ao,0),new X(Er,Ao,0),new X(-Ao,0,Er),new X(Ao,0,Er),new X(0,Er,-Ao),new X(0,Er,Ao),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Hu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,a=.1,n=100){kP=this._renderer.getRenderTarget(),wP=this._renderer.getActiveCubeFace(),zP=this._renderer.getActiveMipmapLevel(),WP=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,a,n,s),i>0&&this._blur(s,0,0,i),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sT(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nT(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kP,wP,zP),this._renderer.xr.enabled=WP,e.scissorTest=!1,bu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===$r||e.mapping===Hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kP=this._renderer.getRenderTarget(),wP=this._renderer.getActiveCubeFace(),zP=this._renderer.getActiveMipmapLevel(),WP=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let a=i||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,a={magFilter:ia,minFilter:ia,generateMipmaps:!1,type:Lo,format:Ua,colorSpace:qi,depthBuffer:!1},n=aT(e,i,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=aT(e,i,a);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=QF(s)),this._blurMaterial=XF(s,e,i)}return n}_compileMaterial(e){let i=new ye(this._lodPlanes[0],e);this._renderer.compile(i,OP)}_sceneToCubeUV(e,i,a,n){let d=new mi(90,1,i,a),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,h=l.toneMapping;l.getClearColor(tT),l.toneMapping=ys,l.autoClear=!1;let p=new Vt({name:"PMREM.Background",side:na,depthWrite:!1,depthTest:!1}),D=new ye(new qt,p),b=!1,L=e.background;L?L.isColor&&(p.color.copy(L),e.background=null,b=!0):(p.color.copy(tT),b=!0);for(let u=0;u<6;u++){let P=u%3;P===0?(d.up.set(0,o[u],0),d.lookAt(c[u],0,0)):P===1?(d.up.set(0,0,o[u]),d.lookAt(0,c[u],0)):(d.up.set(0,o[u],0),d.lookAt(0,0,c[u]));let A=this._cubeSize;bu(n,P*A,u>2?A:0,A,A),l.setRenderTarget(n),b&&l.render(D,d),l.render(e,d)}D.geometry.dispose(),D.material.dispose(),l.toneMapping=h,l.autoClear=f,e.background=L}_textureToCubeUV(e,i){let a=this._renderer,n=e.mapping===$r||e.mapping===Hr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=sT()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nT());let s=n?this._cubemapMaterial:this._equirectMaterial,r=new ye(this._lodPlanes[0],s),d=s.uniforms;d.envMap.value=e;let o=this._cubeSize;bu(i,0,0,3*o,2*o),a.setRenderTarget(i),a.render(r,OP)}_applyPMREM(e){let i=this._renderer,a=i.autoClear;i.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),d=iT[(n-s-1)%iT.length];this._blur(e,s-1,s,r,d)}i.autoClear=a}_blur(e,i,a,n,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,i,a,n,"latitudinal",s),this._halfBlur(r,e,a,a,n,"longitudinal",s)}_halfBlur(e,i,a,n,s,r,d){let o=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,f=new ye(this._lodPlanes[n],c),h=c.uniforms,p=this._sizeLods[a]-1,D=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Sr-1),b=s/D,L=isFinite(s)?1+Math.floor(l*b):Sr;L>Sr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${L} samples when the maximum is set to ${Sr}`);let u=[],P=0;for(let R=0;R<Sr;++R){let S=R/b,m=Math.exp(-S*S/2);u.push(m),R===0?P+=m:R<L&&(P+=2*m)}for(let R=0;R<u.length;R++)u[R]=u[R]/P;h.envMap.value=e.texture,h.samples.value=L,h.weights.value=u,h.latitudinal.value=r==="latitudinal",d&&(h.poleAxis.value=d);let{_lodMax:A}=this;h.dTheta.value=D,h.mipInt.value=A-a;let $=this._sizeLods[n],B=3*$*(n>A-bo?n-A+bo:0),M=4*(this._cubeSize-$);bu(i,B,M,3*$,2*$),o.setRenderTarget(i),o.render(f,OP)}};function QF(t){let e=[],i=[],a=[],n=t,s=t-bo+1+eT.length;for(let r=0;r<s;r++){let d=Math.pow(2,n);i.push(d);let o=1/d;r>t-bo?o=eT[r-t+bo-1]:r===0&&(o=0),a.push(o);let c=1/(d-2),l=-c,f=1+c,h=[l,l,f,l,f,f,l,l,f,f,l,f],p=6,D=6,b=3,L=2,u=1,P=new Float32Array(b*D*p),A=new Float32Array(L*D*p),$=new Float32Array(u*D*p);for(let M=0;M<p;M++){let R=M%3*2/3-1,S=M>2?0:-1,m=[R,S,0,R+2/3,S,0,R+2/3,S+1,0,R,S,0,R+2/3,S+1,0,R,S+1,0];P.set(m,b*D*M),A.set(h,L*D*M);let H=[M,M,M,M,M,M];$.set(H,u*D*M)}let B=new zt;B.setAttribute("position",new ui(P,b)),B.setAttribute("uv",new ui(A,L)),B.setAttribute("faceIndex",new ui($,u)),e.push(B),n>bo&&n--}return{lodPlanes:e,sizeLods:i,sigmas:a}}function aT(t,e,i){let a=new _n(t,e,i);return a.texture.mapping=Jl,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function bu(t,e,i,a,n){t.viewport.set(e,i,a,n),t.scissor.set(e,i,a,n)}function XF(t,e,i){let a=new Float32Array(Sr),n=new X(0,1,0);return new Ja({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:cA(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function nT(){return new Ja({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cA(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function sT(){return new Ja({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cA(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function cA(){return`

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
	`}function JF(t){let e=new WeakMap,i=null;function a(d){if(d&&d.isTexture){let o=d.mapping,c=o===Jp||o===xp,l=o===$r||o===Hr;if(c||l){let f=e.get(d),h=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return i===null&&(i=new Hu(t)),f=c?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let p=d.image;return c&&p&&p.height>0||l&&p&&n(p)?(i===null&&(i=new Hu(t)),f=c?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",s),f.texture):null}}}return d}function n(d){let o=0,c=6;for(let l=0;l<c;l++)d[l]!==void 0&&o++;return o===c}function s(d){let o=d.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:r}}function xF(t){let e={};function i(a){if(e[a]!==void 0)return e[a];let n;switch(a){case"WEBGL_depth_texture":n=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=t.getExtension(a)}return e[a]=n,n}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){let n=i(a);return n===null&&Rr("THREE.WebGLRenderer: "+a+" extension not supported."),n}}}function yF(t,e,i,a){let n={},s=new WeakMap;function r(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let D in h.attributes)e.remove(h.attributes[D]);h.removeEventListener("dispose",r),delete n[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),a.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,i.memory.geometries--}function d(f,h){return n[h.id]===!0||(h.addEventListener("dispose",r),n[h.id]=!0,i.memory.geometries++),h}function o(f){let h=f.attributes;for(let p in h)e.update(h[p],t.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,D=f.attributes.position,b=0;if(p!==null){let P=p.array;b=p.version;for(let A=0,$=P.length;A<$;A+=3){let B=P[A+0],M=P[A+1],R=P[A+2];h.push(B,M,M,R,R,B)}}else if(D!==void 0){let P=D.array;b=D.version;for(let A=0,$=P.length/3-1;A<$;A+=3){let B=A+0,M=A+1,R=A+2;h.push(B,M,M,R,R,B)}}else return;let L=new(jP(h)?il:tl)(h,1);L.version=b;let u=s.get(f);u&&e.remove(u),s.set(f,L)}function l(f){let h=s.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:d,update:o,getWireframeAttribute:l}}function UF(t,e,i){let a;function n(h){a=h}let s,r;function d(h){s=h.type,r=h.bytesPerElement}function o(h,p){t.drawElements(a,p,s,h*r),i.update(p,a,1)}function c(h,p,D){D!==0&&(t.drawElementsInstanced(a,p,s,h*r,D),i.update(p,a,D))}function l(h,p,D){if(D===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,p,0,s,h,0,D);let L=0;for(let u=0;u<D;u++)L+=p[u];i.update(L,a,1)}function f(h,p,D,b){if(D===0)return;let L=e.get("WEBGL_multi_draw");if(L===null)for(let u=0;u<h.length;u++)c(h[u]/r,p[u],b[u]);else{L.multiDrawElementsInstancedWEBGL(a,p,0,s,h,0,b,0,D);let u=0;for(let P=0;P<D;P++)u+=p[P]*b[P];i.update(u,a,1)}}this.setMode=n,this.setIndex=d,this.render=o,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=f}function NF(t){let e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(s,r,d){switch(i.calls++,r){case t.TRIANGLES:i.triangles+=d*(s/3);break;case t.LINES:i.lines+=d*(s/2);break;case t.LINE_STRIP:i.lines+=d*(s-1);break;case t.LINE_LOOP:i.lines+=d*s;break;case t.POINTS:i.points+=d*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:n,update:a}}function YF(t,e,i){let a=new WeakMap,n=new $t;function s(r,d,o){let c=r.morphTargetInfluences,l=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,f=l!==void 0?l.length:0,h=a.get(d);if(h===void 0||h.count!==f){let H=function(){S.dispose(),a.delete(d),d.removeEventListener("dispose",H)};var p=H;h!==void 0&&h.texture.dispose();let D=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,L=d.morphAttributes.color!==void 0,u=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],A=d.morphAttributes.color||[],$=0;D===!0&&($=1),b===!0&&($=2),L===!0&&($=3);let B=d.attributes.position.count*$,M=1;B>e.maxTextureSize&&(M=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);let R=new Float32Array(B*M*4*f),S=new el(R,B,M,f);S.type=dn,S.needsUpdate=!0;let m=$*4;for(let C=0;C<f;C++){let x=u[C],J=P[C],K=A[C],N=B*M*4*C;for(let j=0;j<x.count;j++){let ee=j*m;D===!0&&(n.fromBufferAttribute(x,j),R[N+ee+0]=n.x,R[N+ee+1]=n.y,R[N+ee+2]=n.z,R[N+ee+3]=0),b===!0&&(n.fromBufferAttribute(J,j),R[N+ee+4]=n.x,R[N+ee+5]=n.y,R[N+ee+6]=n.z,R[N+ee+7]=0),L===!0&&(n.fromBufferAttribute(K,j),R[N+ee+8]=n.x,R[N+ee+9]=n.y,R[N+ee+10]=n.z,R[N+ee+11]=K.itemSize===4?n.w:1)}}h={count:f,texture:S,size:new le(B,M)},a.set(d,h),d.addEventListener("dispose",H)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",r.morphTexture,i);else{let D=0;for(let L=0;L<c.length;L++)D+=c[L];let b=d.morphTargetsRelative?1:1-D;o.getUniforms().setValue(t,"morphTargetBaseInfluence",b),o.getUniforms().setValue(t,"morphTargetInfluences",c)}o.getUniforms().setValue(t,"morphTargetsTexture",h.texture,i),o.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function _F(t,e,i,a){let n=new WeakMap;function s(o){let c=a.render.frame,l=o.geometry,f=e.get(o,l);if(n.get(f)!==c&&(e.update(f),n.set(f,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",d)===!1&&o.addEventListener("dispose",d),n.get(o)!==c&&(i.update(o.instanceMatrix,t.ARRAY_BUFFER),o.instanceColor!==null&&i.update(o.instanceColor,t.ARRAY_BUFFER),n.set(o,c))),o.isSkinnedMesh){let h=o.skeleton;n.get(h)!==c&&(h.update(),n.set(h,c))}return f}function r(){n=new WeakMap}function d(o){let c=o.target;c.removeEventListener("dispose",d),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:r}}var TT=new Mi,rT=new ul(1,1),RT=new el,IT=new cp,MT=new nl,dT=[],oT=[],cT=new Float32Array(16),lT=new Float32Array(9),fT=new Float32Array(4);function Ho(t,e,i){let a=t[0];if(a<=0||a>0)return t;let n=e*i,s=dT[n];if(s===void 0&&(s=new Float32Array(n),dT[n]=s),e!==0){a.toArray(s,0);for(let r=1,d=0;r!==e;++r)d+=i,t[r].toArray(s,d)}return s}function Ci(t,e){if(t.length!==e.length)return!1;for(let i=0,a=t.length;i<a;i++)if(t[i]!==e[i])return!1;return!0}function Ei(t,e){for(let i=0,a=e.length;i<a;i++)t[i]=e[i]}function Bu(t,e){let i=oT[e];i===void 0&&(i=new Int32Array(e),oT[e]=i);for(let a=0;a!==e;++a)i[a]=t.allocateTextureUnit();return i}function vF(t,e){let i=this.cache;i[0]!==e&&(t.uniform1f(this.addr,e),i[0]=e)}function jF(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ci(i,e))return;t.uniform2fv(this.addr,e),Ei(i,e)}}function qF(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Ci(i,e))return;t.uniform3fv(this.addr,e),Ei(i,e)}}function KF(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ci(i,e))return;t.uniform4fv(this.addr,e),Ei(i,e)}}function VF(t,e){let i=this.cache,a=e.elements;if(a===void 0){if(Ci(i,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ei(i,e)}else{if(Ci(i,a))return;fT.set(a),t.uniformMatrix2fv(this.addr,!1,fT),Ei(i,a)}}function ZF(t,e){let i=this.cache,a=e.elements;if(a===void 0){if(Ci(i,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ei(i,e)}else{if(Ci(i,a))return;lT.set(a),t.uniformMatrix3fv(this.addr,!1,lT),Ei(i,a)}}function GF(t,e){let i=this.cache,a=e.elements;if(a===void 0){if(Ci(i,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ei(i,e)}else{if(Ci(i,a))return;cT.set(a),t.uniformMatrix4fv(this.addr,!1,cT),Ei(i,a)}}function OF(t,e){let i=this.cache;i[0]!==e&&(t.uniform1i(this.addr,e),i[0]=e)}function kF(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ci(i,e))return;t.uniform2iv(this.addr,e),Ei(i,e)}}function wF(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Ci(i,e))return;t.uniform3iv(this.addr,e),Ei(i,e)}}function zF(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ci(i,e))return;t.uniform4iv(this.addr,e),Ei(i,e)}}function WF(t,e){let i=this.cache;i[0]!==e&&(t.uniform1ui(this.addr,e),i[0]=e)}function eg(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ci(i,e))return;t.uniform2uiv(this.addr,e),Ei(i,e)}}function tg(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Ci(i,e))return;t.uniform3uiv(this.addr,e),Ei(i,e)}}function ig(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ci(i,e))return;t.uniform4uiv(this.addr,e),Ei(i,e)}}function ag(t,e,i){let a=this.cache,n=i.allocateTextureUnit();a[0]!==n&&(t.uniform1i(this.addr,n),a[0]=n);let s;this.type===t.SAMPLER_2D_SHADOW?(rT.compareFunction=YP,s=rT):s=TT,i.setTexture2D(e||s,n)}function ng(t,e,i){let a=this.cache,n=i.allocateTextureUnit();a[0]!==n&&(t.uniform1i(this.addr,n),a[0]=n),i.setTexture3D(e||IT,n)}function sg(t,e,i){let a=this.cache,n=i.allocateTextureUnit();a[0]!==n&&(t.uniform1i(this.addr,n),a[0]=n),i.setTextureCube(e||MT,n)}function rg(t,e,i){let a=this.cache,n=i.allocateTextureUnit();a[0]!==n&&(t.uniform1i(this.addr,n),a[0]=n),i.setTexture2DArray(e||RT,n)}function dg(t){switch(t){case 5126:return vF;case 35664:return jF;case 35665:return qF;case 35666:return KF;case 35674:return VF;case 35675:return ZF;case 35676:return GF;case 5124:case 35670:return OF;case 35667:case 35671:return kF;case 35668:case 35672:return wF;case 35669:case 35673:return zF;case 5125:return WF;case 36294:return eg;case 36295:return tg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(t,e){t.uniform1fv(this.addr,e)}function cg(t,e){let i=Ho(e,this.size,2);t.uniform2fv(this.addr,i)}function lg(t,e){let i=Ho(e,this.size,3);t.uniform3fv(this.addr,i)}function fg(t,e){let i=Ho(e,this.size,4);t.uniform4fv(this.addr,i)}function hg(t,e){let i=Ho(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,i)}function pg(t,e){let i=Ho(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,i)}function ug(t,e){let i=Ho(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,i)}function Dg(t,e){t.uniform1iv(this.addr,e)}function Lg(t,e){t.uniform2iv(this.addr,e)}function Pg(t,e){t.uniform3iv(this.addr,e)}function Ag(t,e){t.uniform4iv(this.addr,e)}function bg(t,e){t.uniform1uiv(this.addr,e)}function $g(t,e){t.uniform2uiv(this.addr,e)}function Hg(t,e){t.uniform3uiv(this.addr,e)}function mg(t,e){t.uniform4uiv(this.addr,e)}function Bg(t,e,i){let a=this.cache,n=e.length,s=Bu(i,n);Ci(a,s)||(t.uniform1iv(this.addr,s),Ei(a,s));for(let r=0;r!==n;++r)i.setTexture2D(e[r]||TT,s[r])}function Tg(t,e,i){let a=this.cache,n=e.length,s=Bu(i,n);Ci(a,s)||(t.uniform1iv(this.addr,s),Ei(a,s));for(let r=0;r!==n;++r)i.setTexture3D(e[r]||IT,s[r])}function Rg(t,e,i){let a=this.cache,n=e.length,s=Bu(i,n);Ci(a,s)||(t.uniform1iv(this.addr,s),Ei(a,s));for(let r=0;r!==n;++r)i.setTextureCube(e[r]||MT,s[r])}function Ig(t,e,i){let a=this.cache,n=e.length,s=Bu(i,n);Ci(a,s)||(t.uniform1iv(this.addr,s),Ei(a,s));for(let r=0;r!==n;++r)i.setTexture2DArray(e[r]||RT,s[r])}function Mg(t){switch(t){case 5126:return og;case 35664:return cg;case 35665:return lg;case 35666:return fg;case 35674:return hg;case 35675:return pg;case 35676:return ug;case 5124:case 35670:return Dg;case 35667:case 35671:return Lg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ag;case 5125:return bg;case 36294:return $g;case 36295:return Hg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Ig}}var tA=class{constructor(e,i,a){this.id=e,this.addr=a,this.cache=[],this.type=i.type,this.setValue=dg(i.type)}},iA=class{constructor(e,i,a){this.id=e,this.addr=a,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Mg(i.type)}},aA=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,a){let n=this.seq;for(let s=0,r=n.length;s!==r;++s){let d=n[s];d.setValue(e,i[d.id],a)}}},eA=/(\w+)(\])?(\[|\.)?/g;function hT(t,e){t.seq.push(e),t.map[e.id]=e}function Cg(t,e,i){let a=t.name,n=a.length;for(eA.lastIndex=0;;){let s=eA.exec(a),r=eA.lastIndex,d=s[1],o=s[2]==="]",c=s[3];if(o&&(d=d|0),c===void 0||c==="["&&r+2===n){hT(i,c===void 0?new tA(d,t,e):new iA(d,t,e));break}else{let f=i.map[d];f===void 0&&(f=new aA(d),hT(i,f)),i=f}}}var $o=class{constructor(e,i){this.seq=[],this.map={};let a=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let n=0;n<a;++n){let s=e.getActiveUniform(i,n),r=e.getUniformLocation(i,s.name);Cg(s,r,this)}}setValue(e,i,a,n){let s=this.map[i];s!==void 0&&s.setValue(e,a,n)}setOptional(e,i,a){let n=i[a];n!==void 0&&this.setValue(e,a,n)}static upload(e,i,a,n){for(let s=0,r=i.length;s!==r;++s){let d=i[s],o=a[d.id];o.needsUpdate!==!1&&d.setValue(e,o.value,n)}}static seqWithValue(e,i){let a=[];for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.id in i&&a.push(r)}return a}};function pT(t,e,i){let a=t.createShader(e);return t.shaderSource(a,i),t.compileShader(a),a}var Eg=37297,Sg=0;function Fg(t,e){let i=t.split(`
`),a=[],n=Math.max(e-6,0),s=Math.min(e+6,i.length);for(let r=n;r<s;r++){let d=r+1;a.push(`${d===e?">":" "} ${d}: ${i[r]}`)}return a.join(`
`)}var uT=new rt;function gg(t){At._getMatrix(uT,At.workingColorSpace,t);let e=`mat3( ${uT.elements.map(i=>i.toFixed(4))} )`;switch(At.getTransfer(t)){case wc:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function DT(t,e,i){let a=t.getShaderParameter(e,t.COMPILE_STATUS),n=t.getShaderInfoLog(e).trim();if(a&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let r=parseInt(s[1]);return i.toUpperCase()+`

`+n+`

`+Fg(t.getShaderSource(e),r)}else return n}function Qg(t,e){let i=gg(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Xg(t,e){let i;switch(e){case T4:i="Linear";break;case R4:i="Reinhard";break;case I4:i="Cineon";break;case M4:i="ACESFilmic";break;case E4:i="AgX";break;case S4:i="Neutral";break;case C4:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+t+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var $u=new X;function Jg(){At.getLuminanceCoefficients($u);let t=$u.x.toFixed(4),e=$u.y.toFixed(4),i=$u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function yg(t){let e=[];for(let i in t){let a=t[i];a!==!1&&e.push("#define "+i+" "+a)}return e.join(`
`)}function Ug(t,e){let i={},a=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let n=0;n<a;n++){let s=t.getActiveAttrib(e,n),r=s.name,d=1;s.type===t.FLOAT_MAT2&&(d=2),s.type===t.FLOAT_MAT3&&(d=3),s.type===t.FLOAT_MAT4&&(d=4),i[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:d}}return i}function vl(t){return t!==""}function LT(t,e){let i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function PT(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function nA(t){return t.replace(Ng,_g)}var Yg=new Map;function _g(t,e){let i=ct[e];if(i===void 0){let a=Yg.get(e);if(a!==void 0)i=ct[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,a);else throw new Error("Can not resolve #include <"+e+">")}return nA(i)}var vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function AT(t){return t.replace(vg,jg)}function jg(t,e,i,a){let n="";for(let s=parseInt(e);s<parseInt(i);s++)n+=a.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function bT(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function qg(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Xl?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===a4?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function Kg(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case $r:case Hr:e="ENVMAP_TYPE_CUBE";break;case Jl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vg(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Hr&&(e="ENVMAP_MODE_REFRACTION"),e}function Zg(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case MP:e="ENVMAP_BLENDING_MULTIPLY";break;case m4:e="ENVMAP_BLENDING_MIX";break;case B4:e="ENVMAP_BLENDING_ADD";break}return e}function Gg(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let i=Math.log2(e)-2,a=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:a,maxMip:i}}function Og(t,e,i,a){let n=t.getContext(),s=i.defines,r=i.vertexShader,d=i.fragmentShader,o=qg(i),c=Kg(i),l=Vg(i),f=Zg(i),h=Gg(i),p=xg(i),D=yg(s),b=n.createProgram(),L,u,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(L=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,D].filter(vl).join(`
`),L.length>0&&(L+=`
`),u=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,D].filter(vl).join(`
`),u.length>0&&(u+=`
`)):(L=[bT(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,D,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+l:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+o:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),u=[bT(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,D,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+l:"",i.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+o:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ys?"#define TONE_MAPPING":"",i.toneMapping!==ys?ct.tonemapping_pars_fragment:"",i.toneMapping!==ys?Xg("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Qg("linearToOutputTexel",i.outputColorSpace),Jg(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vl).join(`
`)),r=nA(r),r=LT(r,i),r=PT(r,i),d=nA(d),d=LT(d,i),d=PT(d,i),r=AT(r),d=AT(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,L=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,u=["#define varying in",i.glslVersion===_P?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===_P?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let A=P+L+r,$=P+u+d,B=pT(n,n.VERTEX_SHADER,A),M=pT(n,n.FRAGMENT_SHADER,$);n.attachShader(b,B),n.attachShader(b,M),i.index0AttributeName!==void 0?n.bindAttribLocation(b,0,i.index0AttributeName):i.morphTargets===!0&&n.bindAttribLocation(b,0,"position"),n.linkProgram(b);function R(C){if(t.debug.checkShaderErrors){let x=n.getProgramInfoLog(b).trim(),J=n.getShaderInfoLog(B).trim(),K=n.getShaderInfoLog(M).trim(),N=!0,j=!0;if(n.getProgramParameter(b,n.LINK_STATUS)===!1)if(N=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(n,b,B,M);else{let ee=DT(n,B,"vertex"),w=DT(n,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(b,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+x+`
`+ee+`
`+w)}else x!==""?console.warn("THREE.WebGLProgram: Program Info Log:",x):(J===""||K==="")&&(j=!1);j&&(C.diagnostics={runnable:N,programLog:x,vertexShader:{log:J,prefix:L},fragmentShader:{log:K,prefix:u}})}n.deleteShader(B),n.deleteShader(M),S=new $o(n,b),m=Ug(n,b)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let m;this.getAttributes=function(){return m===void 0&&R(this),m};let H=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=n.getProgramParameter(b,Eg)),H},this.destroy=function(){a.releaseStatesOfProgram(this),n.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Sg++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=B,this.fragmentShader=M,this}var kg=0,sA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let i=e.vertexShader,a=e.fragmentShader,n=this._getShaderStage(i),s=this._getShaderStage(a),r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let i=this.materialCache.get(e);for(let a of i)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let i=this.materialCache,a=i.get(e);return a===void 0&&(a=new Set,i.set(e,a)),a}_getShaderStage(e){let i=this.shaderCache,a=i.get(e);return a===void 0&&(a=new rA(e),i.set(e,a)),a}},rA=class{constructor(e){this.id=kg++,this.code=e,this.usedTimes=0}};function wg(t,e,i,a,n,s,r){let d=new Wd,o=new sA,c=new Set,l=[],f=n.logarithmicDepthBuffer,h=n.vertexTextures,p=n.precision,D={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(m){return c.add(m),m===0?"uv":`uv${m}`}function L(m,H,C,x,J){let K=x.fog,N=J.geometry,j=m.isMeshStandardMaterial?x.environment:null,ee=(m.isMeshStandardMaterial?i:e).get(m.envMap||j),w=ee&&ee.mapping===Jl?ee.image.height:null,he=D[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let Ie=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Se=Ie!==void 0?Ie.length:0,We=0;N.morphAttributes.position!==void 0&&(We=1),N.morphAttributes.normal!==void 0&&(We=2),N.morphAttributes.color!==void 0&&(We=3);let Bt,ae,ue,Qe;if(he){let je=kn[he];Bt=je.vertexShader,ae=je.fragmentShader}else Bt=m.vertexShader,ae=m.fragmentShader,o.update(m),ue=o.getVertexShaderID(m),Qe=o.getFragmentShaderID(m);let Le=t.getRenderTarget(),Ne=t.state.buffers.depth.getReversed(),Ve=J.isInstancedMesh===!0,Ze=J.isBatchedMesh===!0,Lt=!!m.map,se=!!m.matcap,pe=!!ee,Q=!!m.aoMap,Fe=!!m.lightMap,de=!!m.bumpMap,Be=!!m.normalMap,oe=!!m.displacementMap,Ye=!!m.emissiveMap,be=!!m.metalnessMap,F=!!m.roughnessMap,T=m.anisotropy>0,Z=m.clearcoat>0,ie=m.dispersion>0,re=m.iridescence>0,te=m.sheen>0,Xe=m.transmission>0,He=T&&!!m.anisotropyMap,Te=Z&&!!m.clearcoatMap,ht=Z&&!!m.clearcoatNormalMap,ce=Z&&!!m.clearcoatRoughnessMap,Me=re&&!!m.iridescenceMap,ve=re&&!!m.iridescenceThicknessMap,Oe=te&&!!m.sheenColorMap,Ce=te&&!!m.sheenRoughnessMap,lt=!!m.specularMap,it=!!m.specularColorMap,Mt=!!m.specularIntensityMap,Y=Xe&&!!m.transmissionMap,g=Xe&&!!m.thicknessMap,y=!!m.gradientMap,U=!!m.alphaMap,O=m.alphaTest>0,W=!!m.alphaHash,De=!!m.extensions,$e=ys;m.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&($e=t.toneMapping);let et={shaderID:he,shaderType:m.type,shaderName:m.name,vertexShader:Bt,fragmentShader:ae,defines:m.defines,customVertexShaderID:ue,customFragmentShaderID:Qe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:Ze,batchingColor:Ze&&J._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&J.instanceColor!==null,instancingMorph:Ve&&J.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Le===null?t.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:qi,alphaToCoverage:!!m.alphaToCoverage,map:Lt,matcap:se,envMap:pe,envMapMode:pe&&ee.mapping,envMapCubeUVHeight:w,aoMap:Q,lightMap:Fe,bumpMap:de,normalMap:Be,displacementMap:h&&oe,emissiveMap:Ye,normalMapObjectSpace:Be&&m.normalMapType===J4,normalMapTangentSpace:Be&&m.normalMapType===NP,metalnessMap:be,roughnessMap:F,anisotropy:T,anisotropyMap:He,clearcoat:Z,clearcoatMap:Te,clearcoatNormalMap:ht,clearcoatRoughnessMap:ce,dispersion:ie,iridescence:re,iridescenceMap:Me,iridescenceThicknessMap:ve,sheen:te,sheenColorMap:Oe,sheenRoughnessMap:Ce,specularMap:lt,specularColorMap:it,specularIntensityMap:Mt,transmission:Xe,transmissionMap:Y,thicknessMap:g,gradientMap:y,opaque:m.transparent===!1&&m.blending===or&&m.alphaToCoverage===!1,alphaMap:U,alphaTest:O,alphaHash:W,combine:m.combine,mapUv:Lt&&b(m.map.channel),aoMapUv:Q&&b(m.aoMap.channel),lightMapUv:Fe&&b(m.lightMap.channel),bumpMapUv:de&&b(m.bumpMap.channel),normalMapUv:Be&&b(m.normalMap.channel),displacementMapUv:oe&&b(m.displacementMap.channel),emissiveMapUv:Ye&&b(m.emissiveMap.channel),metalnessMapUv:be&&b(m.metalnessMap.channel),roughnessMapUv:F&&b(m.roughnessMap.channel),anisotropyMapUv:He&&b(m.anisotropyMap.channel),clearcoatMapUv:Te&&b(m.clearcoatMap.channel),clearcoatNormalMapUv:ht&&b(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&b(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&b(m.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&b(m.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&b(m.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&b(m.sheenRoughnessMap.channel),specularMapUv:lt&&b(m.specularMap.channel),specularColorMapUv:it&&b(m.specularColorMap.channel),specularIntensityMapUv:Mt&&b(m.specularIntensityMap.channel),transmissionMapUv:Y&&b(m.transmissionMap.channel),thicknessMapUv:g&&b(m.thicknessMap.channel),alphaMapUv:U&&b(m.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Be||T),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!N.attributes.uv&&(Lt||U),fog:!!K,useFog:m.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ne,skinning:J.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:We,numDirLights:H.directional.length,numPointLights:H.point.length,numSpotLights:H.spot.length,numSpotLightMaps:H.spotLightMap.length,numRectAreaLights:H.rectArea.length,numHemiLights:H.hemi.length,numDirLightShadows:H.directionalShadowMap.length,numPointLightShadows:H.pointShadowMap.length,numSpotLightShadows:H.spotShadowMap.length,numSpotLightShadowsWithMaps:H.numSpotLightShadowsWithMaps,numLightProbes:H.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:$e,decodeVideoTexture:Lt&&m.map.isVideoTexture===!0&&At.getTransfer(m.map.colorSpace)===Xt,decodeVideoTextureEmissive:Ye&&m.emissiveMap.isVideoTexture===!0&&At.getTransfer(m.emissiveMap.colorSpace)===Xt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ai,flipSided:m.side===na,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:De&&m.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&m.extensions.multiDraw===!0||Ze)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function u(m){let H=[];if(m.shaderID?H.push(m.shaderID):(H.push(m.customVertexShaderID),H.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)H.push(C),H.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(P(H,m),A(H,m),H.push(t.outputColorSpace)),H.push(m.customProgramCacheKey),H.join()}function P(m,H){m.push(H.precision),m.push(H.outputColorSpace),m.push(H.envMapMode),m.push(H.envMapCubeUVHeight),m.push(H.mapUv),m.push(H.alphaMapUv),m.push(H.lightMapUv),m.push(H.aoMapUv),m.push(H.bumpMapUv),m.push(H.normalMapUv),m.push(H.displacementMapUv),m.push(H.emissiveMapUv),m.push(H.metalnessMapUv),m.push(H.roughnessMapUv),m.push(H.anisotropyMapUv),m.push(H.clearcoatMapUv),m.push(H.clearcoatNormalMapUv),m.push(H.clearcoatRoughnessMapUv),m.push(H.iridescenceMapUv),m.push(H.iridescenceThicknessMapUv),m.push(H.sheenColorMapUv),m.push(H.sheenRoughnessMapUv),m.push(H.specularMapUv),m.push(H.specularColorMapUv),m.push(H.specularIntensityMapUv),m.push(H.transmissionMapUv),m.push(H.thicknessMapUv),m.push(H.combine),m.push(H.fogExp2),m.push(H.sizeAttenuation),m.push(H.morphTargetsCount),m.push(H.morphAttributeCount),m.push(H.numDirLights),m.push(H.numPointLights),m.push(H.numSpotLights),m.push(H.numSpotLightMaps),m.push(H.numHemiLights),m.push(H.numRectAreaLights),m.push(H.numDirLightShadows),m.push(H.numPointLightShadows),m.push(H.numSpotLightShadows),m.push(H.numSpotLightShadowsWithMaps),m.push(H.numLightProbes),m.push(H.shadowMapType),m.push(H.toneMapping),m.push(H.numClippingPlanes),m.push(H.numClipIntersection),m.push(H.depthPacking)}function A(m,H){d.disableAll(),H.supportsVertexTextures&&d.enable(0),H.instancing&&d.enable(1),H.instancingColor&&d.enable(2),H.instancingMorph&&d.enable(3),H.matcap&&d.enable(4),H.envMap&&d.enable(5),H.normalMapObjectSpace&&d.enable(6),H.normalMapTangentSpace&&d.enable(7),H.clearcoat&&d.enable(8),H.iridescence&&d.enable(9),H.alphaTest&&d.enable(10),H.vertexColors&&d.enable(11),H.vertexAlphas&&d.enable(12),H.vertexUv1s&&d.enable(13),H.vertexUv2s&&d.enable(14),H.vertexUv3s&&d.enable(15),H.vertexTangents&&d.enable(16),H.anisotropy&&d.enable(17),H.alphaHash&&d.enable(18),H.batching&&d.enable(19),H.dispersion&&d.enable(20),H.batchingColor&&d.enable(21),m.push(d.mask),d.disableAll(),H.fog&&d.enable(0),H.useFog&&d.enable(1),H.flatShading&&d.enable(2),H.logarithmicDepthBuffer&&d.enable(3),H.reverseDepthBuffer&&d.enable(4),H.skinning&&d.enable(5),H.morphTargets&&d.enable(6),H.morphNormals&&d.enable(7),H.morphColors&&d.enable(8),H.premultipliedAlpha&&d.enable(9),H.shadowMapEnabled&&d.enable(10),H.doubleSided&&d.enable(11),H.flipSided&&d.enable(12),H.useDepthPacking&&d.enable(13),H.dithering&&d.enable(14),H.transmission&&d.enable(15),H.sheen&&d.enable(16),H.opaque&&d.enable(17),H.pointsUvs&&d.enable(18),H.decodeVideoTexture&&d.enable(19),H.decodeVideoTextureEmissive&&d.enable(20),H.alphaToCoverage&&d.enable(21),m.push(d.mask)}function $(m){let H=D[m.type],C;if(H){let x=kn[H];C=G4.clone(x.uniforms)}else C=m.uniforms;return C}function B(m,H){let C;for(let x=0,J=l.length;x<J;x++){let K=l[x];if(K.cacheKey===H){C=K,++C.usedTimes;break}}return C===void 0&&(C=new Og(t,H,m,s),l.push(C)),C}function M(m){if(--m.usedTimes===0){let H=l.indexOf(m);l[H]=l[l.length-1],l.pop(),m.destroy()}}function R(m){o.remove(m)}function S(){o.dispose()}return{getParameters:L,getProgramCacheKey:u,getUniforms:$,acquireProgram:B,releaseProgram:M,releaseShaderCache:R,programs:l,dispose:S}}function zg(){let t=new WeakMap;function e(r){return t.has(r)}function i(r){let d=t.get(r);return d===void 0&&(d={},t.set(r,d)),d}function a(r){t.delete(r)}function n(r,d,o){t.get(r)[d]=o}function s(){t=new WeakMap}return{has:e,get:i,remove:a,update:n,dispose:s}}function Wg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function $T(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function HT(){let t=[],e=0,i=[],a=[],n=[];function s(){e=0,i.length=0,a.length=0,n.length=0}function r(f,h,p,D,b,L){let u=t[e];return u===void 0?(u={id:f.id,object:f,geometry:h,material:p,groupOrder:D,renderOrder:f.renderOrder,z:b,group:L},t[e]=u):(u.id=f.id,u.object=f,u.geometry=h,u.material=p,u.groupOrder=D,u.renderOrder=f.renderOrder,u.z=b,u.group=L),e++,u}function d(f,h,p,D,b,L){let u=r(f,h,p,D,b,L);p.transmission>0?a.push(u):p.transparent===!0?n.push(u):i.push(u)}function o(f,h,p,D,b,L){let u=r(f,h,p,D,b,L);p.transmission>0?a.unshift(u):p.transparent===!0?n.unshift(u):i.unshift(u)}function c(f,h){i.length>1&&i.sort(f||Wg),a.length>1&&a.sort(h||$T),n.length>1&&n.sort(h||$T)}function l(){for(let f=e,h=t.length;f<h;f++){let p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:a,transparent:n,init:s,push:d,unshift:o,finish:l,sort:c}}function eQ(){let t=new WeakMap;function e(a,n){let s=t.get(a),r;return s===void 0?(r=new HT,t.set(a,[r])):n>=s.length?(r=new HT,s.push(r)):r=s[n],r}function i(){t=new WeakMap}return{get:e,dispose:i}}function tQ(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new X,color:new xe};break;case"SpotLight":i={position:new X,direction:new X,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new X,color:new xe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new X,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":i={color:new xe,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=i,i}}}function iQ(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=i,i}}}var aQ=0;function nQ(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function sQ(t){let e=new tQ,i=iQ(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)a.probe.push(new X);let n=new X,s=new ke,r=new ke;function d(c){let l=0,f=0,h=0;for(let m=0;m<9;m++)a.probe[m].set(0,0,0);let p=0,D=0,b=0,L=0,u=0,P=0,A=0,$=0,B=0,M=0,R=0;c.sort(nQ);for(let m=0,H=c.length;m<H;m++){let C=c[m],x=C.color,J=C.intensity,K=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)l+=x.r*J,f+=x.g*J,h+=x.b*J;else if(C.isLightProbe){for(let j=0;j<9;j++)a.probe[j].addScaledVector(C.sh.coefficients[j],J);R++}else if(C.isDirectionalLight){let j=e.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,w=i.get(C);w.shadowIntensity=ee.intensity,w.shadowBias=ee.bias,w.shadowNormalBias=ee.normalBias,w.shadowRadius=ee.radius,w.shadowMapSize=ee.mapSize,a.directionalShadow[p]=w,a.directionalShadowMap[p]=N,a.directionalShadowMatrix[p]=C.shadow.matrix,P++}a.directional[p]=j,p++}else if(C.isSpotLight){let j=e.get(C);j.position.setFromMatrixPosition(C.matrixWorld),j.color.copy(x).multiplyScalar(J),j.distance=K,j.coneCos=Math.cos(C.angle),j.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),j.decay=C.decay,a.spot[b]=j;let ee=C.shadow;if(C.map&&(a.spotLightMap[B]=C.map,B++,ee.updateMatrices(C),C.castShadow&&M++),a.spotLightMatrix[b]=ee.matrix,C.castShadow){let w=i.get(C);w.shadowIntensity=ee.intensity,w.shadowBias=ee.bias,w.shadowNormalBias=ee.normalBias,w.shadowRadius=ee.radius,w.shadowMapSize=ee.mapSize,a.spotShadow[b]=w,a.spotShadowMap[b]=N,$++}b++}else if(C.isRectAreaLight){let j=e.get(C);j.color.copy(x).multiplyScalar(J),j.halfWidth.set(C.width*.5,0,0),j.halfHeight.set(0,C.height*.5,0),a.rectArea[L]=j,L++}else if(C.isPointLight){let j=e.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),j.distance=C.distance,j.decay=C.decay,C.castShadow){let ee=C.shadow,w=i.get(C);w.shadowIntensity=ee.intensity,w.shadowBias=ee.bias,w.shadowNormalBias=ee.normalBias,w.shadowRadius=ee.radius,w.shadowMapSize=ee.mapSize,w.shadowCameraNear=ee.camera.near,w.shadowCameraFar=ee.camera.far,a.pointShadow[D]=w,a.pointShadowMap[D]=N,a.pointShadowMatrix[D]=C.shadow.matrix,A++}a.point[D]=j,D++}else if(C.isHemisphereLight){let j=e.get(C);j.skyColor.copy(C.color).multiplyScalar(J),j.groundColor.copy(C.groundColor).multiplyScalar(J),a.hemi[u]=j,u++}}L>0&&(t.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=me.LTC_FLOAT_1,a.rectAreaLTC2=me.LTC_FLOAT_2):(a.rectAreaLTC1=me.LTC_HALF_1,a.rectAreaLTC2=me.LTC_HALF_2)),a.ambient[0]=l,a.ambient[1]=f,a.ambient[2]=h;let S=a.hash;(S.directionalLength!==p||S.pointLength!==D||S.spotLength!==b||S.rectAreaLength!==L||S.hemiLength!==u||S.numDirectionalShadows!==P||S.numPointShadows!==A||S.numSpotShadows!==$||S.numSpotMaps!==B||S.numLightProbes!==R)&&(a.directional.length=p,a.spot.length=b,a.rectArea.length=L,a.point.length=D,a.hemi.length=u,a.directionalShadow.length=P,a.directionalShadowMap.length=P,a.pointShadow.length=A,a.pointShadowMap.length=A,a.spotShadow.length=$,a.spotShadowMap.length=$,a.directionalShadowMatrix.length=P,a.pointShadowMatrix.length=A,a.spotLightMatrix.length=$+B-M,a.spotLightMap.length=B,a.numSpotLightShadowsWithMaps=M,a.numLightProbes=R,S.directionalLength=p,S.pointLength=D,S.spotLength=b,S.rectAreaLength=L,S.hemiLength=u,S.numDirectionalShadows=P,S.numPointShadows=A,S.numSpotShadows=$,S.numSpotMaps=B,S.numLightProbes=R,a.version=aQ++)}function o(c,l){let f=0,h=0,p=0,D=0,b=0,L=l.matrixWorldInverse;for(let u=0,P=c.length;u<P;u++){let A=c[u];if(A.isDirectionalLight){let $=a.directional[f];$.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),$.direction.sub(n),$.direction.transformDirection(L),f++}else if(A.isSpotLight){let $=a.spot[p];$.position.setFromMatrixPosition(A.matrixWorld),$.position.applyMatrix4(L),$.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),$.direction.sub(n),$.direction.transformDirection(L),p++}else if(A.isRectAreaLight){let $=a.rectArea[D];$.position.setFromMatrixPosition(A.matrixWorld),$.position.applyMatrix4(L),r.identity(),s.copy(A.matrixWorld),s.premultiply(L),r.extractRotation(s),$.halfWidth.set(A.width*.5,0,0),$.halfHeight.set(0,A.height*.5,0),$.halfWidth.applyMatrix4(r),$.halfHeight.applyMatrix4(r),D++}else if(A.isPointLight){let $=a.point[h];$.position.setFromMatrixPosition(A.matrixWorld),$.position.applyMatrix4(L),h++}else if(A.isHemisphereLight){let $=a.hemi[b];$.direction.setFromMatrixPosition(A.matrixWorld),$.direction.transformDirection(L),b++}}}return{setup:d,setupView:o,state:a}}function mT(t){let e=new sQ(t),i=[],a=[];function n(l){c.camera=l,i.length=0,a.length=0}function s(l){i.push(l)}function r(l){a.push(l)}function d(){e.setup(i)}function o(l){e.setupView(i,l)}let c={lightsArray:i,shadowsArray:a,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:d,setupLightsView:o,pushLight:s,pushShadow:r}}function rQ(t){let e=new WeakMap;function i(n,s=0){let r=e.get(n),d;return r===void 0?(d=new mT(t),e.set(n,[d])):s>=r.length?(d=new mT(t),r.push(d)):d=r[s],d}function a(){e=new WeakMap}return{get:i,dispose:a}}var dQ=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oQ=`uniform sampler2D shadow_pass;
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
}`;function cQ(t,e,i){let a=new ao,n=new le,s=new le,r=new $t,d=new bp({depthPacking:X4}),o=new $p,c={},l=i.maxTextureSize,f={[Tn]:na,[na]:Tn,[ai]:ai},h=new Ja({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:dQ,fragmentShader:oQ}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let D=new zt;D.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ye(D,h),L=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xl;let u=this.type;this.render=function(M,R,S){if(L.enabled===!1||L.autoUpdate===!1&&L.needsUpdate===!1||M.length===0)return;let m=t.getRenderTarget(),H=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),x=t.state;x.setBlending(xs),x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let J=u!==Gn&&this.type===Gn,K=u===Gn&&this.type!==Gn;for(let N=0,j=M.length;N<j;N++){let ee=M[N],w=ee.shadow;if(w===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(w.autoUpdate===!1&&w.needsUpdate===!1)continue;n.copy(w.mapSize);let he=w.getFrameExtents();if(n.multiply(he),s.copy(w.mapSize),(n.x>l||n.y>l)&&(n.x>l&&(s.x=Math.floor(l/he.x),n.x=s.x*he.x,w.mapSize.x=s.x),n.y>l&&(s.y=Math.floor(l/he.y),n.y=s.y*he.y,w.mapSize.y=s.y)),w.map===null||J===!0||K===!0){let Se=this.type!==Gn?{minFilter:ji,magFilter:ji}:{};w.map!==null&&w.map.dispose(),w.map=new _n(n.x,n.y,Se),w.map.texture.name=ee.name+".shadowMap",w.camera.updateProjectionMatrix()}t.setRenderTarget(w.map),t.clear();let Ie=w.getViewportCount();for(let Se=0;Se<Ie;Se++){let We=w.getViewport(Se);r.set(s.x*We.x,s.y*We.y,s.x*We.z,s.y*We.w),x.viewport(r),w.updateMatrices(ee,Se),a=w.getFrustum(),$(R,S,w.camera,ee,this.type)}w.isPointLightShadow!==!0&&this.type===Gn&&P(w,S),w.needsUpdate=!1}u=this.type,L.needsUpdate=!1,t.setRenderTarget(m,H,C)};function P(M,R){let S=e.update(b);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new _n(n.x,n.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(R,null,S,h,b,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(R,null,S,p,b,null)}function A(M,R,S,m){let H=null,C=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)H=C;else if(H=S.isPointLight===!0?o:d,t.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let x=H.uuid,J=R.uuid,K=c[x];K===void 0&&(K={},c[x]=K);let N=K[J];N===void 0&&(N=H.clone(),K[J]=N,R.addEventListener("dispose",B)),H=N}if(H.visible=R.visible,H.wireframe=R.wireframe,m===Gn?H.side=R.shadowSide!==null?R.shadowSide:R.side:H.side=R.shadowSide!==null?R.shadowSide:f[R.side],H.alphaMap=R.alphaMap,H.alphaTest=R.alphaTest,H.map=R.map,H.clipShadows=R.clipShadows,H.clippingPlanes=R.clippingPlanes,H.clipIntersection=R.clipIntersection,H.displacementMap=R.displacementMap,H.displacementScale=R.displacementScale,H.displacementBias=R.displacementBias,H.wireframeLinewidth=R.wireframeLinewidth,H.linewidth=R.linewidth,S.isPointLight===!0&&H.isMeshDistanceMaterial===!0){let x=t.properties.get(H);x.light=S}return H}function $(M,R,S,m,H){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&H===Gn)&&(!M.frustumCulled||a.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let J=e.update(M),K=M.material;if(Array.isArray(K)){let N=J.groups;for(let j=0,ee=N.length;j<ee;j++){let w=N[j],he=K[w.materialIndex];if(he&&he.visible){let Ie=A(M,he,m,H);M.onBeforeShadow(t,M,R,S,J,Ie,w),t.renderBufferDirect(S,null,J,Ie,M,w),M.onAfterShadow(t,M,R,S,J,Ie,w)}}}else if(K.visible){let N=A(M,K,m,H);M.onBeforeShadow(t,M,R,S,J,N,null),t.renderBufferDirect(S,null,J,N,M,null),M.onAfterShadow(t,M,R,S,J,N,null)}}let x=M.children;for(let J=0,K=x.length;J<K;J++)$(x[J],R,S,m,H)}function B(M){M.target.removeEventListener("dispose",B);for(let S in c){let m=c[S],H=M.target.uuid;H in m&&(m[H].dispose(),delete m[H])}}}var lQ={[Cp]:Ep,[Sp]:Qp,[Fp]:Xp,[cr]:gp,[Ep]:Cp,[Qp]:Sp,[Xp]:Fp,[gp]:cr};function fQ(t,e){function i(){let Y=!1,g=new $t,y=null,U=new $t(0,0,0,0);return{setMask:function(O){y!==O&&!Y&&(t.colorMask(O,O,O,O),y=O)},setLocked:function(O){Y=O},setClear:function(O,W,De,$e,et){et===!0&&(O*=$e,W*=$e,De*=$e),g.set(O,W,De,$e),U.equals(g)===!1&&(t.clearColor(O,W,De,$e),U.copy(g))},reset:function(){Y=!1,y=null,U.set(-1,0,0,0)}}}function a(){let Y=!1,g=!1,y=null,U=null,O=null;return{setReversed:function(W){if(g!==W){let De=e.get("EXT_clip_control");g?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);let $e=O;O=null,this.setClear($e)}g=W},getReversed:function(){return g},setTest:function(W){W?Le(t.DEPTH_TEST):Ne(t.DEPTH_TEST)},setMask:function(W){y!==W&&!Y&&(t.depthMask(W),y=W)},setFunc:function(W){if(g&&(W=lQ[W]),U!==W){switch(W){case Cp:t.depthFunc(t.NEVER);break;case Ep:t.depthFunc(t.ALWAYS);break;case Sp:t.depthFunc(t.LESS);break;case cr:t.depthFunc(t.LEQUAL);break;case Fp:t.depthFunc(t.EQUAL);break;case gp:t.depthFunc(t.GEQUAL);break;case Qp:t.depthFunc(t.GREATER);break;case Xp:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}U=W}},setLocked:function(W){Y=W},setClear:function(W){O!==W&&(g&&(W=1-W),t.clearDepth(W),O=W)},reset:function(){Y=!1,y=null,U=null,O=null,g=!1}}}function n(){let Y=!1,g=null,y=null,U=null,O=null,W=null,De=null,$e=null,et=null;return{setTest:function(je){Y||(je?Le(t.STENCIL_TEST):Ne(t.STENCIL_TEST))},setMask:function(je){g!==je&&!Y&&(t.stencilMask(je),g=je)},setFunc:function(je,Ct,li){(y!==je||U!==Ct||O!==li)&&(t.stencilFunc(je,Ct,li),y=je,U=Ct,O=li)},setOp:function(je,Ct,li){(W!==je||De!==Ct||$e!==li)&&(t.stencilOp(je,Ct,li),W=je,De=Ct,$e=li)},setLocked:function(je){Y=je},setClear:function(je){et!==je&&(t.clearStencil(je),et=je)},reset:function(){Y=!1,g=null,y=null,U=null,O=null,W=null,De=null,$e=null,et=null}}}let s=new i,r=new a,d=new n,o=new WeakMap,c=new WeakMap,l={},f={},h=new WeakMap,p=[],D=null,b=!1,L=null,u=null,P=null,A=null,$=null,B=null,M=null,R=new xe(0,0,0),S=0,m=!1,H=null,C=null,x=null,J=null,K=null,N=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ee=0,w=t.getParameter(t.VERSION);w.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(w)[1]),j=ee>=1):w.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),j=ee>=2);let he=null,Ie={},Se=t.getParameter(t.SCISSOR_BOX),We=t.getParameter(t.VIEWPORT),Bt=new $t().fromArray(Se),ae=new $t().fromArray(We);function ue(Y,g,y,U){let O=new Uint8Array(4),W=t.createTexture();t.bindTexture(Y,W),t.texParameteri(Y,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(Y,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let De=0;De<y;De++)Y===t.TEXTURE_3D||Y===t.TEXTURE_2D_ARRAY?t.texImage3D(g,0,t.RGBA,1,1,U,0,t.RGBA,t.UNSIGNED_BYTE,O):t.texImage2D(g+De,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,O);return W}let Qe={};Qe[t.TEXTURE_2D]=ue(t.TEXTURE_2D,t.TEXTURE_2D,1),Qe[t.TEXTURE_CUBE_MAP]=ue(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[t.TEXTURE_2D_ARRAY]=ue(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Qe[t.TEXTURE_3D]=ue(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),d.setClear(0),Le(t.DEPTH_TEST),r.setFunc(cr),de(!1),Be(TP),Le(t.CULL_FACE),Q(xs);function Le(Y){l[Y]!==!0&&(t.enable(Y),l[Y]=!0)}function Ne(Y){l[Y]!==!1&&(t.disable(Y),l[Y]=!1)}function Ve(Y,g){return f[Y]!==g?(t.bindFramebuffer(Y,g),f[Y]=g,Y===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=g),Y===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=g),!0):!1}function Ze(Y,g){let y=p,U=!1;if(Y){y=h.get(g),y===void 0&&(y=[],h.set(g,y));let O=Y.textures;if(y.length!==O.length||y[0]!==t.COLOR_ATTACHMENT0){for(let W=0,De=O.length;W<De;W++)y[W]=t.COLOR_ATTACHMENT0+W;y.length=O.length,U=!0}}else y[0]!==t.BACK&&(y[0]=t.BACK,U=!0);U&&t.drawBuffers(y)}function Lt(Y){return D!==Y?(t.useProgram(Y),D=Y,!0):!1}let se={[R0]:t.FUNC_ADD,[s4]:t.FUNC_SUBTRACT,[r4]:t.FUNC_REVERSE_SUBTRACT};se[d4]=t.MIN,se[o4]=t.MAX;let pe={[c4]:t.ZERO,[l4]:t.ONE,[f4]:t.SRC_COLOR,[np]:t.SRC_ALPHA,[P4]:t.SRC_ALPHA_SATURATE,[D4]:t.DST_COLOR,[p4]:t.DST_ALPHA,[h4]:t.ONE_MINUS_SRC_COLOR,[sp]:t.ONE_MINUS_SRC_ALPHA,[L4]:t.ONE_MINUS_DST_COLOR,[u4]:t.ONE_MINUS_DST_ALPHA,[A4]:t.CONSTANT_COLOR,[b4]:t.ONE_MINUS_CONSTANT_COLOR,[$4]:t.CONSTANT_ALPHA,[H4]:t.ONE_MINUS_CONSTANT_ALPHA};function Q(Y,g,y,U,O,W,De,$e,et,je){if(Y===xs){b===!0&&(Ne(t.BLEND),b=!1);return}if(b===!1&&(Le(t.BLEND),b=!0),Y!==n4){if(Y!==L||je!==m){if((u!==R0||$!==R0)&&(t.blendEquation(t.FUNC_ADD),u=R0,$=R0),je)switch(Y){case or:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case po:t.blendFunc(t.ONE,t.ONE);break;case RP:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case IP:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case or:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case po:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case RP:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case IP:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}P=null,A=null,B=null,M=null,R.set(0,0,0),S=0,L=Y,m=je}return}O=O||g,W=W||y,De=De||U,(g!==u||O!==$)&&(t.blendEquationSeparate(se[g],se[O]),u=g,$=O),(y!==P||U!==A||W!==B||De!==M)&&(t.blendFuncSeparate(pe[y],pe[U],pe[W],pe[De]),P=y,A=U,B=W,M=De),($e.equals(R)===!1||et!==S)&&(t.blendColor($e.r,$e.g,$e.b,et),R.copy($e),S=et),L=Y,m=!1}function Fe(Y,g){Y.side===ai?Ne(t.CULL_FACE):Le(t.CULL_FACE);let y=Y.side===na;g&&(y=!y),de(y),Y.blending===or&&Y.transparent===!1?Q(xs):Q(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),r.setFunc(Y.depthFunc),r.setTest(Y.depthTest),r.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let U=Y.stencilWrite;d.setTest(U),U&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ye(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Le(t.SAMPLE_ALPHA_TO_COVERAGE):Ne(t.SAMPLE_ALPHA_TO_COVERAGE)}function de(Y){H!==Y&&(Y?t.frontFace(t.CW):t.frontFace(t.CCW),H=Y)}function Be(Y){Y!==t4?(Le(t.CULL_FACE),Y!==C&&(Y===TP?t.cullFace(t.BACK):Y===i4?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ne(t.CULL_FACE),C=Y}function oe(Y){Y!==x&&(j&&t.lineWidth(Y),x=Y)}function Ye(Y,g,y){Y?(Le(t.POLYGON_OFFSET_FILL),(J!==g||K!==y)&&(t.polygonOffset(g,y),J=g,K=y)):Ne(t.POLYGON_OFFSET_FILL)}function be(Y){Y?Le(t.SCISSOR_TEST):Ne(t.SCISSOR_TEST)}function F(Y){Y===void 0&&(Y=t.TEXTURE0+N-1),he!==Y&&(t.activeTexture(Y),he=Y)}function T(Y,g,y){y===void 0&&(he===null?y=t.TEXTURE0+N-1:y=he);let U=Ie[y];U===void 0&&(U={type:void 0,texture:void 0},Ie[y]=U),(U.type!==Y||U.texture!==g)&&(he!==y&&(t.activeTexture(y),he=y),t.bindTexture(Y,g||Qe[Y]),U.type=Y,U.texture=g)}function Z(){let Y=Ie[he];Y!==void 0&&Y.type!==void 0&&(t.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ie(){try{t.compressedTexImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function re(){try{t.compressedTexImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function te(){try{t.texSubImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xe(){try{t.texSubImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function He(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Te(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ht(){try{t.texStorage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ce(){try{t.texStorage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{t.texImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ve(){try{t.texImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Oe(Y){Bt.equals(Y)===!1&&(t.scissor(Y.x,Y.y,Y.z,Y.w),Bt.copy(Y))}function Ce(Y){ae.equals(Y)===!1&&(t.viewport(Y.x,Y.y,Y.z,Y.w),ae.copy(Y))}function lt(Y,g){let y=c.get(g);y===void 0&&(y=new WeakMap,c.set(g,y));let U=y.get(Y);U===void 0&&(U=t.getUniformBlockIndex(g,Y.name),y.set(Y,U))}function it(Y,g){let U=c.get(g).get(Y);o.get(g)!==U&&(t.uniformBlockBinding(g,U,Y.__bindingPointIndex),o.set(g,U))}function Mt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),l={},he=null,Ie={},f={},h=new WeakMap,p=[],D=null,b=!1,L=null,u=null,P=null,A=null,$=null,B=null,M=null,R=new xe(0,0,0),S=0,m=!1,H=null,C=null,x=null,J=null,K=null,Bt.set(0,0,t.canvas.width,t.canvas.height),ae.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),d.reset()}return{buffers:{color:s,depth:r,stencil:d},enable:Le,disable:Ne,bindFramebuffer:Ve,drawBuffers:Ze,useProgram:Lt,setBlending:Q,setMaterial:Fe,setFlipSided:de,setCullFace:Be,setLineWidth:oe,setPolygonOffset:Ye,setScissorTest:be,activeTexture:F,bindTexture:T,unbindTexture:Z,compressedTexImage2D:ie,compressedTexImage3D:re,texImage2D:Me,texImage3D:ve,updateUBOMapping:lt,uniformBlockBinding:it,texStorage2D:ht,texStorage3D:ce,texSubImage2D:te,texSubImage3D:Xe,compressedTexSubImage2D:He,compressedTexSubImage3D:Te,scissor:Oe,viewport:Ce,reset:Mt}}function hQ(t,e,i,a,n,s,r){let d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,l=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function D(F,T){return p?new OffscreenCanvas(F,T):zd("canvas")}function b(F,T,Z){let ie=1,re=be(F);if((re.width>Z||re.height>Z)&&(ie=Z/Math.max(re.width,re.height)),ie<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let te=Math.floor(ie*re.width),Xe=Math.floor(ie*re.height);f===void 0&&(f=D(te,Xe));let He=T?D(te,Xe):f;return He.width=te,He.height=Xe,He.getContext("2d").drawImage(F,0,0,te,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+te+"x"+Xe+")."),He}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),F;return F}function L(F){return F.generateMipmaps}function u(F){t.generateMipmap(F)}function P(F){return F.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?t.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(F,T,Z,ie,re=!1){if(F!==null){if(t[F]!==void 0)return t[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let te=T;if(T===t.RED&&(Z===t.FLOAT&&(te=t.R32F),Z===t.HALF_FLOAT&&(te=t.R16F),Z===t.UNSIGNED_BYTE&&(te=t.R8)),T===t.RED_INTEGER&&(Z===t.UNSIGNED_BYTE&&(te=t.R8UI),Z===t.UNSIGNED_SHORT&&(te=t.R16UI),Z===t.UNSIGNED_INT&&(te=t.R32UI),Z===t.BYTE&&(te=t.R8I),Z===t.SHORT&&(te=t.R16I),Z===t.INT&&(te=t.R32I)),T===t.RG&&(Z===t.FLOAT&&(te=t.RG32F),Z===t.HALF_FLOAT&&(te=t.RG16F),Z===t.UNSIGNED_BYTE&&(te=t.RG8)),T===t.RG_INTEGER&&(Z===t.UNSIGNED_BYTE&&(te=t.RG8UI),Z===t.UNSIGNED_SHORT&&(te=t.RG16UI),Z===t.UNSIGNED_INT&&(te=t.RG32UI),Z===t.BYTE&&(te=t.RG8I),Z===t.SHORT&&(te=t.RG16I),Z===t.INT&&(te=t.RG32I)),T===t.RGB_INTEGER&&(Z===t.UNSIGNED_BYTE&&(te=t.RGB8UI),Z===t.UNSIGNED_SHORT&&(te=t.RGB16UI),Z===t.UNSIGNED_INT&&(te=t.RGB32UI),Z===t.BYTE&&(te=t.RGB8I),Z===t.SHORT&&(te=t.RGB16I),Z===t.INT&&(te=t.RGB32I)),T===t.RGBA_INTEGER&&(Z===t.UNSIGNED_BYTE&&(te=t.RGBA8UI),Z===t.UNSIGNED_SHORT&&(te=t.RGBA16UI),Z===t.UNSIGNED_INT&&(te=t.RGBA32UI),Z===t.BYTE&&(te=t.RGBA8I),Z===t.SHORT&&(te=t.RGBA16I),Z===t.INT&&(te=t.RGBA32I)),T===t.RGB&&Z===t.UNSIGNED_INT_5_9_9_9_REV&&(te=t.RGB9_E5),T===t.RGBA){let Xe=re?wc:At.getTransfer(ie);Z===t.FLOAT&&(te=t.RGBA32F),Z===t.HALF_FLOAT&&(te=t.RGBA16F),Z===t.UNSIGNED_BYTE&&(te=Xe===Xt?t.SRGB8_ALPHA8:t.RGBA8),Z===t.UNSIGNED_SHORT_4_4_4_4&&(te=t.RGBA4),Z===t.UNSIGNED_SHORT_5_5_5_1&&(te=t.RGB5_A1)}return(te===t.R16F||te===t.R32F||te===t.RG16F||te===t.RG32F||te===t.RGBA16F||te===t.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function $(F,T){let Z;return F?T===null||T===F0||T===Br?Z=t.DEPTH24_STENCIL8:T===dn?Z=t.DEPTH32F_STENCIL8:T===Do&&(Z=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===F0||T===Br?Z=t.DEPTH_COMPONENT24:T===dn?Z=t.DEPTH_COMPONENT32F:T===Do&&(Z=t.DEPTH_COMPONENT16),Z}function B(F,T){return L(F)===!0||F.isFramebufferTexture&&F.minFilter!==ji&&F.minFilter!==ia?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function M(F){let T=F.target;T.removeEventListener("dispose",M),S(T),T.isVideoTexture&&l.delete(T)}function R(F){let T=F.target;T.removeEventListener("dispose",R),H(T)}function S(F){let T=a.get(F);if(T.__webglInit===void 0)return;let Z=F.source,ie=h.get(Z);if(ie){let re=ie[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&m(F),Object.keys(ie).length===0&&h.delete(Z)}a.remove(F)}function m(F){let T=a.get(F);t.deleteTexture(T.__webglTexture);let Z=F.source,ie=h.get(Z);delete ie[T.__cacheKey],r.memory.textures--}function H(F){let T=a.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),a.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let re=0;re<T.__webglFramebuffer[ie].length;re++)t.deleteFramebuffer(T.__webglFramebuffer[ie][re]);else t.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)t.deleteFramebuffer(T.__webglFramebuffer[ie]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Z=F.textures;for(let ie=0,re=Z.length;ie<re;ie++){let te=a.get(Z[ie]);te.__webglTexture&&(t.deleteTexture(te.__webglTexture),r.memory.textures--),a.remove(Z[ie])}a.remove(F)}let C=0;function x(){C=0}function J(){let F=C;return F>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+n.maxTextures),C+=1,F}function K(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function N(F,T){let Z=a.get(F);if(F.isVideoTexture&&oe(F),F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){let ie=F.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(Z,F,T);return}}i.bindTexture(t.TEXTURE_2D,Z.__webglTexture,t.TEXTURE0+T)}function j(F,T){let Z=a.get(F);if(F.version>0&&Z.__version!==F.version){ae(Z,F,T);return}i.bindTexture(t.TEXTURE_2D_ARRAY,Z.__webglTexture,t.TEXTURE0+T)}function ee(F,T){let Z=a.get(F);if(F.version>0&&Z.__version!==F.version){ae(Z,F,T);return}i.bindTexture(t.TEXTURE_3D,Z.__webglTexture,t.TEXTURE0+T)}function w(F,T){let Z=a.get(F);if(F.version>0&&Z.__version!==F.version){ue(Z,F,T);return}i.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture,t.TEXTURE0+T)}let he={[Yn]:t.REPEAT,[Un]:t.CLAMP_TO_EDGE,[wd]:t.MIRRORED_REPEAT},Ie={[ji]:t.NEAREST,[yp]:t.NEAREST_MIPMAP_NEAREST,[mr]:t.NEAREST_MIPMAP_LINEAR,[ia]:t.LINEAR,[uo]:t.LINEAR_MIPMAP_NEAREST,[Rn]:t.LINEAR_MIPMAP_LINEAR},Se={[x4]:t.NEVER,[v4]:t.ALWAYS,[y4]:t.LESS,[YP]:t.LEQUAL,[U4]:t.EQUAL,[_4]:t.GEQUAL,[N4]:t.GREATER,[Y4]:t.NOTEQUAL};function We(F,T){if(T.type===dn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ia||T.magFilter===uo||T.magFilter===mr||T.magFilter===Rn||T.minFilter===ia||T.minFilter===uo||T.minFilter===mr||T.minFilter===Rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(F,t.TEXTURE_WRAP_S,he[T.wrapS]),t.texParameteri(F,t.TEXTURE_WRAP_T,he[T.wrapT]),(F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY)&&t.texParameteri(F,t.TEXTURE_WRAP_R,he[T.wrapR]),t.texParameteri(F,t.TEXTURE_MAG_FILTER,Ie[T.magFilter]),t.texParameteri(F,t.TEXTURE_MIN_FILTER,Ie[T.minFilter]),T.compareFunction&&(t.texParameteri(F,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(F,t.TEXTURE_COMPARE_FUNC,Se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ji||T.minFilter!==mr&&T.minFilter!==Rn||T.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||a.get(T).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),a.get(T).__currentAnisotropy=T.anisotropy}}}function Bt(F,T){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",M));let ie=T.source,re=h.get(ie);re===void 0&&(re={},h.set(ie,re));let te=K(T);if(te!==F.__cacheKey){re[te]===void 0&&(re[te]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),re[te].usedTimes++;let Xe=re[F.__cacheKey];Xe!==void 0&&(re[F.__cacheKey].usedTimes--,Xe.usedTimes===0&&m(T)),F.__cacheKey=te,F.__webglTexture=re[te].texture}return Z}function ae(F,T,Z){let ie=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=t.TEXTURE_3D);let re=Bt(F,T),te=T.source;i.bindTexture(ie,F.__webglTexture,t.TEXTURE0+Z);let Xe=a.get(te);if(te.version!==Xe.__version||re===!0){i.activeTexture(t.TEXTURE0+Z);let He=At.getPrimaries(At.workingColorSpace),Te=T.colorSpace===In?null:At.getPrimaries(T.colorSpace),ht=T.colorSpace===In||He===Te?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let ce=b(T.image,!1,n.maxTextureSize);ce=Ye(T,ce);let Me=s.convert(T.format,T.colorSpace),ve=s.convert(T.type),Oe=A(T.internalFormat,Me,ve,T.colorSpace,T.isVideoTexture);We(ie,T);let Ce,lt=T.mipmaps,it=T.isVideoTexture!==!0,Mt=Xe.__version===void 0||re===!0,Y=te.dataReady,g=B(T,ce);if(T.isDepthTexture)Oe=$(T.format===lr,T.type),Mt&&(it?i.texStorage2D(t.TEXTURE_2D,1,Oe,ce.width,ce.height):i.texImage2D(t.TEXTURE_2D,0,Oe,ce.width,ce.height,0,Me,ve,null));else if(T.isDataTexture)if(lt.length>0){it&&Mt&&i.texStorage2D(t.TEXTURE_2D,g,Oe,lt[0].width,lt[0].height);for(let y=0,U=lt.length;y<U;y++)Ce=lt[y],it?Y&&i.texSubImage2D(t.TEXTURE_2D,y,0,0,Ce.width,Ce.height,Me,ve,Ce.data):i.texImage2D(t.TEXTURE_2D,y,Oe,Ce.width,Ce.height,0,Me,ve,Ce.data);T.generateMipmaps=!1}else it?(Mt&&i.texStorage2D(t.TEXTURE_2D,g,Oe,ce.width,ce.height),Y&&i.texSubImage2D(t.TEXTURE_2D,0,0,0,ce.width,ce.height,Me,ve,ce.data)):i.texImage2D(t.TEXTURE_2D,0,Oe,ce.width,ce.height,0,Me,ve,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&Mt&&i.texStorage3D(t.TEXTURE_2D_ARRAY,g,Oe,lt[0].width,lt[0].height,ce.depth);for(let y=0,U=lt.length;y<U;y++)if(Ce=lt[y],T.format!==Ua)if(Me!==null)if(it){if(Y)if(T.layerUpdates.size>0){let O=GP(Ce.width,Ce.height,T.format,T.type);for(let W of T.layerUpdates){let De=Ce.data.subarray(W*O/Ce.data.BYTES_PER_ELEMENT,(W+1)*O/Ce.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,y,0,0,W,Ce.width,Ce.height,1,Me,De)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,y,0,0,0,Ce.width,Ce.height,ce.depth,Me,Ce.data)}else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY,y,Oe,Ce.width,Ce.height,ce.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?Y&&i.texSubImage3D(t.TEXTURE_2D_ARRAY,y,0,0,0,Ce.width,Ce.height,ce.depth,Me,ve,Ce.data):i.texImage3D(t.TEXTURE_2D_ARRAY,y,Oe,Ce.width,Ce.height,ce.depth,0,Me,ve,Ce.data)}else{it&&Mt&&i.texStorage2D(t.TEXTURE_2D,g,Oe,lt[0].width,lt[0].height);for(let y=0,U=lt.length;y<U;y++)Ce=lt[y],T.format!==Ua?Me!==null?it?Y&&i.compressedTexSubImage2D(t.TEXTURE_2D,y,0,0,Ce.width,Ce.height,Me,Ce.data):i.compressedTexImage2D(t.TEXTURE_2D,y,Oe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?Y&&i.texSubImage2D(t.TEXTURE_2D,y,0,0,Ce.width,Ce.height,Me,ve,Ce.data):i.texImage2D(t.TEXTURE_2D,y,Oe,Ce.width,Ce.height,0,Me,ve,Ce.data)}else if(T.isDataArrayTexture)if(it){if(Mt&&i.texStorage3D(t.TEXTURE_2D_ARRAY,g,Oe,ce.width,ce.height,ce.depth),Y)if(T.layerUpdates.size>0){let y=GP(ce.width,ce.height,T.format,T.type);for(let U of T.layerUpdates){let O=ce.data.subarray(U*y/ce.data.BYTES_PER_ELEMENT,(U+1)*y/ce.data.BYTES_PER_ELEMENT);i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,U,ce.width,ce.height,1,Me,ve,O)}T.clearLayerUpdates()}else i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Me,ve,ce.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,0,Oe,ce.width,ce.height,ce.depth,0,Me,ve,ce.data);else if(T.isData3DTexture)it?(Mt&&i.texStorage3D(t.TEXTURE_3D,g,Oe,ce.width,ce.height,ce.depth),Y&&i.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Me,ve,ce.data)):i.texImage3D(t.TEXTURE_3D,0,Oe,ce.width,ce.height,ce.depth,0,Me,ve,ce.data);else if(T.isFramebufferTexture){if(Mt)if(it)i.texStorage2D(t.TEXTURE_2D,g,Oe,ce.width,ce.height);else{let y=ce.width,U=ce.height;for(let O=0;O<g;O++)i.texImage2D(t.TEXTURE_2D,O,Oe,y,U,0,Me,ve,null),y>>=1,U>>=1}}else if(lt.length>0){if(it&&Mt){let y=be(lt[0]);i.texStorage2D(t.TEXTURE_2D,g,Oe,y.width,y.height)}for(let y=0,U=lt.length;y<U;y++)Ce=lt[y],it?Y&&i.texSubImage2D(t.TEXTURE_2D,y,0,0,Me,ve,Ce):i.texImage2D(t.TEXTURE_2D,y,Oe,Me,ve,Ce);T.generateMipmaps=!1}else if(it){if(Mt){let y=be(ce);i.texStorage2D(t.TEXTURE_2D,g,Oe,y.width,y.height)}Y&&i.texSubImage2D(t.TEXTURE_2D,0,0,0,Me,ve,ce)}else i.texImage2D(t.TEXTURE_2D,0,Oe,Me,ve,ce);L(T)&&u(ie),Xe.__version=te.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function ue(F,T,Z){if(T.image.length!==6)return;let ie=Bt(F,T),re=T.source;i.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+Z);let te=a.get(re);if(re.version!==te.__version||ie===!0){i.activeTexture(t.TEXTURE0+Z);let Xe=At.getPrimaries(At.workingColorSpace),He=T.colorSpace===In?null:At.getPrimaries(T.colorSpace),Te=T.colorSpace===In||Xe===He?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,Me=[];for(let U=0;U<6;U++)!ht&&!ce?Me[U]=b(T.image[U],!0,n.maxCubemapSize):Me[U]=ce?T.image[U].image:T.image[U],Me[U]=Ye(T,Me[U]);let ve=Me[0],Oe=s.convert(T.format,T.colorSpace),Ce=s.convert(T.type),lt=A(T.internalFormat,Oe,Ce,T.colorSpace),it=T.isVideoTexture!==!0,Mt=te.__version===void 0||ie===!0,Y=re.dataReady,g=B(T,ve);We(t.TEXTURE_CUBE_MAP,T);let y;if(ht){it&&Mt&&i.texStorage2D(t.TEXTURE_CUBE_MAP,g,lt,ve.width,ve.height);for(let U=0;U<6;U++){y=Me[U].mipmaps;for(let O=0;O<y.length;O++){let W=y[O];T.format!==Ua?Oe!==null?it?Y&&i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,O,0,0,W.width,W.height,Oe,W.data):i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,O,lt,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?Y&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,O,0,0,W.width,W.height,Oe,Ce,W.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,O,lt,W.width,W.height,0,Oe,Ce,W.data)}}}else{if(y=T.mipmaps,it&&Mt){y.length>0&&g++;let U=be(Me[0]);i.texStorage2D(t.TEXTURE_CUBE_MAP,g,lt,U.width,U.height)}for(let U=0;U<6;U++)if(ce){it?Y&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Me[U].width,Me[U].height,Oe,Ce,Me[U].data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,lt,Me[U].width,Me[U].height,0,Oe,Ce,Me[U].data);for(let O=0;O<y.length;O++){let De=y[O].image[U].image;it?Y&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,O+1,0,0,De.width,De.height,Oe,Ce,De.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,O+1,lt,De.width,De.height,0,Oe,Ce,De.data)}}else{it?Y&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Oe,Ce,Me[U]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,lt,Oe,Ce,Me[U]);for(let O=0;O<y.length;O++){let W=y[O];it?Y&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,O+1,0,0,Oe,Ce,W.image[U]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,O+1,lt,Oe,Ce,W.image[U])}}}L(T)&&u(t.TEXTURE_CUBE_MAP),te.__version=re.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Qe(F,T,Z,ie,re,te){let Xe=s.convert(Z.format,Z.colorSpace),He=s.convert(Z.type),Te=A(Z.internalFormat,Xe,He,Z.colorSpace),ht=a.get(T),ce=a.get(Z);if(ce.__renderTarget=T,!ht.__hasExternalTextures){let Me=Math.max(1,T.width>>te),ve=Math.max(1,T.height>>te);re===t.TEXTURE_3D||re===t.TEXTURE_2D_ARRAY?i.texImage3D(re,te,Te,Me,ve,T.depth,0,Xe,He,null):i.texImage2D(re,te,Te,Me,ve,0,Xe,He,null)}i.bindFramebuffer(t.FRAMEBUFFER,F),Be(T)?d.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ie,re,ce.__webglTexture,0,de(T)):(re===t.TEXTURE_2D||re>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ie,re,ce.__webglTexture,te),i.bindFramebuffer(t.FRAMEBUFFER,null)}function Le(F,T,Z){if(t.bindRenderbuffer(t.RENDERBUFFER,F),T.depthBuffer){let ie=T.depthTexture,re=ie&&ie.isDepthTexture?ie.type:null,te=$(T.stencilBuffer,re),Xe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,He=de(T);Be(T)?d.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,He,te,T.width,T.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,He,te,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,te,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Xe,t.RENDERBUFFER,F)}else{let ie=T.textures;for(let re=0;re<ie.length;re++){let te=ie[re],Xe=s.convert(te.format,te.colorSpace),He=s.convert(te.type),Te=A(te.internalFormat,Xe,He,te.colorSpace),ht=de(T);Z&&Be(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ht,Te,T.width,T.height):Be(T)?d.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ht,Te,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Te,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ne(F,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(t.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=a.get(T.depthTexture);ie.__renderTarget=T,(!ie.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let re=ie.__webglTexture,te=de(T);if(T.depthTexture.format===dr)Be(T)?d.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0);else if(T.depthTexture.format===lr)Be(T)?d.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Ve(F){let T=a.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let ie=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",re)};ie.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=ie}if(F.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Ne(T.__webglFramebuffer,F)}else if(Z){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(i.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=t.createRenderbuffer(),Le(T.__webglDepthbuffer[ie],F,!1);else{let re=F.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer[ie];t.bindRenderbuffer(t.RENDERBUFFER,te),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,te)}}else if(i.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Le(T.__webglDepthbuffer,F,!1);else{let ie=F.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,re),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,re)}i.bindFramebuffer(t.FRAMEBUFFER,null)}function Ze(F,T,Z){let ie=a.get(F);T!==void 0&&Qe(ie.__webglFramebuffer,F,F.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Z!==void 0&&Ve(F)}function Lt(F){let T=F.texture,Z=a.get(F),ie=a.get(T);F.addEventListener("dispose",R);let re=F.textures,te=F.isWebGLCubeRenderTarget===!0,Xe=re.length>1;if(Xe||(ie.__webglTexture===void 0&&(ie.__webglTexture=t.createTexture()),ie.__version=T.version,r.memory.textures++),te){Z.__webglFramebuffer=[];for(let He=0;He<6;He++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[He]=[];for(let Te=0;Te<T.mipmaps.length;Te++)Z.__webglFramebuffer[He][Te]=t.createFramebuffer()}else Z.__webglFramebuffer[He]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let He=0;He<T.mipmaps.length;He++)Z.__webglFramebuffer[He]=t.createFramebuffer()}else Z.__webglFramebuffer=t.createFramebuffer();if(Xe)for(let He=0,Te=re.length;He<Te;He++){let ht=a.get(re[He]);ht.__webglTexture===void 0&&(ht.__webglTexture=t.createTexture(),r.memory.textures++)}if(F.samples>0&&Be(F)===!1){Z.__webglMultisampledFramebuffer=t.createFramebuffer(),Z.__webglColorRenderbuffer=[],i.bindFramebuffer(t.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let He=0;He<re.length;He++){let Te=re[He];Z.__webglColorRenderbuffer[He]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Z.__webglColorRenderbuffer[He]);let ht=s.convert(Te.format,Te.colorSpace),ce=s.convert(Te.type),Me=A(Te.internalFormat,ht,ce,Te.colorSpace,F.isXRRenderTarget===!0),ve=de(F);t.renderbufferStorageMultisample(t.RENDERBUFFER,ve,Me,F.width,F.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+He,t.RENDERBUFFER,Z.__webglColorRenderbuffer[He])}t.bindRenderbuffer(t.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=t.createRenderbuffer(),Le(Z.__webglDepthRenderbuffer,F,!0)),i.bindFramebuffer(t.FRAMEBUFFER,null)}}if(te){i.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture),We(t.TEXTURE_CUBE_MAP,T);for(let He=0;He<6;He++)if(T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)Qe(Z.__webglFramebuffer[He][Te],F,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+He,Te);else Qe(Z.__webglFramebuffer[He],F,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+He,0);L(T)&&u(t.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xe){for(let He=0,Te=re.length;He<Te;He++){let ht=re[He],ce=a.get(ht);i.bindTexture(t.TEXTURE_2D,ce.__webglTexture),We(t.TEXTURE_2D,ht),Qe(Z.__webglFramebuffer,F,ht,t.COLOR_ATTACHMENT0+He,t.TEXTURE_2D,0),L(ht)&&u(t.TEXTURE_2D)}i.unbindTexture()}else{let He=t.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(He=F.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(He,ie.__webglTexture),We(He,T),T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)Qe(Z.__webglFramebuffer[Te],F,T,t.COLOR_ATTACHMENT0,He,Te);else Qe(Z.__webglFramebuffer,F,T,t.COLOR_ATTACHMENT0,He,0);L(T)&&u(He),i.unbindTexture()}F.depthBuffer&&Ve(F)}function se(F){let T=F.textures;for(let Z=0,ie=T.length;Z<ie;Z++){let re=T[Z];if(L(re)){let te=P(F),Xe=a.get(re).__webglTexture;i.bindTexture(te,Xe),u(te),i.unbindTexture()}}}let pe=[],Q=[];function Fe(F){if(F.samples>0){if(Be(F)===!1){let T=F.textures,Z=F.width,ie=F.height,re=t.COLOR_BUFFER_BIT,te=F.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Xe=a.get(F),He=T.length>1;if(He)for(let Te=0;Te<T.length;Te++)i.bindFramebuffer(t.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,null),i.bindFramebuffer(t.FRAMEBUFFER,Xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,null,0);i.bindFramebuffer(t.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(re|=t.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(re|=t.STENCIL_BUFFER_BIT)),He){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Xe.__webglColorRenderbuffer[Te]);let ht=a.get(T[Te]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ht,0)}t.blitFramebuffer(0,0,Z,ie,0,0,Z,ie,re,t.NEAREST),o===!0&&(pe.length=0,Q.length=0,pe.push(t.COLOR_ATTACHMENT0+Te),F.depthBuffer&&F.resolveDepthBuffer===!1&&(pe.push(te),Q.push(te),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Q)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,pe))}if(i.bindFramebuffer(t.READ_FRAMEBUFFER,null),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),He)for(let Te=0;Te<T.length;Te++){i.bindFramebuffer(t.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,Xe.__webglColorRenderbuffer[Te]);let ht=a.get(T[Te]).__webglTexture;i.bindFramebuffer(t.FRAMEBUFFER,Xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,ht,0)}i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&o){let T=F.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function de(F){return Math.min(n.maxSamples,F.samples)}function Be(F){let T=a.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function oe(F){let T=r.render.frame;l.get(F)!==T&&(l.set(F,T),F.update())}function Ye(F,T){let Z=F.colorSpace,ie=F.format,re=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==qi&&Z!==In&&(At.getTransfer(Z)===Xt?(ie!==Ua||re!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function be(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=x,this.setTexture2D=N,this.setTexture2DArray=j,this.setTexture3D=ee,this.setTextureCube=w,this.rebindTextures=Ze,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=Be}function pQ(t,e){function i(a,n=In){let s,r=At.getTransfer(n);if(a===On)return t.UNSIGNED_BYTE;if(a===Np)return t.UNSIGNED_SHORT_4_4_4_4;if(a===Yp)return t.UNSIGNED_SHORT_5_5_5_1;if(a===FP)return t.UNSIGNED_INT_5_9_9_9_REV;if(a===EP)return t.BYTE;if(a===SP)return t.SHORT;if(a===Do)return t.UNSIGNED_SHORT;if(a===Up)return t.INT;if(a===F0)return t.UNSIGNED_INT;if(a===dn)return t.FLOAT;if(a===Lo)return t.HALF_FLOAT;if(a===gP)return t.ALPHA;if(a===QP)return t.RGB;if(a===Ua)return t.RGBA;if(a===XP)return t.LUMINANCE;if(a===JP)return t.LUMINANCE_ALPHA;if(a===dr)return t.DEPTH_COMPONENT;if(a===lr)return t.DEPTH_STENCIL;if(a===_p)return t.RED;if(a===vp)return t.RED_INTEGER;if(a===xP)return t.RG;if(a===jp)return t.RG_INTEGER;if(a===qp)return t.RGBA_INTEGER;if(a===xl||a===yl||a===Ul||a===Nl)if(r===Xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(a===xl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(a===xl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===yl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Ul)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Nl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Kp||a===Vp||a===Zp||a===Gp)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(a===Kp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Vp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Zp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Gp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Op||a===kp||a===wp)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(a===Op||a===kp)return r===Xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(a===wp)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===zp||a===Wp||a===eu||a===tu||a===iu||a===au||a===nu||a===su||a===ru||a===du||a===ou||a===cu||a===lu||a===fu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(a===zp)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Wp)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===eu)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===tu)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===iu)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===au)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===nu)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===su)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===ru)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===du)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===ou)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===cu)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===lu)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===fu)return r===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Yl||a===hu||a===pu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(a===Yl)return r===Xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===hu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===pu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===yP||a===uu||a===Du||a===Lu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(a===Yl)return s.COMPRESSED_RED_RGTC1_EXT;if(a===uu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Du)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Lu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Br?t.UNSIGNED_INT_24_8:t[a]!==void 0?t[a]:null}return{convert:i}}var uQ={type:"move"},jl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let i=this._hand;if(i)for(let a of e.hand.values())this._getHandJoint(i,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,a){let n=null,s=null,r=null,d=this._targetRay,o=this._grip,c=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let b of e.hand.values()){let L=i.getJointPose(b,a),u=this._getHandJoint(c,b);L!==null&&(u.matrix.fromArray(L.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=L.radius),u.visible=L!==null}let l=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=l.position.distanceTo(f.position),p=.02,D=.005;c.inputState.pinching&&h>p+D?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-D&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(s=i.getPose(e.gripSpace,a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1));d!==null&&(n=i.getPose(e.targetRaySpace,a),n===null&&s!==null&&(n=s),n!==null&&(d.matrix.fromArray(n.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,n.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(n.linearVelocity)):d.hasLinearVelocity=!1,n.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(n.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(uQ)))}return d!==null&&(d.visible=n!==null),o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){let a=new Ut;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[i.jointName]=a,e.add(a)}return e.joints[i.jointName]}},DQ=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LQ=`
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

}`,dA=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,a){if(this.texture===null){let n=new Mi,s=e.properties.get(n);s.__webglTexture=i.texture,(i.depthNear!=a.depthNear||i.depthFar!=a.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let i=e.cameras[0].viewport,a=new Ja({vertexShader:DQ,fragmentShader:LQ,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ye(new rn(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oA=class extends Es{constructor(e,i){super();let a=this,n=null,s=1,r=null,d="local-floor",o=1,c=null,l=null,f=null,h=null,p=null,D=null,b=new dA,L=i.getContextAttributes(),u=null,P=null,A=[],$=[],B=new le,M=null,R=new mi;R.viewport=new $t;let S=new mi;S.viewport=new $t;let m=[R,S],H=new Mp,C=null,x=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ue=A[ae];return ue===void 0&&(ue=new jl,A[ae]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ae){let ue=A[ae];return ue===void 0&&(ue=new jl,A[ae]=ue),ue.getGripSpace()},this.getHand=function(ae){let ue=A[ae];return ue===void 0&&(ue=new jl,A[ae]=ue),ue.getHandSpace()};function J(ae){let ue=$.indexOf(ae.inputSource);if(ue===-1)return;let Qe=A[ue];Qe!==void 0&&(Qe.update(ae.inputSource,ae.frame,c||r),Qe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function K(){n.removeEventListener("select",J),n.removeEventListener("selectstart",J),n.removeEventListener("selectend",J),n.removeEventListener("squeeze",J),n.removeEventListener("squeezestart",J),n.removeEventListener("squeezeend",J),n.removeEventListener("end",K),n.removeEventListener("inputsourceschange",N);for(let ae=0;ae<A.length;ae++){let ue=$[ae];ue!==null&&($[ae]=null,A[ae].disconnect(ue))}C=null,x=null,b.reset(),e.setRenderTarget(u),p=null,h=null,f=null,n=null,P=null,Bt.stop(),a.isPresenting=!1,e.setPixelRatio(M),e.setSize(B.width,B.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){s=ae,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){d=ae,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return D},this.getSession=function(){return n},this.setSession=async function(ae){if(n=ae,n!==null){if(u=e.getRenderTarget(),n.addEventListener("select",J),n.addEventListener("selectstart",J),n.addEventListener("selectend",J),n.addEventListener("squeeze",J),n.addEventListener("squeezestart",J),n.addEventListener("squeezeend",J),n.addEventListener("end",K),n.addEventListener("inputsourceschange",N),L.xrCompatible!==!0&&await i.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(B),n.renderState.layers===void 0){let ue={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,i,ue),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),P=new _n(p.framebufferWidth,p.framebufferHeight,{format:Ua,type:On,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil})}else{let ue=null,Qe=null,Le=null;L.depth&&(Le=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ue=L.stencil?lr:dr,Qe=L.stencil?Br:F0);let Ne={colorFormat:i.RGBA8,depthFormat:Le,scaleFactor:s};f=new XRWebGLBinding(n,i),h=f.createProjectionLayer(Ne),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),P=new _n(h.textureWidth,h.textureHeight,{format:Ua,type:On,depthTexture:new ul(h.textureWidth,h.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await n.requestReferenceSpace(d),Bt.setContext(n),Bt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function N(ae){for(let ue=0;ue<ae.removed.length;ue++){let Qe=ae.removed[ue],Le=$.indexOf(Qe);Le>=0&&($[Le]=null,A[Le].disconnect(Qe))}for(let ue=0;ue<ae.added.length;ue++){let Qe=ae.added[ue],Le=$.indexOf(Qe);if(Le===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=$.length){$.push(Qe),Le=Ve;break}else if($[Ve]===null){$[Ve]=Qe,Le=Ve;break}if(Le===-1)break}let Ne=A[Le];Ne&&Ne.connect(Qe)}}let j=new X,ee=new X;function w(ae,ue,Qe){j.setFromMatrixPosition(ue.matrixWorld),ee.setFromMatrixPosition(Qe.matrixWorld);let Le=j.distanceTo(ee),Ne=ue.projectionMatrix.elements,Ve=Qe.projectionMatrix.elements,Ze=Ne[14]/(Ne[10]-1),Lt=Ne[14]/(Ne[10]+1),se=(Ne[9]+1)/Ne[5],pe=(Ne[9]-1)/Ne[5],Q=(Ne[8]-1)/Ne[0],Fe=(Ve[8]+1)/Ve[0],de=Ze*Q,Be=Ze*Fe,oe=Le/(-Q+Fe),Ye=oe*-Q;if(ue.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(Ye),ae.translateZ(oe),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),Ne[10]===-1)ae.projectionMatrix.copy(ue.projectionMatrix),ae.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let be=Ze+oe,F=Lt+oe,T=de-Ye,Z=Be+(Le-Ye),ie=se*Lt/F*be,re=pe*Lt/F*be;ae.projectionMatrix.makePerspective(T,Z,ie,re,be,F),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function he(ae,ue){ue===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ue.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(n===null)return;let ue=ae.near,Qe=ae.far;b.texture!==null&&(b.depthNear>0&&(ue=b.depthNear),b.depthFar>0&&(Qe=b.depthFar)),H.near=S.near=R.near=ue,H.far=S.far=R.far=Qe,(C!==H.near||x!==H.far)&&(n.updateRenderState({depthNear:H.near,depthFar:H.far}),C=H.near,x=H.far),R.layers.mask=ae.layers.mask|2,S.layers.mask=ae.layers.mask|4,H.layers.mask=R.layers.mask|S.layers.mask;let Le=ae.parent,Ne=H.cameras;he(H,Le);for(let Ve=0;Ve<Ne.length;Ve++)he(Ne[Ve],Le);Ne.length===2?w(H,R,S):H.projectionMatrix.copy(R.projectionMatrix),Ie(ae,H,Le)};function Ie(ae,ue,Qe){Qe===null?ae.matrix.copy(ue.matrixWorld):(ae.matrix.copy(Qe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(ue.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(ue.projectionMatrix),ae.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=pr*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&p===null))return o},this.setFoveation=function(ae){o=ae,h!==null&&(h.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(H)};let Se=null;function We(ae,ue){if(l=ue.getViewerPose(c||r),D=ue,l!==null){let Qe=l.views;p!==null&&(e.setRenderTargetFramebuffer(P,p.framebuffer),e.setRenderTarget(P));let Le=!1;Qe.length!==H.cameras.length&&(H.cameras.length=0,Le=!0);for(let Ve=0;Ve<Qe.length;Ve++){let Ze=Qe[Ve],Lt=null;if(p!==null)Lt=p.getViewport(Ze);else{let pe=f.getViewSubImage(h,Ze);Lt=pe.viewport,Ve===0&&(e.setRenderTargetTextures(P,pe.colorTexture,h.ignoreDepthValues?void 0:pe.depthStencilTexture),e.setRenderTarget(P))}let se=m[Ve];se===void 0&&(se=new mi,se.layers.enable(Ve),se.viewport=new $t,m[Ve]=se),se.matrix.fromArray(Ze.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Ze.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Ve===0&&(H.matrix.copy(se.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Le===!0&&H.cameras.push(se)}let Ne=n.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let Ve=f.getDepthInformation(Qe[0]);Ve&&Ve.isValid&&Ve.texture&&b.init(e,Ve,n.renderState)}}for(let Qe=0;Qe<A.length;Qe++){let Le=$[Qe],Ne=A[Qe];Le!==null&&Ne!==void 0&&Ne.update(Le,ue,c||r)}Se&&Se(ae,ue),ue.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ue}),D=null}let Bt=new BT;Bt.setAnimationLoop(We),this.setAnimationLoop=function(ae){Se=ae},this.dispose=function(){}}},Cr=new aa,PQ=new ke;function AQ(t,e){function i(L,u){L.matrixAutoUpdate===!0&&L.updateMatrix(),u.value.copy(L.matrix)}function a(L,u){u.color.getRGB(L.fogColor.value,qP(t)),u.isFog?(L.fogNear.value=u.near,L.fogFar.value=u.far):u.isFogExp2&&(L.fogDensity.value=u.density)}function n(L,u,P,A,$){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(L,u):u.isMeshToonMaterial?(s(L,u),f(L,u)):u.isMeshPhongMaterial?(s(L,u),l(L,u)):u.isMeshStandardMaterial?(s(L,u),h(L,u),u.isMeshPhysicalMaterial&&p(L,u,$)):u.isMeshMatcapMaterial?(s(L,u),D(L,u)):u.isMeshDepthMaterial?s(L,u):u.isMeshDistanceMaterial?(s(L,u),b(L,u)):u.isMeshNormalMaterial?s(L,u):u.isLineBasicMaterial?(r(L,u),u.isLineDashedMaterial&&d(L,u)):u.isPointsMaterial?o(L,u,P,A):u.isSpriteMaterial?c(L,u):u.isShadowMaterial?(L.color.value.copy(u.color),L.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(L,u){L.opacity.value=u.opacity,u.color&&L.diffuse.value.copy(u.color),u.emissive&&L.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(L.map.value=u.map,i(u.map,L.mapTransform)),u.alphaMap&&(L.alphaMap.value=u.alphaMap,i(u.alphaMap,L.alphaMapTransform)),u.bumpMap&&(L.bumpMap.value=u.bumpMap,i(u.bumpMap,L.bumpMapTransform),L.bumpScale.value=u.bumpScale,u.side===na&&(L.bumpScale.value*=-1)),u.normalMap&&(L.normalMap.value=u.normalMap,i(u.normalMap,L.normalMapTransform),L.normalScale.value.copy(u.normalScale),u.side===na&&L.normalScale.value.negate()),u.displacementMap&&(L.displacementMap.value=u.displacementMap,i(u.displacementMap,L.displacementMapTransform),L.displacementScale.value=u.displacementScale,L.displacementBias.value=u.displacementBias),u.emissiveMap&&(L.emissiveMap.value=u.emissiveMap,i(u.emissiveMap,L.emissiveMapTransform)),u.specularMap&&(L.specularMap.value=u.specularMap,i(u.specularMap,L.specularMapTransform)),u.alphaTest>0&&(L.alphaTest.value=u.alphaTest);let P=e.get(u),A=P.envMap,$=P.envMapRotation;A&&(L.envMap.value=A,Cr.copy($),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),L.envMapRotation.value.setFromMatrix4(PQ.makeRotationFromEuler(Cr)),L.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,L.reflectivity.value=u.reflectivity,L.ior.value=u.ior,L.refractionRatio.value=u.refractionRatio),u.lightMap&&(L.lightMap.value=u.lightMap,L.lightMapIntensity.value=u.lightMapIntensity,i(u.lightMap,L.lightMapTransform)),u.aoMap&&(L.aoMap.value=u.aoMap,L.aoMapIntensity.value=u.aoMapIntensity,i(u.aoMap,L.aoMapTransform))}function r(L,u){L.diffuse.value.copy(u.color),L.opacity.value=u.opacity,u.map&&(L.map.value=u.map,i(u.map,L.mapTransform))}function d(L,u){L.dashSize.value=u.dashSize,L.totalSize.value=u.dashSize+u.gapSize,L.scale.value=u.scale}function o(L,u,P,A){L.diffuse.value.copy(u.color),L.opacity.value=u.opacity,L.size.value=u.size*P,L.scale.value=A*.5,u.map&&(L.map.value=u.map,i(u.map,L.uvTransform)),u.alphaMap&&(L.alphaMap.value=u.alphaMap,i(u.alphaMap,L.alphaMapTransform)),u.alphaTest>0&&(L.alphaTest.value=u.alphaTest)}function c(L,u){L.diffuse.value.copy(u.color),L.opacity.value=u.opacity,L.rotation.value=u.rotation,u.map&&(L.map.value=u.map,i(u.map,L.mapTransform)),u.alphaMap&&(L.alphaMap.value=u.alphaMap,i(u.alphaMap,L.alphaMapTransform)),u.alphaTest>0&&(L.alphaTest.value=u.alphaTest)}function l(L,u){L.specular.value.copy(u.specular),L.shininess.value=Math.max(u.shininess,1e-4)}function f(L,u){u.gradientMap&&(L.gradientMap.value=u.gradientMap)}function h(L,u){L.metalness.value=u.metalness,u.metalnessMap&&(L.metalnessMap.value=u.metalnessMap,i(u.metalnessMap,L.metalnessMapTransform)),L.roughness.value=u.roughness,u.roughnessMap&&(L.roughnessMap.value=u.roughnessMap,i(u.roughnessMap,L.roughnessMapTransform)),u.envMap&&(L.envMapIntensity.value=u.envMapIntensity)}function p(L,u,P){L.ior.value=u.ior,u.sheen>0&&(L.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),L.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(L.sheenColorMap.value=u.sheenColorMap,i(u.sheenColorMap,L.sheenColorMapTransform)),u.sheenRoughnessMap&&(L.sheenRoughnessMap.value=u.sheenRoughnessMap,i(u.sheenRoughnessMap,L.sheenRoughnessMapTransform))),u.clearcoat>0&&(L.clearcoat.value=u.clearcoat,L.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(L.clearcoatMap.value=u.clearcoatMap,i(u.clearcoatMap,L.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(L.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,i(u.clearcoatRoughnessMap,L.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(L.clearcoatNormalMap.value=u.clearcoatNormalMap,i(u.clearcoatNormalMap,L.clearcoatNormalMapTransform),L.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===na&&L.clearcoatNormalScale.value.negate())),u.dispersion>0&&(L.dispersion.value=u.dispersion),u.iridescence>0&&(L.iridescence.value=u.iridescence,L.iridescenceIOR.value=u.iridescenceIOR,L.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],L.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(L.iridescenceMap.value=u.iridescenceMap,i(u.iridescenceMap,L.iridescenceMapTransform)),u.iridescenceThicknessMap&&(L.iridescenceThicknessMap.value=u.iridescenceThicknessMap,i(u.iridescenceThicknessMap,L.iridescenceThicknessMapTransform))),u.transmission>0&&(L.transmission.value=u.transmission,L.transmissionSamplerMap.value=P.texture,L.transmissionSamplerSize.value.set(P.width,P.height),u.transmissionMap&&(L.transmissionMap.value=u.transmissionMap,i(u.transmissionMap,L.transmissionMapTransform)),L.thickness.value=u.thickness,u.thicknessMap&&(L.thicknessMap.value=u.thicknessMap,i(u.thicknessMap,L.thicknessMapTransform)),L.attenuationDistance.value=u.attenuationDistance,L.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(L.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(L.anisotropyMap.value=u.anisotropyMap,i(u.anisotropyMap,L.anisotropyMapTransform))),L.specularIntensity.value=u.specularIntensity,L.specularColor.value.copy(u.specularColor),u.specularColorMap&&(L.specularColorMap.value=u.specularColorMap,i(u.specularColorMap,L.specularColorMapTransform)),u.specularIntensityMap&&(L.specularIntensityMap.value=u.specularIntensityMap,i(u.specularIntensityMap,L.specularIntensityMapTransform))}function D(L,u){u.matcap&&(L.matcap.value=u.matcap)}function b(L,u){let P=e.get(u).light;L.referencePosition.value.setFromMatrixPosition(P.matrixWorld),L.nearDistance.value=P.shadow.camera.near,L.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:n}}function bQ(t,e,i,a){let n={},s={},r=[],d=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function o(P,A){let $=A.program;a.uniformBlockBinding(P,$)}function c(P,A){let $=n[P.id];$===void 0&&(D(P),$=l(P),n[P.id]=$,P.addEventListener("dispose",L));let B=A.program;a.updateUBOMapping(P,B);let M=e.render.frame;s[P.id]!==M&&(h(P),s[P.id]=M)}function l(P){let A=f();P.__bindingPointIndex=A;let $=t.createBuffer(),B=P.__size,M=P.usage;return t.bindBuffer(t.UNIFORM_BUFFER,$),t.bufferData(t.UNIFORM_BUFFER,B,M),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,A,$),$}function f(){for(let P=0;P<d;P++)if(r.indexOf(P)===-1)return r.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(P){let A=n[P.id],$=P.uniforms,B=P.__cache;t.bindBuffer(t.UNIFORM_BUFFER,A);for(let M=0,R=$.length;M<R;M++){let S=Array.isArray($[M])?$[M]:[$[M]];for(let m=0,H=S.length;m<H;m++){let C=S[m];if(p(C,M,m,B)===!0){let x=C.__offset,J=Array.isArray(C.value)?C.value:[C.value],K=0;for(let N=0;N<J.length;N++){let j=J[N],ee=b(j);typeof j=="number"||typeof j=="boolean"?(C.__data[0]=j,t.bufferSubData(t.UNIFORM_BUFFER,x+K,C.__data)):j.isMatrix3?(C.__data[0]=j.elements[0],C.__data[1]=j.elements[1],C.__data[2]=j.elements[2],C.__data[3]=0,C.__data[4]=j.elements[3],C.__data[5]=j.elements[4],C.__data[6]=j.elements[5],C.__data[7]=0,C.__data[8]=j.elements[6],C.__data[9]=j.elements[7],C.__data[10]=j.elements[8],C.__data[11]=0):(j.toArray(C.__data,K),K+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,x,C.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(P,A,$,B){let M=P.value,R=A+"_"+$;if(B[R]===void 0)return typeof M=="number"||typeof M=="boolean"?B[R]=M:B[R]=M.clone(),!0;{let S=B[R];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return B[R]=M,!0}else if(S.equals(M)===!1)return S.copy(M),!0}return!1}function D(P){let A=P.uniforms,$=0,B=16;for(let R=0,S=A.length;R<S;R++){let m=Array.isArray(A[R])?A[R]:[A[R]];for(let H=0,C=m.length;H<C;H++){let x=m[H],J=Array.isArray(x.value)?x.value:[x.value];for(let K=0,N=J.length;K<N;K++){let j=J[K],ee=b(j),w=$%B,he=w%ee.boundary,Ie=w+he;$+=he,Ie!==0&&B-Ie<ee.storage&&($+=B-Ie),x.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=$,$+=ee.storage}}}let M=$%B;return M>0&&($+=B-M),P.__size=$,P.__cache={},this}function b(P){let A={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(A.boundary=4,A.storage=4):P.isVector2?(A.boundary=8,A.storage=8):P.isVector3||P.isColor?(A.boundary=16,A.storage=12):P.isVector4?(A.boundary=16,A.storage=16):P.isMatrix3?(A.boundary=48,A.storage=48):P.isMatrix4?(A.boundary=64,A.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),A}function L(P){let A=P.target;A.removeEventListener("dispose",L);let $=r.indexOf(A.__bindingPointIndex);r.splice($,1),t.deleteBuffer(n[A.id]),delete n[A.id],delete s[A.id]}function u(){for(let P in n)t.deleteBuffer(n[P]);r=[],n={},s={}}return{bind:o,update:c,dispose:u}}var mu=class{constructor(e={}){let{canvas:i=j4(),context:a=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:d=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=a.getContextAttributes().alpha}else p=r;let D=new Uint32Array(4),b=new Int32Array(4),L=null,u=null,P=[],A=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pi,this.toneMapping=ys,this.toneMappingExposure=1;let $=this,B=!1,M=0,R=0,S=null,m=-1,H=null,C=new $t,x=new $t,J=null,K=new xe(0),N=0,j=i.width,ee=i.height,w=1,he=null,Ie=null,Se=new $t(0,0,j,ee),We=new $t(0,0,j,ee),Bt=!1,ae=new ao,ue=!1,Qe=!1,Le=new ke,Ne=new ke,Ve=new X,Ze=new $t,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function pe(){return S===null?w:1}let Q=a;function Fe(I,_){return i.getContext(I,_)}try{let I={alpha:!0,depth:n,stencil:s,antialias:d,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${"171"}`),i.addEventListener("webglcontextlost",U,!1),i.addEventListener("webglcontextrestored",O,!1),i.addEventListener("webglcontextcreationerror",W,!1),Q===null){let _="webgl2";if(Q=Fe(_,I),Q===null)throw Fe(_)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let de,Be,oe,Ye,be,F,T,Z,ie,re,te,Xe,He,Te,ht,ce,Me,ve,Oe,Ce,lt,it,Mt,Y;function g(){de=new xF(Q),de.init(),it=new pQ(Q,de),Be=new SF(Q,de,e,it),oe=new fQ(Q,de),Be.reverseDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),Ye=new NF(Q),be=new zg,F=new hQ(Q,de,oe,be,Be,it,Ye),T=new gF($),Z=new JF($),ie=new VE(Q),Mt=new CF(Q,ie),re=new yF(Q,ie,Ye,Mt),te=new _F(Q,re,ie,Ye),Oe=new YF(Q,Be,F),ce=new FF(be),Xe=new wg($,T,Z,de,Be,Mt,ce),He=new AQ($,be),Te=new eQ,ht=new rQ(de),ve=new MF($,T,Z,oe,te,p,o),Me=new cQ($,te,Be),Y=new bQ(Q,Ye,Be,oe),Ce=new EF(Q,de,Ye),lt=new UF(Q,de,Ye),Ye.programs=Xe.programs,$.capabilities=Be,$.extensions=de,$.properties=be,$.renderLists=Te,$.shadowMap=Me,$.state=oe,$.info=Ye}g();let y=new oA($,Q);this.xr=y,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let I=de.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=de.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return w},this.setPixelRatio=function(I){I!==void 0&&(w=I,this.setSize(j,ee,!1))},this.getSize=function(I){return I.set(j,ee)},this.setSize=function(I,_,k=!0){if(y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=I,ee=_,i.width=Math.floor(I*w),i.height=Math.floor(_*w),k===!0&&(i.style.width=I+"px",i.style.height=_+"px"),this.setViewport(0,0,I,_)},this.getDrawingBufferSize=function(I){return I.set(j*w,ee*w).floor()},this.setDrawingBufferSize=function(I,_,k){j=I,ee=_,w=k,i.width=Math.floor(I*k),i.height=Math.floor(_*k),this.setViewport(0,0,I,_)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(Se)},this.setViewport=function(I,_,k,z){I.isVector4?Se.set(I.x,I.y,I.z,I.w):Se.set(I,_,k,z),oe.viewport(C.copy(Se).multiplyScalar(w).round())},this.getScissor=function(I){return I.copy(We)},this.setScissor=function(I,_,k,z){I.isVector4?We.set(I.x,I.y,I.z,I.w):We.set(I,_,k,z),oe.scissor(x.copy(We).multiplyScalar(w).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(I){oe.setScissorTest(Bt=I)},this.setOpaqueSort=function(I){he=I},this.setTransparentSort=function(I){Ie=I},this.getClearColor=function(I){return I.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor.apply(ve,arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha.apply(ve,arguments)},this.clear=function(I=!0,_=!0,k=!0){let z=0;if(I){let q=!1;if(S!==null){let fe=S.texture.format;q=fe===qp||fe===jp||fe===vp}if(q){let fe=S.texture.type,Re=fe===On||fe===F0||fe===Do||fe===Br||fe===Np||fe===Yp,Ee=ve.getClearColor(),Ue=ve.getClearAlpha(),ze=Ee.r,tt=Ee.g,qe=Ee.b;Re?(D[0]=ze,D[1]=tt,D[2]=qe,D[3]=Ue,Q.clearBufferuiv(Q.COLOR,0,D)):(b[0]=ze,b[1]=tt,b[2]=qe,b[3]=Ue,Q.clearBufferiv(Q.COLOR,0,b))}else z|=Q.COLOR_BUFFER_BIT}_&&(z|=Q.DEPTH_BUFFER_BIT),k&&(z|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",U,!1),i.removeEventListener("webglcontextrestored",O,!1),i.removeEventListener("webglcontextcreationerror",W,!1),ve.dispose(),Te.dispose(),ht.dispose(),be.dispose(),T.dispose(),Z.dispose(),te.dispose(),Mt.dispose(),Y.dispose(),Xe.dispose(),y.dispose(),y.removeEventListener("sessionstart",Ya),y.removeEventListener("sessionend",ra),Di.stop()};function U(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let I=Ye.autoReset,_=Me.enabled,k=Me.autoUpdate,z=Me.needsUpdate,q=Me.type;g(),Ye.autoReset=I,Me.enabled=_,Me.autoUpdate=k,Me.needsUpdate=z,Me.type=q}function W(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function De(I){let _=I.target;_.removeEventListener("dispose",De),$e(_)}function $e(I){et(I),be.remove(I)}function et(I){let _=be.get(I).programs;_!==void 0&&(_.forEach(function(k){Xe.releaseProgram(k)}),I.isShaderMaterial&&Xe.releaseShaderCache(I))}this.renderBufferDirect=function(I,_,k,z,q,fe){_===null&&(_=Lt);let Re=q.isMesh&&q.matrixWorld.determinant()<0,Ee=nt(I,_,k,z,q);oe.setMaterial(z,Re);let Ue=k.index,ze=1;if(z.wireframe===!0){if(Ue=re.getWireframeAttribute(k),Ue===void 0)return;ze=2}let tt=k.drawRange,qe=k.attributes.position,mt=tt.start*ze,Et=(tt.start+tt.count)*ze;fe!==null&&(mt=Math.max(mt,fe.start*ze),Et=Math.min(Et,(fe.start+fe.count)*ze)),Ue!==null?(mt=Math.max(mt,0),Et=Math.min(Et,Ue.count)):qe!=null&&(mt=Math.max(mt,0),Et=Math.min(Et,qe.count));let Li=Et-mt;if(Li<0||Li===1/0)return;Mt.setup(q,z,Ee,k,Ue);let si,Tt=Ce;if(Ue!==null&&(si=ie.get(Ue),Tt=lt,Tt.setIndex(si)),q.isMesh)z.wireframe===!0?(oe.setLineWidth(z.wireframeLinewidth*pe()),Tt.setMode(Q.LINES)):Tt.setMode(Q.TRIANGLES);else if(q.isLine){let Ke=z.linewidth;Ke===void 0&&(Ke=1),oe.setLineWidth(Ke*pe()),q.isLineSegments?Tt.setMode(Q.LINES):q.isLineLoop?Tt.setMode(Q.LINE_LOOP):Tt.setMode(Q.LINE_STRIP)}else q.isPoints?Tt.setMode(Q.POINTS):q.isSprite&&Tt.setMode(Q.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Tt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))Tt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ke=q._multiDrawStarts,yi=q._multiDrawCounts,St=q._multiDrawCount,Ln=Ue?ie.get(Ue).bytesPerElement:1,jr=be.get(z).currentProgram.getUniforms();for(let Ha=0;Ha<St;Ha++)jr.setValue(Q,"_gl_DrawID",Ha),Tt.render(Ke[Ha]/Ln,yi[Ha])}else if(q.isInstancedMesh)Tt.renderInstances(mt,Li,q.count);else if(k.isInstancedBufferGeometry){let Ke=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,yi=Math.min(k.instanceCount,Ke);Tt.renderInstances(mt,Li,yi)}else Tt.render(mt,Li)};function je(I,_,k){I.transparent===!0&&I.side===ai&&I.forceSinglePass===!1?(I.side=na,I.needsUpdate=!0,Pe(I,_,k),I.side=Tn,I.needsUpdate=!0,Pe(I,_,k),I.side=ai):Pe(I,_,k)}this.compile=function(I,_,k=null){k===null&&(k=I),u=ht.get(k),u.init(_),A.push(u),k.traverseVisible(function(q){q.isLight&&q.layers.test(_.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),I!==k&&I.traverseVisible(function(q){q.isLight&&q.layers.test(_.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights();let z=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let fe=q.material;if(fe)if(Array.isArray(fe))for(let Re=0;Re<fe.length;Re++){let Ee=fe[Re];je(Ee,k,q),z.add(Ee)}else je(fe,k,q),z.add(fe)}),A.pop(),u=null,z},this.compileAsync=function(I,_,k=null){let z=this.compile(I,_,k);return new Promise(q=>{function fe(){if(z.forEach(function(Re){be.get(Re).currentProgram.isReady()&&z.delete(Re)}),z.size===0){q(I);return}setTimeout(fe,10)}de.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ct=null;function li(I){Ct&&Ct(I)}function Ya(){Di.stop()}function ra(){Di.start()}let Di=new BT;Di.setAnimationLoop(li),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(I){Ct=I,y.setAnimationLoop(I),I===null?Di.stop():Di.start()},y.addEventListener("sessionstart",Ya),y.addEventListener("sessionend",ra),this.render=function(I,_){if(_!==void 0&&_.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),y.enabled===!0&&y.isPresenting===!0&&(y.cameraAutoUpdate===!0&&y.updateCamera(_),_=y.getCamera()),I.isScene===!0&&I.onBeforeRender($,I,_,S),u=ht.get(I,A.length),u.init(_),A.push(u),Ne.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),ae.setFromProjectionMatrix(Ne),Qe=this.localClippingEnabled,ue=ce.init(this.clippingPlanes,Qe),L=Te.get(I,P.length),L.init(),P.push(L),y.enabled===!0&&y.isPresenting===!0){let fe=$.xr.getDepthSensingMesh();fe!==null&&_a(fe,_,-1/0,$.sortObjects)}_a(I,_,0,$.sortObjects),L.finish(),$.sortObjects===!0&&L.sort(he,Ie),se=y.enabled===!1||y.isPresenting===!1||y.hasDepthSensing()===!1,se&&ve.addToRenderList(L,I),this.info.render.frame++,ue===!0&&ce.beginShadows();let k=u.state.shadowsArray;Me.render(k,I,_),ue===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=L.opaque,q=L.transmissive;if(u.setupLights(),_.isArrayCamera){let fe=_.cameras;if(q.length>0)for(let Re=0,Ee=fe.length;Re<Ee;Re++){let Ue=fe[Re];Wn(z,q,I,Ue)}se&&ve.render(I);for(let Re=0,Ee=fe.length;Re<Ee;Re++){let Ue=fe[Re];va(L,I,Ue,Ue.viewport)}}else q.length>0&&Wn(z,q,I,_),se&&ve.render(I),va(L,I,_);S!==null&&(F.updateMultisampleRenderTarget(S),F.updateRenderTargetMipmap(S)),I.isScene===!0&&I.onAfterRender($,I,_),Mt.resetDefaultState(),m=-1,H=null,A.pop(),A.length>0?(u=A[A.length-1],ue===!0&&ce.setGlobalState($.clippingPlanes,u.state.camera)):u=null,P.pop(),P.length>0?L=P[P.length-1]:L=null};function _a(I,_,k,z){if(I.visible===!1)return;if(I.layers.test(_.layers)){if(I.isGroup)k=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(_);else if(I.isLight)u.pushLight(I),I.castShadow&&u.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ae.intersectsSprite(I)){z&&Ze.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ne);let Re=te.update(I),Ee=I.material;Ee.visible&&L.push(I,Re,Ee,k,Ze.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ae.intersectsObject(I))){let Re=te.update(I),Ee=I.material;if(z&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ze.copy(I.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ze.copy(Re.boundingSphere.center)),Ze.applyMatrix4(I.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ee)){let Ue=Re.groups;for(let ze=0,tt=Ue.length;ze<tt;ze++){let qe=Ue[ze],mt=Ee[qe.materialIndex];mt&&mt.visible&&L.push(I,Re,mt,k,Ze.z,qe)}}else Ee.visible&&L.push(I,Re,Ee,k,Ze.z,null)}}let fe=I.children;for(let Re=0,Ee=fe.length;Re<Ee;Re++)_a(fe[Re],_,k,z)}function va(I,_,k,z){let q=I.opaque,fe=I.transmissive,Re=I.transparent;u.setupLightsView(k),ue===!0&&ce.setGlobalState($.clippingPlanes,k),z&&oe.viewport(C.copy(z)),q.length>0&&G(q,_,k),fe.length>0&&G(fe,_,k),Re.length>0&&G(Re,_,k),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Wn(I,_,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[z.id]===void 0&&(u.state.transmissionRenderTarget[z.id]=new _n(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Lo:On,minFilter:Rn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let fe=u.state.transmissionRenderTarget[z.id],Re=z.viewport||C;fe.setSize(Re.z,Re.w);let Ee=$.getRenderTarget();$.setRenderTarget(fe),$.getClearColor(K),N=$.getClearAlpha(),N<1&&$.setClearColor(16777215,.5),$.clear(),se&&ve.render(k);let Ue=$.toneMapping;$.toneMapping=ys;let ze=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),u.setupLightsView(z),ue===!0&&ce.setGlobalState($.clippingPlanes,z),G(I,k,z),F.updateMultisampleRenderTarget(fe),F.updateRenderTargetMipmap(fe),de.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let qe=0,mt=_.length;qe<mt;qe++){let Et=_[qe],Li=Et.object,si=Et.geometry,Tt=Et.material,Ke=Et.group;if(Tt.side===ai&&Li.layers.test(z.layers)){let yi=Tt.side;Tt.side=na,Tt.needsUpdate=!0,v(Li,k,z,si,Tt,Ke),Tt.side=yi,Tt.needsUpdate=!0,tt=!0}}tt===!0&&(F.updateMultisampleRenderTarget(fe),F.updateRenderTargetMipmap(fe))}$.setRenderTarget(Ee),$.setClearColor(K,N),ze!==void 0&&(z.viewport=ze),$.toneMapping=Ue}function G(I,_,k){let z=_.isScene===!0?_.overrideMaterial:null;for(let q=0,fe=I.length;q<fe;q++){let Re=I[q],Ee=Re.object,Ue=Re.geometry,ze=z===null?Re.material:z,tt=Re.group;Ee.layers.test(k.layers)&&v(Ee,_,k,Ue,ze,tt)}}function v(I,_,k,z,q,fe){I.onBeforeRender($,_,k,z,q,fe),I.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender($,_,k,z,I,fe),q.transparent===!0&&q.side===ai&&q.forceSinglePass===!1?(q.side=na,q.needsUpdate=!0,$.renderBufferDirect(k,_,z,q,I,fe),q.side=Tn,q.needsUpdate=!0,$.renderBufferDirect(k,_,z,q,I,fe),q.side=ai):$.renderBufferDirect(k,_,z,q,I,fe),I.onAfterRender($,_,k,z,q,fe)}function Pe(I,_,k){_.isScene!==!0&&(_=Lt);let z=be.get(I),q=u.state.lights,fe=u.state.shadowsArray,Re=q.state.version,Ee=Xe.getParameters(I,q.state,fe,_,k),Ue=Xe.getProgramCacheKey(Ee),ze=z.programs;z.environment=I.isMeshStandardMaterial?_.environment:null,z.fog=_.fog,z.envMap=(I.isMeshStandardMaterial?Z:T).get(I.envMap||z.environment),z.envMapRotation=z.environment!==null&&I.envMap===null?_.environmentRotation:I.envMapRotation,ze===void 0&&(I.addEventListener("dispose",De),ze=new Map,z.programs=ze);let tt=ze.get(Ue);if(tt!==void 0){if(z.currentProgram===tt&&z.lightsStateVersion===Re)return we(I,Ee),tt}else Ee.uniforms=Xe.getUniforms(I),I.onBeforeCompile(Ee,$),tt=Xe.acquireProgram(Ee,Ue),ze.set(Ue,tt),z.uniforms=Ee.uniforms;let qe=z.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(qe.clippingPlanes=ce.uniform),we(I,Ee),z.needsLights=vs(I),z.lightsStateVersion=Re,z.needsLights&&(qe.ambientLightColor.value=q.state.ambient,qe.lightProbe.value=q.state.probe,qe.directionalLights.value=q.state.directional,qe.directionalLightShadows.value=q.state.directionalShadow,qe.spotLights.value=q.state.spot,qe.spotLightShadows.value=q.state.spotShadow,qe.rectAreaLights.value=q.state.rectArea,qe.ltc_1.value=q.state.rectAreaLTC1,qe.ltc_2.value=q.state.rectAreaLTC2,qe.pointLights.value=q.state.point,qe.pointLightShadows.value=q.state.pointShadow,qe.hemisphereLights.value=q.state.hemi,qe.directionalShadowMap.value=q.state.directionalShadowMap,qe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,qe.spotShadowMap.value=q.state.spotShadowMap,qe.spotLightMatrix.value=q.state.spotLightMatrix,qe.spotLightMap.value=q.state.spotLightMap,qe.pointShadowMap.value=q.state.pointShadowMap,qe.pointShadowMatrix.value=q.state.pointShadowMatrix),z.currentProgram=tt,z.uniformsList=null,tt}function _e(I){if(I.uniformsList===null){let _=I.currentProgram.getUniforms();I.uniformsList=$o.seqWithValue(_.seq,I.uniforms)}return I.uniformsList}function we(I,_){let k=be.get(I);k.outputColorSpace=_.outputColorSpace,k.batching=_.batching,k.batchingColor=_.batchingColor,k.instancing=_.instancing,k.instancingColor=_.instancingColor,k.instancingMorph=_.instancingMorph,k.skinning=_.skinning,k.morphTargets=_.morphTargets,k.morphNormals=_.morphNormals,k.morphColors=_.morphColors,k.morphTargetsCount=_.morphTargetsCount,k.numClippingPlanes=_.numClippingPlanes,k.numIntersection=_.numClipIntersection,k.vertexAlphas=_.vertexAlphas,k.vertexTangents=_.vertexTangents,k.toneMapping=_.toneMapping}function nt(I,_,k,z,q){_.isScene!==!0&&(_=Lt),F.resetTextureUnits();let fe=_.fog,Re=z.isMeshStandardMaterial?_.environment:null,Ee=S===null?$.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:qi,Ue=(z.isMeshStandardMaterial?Z:T).get(z.envMap||Re),ze=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,tt=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),qe=!!k.morphAttributes.position,mt=!!k.morphAttributes.normal,Et=!!k.morphAttributes.color,Li=ys;z.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Li=$.toneMapping);let si=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Tt=si!==void 0?si.length:0,Ke=be.get(z),yi=u.state.lights;if(ue===!0&&(Qe===!0||I!==H)){let wi=I===H&&z.id===m;ce.setState(z,I,wi)}let St=!1;z.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==yi.state.version||Ke.outputColorSpace!==Ee||q.isBatchedMesh&&Ke.batching===!1||!q.isBatchedMesh&&Ke.batching===!0||q.isBatchedMesh&&Ke.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ke.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ke.instancing===!1||!q.isInstancedMesh&&Ke.instancing===!0||q.isSkinnedMesh&&Ke.skinning===!1||!q.isSkinnedMesh&&Ke.skinning===!0||q.isInstancedMesh&&Ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ke.instancingMorph===!1&&q.morphTexture!==null||Ke.envMap!==Ue||z.fog===!0&&Ke.fog!==fe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ce.numPlanes||Ke.numIntersection!==ce.numIntersection)||Ke.vertexAlphas!==ze||Ke.vertexTangents!==tt||Ke.morphTargets!==qe||Ke.morphNormals!==mt||Ke.morphColors!==Et||Ke.toneMapping!==Li||Ke.morphTargetsCount!==Tt)&&(St=!0):(St=!0,Ke.__version=z.version);let Ln=Ke.currentProgram;St===!0&&(Ln=Pe(z,_,q));let jr=!1,Ha=!1,yo=!1,ei=Ln.getUniforms(),ja=Ke.uniforms;if(oe.useProgram(Ln.program)&&(jr=!0,Ha=!0,yo=!0),z.id!==m&&(m=z.id,Ha=!0),jr||H!==I){oe.buffers.depth.getReversed()?(Le.copy(I.projectionMatrix),K4(Le),V4(Le),ei.setValue(Q,"projectionMatrix",Le)):ei.setValue(Q,"projectionMatrix",I.projectionMatrix),ei.setValue(Q,"viewMatrix",I.matrixWorldInverse);let da=ei.map.cameraPosition;da!==void 0&&da.setValue(Q,Ve.setFromMatrixPosition(I.matrixWorld)),Be.logarithmicDepthBuffer&&ei.setValue(Q,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ei.setValue(Q,"isOrthographic",I.isOrthographicCamera===!0),H!==I&&(H=I,Ha=!0,yo=!0)}if(q.isSkinnedMesh){ei.setOptional(Q,q,"bindMatrix"),ei.setOptional(Q,q,"bindMatrixInverse");let wi=q.skeleton;wi&&(wi.boneTexture===null&&wi.computeBoneTexture(),ei.setValue(Q,"boneTexture",wi.boneTexture,F))}q.isBatchedMesh&&(ei.setOptional(Q,q,"batchingTexture"),ei.setValue(Q,"batchingTexture",q._matricesTexture,F),ei.setOptional(Q,q,"batchingIdTexture"),ei.setValue(Q,"batchingIdTexture",q._indirectTexture,F),ei.setOptional(Q,q,"batchingColorTexture"),q._colorsTexture!==null&&ei.setValue(Q,"batchingColorTexture",q._colorsTexture,F));let qa=k.morphAttributes;if((qa.position!==void 0||qa.normal!==void 0||qa.color!==void 0)&&Oe.update(q,k,Ln),(Ha||Ke.receiveShadow!==q.receiveShadow)&&(Ke.receiveShadow=q.receiveShadow,ei.setValue(Q,"receiveShadow",q.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(ja.envMap.value=Ue,ja.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&_.environment!==null&&(ja.envMapIntensity.value=_.environmentIntensity),Ha&&(ei.setValue(Q,"toneMappingExposure",$.toneMappingExposure),Ke.needsLights&&Fi(ja,yo),fe&&z.fog===!0&&He.refreshFogUniforms(ja,fe),He.refreshMaterialUniforms(ja,z,w,ee,u.state.transmissionRenderTarget[I.id]),$o.upload(Q,_e(Ke),ja,F)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&($o.upload(Q,_e(Ke),ja,F),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ei.setValue(Q,"center",q.center),ei.setValue(Q,"modelViewMatrix",q.modelViewMatrix),ei.setValue(Q,"normalMatrix",q.normalMatrix),ei.setValue(Q,"modelMatrix",q.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let wi=z.uniformsGroups;for(let da=0,ku=wi.length;da<ku;da++){let J0=wi[da];Y.update(J0,Ln),Y.bind(J0,Ln)}}return Ln}function Fi(I,_){I.ambientLightColor.needsUpdate=_,I.lightProbe.needsUpdate=_,I.directionalLights.needsUpdate=_,I.directionalLightShadows.needsUpdate=_,I.pointLights.needsUpdate=_,I.pointLightShadows.needsUpdate=_,I.spotLights.needsUpdate=_,I.spotLightShadows.needsUpdate=_,I.rectAreaLights.needsUpdate=_,I.hemisphereLights.needsUpdate=_}function vs(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(I,_,k){be.get(I.texture).__webglTexture=_,be.get(I.depthTexture).__webglTexture=k;let z=be.get(I);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=k===void 0,z.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,_){let k=be.get(I);k.__webglFramebuffer=_,k.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(I,_=0,k=0){S=I,M=_,R=k;let z=!0,q=null,fe=!1,Re=!1;if(I){let Ue=be.get(I);if(Ue.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(Q.FRAMEBUFFER,null),z=!1;else if(Ue.__webglFramebuffer===void 0)F.setupRenderTarget(I);else if(Ue.__hasExternalTextures)F.rebindTextures(I,be.get(I.texture).__webglTexture,be.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let qe=I.depthTexture;if(Ue.__boundDepthTexture!==qe){if(qe!==null&&be.has(qe)&&(I.width!==qe.image.width||I.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(I)}}let ze=I.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Re=!0);let tt=be.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(tt[_])?q=tt[_][k]:q=tt[_],fe=!0):I.samples>0&&F.useMultisampledRTT(I)===!1?q=be.get(I).__webglMultisampledFramebuffer:Array.isArray(tt)?q=tt[k]:q=tt,C.copy(I.viewport),x.copy(I.scissor),J=I.scissorTest}else C.copy(Se).multiplyScalar(w).floor(),x.copy(We).multiplyScalar(w).floor(),J=Bt;if(oe.bindFramebuffer(Q.FRAMEBUFFER,q)&&z&&oe.drawBuffers(I,q),oe.viewport(C),oe.scissor(x),oe.setScissorTest(J),fe){let Ue=be.get(I.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+_,Ue.__webglTexture,k)}else if(Re){let Ue=be.get(I.texture),ze=_||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ue.__webglTexture,k||0,ze)}m=-1},this.readRenderTargetPixels=function(I,_,k,z,q,fe,Re){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=be.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re]),Ee){oe.bindFramebuffer(Q.FRAMEBUFFER,Ee);try{let Ue=I.texture,ze=Ue.format,tt=Ue.type;if(!Be.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=I.width-z&&k>=0&&k<=I.height-q&&Q.readPixels(_,k,z,q,it.convert(ze),it.convert(tt),fe)}finally{let Ue=S!==null?be.get(S).__webglFramebuffer:null;oe.bindFramebuffer(Q.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(I,_,k,z,q,fe,Re){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=be.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re]),Ee){let Ue=I.texture,ze=Ue.format,tt=Ue.type;if(!Be.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(_>=0&&_<=I.width-z&&k>=0&&k<=I.height-q){oe.bindFramebuffer(Q.FRAMEBUFFER,Ee);let qe=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,qe),Q.bufferData(Q.PIXEL_PACK_BUFFER,fe.byteLength,Q.STREAM_READ),Q.readPixels(_,k,z,q,it.convert(ze),it.convert(tt),0);let mt=S!==null?be.get(S).__webglFramebuffer:null;oe.bindFramebuffer(Q.FRAMEBUFFER,mt);let Et=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await q4(Q,Et,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,qe),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,fe),Q.deleteBuffer(qe),Q.deleteSync(Et),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,_=null,k=0){I.isTexture!==!0&&(Rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),_=arguments[0]||null,I=arguments[1]);let z=Math.pow(2,-k),q=Math.floor(I.image.width*z),fe=Math.floor(I.image.height*z),Re=_!==null?_.x:0,Ee=_!==null?_.y:0;F.setTexture2D(I,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,k,0,0,Re,Ee,q,fe),oe.unbindTexture()};let En=Q.createFramebuffer(),$a=Q.createFramebuffer();this.copyTextureToTexture=function(I,_,k=null,z=null,q=0,fe=null){I.isTexture!==!0&&(Rr("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,I=arguments[1],_=arguments[2],fe=arguments[3]||0,k=null),fe===null&&(q!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=q,q=0):fe=0);let Re,Ee,Ue,ze,tt,qe,mt,Et,Li,si=I.isCompressedTexture?I.mipmaps[fe]:I.image;if(k!==null)Re=k.max.x-k.min.x,Ee=k.max.y-k.min.y,Ue=k.isBox3?k.max.z-k.min.z:1,ze=k.min.x,tt=k.min.y,qe=k.isBox3?k.min.z:0;else{let qa=Math.pow(2,-q);Re=Math.floor(si.width*qa),Ee=Math.floor(si.height*qa),I.isDataArrayTexture?Ue=si.depth:I.isData3DTexture?Ue=Math.floor(si.depth*qa):Ue=1,ze=0,tt=0,qe=0}z!==null?(mt=z.x,Et=z.y,Li=z.z):(mt=0,Et=0,Li=0);let Tt=it.convert(_.format),Ke=it.convert(_.type),yi;_.isData3DTexture?(F.setTexture3D(_,0),yi=Q.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(F.setTexture2DArray(_,0),yi=Q.TEXTURE_2D_ARRAY):(F.setTexture2D(_,0),yi=Q.TEXTURE_2D),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,_.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,_.unpackAlignment);let St=Q.getParameter(Q.UNPACK_ROW_LENGTH),Ln=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),jr=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Ha=Q.getParameter(Q.UNPACK_SKIP_ROWS),yo=Q.getParameter(Q.UNPACK_SKIP_IMAGES);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,si.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,si.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,ze),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,tt),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,qe);let ei=I.isDataArrayTexture||I.isData3DTexture,ja=_.isDataArrayTexture||_.isData3DTexture;if(I.isDepthTexture){let qa=be.get(I),wi=be.get(_),da=be.get(qa.__renderTarget),ku=be.get(wi.__renderTarget);oe.bindFramebuffer(Q.READ_FRAMEBUFFER,da.__webglFramebuffer),oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ku.__webglFramebuffer);for(let J0=0;J0<Ue;J0++)ei&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,be.get(I).__webglTexture,q,qe+J0),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,be.get(_).__webglTexture,fe,Li+J0)),Q.blitFramebuffer(ze,tt,Re,Ee,mt,Et,Re,Ee,Q.DEPTH_BUFFER_BIT,Q.NEAREST);oe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||be.has(I)){let qa=be.get(I),wi=be.get(_);oe.bindFramebuffer(Q.READ_FRAMEBUFFER,En),oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,$a);for(let da=0;da<Ue;da++)ei?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,qa.__webglTexture,q,qe+da):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,qa.__webglTexture,q),ja?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,wi.__webglTexture,fe,Li+da):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,wi.__webglTexture,fe),q!==0?Q.blitFramebuffer(ze,tt,Re,Ee,mt,Et,Re,Ee,Q.COLOR_BUFFER_BIT,Q.NEAREST):ja?Q.copyTexSubImage3D(yi,fe,mt,Et,Li+da,ze,tt,Re,Ee):Q.copyTexSubImage2D(yi,fe,mt,Et,ze,tt,Re,Ee);oe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else ja?I.isDataTexture||I.isData3DTexture?Q.texSubImage3D(yi,fe,mt,Et,Li,Re,Ee,Ue,Tt,Ke,si.data):_.isCompressedArrayTexture?Q.compressedTexSubImage3D(yi,fe,mt,Et,Li,Re,Ee,Ue,Tt,si.data):Q.texSubImage3D(yi,fe,mt,Et,Li,Re,Ee,Ue,Tt,Ke,si):I.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,fe,mt,Et,Re,Ee,Tt,Ke,si.data):I.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,fe,mt,Et,si.width,si.height,Tt,si.data):Q.texSubImage2D(Q.TEXTURE_2D,fe,mt,Et,Re,Ee,Tt,Ke,si);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,St),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ln),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,jr),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Ha),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,yo),fe===0&&_.generateMipmaps&&Q.generateMipmap(yi),oe.unbindTexture()},this.copyTextureToTexture3D=function(I,_,k=null,z=null,q=0){return I.isTexture!==!0&&(Rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,z=arguments[1]||null,I=arguments[2],_=arguments[3],q=arguments[4]||0),Rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,_,k,z,q)},this.initRenderTarget=function(I){be.get(I).__webglFramebuffer===void 0&&F.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?F.setTextureCube(I,0):I.isData3DTexture?F.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?F.setTexture2DArray(I,0):F.setTexture2D(I,0),oe.unbindTexture()},this.resetState=function(){M=0,R=0,S=null,oe.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let i=this.getContext();i.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),i.unpackColorSpace=At._getUnpackColorSpace()}};;return {WebGLRenderer:mu,Scene:rl,Group:Ut,Mesh:ye,BoxGeometry:qt,BufferGeometry:zt,BufferAttribute:ui,Float32BufferAttribute:ot,Vector3:X,Color:xe,Matrix4:ke,Object3D:yt,OrthographicCamera:Xs,PerspectiveCamera:mi,MeshBasicMaterial:Vt,MeshStandardMaterial:Nt,ShaderMaterial:Ja,Fog:sl,HemisphereLight:Cl,DirectionalLight:br,CanvasTexture:pl,Texture:Mi,PlaneGeometry:rn,InstancedMesh:vn,CylinderGeometry:Zt,ConeGeometry:Ht,IcosahedronGeometry:E0,DodecahedronGeometry:C0,TorusGeometry:jn,CircleGeometry:Dr,SphereGeometry:Bi,RingGeometry:fo,DoubleSide:ai,SRGBColorSpace:pi,RepeatWrapping:Yn}})();