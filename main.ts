import{existsSync as E,mkdirSync as M,readdirSync as R,readFileSync as F,writeFileSync as W}from'node:fs';
import{join as J}from'node:path';
const U8=Uint8Array,U16=Uint16Array,U32=Uint32Array,I32=Int32Array,Z=2187;
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)),u8=(n,v)=>new U8(n).fill(v||0);
const FS='URFDLB',MN=[...FS].flatMap(f=>[f,f+'2',f+"'"]);
const FD=[[[0,1,0],[1,0,0],[0,0,1]],[[1,0,0],[0,0,-1],[0,-1,0]],[[0,0,1],[1,0,0],[0,-1,0]],[[0,-1,0],[1,0,0],[0,0,-1]],[[-1,0,0],[0,0,1],[0,-1,0]],[[0,0,-1],[-1,0,0],[0,-1,0]]];
const fP=[],pM=new Map();
for(let f=0;f<6;f++){const[n,r,d]=FD[f];for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const p=[3*n[0]+x*r[0]+y*d[0],3*n[1]+x*r[1]+y*d[1],3*n[2]+x*r[2]+y*d[2]];pM.set(p.join(),fP.length);fP.push(p);}}
const sF=U8.from({length:54},(_,i)=>i/9|0),mFP=A(18,()=>new U8(54));
for(let f=0;f<6;f++){
const n=FD[f][0],q=new U8(54);
for(let i=0;i<54;i++){const p=fP[i],t=p[0]*n[0]+p[1]*n[1]+p[2]*n[2];q[t>0?pM.get(`${t*n[0]+p[1]*n[2]-p[2]*n[1]},${t*n[1]+p[2]*n[0]-p[0]*n[2]},${t*n[2]+p[0]*n[1]-p[1]*n[0]}`):i]=i;}
mFP[f*3]=q;for(let i=0;i<54;i++){mFP[f*3+1][i]=q[q[i]];mFP[f*3+2][i]=q[q[q[i]]];}
}
const apM=(a,m)=>{const o=new U8(54),p=mFP[m];for(let i=0;i<54;i++)o[i]=a[p[i]];return o;};
const ver=(a,ms)=>{let c=a;for(let k=0;k<ms.length;k++)c=apM(c,ms[k]);for(let i=0;i<54;i++)if(c[i]!==(i/9|0))return 0;return 1;};
const cF=[[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51]];
const eF=[[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]];
const cC=cF.map(t=>t.map(i=>i/9|0)),eC=eF.map(t=>t.map(i=>i/9|0));
const f2c=a=>{
const cp=new U8(8),co=new U8(8),ep=new U8(12),eo=new U8(12);
for(let i=0;i<8;i++){const x=a[cF[i][0]],y=a[cF[i][1]],z=a[cF[i][2]],o=x%3?y%3?2:1:0,u=o?o<2?y:z:x,v=o?o<2?z:x:y,w=o?o<2?x:y:z;for(let j=0;j<8;j++)if(cC[j][0]===u&&cC[j][1]===v&&cC[j][2]===w){cp[i]=j;co[i]=o;break;}}
for(let i=0;i<12;i++){const x=a[eF[i][0]],y=a[eF[i][1]];for(let j=0;j<12;j++){if(eC[j][0]===x&&eC[j][1]===y){ep[i]=j;eo[i]=0;break;}if(eC[j][0]===y&&eC[j][1]===x){ep[i]=j;eo[i]=1;break;}}}
return{cp,co,ep,eo};
};
const invC=c=>{const cp=new U8(8),co=new U8(8),ep=new U8(12),eo=new U8(12);for(let i=0;i<8;i++){cp[c.cp[i]]=i;co[c.cp[i]]=(3-c.co[i])%3;}for(let i=0;i<12;i++){ep[c.ep[i]]=i;eo[c.ep[i]]=c.eo[i];}return{cp,co,ep,eo};};
const sM=[];
for(const p of[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])for(const a of[1,-1])for(const b of[1,-1])for(const c of[1,-1]){const m=[[0,0,0],[0,0,0],[0,0,0]];m[0][p[0]]=a;m[1][p[1]]=b;m[2][p[2]]=c;sM.push(m);}
sM.sort((a,b)=>{const r=m=>m[0][0]===1&&m[1][1]===1&&m[2][2]===1?0:m[1][1]?m[0][2]?2:1:3;return r(a)-r(b);});
const mv3=(m,v)=>[m[0][0]*v[0]+m[0][1]*v[1]+m[0][2]*v[2],m[1][0]*v[0]+m[1][1]*v[1]+m[1][2]*v[2],m[2][0]*v[0]+m[2][1]*v[1]+m[2][2]*v[2]];
const sDet=sM.map(m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]));
const sFP=A(48,s=>U8.from({length:54},(_,i)=>pM.get(mv3(sM[s],fP[i]).join())));
const sCM=A(48,s=>U8.from({length:6},(_,f)=>{const v=mv3(sM[s],FD[f][0]);return pM.get(`${3*v[0]},${3*v[1]},${3*v[2]}`)/9|0;}));
const sInv=new U8(48),sAx=[0,0,0];
for(let s=0;s<48;s++){
for(let t=0;t<48;t++){let ok=1;for(let r=0;r<3;r++)for(let c=0;c<3;c++)if(sM[s][r][0]*sM[t][0][c]+sM[s][r][1]*sM[t][1][c]+sM[s][r][2]*sM[t][2][c]!==(r===c?1:0))ok=0;if(ok){sInv[s]=t;break;}}
if(sDet[s]===1){const cm=sCM[s];if(cm[0]===1&&cm[1]===2&&cm[2]===0)sAx[1]=s;if(cm[0]===2&&cm[2]===1&&cm[1]===0)sAx[2]=s;}
}
const cjF=(a,s)=>{const o=new U8(54),p=sFP[s],c=sCM[s];for(let i=0;i<54;i++)o[p[i]]=c[a[i]];return o;};
const mF=A(18,m=>apM(sF,m)),mC=mF.map(f2c),mFS=mF.map(a=>a.join('')),sMv=new U8(864);
for(let s=0;s<48;s++)for(let m=0;m<18;m++)sMv[s*18+m]=mFS.indexOf(cjF(mF[m],s).join(''));
const invM=m=>(m/3|0)*3+2-m%3,ax1=U8.from({length:18},(_,m)=>sMv[sAx[1]*18+m]),ax2=U8.from({length:18},(_,m)=>sMv[sAx[2]*18+m]);
const Cnk=A(13,()=>new I32(5));
for(let n=0;n<=12;n++){Cnk[n][0]=1;for(let k=1;k<=Math.min(n,4);k++)Cnk[n][k]=Cnk[n-1][k-1]+Cnk[n-1][k];}
const fac=[1,1,2,6,24,120,720,5040],av=new U8(8);
const gTw=c=>{let t=0;for(let i=0;i<7;i++)t=t*3+c.co[i];return t;};
const gFl=c=>{let f=0;for(let i=0;i<11;i++)f=f<<1|c.eo[i];return f;};
const gSl=c=>{let s=0,k=0;for(let i=11;i>=0;i--)if(c.ep[i]>=8)s+=Cnk[11-i][++k];return s;};
const p2i=(a,n)=>{let c=0;for(let i=0;i<n-1;i++){let k=0;for(let j=i+1;j<n;j++)if(a[j]<a[i])k++;c+=k*fac[n-1-i];}return c;};
const i2p=(c,n,o)=>{for(let i=0;i<n;i++)av[i]=i;for(let i=0;i<n;i++){const f=fac[n-1-i],x=c/f|0;c%=f;o[i]=av[x];for(let j=x;j<n-1-i;j++)av[j]=av[j+1];}};
const sCP=A(16,()=>new U8(8)),sCPi=A(16,()=>new U8(8)),sEP=A(16,()=>new U8(12)),sEPi=A(16,()=>new U8(12));
for(let s=0;s<16;s++){const p=sFP[s];for(let i=0;i<8;i++){const d=cF.findIndex(t=>t.includes(p[cF[i][0]]));sCP[s][i]=d;sCPi[s][d]=i;}for(let i=0;i<12;i++){const d=eF.findIndex(t=>t.includes(p[eF[i][0]]));sEP[s][i]=d;sEPi[s][d]=i;}}
const twM=new U16(Z*18),twC=new U16(Z*16),flM=new U16(2048*18),flC=new U16(2048*16),slM=new U16(495*18),slC=new U16(495*16),slCF=new U16(495*16);
{
const co=new U8(8),eo=new U8(12),is=new U8(12);
for(let i=0;i<Z;i++){
let t=i,sm=0;for(let k=6;k>=0;k--){co[k]=t%3;sm+=co[k];t=t/3|0;}co[7]=(3-sm%3)%3;
for(let m=0;m<18;m++){const cp=mC[m].cp,mo=mC[m].co;let c=0;for(let k=0;k<7;k++)c=c*3+(co[cp[k]]+mo[k])%3;twM[i*18+m]=c;}
for(let s=0;s<16;s++){const si=sCPi[s],mr=sDet[s]<0;let c=0;for(let k=0;k<7;k++){let v=co[si[k]];if(mr&&v)v=3-v;c=c*3+v;}twC[i*16+s]=c;}
}
for(let i=0;i<2048;i++){
let f=i,sm=0;for(let k=10;k>=0;k--){eo[k]=f&1;sm^=eo[k];f>>=1;}eo[11]=sm;
for(let m=0;m<18;m++){const ep=mC[m].ep,mo=mC[m].eo;let c=0;for(let k=0;k<11;k++)c=c<<1|eo[ep[k]]^mo[k];flM[i*18+m]=c;}
for(let s=0;s<16;s++){const ei=sEPi[s];let c=0;for(let k=0;k<11;k++)c=c<<1|eo[ei[k]];flC[i*16+s]=c;}
}
for(let i=0;i<495;i++){
let s=i,k=4;for(let j=0;j<12;j++)if(k&&s>=Cnk[11-j][k]){s-=Cnk[11-j][k--];is[j]=1;}else is[j]=0;
for(let m=0;m<18;m++){const ep=mC[m].ep;let c=0,kk=0;for(let j=11;j>=0;j--)if(is[ep[j]])c+=Cnk[11-j][++kk];slM[i*18+m]=c;}
for(let y=0;y<16;y++){const ei=sEPi[y];let c=0,kk=0,fl=0;for(let j=11;j>=0;j--)if(is[ei[j]])c+=Cnk[11-j][++kk];if(y>=8)for(let j=0;j<11;j++)fl=fl<<1|(is[ei[j]]^(j>=8?1:0));slC[i*16+y]=c;slCF[i*16+y]=fl;}
}
}
const mkSm=(nA,mA,nB,mB)=>{const p=u8(nA*nB,255),q=new I32(nA*nB);let h=0,t=1;p[0]=0;while(h<t){const u=q[h++],d=p[u]+1,a=u/nB|0,b=u-a*nB;for(let m=0;m<18;m++){const x=mA[a*18+m]*nB+mB[b*18+m];if(p[x]===255){p[x]=d;q[t++]=x;}}}return p;};
const stP=mkSm(495,slM,Z,twM),sfP=mkSm(495,slM,2048,flM);
const twR8=new U16(Z).fill(65535),twS8=new U16(400),twF8=new U8(400);let nT8=0;
for(let r=0;r<Z;r++){if(twR8[r]!==65535)continue;const cl=nT8++;twS8[cl]=r;let sm=0;for(let s=0;s<8;s++){const r2=twC[r*16+s];if(r2===r)sm|=1<<s;if(twR8[r2]===65535)twR8[r2]=cl<<3|sInv[s];}twF8[cl]=sm;}
const tfP=u8(nT8*2048,255);
{
const sm8=new U16(nT8*18),q=new I32(nT8*2048);let h=0,t=1;tfP[0]=0;
for(let cl=0;cl<nT8;cl++)for(let m=0;m<18;m++)sm8[cl*18+m]=twR8[twM[twS8[cl]*18+m]];
while(h<t){const u=q[h++],d=tfP[u]+1,cl=u>>>11,fl=u&2047;for(let m=0;m<18;m++){const e=sm8[cl*18+m],nc=e>>>3,nf=flC[flM[fl*18+m]*16+(e&7)],ni=nc<<11|nf;if(tfP[ni]===255){tfP[ni]=d;q[t++]=ni;const sm=twF8[nc];if(sm!==1)for(let s=1;s<8;s++)if(sm>>s&1){const si=nc<<11|flC[nf*16+s];if(tfP[si]===255){tfP[si]=d;q[t++]=si;}}}}}
}
const P2M=[0,1,2,4,7,9,10,11,13,16],isP2=new U8(18);for(const m of P2M)isP2[m]=1;
const cpM=new U16(40320*18),cpM2=new U16(40320*10),epM2=new U16(40320*10),mpM2=new U8(240);
const cpC=new U16(40320*16),epC=new U16(40320*16),mpC=new U8(384),ccT=new U8(40320),ccC=new U8(1120),ccM2=new U8(700);
{
const a=new U8(8),tp=new U8(8),pE=P2M.map(m=>mC[m].ep);
for(let i=0;i<40320;i++){
i2p(i,8,a);let cc=0,k=0;for(let j=7;j>=0;j--)if(a[j]<4)cc+=Cnk[7-j][++k];ccT[i]=cc;
for(let m=0;m<18;m++){const b=mC[m].cp;for(let j=0;j<8;j++)tp[j]=a[b[j]];cpM[i*18+m]=p2i(tp,8);}
for(let pm=0;pm<10;pm++){cpM2[i*10+pm]=cpM[i*18+P2M[pm]];const b=pE[pm];for(let j=0;j<8;j++)tp[j]=a[b[j]];epM2[i*10+pm]=p2i(tp,8);}
for(let s=0;s<16;s++){const sp=sCP[s],si=sCPi[s];for(let j=0;j<8;j++)tp[j]=sp[a[si[j]]];cpC[i*16+s]=p2i(tp,8);const ep=sEP[s],ei=sEPi[s];for(let j=0;j<8;j++)tp[j]=ep[a[ei[j]]];epC[i*16+s]=p2i(tp,8);}
}
const ma=new U8(4),mt=new U8(4);
for(let i=0;i<24;i++){
i2p(i,4,ma);
for(let pm=0;pm<10;pm++){const b=pE[pm];for(let j=0;j<4;j++)mt[j]=ma[b[8+j]-8];mpM2[i*10+pm]=p2i(mt,4);}
for(let s=0;s<16;s++){const ep=sEP[s],ei=sEPi[s];for(let j=0;j<4;j++)mt[j]=ep[8+ma[ei[8+j]-8]]-8;mpC[i*16+s]=p2i(mt,4);}
}
const sn=new U8(70);
for(let i=0;i<40320;i++){const cc=ccT[i];if(sn[cc])continue;sn[cc]=1;for(let s=0;s<16;s++)ccC[cc*16+s]=ccT[cpC[i*16+s]];for(let pm=0;pm<10;pm++)ccM2[cc*10+pm]=ccT[cpM2[i*10+pm]];}
}
const mkPS=ct=>{const r2s=new U32(40320).fill(-1),s2r=new I32(2768),ss=new U16(2768);let n=0;for(let r=0;r<40320;r++){if(r2s[r]!==0xFFFFFFFF)continue;const cl=n++;s2r[cl]=r;let sm=0;for(let s=0;s<16;s++){const r2=ct[r*16+s];if(r2===r)sm|=1<<s;if(r2s[r2]===0xFFFFFFFF)r2s[r2]=cl<<4|sInv[s];}ss[cl]=sm;}return{r2s,s2r,ss,n};};
const cpS=mkPS(cpC),epS=mkPS(epC);
const mkP2=(si,m2,sN,sm2,sC,s0)=>{
const{r2s,s2r,ss,n}=si,sM2=new U32(n*10);for(let cl=0;cl<n;cl++)for(let pm=0;pm<10;pm++)sM2[cl*10+pm]=r2s[m2[s2r[cl]*10+pm]];
const pr=u8(n*sN,255),q=new I32(n*sN);let h=0,t=1;pr[s0]=0;q[0]=s0;
while(h<t){const u=q[h++],d=pr[u]+1,cl=u/sN|0,sc=u-cl*sN;for(let pm=0;pm<10;pm++){const e=sM2[cl*10+pm],nc=e>>>4,ns=sC[sm2[sc*10+pm]*16+(e&15)],ni=nc*sN+ns;if(pr[ni]===255){pr[ni]=d;q[t++]=ni;const sm=ss[nc];if(sm!==1)for(let s=1;s<16;s++)if(sm>>s&1){const s2=nc*sN+sC[ns*16+s];if(pr[s2]===255){pr[s2]=d;q[t++]=s2;}}}}}
return pr;
};
const cpMpP=mkP2(cpS,cpM2,24,mpM2,mpC,0),epMpP=mkP2(epS,epM2,24,mpM2,mpC,0),epCCP=mkP2(epS,epM2,70,ccM2,ccC,ccT[0]);
const twMC=A(288,i=>{const m=i>>4,s=i&15,a=new U16(Z);for(let t=0;t<Z;t++)a[t]=twC[twM[t*18+m]*16+s];return a;});
const cpSM=new U32(cpS.n*18);for(let cl=0;cl<cpS.n;cl++)for(let m=0;m<18;m++)cpSM[cl*18+m]=cpS.r2s[cpM[cpS.s2r[cl]*18+m]];
const cPrun=u8(cpS.n*Z,255);cPrun[0]=0;
{
let dn=1,ac=new U8(cpS.n),na=new U8(cpS.n);ac[0]=1;const nB=new I32(18),nC=new I32(18),nS=new U16(18),tc=new Array(18);
for(let d=0;dn<cPrun.length;d++){
let ad=0;const nd=d+1;
if(d<8){na.fill(0);for(let cl=0;cl<cpS.n;cl++){if(!ac[cl])continue;const bs=cl*Z,mb=cl*18;for(let m=0;m<18;m++){const e=cpSM[mb+m],nc=e>>>4;nC[m]=nc;nB[m]=nc*Z;nS[m]=cpS.ss[nc];tc[m]=twMC[m*16+(e&15)];}for(let tw=0;tw<Z;tw++){if(cPrun[bs+tw]!==d)continue;for(let m=0;m<18;m++){const nt=tc[m][tw],ni=nB[m]+nt;if(cPrun[ni]===255){cPrun[ni]=nd;ad++;na[nC[m]]=1;const sm=nS[m];if(sm!==1)for(let s=1;s<16;s++)if(sm>>s&1){const si=nB[m]+twC[nt*16+s];if(cPrun[si]===255){cPrun[si]=nd;ad++;}}}}}}[ac,na]=[na,ac];}
else for(let cl=0;cl<cpS.n;cl++){const bs=cl*Z,mb=cl*18;for(let m=0;m<18;m++){const e=cpSM[mb+m];nB[m]=(e>>>4)*Z;tc[m]=twMC[m*16+(e&15)];}for(let tw=0;tw<Z;tw++){if(cPrun[bs+tw]!==255)continue;for(let m=0;m<18;m++)if(cPrun[nB[m]+tc[m][tw]]===d){cPrun[bs+tw]=nd;ad++;break;}}}
dn+=ad;if(!ad)break;
}
}
const fsR=new U32(495*2048).fill(-1),fsS=new I32(64430),fsF=new U16(64430);let nFS=0;
for(let r=0;r<495*2048;r++){if(fsR[r]!==0xFFFFFFFF)continue;const cl=nFS++;fsS[cl]=r;const sl=r>>>11,fl=r&2047;let sm=0;for(let s=0;s<16;s++){const r2=slC[sl*16+s]<<11|flC[fl*16+s]^slCF[sl*16+s];if(r2===r)sm|=1<<s;if(fsR[r2]===0xFFFFFFFF)fsR[r2]=cl<<4|sInv[s];}fsF[cl]=sm;}
const fsSM=new U32(nFS*18);for(let cl=0;cl<nFS;cl++){const r=fsS[cl],sl=r>>>11,fl=r&2047;for(let m=0;m<18;m++)fsSM[cl*18+m]=fsR[slM[sl*18+m]<<11|flM[fl*18+m]];}
const NP1=nFS*Z,p1P=u8((NP1+1)>>1,255);p1P[0]=0xF0;
{
const pU=new U32(p1P.buffer,0,p1P.byteLength>>2);let ac=new U8(nFS),na=new U8(nFS),dn=1;ac[0]=1;
const nB=new I32(18),nC=new I32(18),nS=new U16(18),tc=new Array(18);
for(let d=0;dn<NP1;d++){
let ad=0;const nd=d+1;
if(d<9){
na.fill(0);
for(let cl=0;cl<nFS;cl++){
if(!ac[cl])continue;const bs=cl*Z,mb=cl*18;
for(let m=0;m<18;m++){const e=fsSM[mb+m],nc=e>>>4;nC[m]=nc;nB[m]=nc*Z;nS[m]=fsF[nc];tc[m]=twMC[m*16+(e&15)];}
for(let tw=0;tw<Z;tw++){
const ix=bs+tw;if((p1P[ix>>1]>>((ix&1)<<2)&15)!==d)continue;
for(let m=0;m<18;m++){
const nt=tc[m][tw],ni=nB[m]+nt,bi=ni>>1,sh=(ni&1)<<2;
if((p1P[bi]>>sh&15)===15){p1P[bi]=p1P[bi]&~(15<<sh)|nd<<sh;ad++;na[nC[m]]=1;const sm=nS[m];if(sm!==1){const nb=nB[m],tb=nt*16;for(let s=1;s<16;s++)if(sm>>s&1){const si=nb+twC[tb+s],sb=si>>1,ss=(si&1)<<2;if((p1P[sb]>>ss&15)===15){p1P[sb]=p1P[sb]&~(15<<ss)|nd<<ss;ad++;}}}}
}
}
}
[ac,na]=[na,ac];
}else{
for(let cl=0;cl<nFS;cl++){
const bs=cl*Z,mb=cl*18;let ld=0;
for(let tw=0;tw<Z;tw++){
const ix=bs+tw;
if((ix&7)===0&&tw+8<=Z){const w=pU[ix>>>3];if((w&w>>>1&w>>>2&w>>>3&0x11111111)===0){tw+=7;continue;}}
const bi=ix>>1,sh=(ix&1)<<2;if((p1P[bi]>>sh&15)!==15)continue;
if(!ld){for(let m=0;m<18;m++){const e=fsSM[mb+m];nB[m]=(e>>>4)*Z;tc[m]=twMC[m*16+(e&15)];}ld=1;}
for(let m=0;m<18;m++){const ni=nB[m]+tc[m][tw];if((p1P[ni>>1]>>((ni&1)<<2)&15)===d){p1P[bi]=p1P[bi]&~(15<<sh)|nd<<sh;ad++;break;}}
}
}
}
dn+=ad;if(!ad)break;
}
}
const al1=new I32(7),al2=new I32(7);al1[6]=0x3FFFF;al2[6]=0x3FF;
for(let l=0;l<6;l++){let a=0,b=0;for(let m=0;m<18;m++){const f=m/3|0;if(f!==l&&f!==l-3)a|=1<<m;}for(let p=0;p<10;p++){const f=P2M[p]/3|0;if(f!==l&&f!==l-3)b|=1<<p;}al1[l]=a;al2[l]=b;}
const p2F=P2M.map(m=>m/3|0),bEP=mC.map(c=>c.ep),cpR=cpS.r2s,epR=epS.r2s,epA=new U8(12),epB=new U8(12),p1T=new I32(30),p2T=new I32(30);
const gP1=(fl,sl,tw)=>{const e=fsR[sl<<11|fl],ix=(e>>>4)*Z+twC[tw*16+(e&15)];return p1P[ix>>1]>>((ix&1)<<2)&15;};
function mkSt(id,fa){
const cs=[f2c(fa),f2c(cjF(fa,sAx[1])),f2c(cjF(fa,sAx[2]))];cs.push(invC(cs[0]),invC(cs[1]),invC(cs[2]));
const co=cs.map(c=>{const fl=gFl(c),sl=gSl(c),tw=gTw(c);return{fl,sl,tw,d:gP1(fl,sl,tw),cp:p2i(c.cp,8),ep:c.ep};});
const init=co.map((c,i)=>{const b=i>=3?3:0,ax=i%3,c1=co[b+(ax+1)%3],c2=co[b+(ax+2)%3];return{fl0:c.fl,sl0:c.sl,tw0:c.tw,d0:c.d,fl1:c1.fl,sl1:c1.sl,tw1:c1.tw,fl2:c2.fl,sl2:c2.sl,tw2:c2.tw,cp:c.cp,ep:c.ep,ax,inv:i>=3};});
const mkJ=(d1,o)=>{
const io=init[o];if(io.d0>d1)return null;if(d1<=12)return{d1,o,subs:null,mI:0,dn:0};
const subs=[];for(let m0=0;m0<18;m0++){const nf=flM[io.fl0*18+m0],ns=slM[io.sl0*18+m0],nt=twM[io.tw0*18+m0];if(gP1(nf,ns,nt)>d1-1||(!(nf|ns|nt)&&d1>1))continue;subs.push({m0,nf,ns,nt});}
return{d1,o,subs,mI:0,dn:0};
};
const sc=[],e0=[],d1s=[],d2s=[];
for(let d1=0;d1<=13;d1++)for(let o=0;o<6;o++){const j=mkJ(d1,o);if(j)e0.push({j,k:(2*d1-init[o].d0)*16+o});}
e0.sort((a,b)=>a.k-b.k);for(const e of e0)sc.push({j:e.j,cap:1e9,u:0});
for(let d1=14;d1<=15;d1++)for(let o=0;o<6;o++){const j=mkJ(d1,o);if(j)d1s.push({j,k:(2*d1-init[o].d0)*64+d1*4+(o<3?0:2)+o%3});}
d1s.sort((a,b)=>a.k-b.k);
for(let o=0;o<6;o++){const j=mkJ(16,o);if(j)d2s.push({j,k:(32-init[o].d0)*64+o});}
d2s.sort((a,b)=>a.k-b.k);
for(const e of d1s)sc.push({j:e.j,cap:105e4,u:0});
for(const e of d1s)sc.push({j:e.j,cap:1e9,u:0});
for(const e of d2s)sc.push({j:e.j,cap:1e9,u:0});
const ok=ver(fa,[]);return{id,fa,init,sc,si:0,bl:ok?0:99,bm:ok?[]:null,tn:0,dn:ok};
}
function adv(st,bud){
if(st.dn||st.bl<=14){st.dn=1;return 0;}
let nd=0,hd=0,cO=null,cD=0;
function dfs2(rem,lf,cp,ep8,mp,d2){
if(!rem)return!cp&&!ep8&&!mp;
const r1=rem-1,mk=al2[lf],cb=cp*10,eb=ep8*10,mb=mp*10;
for(let p=0;p<10;p++){
if(!(mk>>p&1))continue;
const ncp=cpM2[cb+p],nmp=mpM2[mb+p],ec=cpR[ncp];
if(cpMpP[(ec>>>4)*24+mpC[nmp*16+(ec&15)]]>r1)continue;
const nep=epM2[eb+p],ee=epR[nep],eC=ee>>>4,eS=ee&15;
if(epMpP[eC*24+mpC[nmp*16+eS]]>r1||epCCP[eC*70+ccC[ccT[ncp]*16+eS]]>r1)continue;
p2T[d2]=P2M[p];if(dfs2(r1,p2F[p],ncp,nep,nmp,d2+1))return 1;
}
return 0;
}
function try2(d1,lf,cpK){
const m2=st.bl-1-d1;if(m2<0)return 0;
let cp=cpK,sr=cO.ep;
if(cp<0){cp=cO.cp;for(let i=0;i<d1;i++){const m=p1T[i];cp=cpM[cp*18+m];const ds=sr===epA?epB:epA,be=bEP[m];for(let k=0;k<12;k++)ds[k]=sr[be[k]];sr=ds;}}
else for(let i=0;i<d1;i++){const ds=sr===epA?epB:epA,be=bEP[p1T[i]];for(let k=0;k<12;k++)ds[k]=sr[be[k]];sr=ds;}
const a=sr[8]-8,b=sr[9]-8,c=sr[10]-8,d=sr[11]-8;let mp=0;
if(b<a)mp+=6;if(c<a)mp+=6;if(d<a)mp+=6;if(c<b)mp+=2;if(d<b)mp+=2;if(d<c)mp++;
const ec=cpR[cp];let lb=cpMpP[(ec>>>4)*24+mpC[mp*16+(ec&15)]];if(lb>m2)return 0;
const ep8=p2i(sr,8),ee=epR[ep8],eC=ee>>>4,eS=ee&15;
let h=epMpP[eC*24+mpC[mp*16+eS]];if(h>lb)lb=h;if(lb>m2)return 0;
h=epCCP[eC*70+ccC[ccT[cp]*16+eS]];if(h>lb)lb=h;if(lb>m2)return 0;
for(let d2=lb;d2<=m2;d2++)if(dfs2(d2,lf,cp,ep8,mp,0)){
st.bl=d1+d2;const rw=[];for(let i=0;i<d1;i++)rw.push(p1T[i]);for(let i=0;i<d2;i++)rw.push(p2T[i]);
const sb=sInv[sAx[cO.ax]],mpd=rw.map(m=>sMv[sb*18+m]);st.bm=cO.inv?mpd.reverse().map(invM):mpd;return 1;
}
return 0;
}
function dfsT(rem,lf,f0,s0,t0,f1,s1,t1,f2,s2,t2,cp,dep){
if(++nd>hd)return 1;
const r1=rem-1,rT=st.bl-2-dep,mk=al1[lf],f0b=f0*18,s0b=s0*18,t0b=t0*18,f1b=f1*18,s1b=s1*18,t1b=t1*18,f2b=f2*18,s2b=s2*18,t2b=t2*18,cpb=cp*18;
if(!r1){
for(let m=0;m<18;m++){
if(!(mk>>m&1)||isP2[m]||slM[s0b+m]||twM[t0b+m]||flM[f0b+m])continue;
const ncp=cpM[cpb+m],ec=cpR[ncp];if(cPrun[(ec>>>4)*Z+twC[ec&15]]>rT)continue;
p1T[dep]=m;try2(dep+1,m/3|0,ncp);if(st.bl<=cD)return 1;
}
return 0;
}
const sm0=r1<=7,smT=rT<=7;
for(let m=0;m<18;m++){
if(!(mk>>m&1))continue;
const ns0=slM[s0b+m],nt0=twM[t0b+m];if(sm0&&stP[ns0*Z+nt0]>r1)continue;
const nf0=flM[f0b+m],sf0=ns0<<11|nf0;
if(sm0){if(sfP[sf0]>r1)continue;const te=twR8[nt0];if(tfP[(te>>>3)<<11|flC[nf0*16+(te&7)]]>r1)continue;}
if(!(nf0|ns0|nt0))continue;
if(r1>=2){const e=fsR[sf0],ix=(e>>>4)*Z+twC[nt0*16+(e&15)];if((p1P[ix>>1]>>((ix&1)<<2)&15)>r1)continue;}
let ncp;if(rT<=8){ncp=cpM[cpb+m];const ec=cpR[ncp];if(cPrun[(ec>>>4)*Z+twC[nt0*16+(ec&15)]]>rT)continue;}
const m1=ax1[m],ns1=slM[s1b+m1],nt1=twM[t1b+m1];if(smT&&stP[ns1*Z+nt1]>rT)continue;
const nf1=flM[f1b+m1],sf1=ns1<<11|nf1;
if(smT){if(sfP[sf1]>rT)continue;const te=twR8[nt1];if(tfP[(te>>>3)<<11|flC[nf1*16+(te&7)]]>rT)continue;}
{const e=fsR[sf1],ix=(e>>>4)*Z+twC[nt1*16+(e&15)];if((p1P[ix>>1]>>((ix&1)<<2)&15)>rT)continue;}
const m2=ax2[m],ns2=slM[s2b+m2],nt2=twM[t2b+m2];if(smT&&stP[ns2*Z+nt2]>rT)continue;
const nf2=flM[f2b+m2],sf2=ns2<<11|nf2;
if(smT){if(sfP[sf2]>rT)continue;const te=twR8[nt2];if(tfP[(te>>>3)<<11|flC[nf2*16+(te&7)]]>rT)continue;}
{const e=fsR[sf2],ix=(e>>>4)*Z+twC[nt2*16+(e&15)];if((p1P[ix>>1]>>((ix&1)<<2)&15)>rT)continue;}
if(rT===9){ncp=cpM[cpb+m];const ec=cpR[ncp];if(cPrun[(ec>>>4)*Z+twC[nt0*16+(ec&15)]]>9)continue;}
p1T[dep]=m;if(dfsT(r1,m/3|0,nf0,ns0,nt0,nf1,ns1,nt1,nf2,ns2,nt2,ncp,dep+1)&&(nd>hd||st.bl<=cD))return 1;
}
return 0;
}
function dfsF(rem,lf,f0,s0,t0,dep){
if(++nd>hd)return 1;
if(!rem){if(dep&&isP2[p1T[dep-1]])return 0;try2(dep,lf,-1);return st.bl<=cD;}
if(st.bl-2-dep<=9){
let f1=cO.fl1,s1=cO.sl1,t1=cO.tw1,f2=cO.fl2,s2=cO.sl2,t2=cO.tw2,cp=cO.cp;
for(let i=0;i<dep;i++){const v=p1T[i],m1=ax1[v],m2=ax2[v];f1=flM[f1*18+m1];s1=slM[s1*18+m1];t1=twM[t1*18+m1];f2=flM[f2*18+m2];s2=slM[s2*18+m2];t2=twM[t2*18+m2];cp=cpM[cp*18+v];}
const rt=st.bl-1-dep;if(rt<=9){if(gP1(f1,s1,t1)>rt||gP1(f2,s2,t2)>rt)return 0;const ec=cpR[cp];if(cPrun[(ec>>>4)*Z+twC[t0*16+(ec&15)]]>rt)return 0;}
nd--;return dfsT(rem,lf,f0,s0,t0,f1,s1,t1,f2,s2,t2,cp,dep);
}
const r1=rem-1,mk=al1[lf],f0b=f0*18,s0b=s0*18,t0b=t0*18;
if(!r1){
for(let m=0;m<18;m++){if(!(mk>>m&1)||isP2[m]||slM[s0b+m]||twM[t0b+m]||flM[f0b+m])continue;p1T[dep]=m;try2(dep+1,m/3|0,-1);if(st.bl<=cD)return 1;}
return 0;
}
const sm0=r1<=7;
for(let m=0;m<18;m++){
if(!(mk>>m&1))continue;
const ns0=slM[s0b+m],nt0=twM[t0b+m];if(sm0&&stP[ns0*Z+nt0]>r1)continue;
const nf0=flM[f0b+m],sf0=ns0<<11|nf0;
if(sm0){if(sfP[sf0]>r1)continue;const te=twR8[nt0];if(tfP[(te>>>3)<<11|flC[nf0*16+(te&7)]]>r1)continue;}
if(!(nf0|ns0|nt0))continue;
if(r1>=2){const e=fsR[sf0],ix=(e>>>4)*Z+twC[nt0*16+(e&15)];if((p1P[ix>>1]>>((ix&1)<<2)&15)>r1)continue;}
p1T[dep]=m;if(dfsF(r1,m/3|0,nf0,ns0,nt0,dep+1)&&(nd>hd||st.bl<=cD))return 1;
}
return 0;
}
while(st.si<st.sc.length&&nd<bud&&st.bl>14){
const en=st.sc[st.si],j=en.j;if(j.dn||j.d1>=st.bl){st.si++;continue;}
cD=j.d1;cO=st.init[j.o];
if(!j.subs){hd=bud+3e5;dfsF(cD,6,cO.fl0,cO.sl0,cO.tw0,0);j.dn=1;st.si++;}
else{
while(j.mI<j.subs.length&&nd<bud&&en.u<en.cap&&st.bl>cD){
const sb=j.subs[j.mI],bf=nd;hd=Math.min(bud+3e5,nd+(en.cap-en.u)+2e5);
p1T[0]=sb.m0;dfsF(cD-1,sb.m0/3|0,sb.nf,sb.ns,sb.nt,1);en.u+=nd-bf;j.mI++;if(nd>hd)break;
}
if(j.mI>=j.subs.length)j.dn=1;if(j.dn||en.u>=en.cap)st.si++;
}
}
if(st.si>=st.sc.length||st.bl<=14)st.dn=1;st.tn+=nd;return nd;
}
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const stL=R(IN).sort().filter(id=>E(J(IN,id,'cube.txt'))).map(id=>{const s=F(J(IN,id,'cube.txt'),'utf8').trim();return mkSt(id,U8.from({length:54},(_,i)=>FS.indexOf(s[i])));});
let rem=31e5*stL.length;
for(const s of stL)rem-=adv(s,Math.min(35e4,rem));
while(rem>0){
let bi=-1;for(let i=0;i<stL.length;i++){const s=stL[i];if(s.dn||s.bl<=14)continue;if(bi<0||s.bl>stL[bi].bl||(s.bl===stL[bi].bl&&s.tn<stL[bi].tn))bi=i;}
if(bi<0)break;const s=stL[bi],u=adv(s,Math.min(s.bl>=18?12e5:s.bl===17?7e5:35e4,rem));rem-=u;if(!u)break;
}
for(const s of stL){
while((!s.bm||!ver(s.fa,s.bm))&&!s.dn)adv(s,2e6);
const d=J(OUT,s.id);M(d,{recursive:true});W(J(d,'solution.txt'),(s.bm?s.bm.map(m=>MN[m]).join(' '):'')+'\n');
}
