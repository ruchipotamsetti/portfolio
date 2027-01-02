/**
 * The painted lily pond, drawn with WebGL 2 and no libraries.
 *
 * mount(canvas, scene) paints the scene in, then keeps it moving slowly: leaves
 * part under the pointer, koi come to a hand held in the water, and a press
 * makes a ripple. Lilies open and close through bloom(). It returns null when
 * the browser has no WebGL 2, so the caller can show a still picture.
 *
 * Handy numbers to tune:
 *   nextRing            seconds between the pond's own ripples
 *   ripple(..., v)      how fast a ring spreads (1 is fast, 0.24 is very calm)
 *   POOL, SMALL         where each leaf, lily and koi sits
 */
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const G = hex("#0A3323"),
  M = hex("#839958"),
  B = hex("#F7F4D5"),
  R = hex("#D3968C"),
  T = hex("#105666"),
  K = [0, 0, 0],
  W = [1, 1, 1];
/* roles: water, waterDark, waterLight, waterAccent, padLight, pad, padDark, petalLight, petal, petalDeep, heart, name */
const LIGHTS = {
  day: [
    mix(T, B, 0.3),
    mix(mix(T, G, 0.12), B, 0.05),
    mix(T, B, 0.62),
    mix(R, B, 0.3),
    mix(M, B, 0.42),
    mix(M, B, 0.06),
    mix(M, mix(G, T, 0.4), 0.62),
    mix(B, W, 0.6),
    mix(R, B, 0.4),
    mix(R, [0.72, 0.27, 0.38], 0.42),
    mix(M, B, 0.35),
    G,
  ],
  night: [
    mix(T, B, 0.04),
    mix(T, G, 0.62),
    mix(T, B, 0.36),
    mix(T, R, 0.55),
    mix(M, B, 0.2),
    mix(M, T, 0.22),
    mix(M, mix(G, T, 0.4), 0.74),
    mix(R, B, 0.82),
    mix(R, B, 0.24),
    mix(R, [0.68, 0.24, 0.36], 0.45),
    mix(M, B, 0.3),
    B,
  ],
};
function rng(s) {
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const h2 = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const vn = (x, y) => {
  const i = Math.floor(x),
    j = Math.floor(y);
  let u = x - i,
    v = y - j;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  return (
    (h2(i, j) * (1 - u) + h2(i + 1, j) * u) * (1 - v) + (h2(i, j + 1) * (1 - u) + h2(i + 1, j + 1) * u) * v
  );
};
const fbm = (x, y) =>
  vn(x, y) * 0.57 + vn(x * 2.1 + 7, y * 2.1 + 3) * 0.28 + vn(x * 4.3 + 1, y * 4.3 + 9) * 0.15;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const VS = `#version 300 es
precision highp float;
layout(location=0)in vec4 a;layout(location=1)in vec4 b;layout(location=2)in vec4 c;layout(location=3)in vec4 d;layout(location=4)in float born;uniform float age0;uniform vec4 fish[3];uniform vec4 fishb[3];uniform vec4 ov;out float gr;
uniform vec2 R;uniform float t;uniform vec4 rip[14];uniform float rv[14];uniform vec4 g[60];uniform vec3 P[12];uniform float calm;
out vec2 uv;out vec3 ca;out vec3 cb;out float al;out float sd;out float kd;out float hi;out float ar;
vec3 wave(vec2 p){vec2 o=vec2(0);float l=0.;
 for(int i=0;i<14;i++){vec4 r=rip[i];if(r.w<=0.)continue;float age=(t-r.z)*rv[i];if(age<0.||age>8.)continue;
  vec2 q=(p-r.xy)*vec2(1.,2.1);float D=length(q)+.001;float f=D-age*58.;
  float e=exp(-f*f/2600.)*r.w*exp(-age*.42)*smoothstep(0.,.7,age)*smoothstep(8.,6.,age);float s=sin(f*.085);o+=q/D*vec2(1.,.48)*s*e*12.;l+=cos(f*.085)*e;}
 return vec3(o,l);}
void main(){vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;
 vec2 p=a.xy;vec2 hs=a.zw;float an=b.x;kd=b.y;float gi=b.z;sd=b.w;hi=0.;gr=clamp((age0-born)/.9,0.,1.);if(gr<=0.){gl_Position=vec4(2,2,0,1);return;}
 float nd=length((p-ov.xy)/ov.zw);
 if(kd>3.5){int f=int(gi+.5);vec4 F=fish[f],E=fishb[f];float s=a.x,L=F.w;
  float an0=F.z-E.x*s*1.25+sin(E.y-s*4.6)*.42*s*s;float am=F.z-E.x*s*.6+sin(E.y-s*4.)*.2*s;
  vec2 dr=vec2(cos(am),sin(am)),n=vec2(-dr.y,dr.x);vec2 lp=-dr*s*L+n*(a.y*L);
  float an1=an0+b.x;vec2 l=q*vec2(a.z,a.w)*L;l.y+=(q.x*q.x-.5)*d.y*a.z*L;vec2 e=vec2(l.x*cos(an1)-l.y*sin(an1),l.x*sin(an1)+l.y*cos(an1));
  p=F.xy+(lp+e)*vec2(1.,.62);uv=q;ar=1.;vec3 C=mix(P[int(c.x)],P[int(c.y)],c.z)*(1.+c.w);ca=mix(C,P[0],E.z);cb=ca;al=d.x*E.w*(1.-smoothstep(.8,.9,length((p-ov.xy)/ov.zw)));
  gl_Position=vec4(p/R*2.-1.,0,1)*vec4(1,-1,1,1);return;}
 if(kd>2.5){vec4 r=rip[int(gi+.5)];float age=(t-r.z)*rv[int(gi+.5)];float rad=age*58.-a.x*21.-sd*.12;
  if(r.w<=0.||age<0.||age>7.5||rad<6.){gl_Position=vec4(2,2,0,1);return;}
  float th=an+a.x*.7;vec2 e=vec2(cos(th),sin(th)/2.1);p=r.xy+e*rad;if(length((p-ov.xy)/ov.zw)>.97){gl_Position=vec4(2,2,0,1);return;}an=atan(cos(th)/2.1,-sin(th));float ln=length(vec2(cos(th)/2.1,sin(th)));
  hs=vec2((rad*.085+5.)*ln*(.7+fract(sd)*.8),a.w*(1.+min(rad/160.,1.2)));vec2 l=q*hs;l.y+=(q.x*q.x-.4)*hs.x*.09;
  float s=sin(an),k=cos(an);p+=vec2(l.x*k-l.y*s,l.x*s+l.y*k);uv=q;ar=1.;ca=P[int(c.x)];cb=ca;hi=0.;
  al=min(r.w*1.7,1.)*exp(-age*.32)*smoothstep(.1,.9,age)*smoothstep(7.5,4.,age)*(1.-a.x*.17)*(fract(sd*3.7)<.2?0.:1.);
  gl_Position=vec4(p/R*2.-1.,0,1)*vec4(1,-1,1,1);return;}
 vec2 piv=p;if(gi>=0.)piv=d.zw;
 vec3 w=wave(piv);
 vec2 off=w.xy+calm*vec2(sin(t*.16+piv.y*.021+sd*2.),sin(t*.21+piv.x*.008)*.5)*(gi<0.?4.:1.4);
 if(gi>=0.){vec4 G=g[int(gi+.5)];off+=G.xy;
  if(kd>.5&&kd<1.5){an=mix(-1.5708+(an+1.5708)*.16,an,G.w);hs.y*=mix(1.15,1.,G.w);hs.x*=mix(.86,1.,G.w);}
  vec2 r=(p-piv)*vec2(1.,2.1);float s=sin(G.z),k=cos(G.z);r=vec2(r.x*k-r.y*s,r.x*s+r.y*k);if(kd<.5||kd>1.5)p=piv+r/vec2(1.,2.1);
  if(kd>1.5&&G.w<.5)hs*=0.;}
 else hi=w.z;
 vec2 l=q*hs;if(kd>.5&&kd<1.5)l.x+=hs.x;
 else l.y+=(q.x*q.x-.5)*d.y*hs.x;
 float s=sin(an),k=cos(an);p+=vec2(l.x*k-l.y*s,l.x*s+l.y*k)+off;
 uv=q;ar=hs.x/max(hs.y,.01);
 int i0=int(c.x),i1=int(c.y);vec3 A=P[i0],Z=P[i1];
 if(kd>.5&&kd<1.5){ca=A;cb=mix(A,Z,c.z);}else{ca=mix(A,Z,c.z);cb=ca;}
 float j=c.w;ca=clamp(ca*(1.+j),0.,1.);cb=clamp(cb*(1.+j),0.,1.);al=d.x;
 gl_Position=vec4(p/R*2.-1.,0,1)*vec4(1,-1,1,1);}`;
const FS = `#version 300 es
precision highp float;in float gr;in vec2 uv;in vec3 ca;in vec3 cb;in float al;in float sd;in float kd;in float hi;in float ar;out vec4 o;uniform vec3 P[12];
float h(float n){return fract(sin(n*91.345+sd*47.3)*4375.85);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
void main(){float u=uv.x*.5+.5,v=uv.y;vec3 c=mix(ca,cb,smoothstep(.1,.95,u));float A;
 float br=n1(v*5.+u*.6)*.6+n1(v*11.+30.+u*1.1)*.4;
 if(kd>.5&&kd<1.5){float w=pow(u,.62)*pow(max(1.-u,0.),.66)*2.3;float e=abs(v)/max(w,.001);A=1.-smoothstep(.8,1.02,e+(br-.5)*.42+(n1(u*7.+20.)-.5)*.22);
  c*=.8+br*.38;c=mix(c,cb,(1.-smoothstep(.2,.55,n1(v*7.+9.)))*.4*u);c=mix(c,c*.8,smoothstep(.2,1.,v/max(w,.01))*.55);c+=smoothstep(.55,.95,-v/max(w,.01))*.07;c=mix(c,ca*.86,(1.-smoothstep(0.,.3,u))*.35);}
 else{float en=.17*br+.03;A=smoothstep(0.,.05,u-en*(.4+h(floor(v*4.+9.))))*smoothstep(0.,.07,1.-u-en*1.7*(.3+n1(v*6.+60.)));
  A*=1.-smoothstep(.72,1.,abs(v)+(n1(u*4.+80.)-.5)*.3);
  A*=mix(1.,smoothstep(.16,.44,br+(1.-u)*.4),.75);
  c*=.9+br*.2;c+=(smoothstep(.35,.8,-v)-smoothstep(.35,.9,v))*.022;}
 if(hi!=0.){c=mix(c,P[2],clamp(hi*.85,0.,.7));c=mix(c,P[1],clamp(-hi*.65,0.,.55));}
 A*=al*(gr>=1.?1.:1.-smoothstep(gr*1.15-.12,gr*1.15,u))*min(gr*4.,1.);if(gr>=1.)A=A;o=vec4(c*A,A);}`;

/* ---------- flowers: every petal is a small curved surface, lit from the upper left ---------- */
const FV = `#version 300 es
precision highp float;layout(location=0)in vec2 q;layout(location=1)in vec4 A;layout(location=2)in vec4 B;layout(location=3)in vec4 C;
uniform vec2 R;uniform vec3 at;uniform float open;uniform float grow;uniform vec2 tilt;uniform float flip;uniform float t;
out vec3 N;out vec2 uv;out float kd;out float sd;out float ring;out float zz;
const float SP=.47,CP=.883;
float wd(float u){return pow(max(u,0.),.62)*pow(max(1.-u,0.),.58+.22*fract(B.w*3.1))*1.62;}
vec3 P(float u,float v){
 float o=clamp(open*1.25-C.w*.25,0.,1.);o=o*o*(3.-2.*o);
 float el=mix(C.z,A.y,o),bend=mix(.86,B.x,o),tip=B.y*o;
 float rr=C.x,z=C.y,st=u/9.;for(int i=0;i<9;i++){float k=(float(i)+.5)*st;float th=el-bend*.5+bend*k-tip*smoothstep(.72,1.,k);rr+=cos(th)*st*A.z;z+=sin(th)*st*A.z;}
 float th=el-bend*.5+bend*u-tip*smoothstep(.72,1.,u);
 float w=A.w*wd(u)*mix(1.12,1.,o);float cup=mix(1.25,.42+.25*fract(B.w*7.7),o);
 float ruff=.035*sin(u*9.+B.w*9.)*v*v*v*(1.-abs(2.*u-1.))*step(B.z,.5);
 vec3 rad=vec3(cos(A.x),sin(A.x),0.),tan_=vec3(-rad.y,rad.x,0.),nn=rad*(-sin(th))+vec3(0,0,cos(th));
 return rad*rr+vec3(0,0,z)+tan_*(w*v*(1.-.12*v*v))+nn*(cup*w*(v*v-.12)+ruff*A.w*3.);}
vec3 T(vec3 p){float a=tilt.x,b=tilt.y;p=vec3(p.x*cos(a)+p.z*sin(a),p.y,-p.x*sin(a)+p.z*cos(a));p=vec3(p.x,p.y*cos(b)+p.z*sin(b),-p.y*sin(b)+p.z*cos(b));return p;}
void main(){float u=q.x,v=q.y,e=.02;vec3 p=T(P(u,v)),pu=T(P(min(u+e,1.),v))-T(P(max(u-e,0.),v)),pv=T(P(u,v+.05))-T(P(u,v-.05));
 N=normalize(cross(pu,pv)+1e-6);uv=q;kd=B.z;sd=B.w;ring=C.w;zz=p.z;
 p*=at.z*grow;vec2 sc=vec2(p.x,p.y*SP-flip*p.z*CP);if(flip<0.)sc.x+=sin(sc.y*.11+t*.5)*at.z*.018;
 float d=(p.y*CP+p.z*SP)/at.z;
 gl_Position=vec4((at.xy+sc)/R*2.-1.,-d*.3,1)*vec4(1,-1,1,1);}`;
/* gouache: five flat mixtures from shade to light, warm in the sun and violet in the shade */
const TONE = `
uniform float night;
vec3 pick(vec3 a,vec3 b,vec3 c,vec3 d,vec3 e,float l){float k=clamp(l,0.,.999)*4.;float f=smoothstep(.28,.72,fract(k));int i=int(k);vec3 x=i==0?a:i==1?b:i==2?c:d,y=i==0?b:i==1?c:i==2?d:e;return mix(x,y,f);}
vec3 petalTone(float l,float u,float inn){
 vec3 c=pick(vec3(.50,.36,.55),vec3(.73,.45,.57),vec3(.88,.62,.65),vec3(.96,.80,.76),vec3(1.,.93,.86),l);
 c=mix(c,vec3(.82,.42,.46),smoothstep(.55,1.,u)*(inn>.5?.30:.46)*(1.-.4*l));
 c=mix(c,vec3(.90,.86,.62),(1.-smoothstep(.0,.30,u))*.5);return mix(c,c*vec3(.86,.84,.88),night*.6);}
vec3 leafTone(float l){vec3 c=pick(vec3(.12,.27,.33),vec3(.20,.41,.38),vec3(.38,.53,.34),vec3(.58,.67,.37),vec3(.78,.80,.50),l);return mix(c,c*vec3(.74,.86,.98),night*.6);}
vec3 goldTone(float l){vec3 c=pick(vec3(.56,.34,.30),vec3(.76,.49,.24),vec3(.90,.66,.26),vec3(.97,.81,.40),vec3(1.,.93,.66),l);return mix(c,c*.86,night*.6);}
`;
const FF = `#version 300 es
precision highp float;in vec3 N;in vec2 uv;in float kd;in float sd;in float ring;in float zz;out vec4 o;uniform float fade;${TONE}
void main(){float u=uv.x;vec3 n=normalize(N);bool inner=dot(n,vec3(0.,.883,.47))>0.;if(!inner)n=-n;
 float lam=clamp(dot(n,normalize(vec3(-.55,-.12,.82)))*.62+.40,0.,1.)*mix(.55,1.,smoothstep(0.,.6,u+.12*ring));
 vec3 c=kd<.5?petalTone(lam,u,inner?1.:0.):kd<1.5?leafTone(lam*.9):goldTone(lam*.55+.5*u);o=vec4(c*fade,fade);}`;
/* one dab of paint, laid along the petal it sits on */
const DV = FV.replace(
  "layout(location=0)in vec2 q;",
  "layout(location=0)in vec4 D;layout(location=4)in vec2 J;",
)
  .replace(
    "out vec3 N;out vec2 uv;out float kd;out float sd;out float ring;out float zz;",
    "out vec2 uv;out vec3 col;out float sd;out float al;" + TONE,
  )
  .replace(
    /void main\(\)\{[\s\S]*$/,
    () => `void main(){vec2 k=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;float u=D.x,v=D.y,e=.03;
 vec3 p=T(P(u,v)),a=T(P(min(u+e,1.),v)),b=T(P(max(u-e,0.),v)),c1=T(P(u,v+.08)),c2=T(P(u,v-.08));
 vec3 pu=a-b,n=normalize(cross(pu,c1-c2)+1e-6);bool inner=dot(n,vec3(0.,CP,SP))>0.;if(!inner)n=-n;
 float lam=clamp(dot(n,normalize(vec3(-.55,-.12,.82)))*.62+.40,0.,1.)*mix(.55,1.,smoothstep(0.,.6,u+.12*C.w))+J.x;
 col=B.z<.5?petalTone(lam,u,inner?1.:0.):B.z<1.5?leafTone(lam*.9):goldTone(lam*.5+.55*u);
 vec2 s=vec2(p.x,p.y*SP-p.z*CP),su=vec2(pu.x,pu.y*SP-pu.z*CP),sv=vec2((c1-c2).x,(c1-c2).y*SP-(c1-c2).z*CP);
 float L=length(su)/(min(u+e,1.)-max(u-e,0.))*D.z;float wv=abs(sv.x*su.y-sv.y*su.x)/max(length(su),1e-4)/.16*D.w;
 vec2 d=normalize(su+1e-5);float ca=cos(J.y),sa=sin(J.y);d=vec2(d.x*ca-d.y*sa,d.x*sa+d.y*ca);
 float hl=max(L,.035),hw=clamp(wv,.012,.075);s+=d*k.x*hl+vec2(-d.y,d.x)*k.y*hw;
 uv=k;sd=fract(B.w*3.7+D.x*17.3+D.y*9.1)*40.;al=1.;s*=at.z*grow;
 float dp=(p.y*CP+p.z*SP)+.055;gl_Position=vec4((at.xy+s)/R*2.-1.,-dp*.3,1)*vec4(1,-1,1,1);}`,
  );
const DF = `#version 300 es
precision highp float;in vec2 uv;in vec3 col;in float sd;in float al;out vec4 o;
float h(float n){return fract(sin(n*91.345+sd*47.3)*4375.85);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
void main(){float u=uv.x*.5+.5,v=uv.y;float b=n1(v*4.+u*.5)*.6+n1(v*10.+30.)*.4;
 float A=smoothstep(.0,.07,u-.16*n1(v*5.+9.))*smoothstep(0.,.08,1.-u-.26*n1(v*7.+60.));A*=1.-smoothstep(.70,.98,abs(v)+(n1(u*4.+80.)-.5)*.34);
 A*=mix(1.,smoothstep(.12,.34,b+(1.-u)*.55),.8);vec3 c=col*(.955+.09*b);A*=al;o=vec4(c*A,A);}`;
/* leaves, stems and the marks where they meet the water: a=(r,angle,length,width) b=(turn,tone,seed,kind) */
const LV = `#version 300 es
precision highp float;layout(location=0)in vec4 a;layout(location=1)in vec4 b;uniform vec2 R;uniform vec3 at;uniform float rot;uniform float sd0;uniform float grow;uniform vec4 shade;uniform vec4 stem;uniform float t;uniform vec3 P[12];out vec2 uv;out vec3 col;out float sd;out float al;${TONE}
void main(){vec2 k=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;float kd=b.w;uv=k;sd=b.z*40.;al=1.;vec2 s,d;float hl=a.z,hw=a.w;
 float g=clamp(grow*1.7-(kd<4.5?a.x*.45:a.x*.5)-b.z*.25,0.,1.);if(g<=0.){gl_Position=vec4(2,2,0,1);return;}hl*=.35+.65*g;
 if(kd<4.5){float w=a.y+rot;vec2 rd=vec2(cos(w),sin(w)),tg=vec2(-rd.y,rd.x);bool tan_=kd>.5&&kd<3.5;vec2 m=tan_?tg:rd;float ca=cos(b.x),sa=sin(b.x);m=vec2(m.x*ca-m.y*sa,m.x*sa+m.y*ca);
  float lift=.085*smoothstep(.70,1.,a.x)*(.35+.65*sin(w*3.+sd0)*sin(w*2.-sd0))+.03*smoothstep(.75,1.,a.x);
  if(kd>1.5)lift=0.;
  vec2 q=rd*a.x;s=vec2(q.x,q.y*.47-lift*.88);vec2 pd=vec2(m.x,m.y*.47);float pl=length(pd);d=pd/pl;hl*=pl;hw*=mix(1.,.66,abs(d.x));
  float l=.50-.20*rd.x*a.x-.27*rd.y*a.x+b.y;l+=lift*1.9*(rd.y<0.?1.:-.4);
  float sh=length((q-shade.xy)*vec2(1.,1.15))/max(shade.z,.001);l-=shade.w*(1.-smoothstep(.55,1.12,sh));
  col=leafTone(l);
  if(kd>.5&&kd<1.5&&rd.y>.05){s.y+=.034;col=leafTone(.10+b.y*.5);hw*=1.15;}
  if(kd>1.5&&kd<2.5){s+=vec2(.05,.075);col=P[1]*.72;al=stem.z>.5?.16:.62;}
  if(kd>2.5&&kd<3.5){s.y+=.05+.004*sin(t*.5+w*3.);col=mix(P[2],vec3(1.),.42);al=stem.z>.5?0.:.72;}
  if(kd>3.5){col=mix(leafTone(l+.26),vec3(.93,.90,.62),.18);}
  s*=at.z;hl*=at.z;hw*=at.z;}
 else if(kd<5.5){float u=a.x;s=vec2(stem.x*u*u,-stem.y*u);d=normalize(vec2(2.*stem.x*u,-stem.y));s+=vec2(-d.y,d.x)*a.y*at.z;hl*=stem.y;hw*=at.z;col=mix(leafTone(.55+b.y-a.y*9.),vec3(.62,.45,.42),.22);}
 else if(kd<6.5){s=vec2(cos(a.y),sin(a.y)*.42)*a.x*at.z;d=normalize(vec2(-sin(a.y),cos(a.y)*.42));hl*=at.z;hw*=at.z;col=mix(P[2],vec3(1.),.4);al=.7;}
 else{s=vec2(sin(a.x*9.+t*.5)*.05*at.z+a.y*at.z,a.x*stem.y*.62);d=vec2(1.,0.);hl*=at.z;hw*=at.z;col=mix(a.x>.62?vec3(.70,.46,.52):leafTone(.3),P[1],.45);al=.5*(1.-a.x*.6);}
 vec2 p=at.xy+s+d*k.x*hl+vec2(-d.y,d.x)*k.y*hw;gl_Position=vec4(p/R*2.-1.,0,1)*vec4(1,-1,1,1);}`;
function leafDabs(rg) {
  const o = [],
    j = () => rg() - 0.5,
    cut = (rr, a) => {
      a = Math.abs(Math.atan2(Math.sin(a), Math.cos(a)));
      return a < 0.06 + 0.13 * rr * rr + 0.26 * Math.pow(Math.max(rr - 0.72, 0) / 0.28, 2.4) && rr > 0.07;
    };
  const sx = rg() * 30,
    put = (rr, a, l, w, tn, tone, kd) => o.push(rr, a, l, w, tn, tone, rg(), kd);
  for (let i = 0; i < 54; i++) put(Math.sqrt(rg()) * 1.0, rg() * 6.283, 0.17, 0.05, j() * 0.3, 0, 2);
  for (let i = 0; i < 46; i++) {
    const a = rg() * 6.283;
    if (cut(1, a)) continue;
    put(1.0, a, 0.1, 0.026, j() * 0.1, j() * 0.1, 1);
  }
  /* clumps of the same mixture, the way a loaded brush leaves them */
  const cl = (rr, a) => (vn(Math.cos(a) * rr * 2.6 + sx, Math.sin(a) * rr * 2.6 + sx) - 0.5) * 0.62,
    fold = (a) => Math.sin(a * 11) * 0.075;
  for (let i = 0; i < 230; i++) {
    const a = rg() * 6.283,
      rr = Math.min(Math.sqrt(rg()), 0.88);
    if (cut(Math.min(rr + 0.08, 1), a)) continue;
    put(rr, a, 0.16, 0.085, j() * 0.5, cl(rr, a) * 0.7 - 0.05, 0.3);
  }
  for (let L = 0; L < 3; L++)
    for (let i = 0; i < [190, 230, 130][L]; i++) {
      const ln = [0.17, 0.12, 0.085][L],
        w = [0.062, 0.036, 0.022][L],
        a = rg() * 6.283,
        rr = Math.min(Math.sqrt(rg()), 1 - ln * 0.72);
      if (cut(rr + ln * 0.6, a) || cut(rr, a)) continue;
      put(
        rr,
        a,
        ln,
        w,
        j() * 0.34,
        cl(rr, a) + fold(a) * Math.min(1, rr * 2) + j() * 0.13 + (L == 2 ? 0.09 * Math.sign(j()) : 0),
        0,
      );
    }
  for (let v = 0; v < 11; v++) {
    const a = ((v + 0.5) / 11) * 6.283 + j() * 0.08;
    if (cut(0.5, a)) continue;
    for (let q = 0; q < 4; q++)
      if (rg() < 0.86) put(0.18 + q * 0.2, a + j() * 0.02, 0.1, 0.0095 - 0.0012 * q, j() * 0.06, 0, 4);
  }
  for (let i = 0; i < 66; i++) {
    const a = rg() * 6.283;
    if (cut(0.97, a)) continue;
    put(0.965, a, 0.085, 0.02, j() * 0.12, 0.04 + j() * 0.16, 0.6);
  }
  for (let i = 0; i < 30; i++) {
    const a = -0.1 + rg() * 3.3;
    put(1.05 + rg() * 0.07, a, 0.075 + rg() * 0.06, 0.0085 + rg() * 0.006, j() * 0.06, 0, 3);
  }
  return new Float32Array(o);
}
function stemDabs(rg) {
  const o = [],
    j = () => rg() - 0.5,
    put = (...x) => o.push(...x);
  for (let i = 0; i < 10; i++) put(0.08 + i * 0.11, j() * 0.3, 0.13 + rg() * 0.05, 0.028, 0, 0, rg(), 7);
  for (let i = 0; i < 30; i++) {
    const u = i / 29;
    put(u, j() * 0.034, 0.06, 0.032, 0, j() * 0.2, rg() * 0.5, 5);
  }
  for (let i = 0; i < 18; i++) {
    const u = rg();
    put(u, -0.022 + j() * 0.012, 0.045, 0.01, 0, 0.24 + j() * 0.1, rg() * 0.5, 5);
  }
  for (let i = 0; i < 20; i++) put(0.15 + rg() * 0.16, rg() * 6.283, 0.06, 0.011, 0, 0, rg() * 0.4, 6);
  return new Float32Array(o);
}
/* dabs for a whole flower: petal by petal, broad marks first, then smaller ones that catch the light */
function petalDabs(rg, F) {
  const o = [],
    j = () => rg() - 0.5;
  for (let i = 0; i < F.length; i += 12) {
    const A = F.subarray(i, i + 12),
      kd = A[6];
    const put = (u, v, l, w, tn, turn) => {
      o.push(u, v, l, w);
      for (let q = 0; q < 12; q++) o.push(A[q]);
      o.push(tn, turn);
    };
    if (kd > 1.5) {
      put(0.45, 0, 0.42, 1.5, j() * 0.2, 0);
      put(0.86, 0, 0.13, 2.8, 0.2 + j() * 0.2, j() * 0.4);
      continue;
    }
    const n = kd < 0.5 ? 1 : 0.8;
    const base = j() * 0.1;
    for (let q = 0; q < 20 * n; q++)
      put(0.06 + 0.86 * rg(), j() * 1.5, 0.135, 0.26, base + j() * 0.16, j() * 0.22);
    for (let q = 0; q < 22 * n; q++)
      put(0.12 + 0.82 * rg(), j() * 1.7, 0.095, 0.13, base + j() * 0.3, j() * 0.26);
    for (let q = 0; q < 9 * n; q++)
      put(
        0.35 + 0.6 * rg(),
        (rg() < 0.5 ? -1 : 1) * (0.74 + rg() * 0.2),
        0.085,
        0.075,
        0.14 + j() * 0.2,
        j() * 0.12,
      );
  }
  return new Float32Array(o);
}
function flower(rg) {
  const o = [];
  const put = (phi, el, len, w, bend, tip, kd, r0, z0, cl, ring) =>
    o.push(phi, el, len, w, bend, tip, kd, rg() * 30, r0, z0, cl, ring);
  const ring = (n, off, el, len, w, bend, tip, kd, r0, z0, cl, rk) => {
    for (let i = 0; i < n; i++) {
      const j = () => rg() - 0.5;
      put(
        rk > 0.7 ? off - 0.9 + (i / (n - 1)) * 2.6 + j() * 0.1 : off + (i / n) * 6.2832 + j() * 0.2,
        el + j() * 0.13,
        len * (1 + j() * 0.13),
        w * (1 + j() * 0.16),
        bend + j() * 0.16,
        tip + j() * 0.3,
        kd,
        r0,
        z0,
        cl + j() * 0.04,
        rk,
      );
    }
  };
  ring(4, 0.5, 0.1, 0.98, 0.25, 0.3, 0.35, 1, 0.05, -0.02, 1.36, 0);
  ring(8, 0.1, 0.22, 1.02, 0.31, 0.6, 0.4, 0, 0.055, 0.0, 1.34, 0.05);
  ring(8, 0.5, 0.5, 0.96, 0.3, 0.74, 0.34, 0, 0.05, 0.02, 1.38, 0.3);
  ring(7, 0.2, 0.78, 0.82, 0.27, 0.74, 0.24, 0, 0.045, 0.035, 1.42, 0.55);
  ring(5, -2.6, 0.98, 0.6, 0.21, 0.6, 0.1, 0, 0.05, 0.045, 1.46, 0.8);
  for (let i = 0; i < 86; i++) {
    const k = i / 86;
    put(
      rg() * 6.2832,
      0.5 + k * 1.0 + rg() * 0.12,
      0.36 + 0.08 * (1 - k) + rg() * 0.05,
      0.028 + rg() * 0.01,
      0.9,
      -0.5,
      2,
      0.03 + 0.05 * rg(),
      0.05,
      1.5,
      0.9,
    );
  }
  return new Float32Array(o);
}
function paint(W, H, S) {
  const r = rng(S.seed || 11),
    out = [];
  let bt = 0;
  const put = (x, y, hl, hw, an, kind, gi, ra, rb, m, j, al, cv, px, py) =>
    out.push(x, y, hl, hw, an, kind, gi, r() * 50, ra, rb, m, j, al, cv, px || 0, py || 0, bt);
  const k = S.k || 1,
    [ox, oy, oa, ob] = S.oval;
  const nd = (x, y) => Math.hypot((x - ox) / oa, (y - oy) / ob),
    rim = (x, y) => {
      const n = Math.atan2((y - oy) / ob, (x - ox) / oa);
      return (
        0.96 +
        0.16 * (fbm(n * 1.7 + 9, 4.2) - 0.5) +
        0.09 * (vn((y * 0.16) / k + 40, x > ox ? 3 : 8) - 0.5) * Math.abs(Math.cos(n))
      );
    };
  /* painter's order: the far edge first, sweeping toward you */
  const wb = (x, y, o) => o + 1.5 * cl((y - oy + ob) / (2 * ob)) + (0.35 * Math.abs(x - ox)) / oa + r() * 0.3;
  const water = (n, len, wid, al, o, g) => {
    for (let i = 0; i < n; i++) {
      const x = ox + (r() * 2 - 1) * oa * 1.06,
        y = oy + (r() * 2 - 1) * ob * 1.06,
        q = nd(x, y),
        L = rim(x, y);
      if (q > L || (q > L - 0.1 && r() < 0.35)) continue;
      const near = cl((y - oy + ob) / (2 * ob)),
        re = fbm((x * 0.0062) / k + (S.sx || 0), (y * 0.0028) / k),
        sk = fbm((x * 0.004) / k + 50, (y * 0.014) / k + (S.sy || 0));
      let ra = 0,
        rb = 0,
        m = 0;
      const deep = re + 0.16 * (near - 0.35) + 0.1 * (1 - q);
      if (deep > 0.56) {
        rb = 1;
        m = cl((deep - 0.56) * 6 + r() * 0.2);
      } else if (sk > 0.45 || q > 0.86) {
        rb = 2;
        m = cl(Math.max((sk - 0.45) * 4.4, (q - 0.82) * 2.2) + r() * 0.2);
      }
      if (r() < 0.055 * g) {
        rb = 3;
        m = 0.35 + r() * 0.4;
      }
      const d = 0.62 + 0.6 * near,
        hl = len * d * (0.5 + r() * 0.85) * k * (q > 0.86 ? 0.72 : 1),
        hw = wid * d * (0.6 + r() * 0.7) * k * (q > 0.88 ? 0.5 : 1);
      /* strokes follow the curve of the pool a little */
      const an = (r() - 0.5) * 0.12 - 0.14 * ((x - ox) / oa) * ((y - oy) / ob);
      bt = wb(x, y, o);
      put(x, y, hl, hw, an, 0, -1, ra, rb, m, (r() - 0.5) * 0.12, al, (r() - 0.5) * 0.16);
    }
  };
  const A = (oa * ob) / 100000 / (k * k);
  water(900 * A, 70, 19, 1, 0, 0);
  water(900 * A, 56, 13, 1, 0.35, 0);
  water(1700 * A, 40, 7.5, 0.94, 0.6, 1);
  for (let i = 0; i < 420 * A; i++) {
    const x = ox + (r() * 2 - 1) * oa * 0.9,
      y = oy + (r() * 2 - 1) * ob * 0.9;
    if (nd(x, y) > 0.9 || fbm(x * 0.006 + 20, y * 0.016) < 0.5) continue;
    const d = 0.55 + (0.7 * (y - oy + ob)) / (2 * ob);
    bt = 1.5 + r() * 0.6;
    put(
      x,
      y,
      (10 + r() * 24) * d * k,
      (1.4 + r() * 2) * d * k,
      (r() - 0.5) * 0.08,
      0,
      -1,
      2,
      2,
      1,
      0.06,
      0.8,
      0,
    );
  }
  /* koi: a.x along the body (0 nose, 1 tail root), a.y across, lengths as parts of the fish */
  const kw = (u) => 0.2 * Math.pow(Math.max(u, 0), 0.42) * Math.pow(Math.max(1.07 - u, 0), 0.78);
  for (let f = 0; f < 3; f++) {
    bt = 1.9 + f * 0.2;
    for (let i = 0; i < 46; i++) {
      const u = 0.04 + r() * 0.9;
      put(
        u + 0.05,
        (r() - 0.5) * 1.3 * kw(u) + 0.05,
        0.075,
        0.02,
        (r() - 0.5) * 0.15,
        4,
        f,
        1,
        1,
        0,
        -0.1,
        0.32,
        0,
      );
    }
    for (const q of [-1, 1]) {
      for (let i = 0; i < 7; i++)
        put(
          0.3 + i * 0.012,
          q * (0.1 + i * 0.012),
          0.062,
          0.012,
          3.14159 - q * (0.75 + i * 0.13),
          4,
          f,
          7,
          8,
          0.4,
          0,
          0.72,
          0.2,
        );
    }
    for (let i = 0; i < 16; i++) {
      const v = i / 15 - 0.5;
      put(
        1.07 + 0.05 * Math.abs(v),
        v * 0.16,
        0.1,
        0.015,
        3.14159 - v * 1.15,
        4,
        f,
        7,
        f == 1 ? 8 : 9,
        0.25 + r() * 0.4,
        0,
        0.8,
        (r() - 0.5) * 0.3,
      );
    }
    for (let L = 0; L < 2; L++)
      for (let i = 0; i < (L ? 190 : 90); i++) {
        const u = L ? Math.pow(r(), 0.9) : (i / 90) * 0.99,
          v = r() * 2 - 1,
          w = kw(u),
          n = fbm(u * 3.6 + f * 7.7, v * 0.9 + f * 3.1);
        const patch = n > [0.47, 0.36, 0.55][f] && u > 0.06;
        put(
          u,
          v * w * (L ? 0.84 : 0.6),
          L ? 0.05 * (1 - 0.3 * u) : 0.06,
          L ? 0.013 : 0.034 * Math.min(1, w * 9),
          (r() - 0.5) * 0.12 + v * (u < 0.3 ? 0.35 : -0.12),
          4,
          f,
          patch ? 9 : 7,
          8,
          patch ? 0.05 + r() * 0.4 : 0.04 + r() * 0.16 + 0.3 * Math.abs(v),
          (r() - 0.5) * 0.09,
          1,
          0,
        );
      }
    for (let i = 0; i < 14; i++)
      put(0.28 + i * 0.034, (r() - 0.5) * 0.012, 0.035, 0.007, 0, 4, f, 7, 2, 0.2, 0.05, 0.9, 0);
    for (const q of [-1, 1]) put(0.085, q * 0.052, 0.0075, 0.0075, 0, 4, f, 1, 1, 0, -0.6, 1, 0);
  }
  for (let i = 0; i < 14; i++)
    for (let g = 0; g < 4; g++)
      for (let j = 0; j < 34; j++) {
        bt = 0;
        const c = g % 2 ? 1 : 2;
        put(g, 0, 1, 1.5 + r() * 1.5, ((j + r() * 0.5) / 34) * 6.283, 3, i, c, c, 0, 0, 1, 0);
      }
  const nWater = out.length / 17;
  const groups = [];
  let t0 = 2.1;
  const items = [...S.pads.map((p) => ({ t: 0, p })), ...S.lilies.map((p) => ({ t: 1, p }))].sort(
    (a, b) => a.p[1] + (a.t ? a.p[2] * 0.6 : 0) - (b.p[1] + (b.t ? b.p[2] * 0.6 : 0)),
  );
  for (const it of items) {
    const p = it.p,
      o = it.t ? (p[3] ?? 1) : 1,
      h = it.t ? p[6] || 0 : 0;
    groups.push({
      h,
      dx: p[7] || 0,
      x: p[0] + (h ? p[7] || 0 : 0),
      y: p[1] - h,
      r: p[2],
      lily: it.t,
      rot: it.t ? 0 : (p[3] ?? 0.6),
      sd: r() * 40,
      lx: it.t ? (p[4] ?? 0) : 0,
      ly: it.t ? (p[5] ?? 0) : 0,
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
      a: 0,
      va: 0,
      open: o,
      to: o,
      at: it.t ? S.lt + groups.length * 0.13 : t0 + groups.length * 0.13,
    });
  }
  groups.forEach((g) => {
    if (g.lily && !g.h) {
      let b = null,
        d = 1e9;
      for (const p of groups)
        if (!p.lily) {
          const e = Math.hypot(p.x - g.x, (p.y - g.y - g.r * 0.15) * 2) / p.r;
          if (e < d) {
            d = e;
            b = p;
          }
        }
      g.on = d < 1.1 ? b : null;
      if (g.on) g.on.top = g;
    }
  });
  return { oval: [ox, oy, oa, ob], data: new Float32Array(out), nWater, n: out.length / 17, groups };
}

export function mount(cv, S) {
  const gl = cv.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
    preserveDrawingBuffer: !!S.still,
  });
  if (!gl) return null;
  const W = S.w,
    H = S.h,
    dpr = S.dpr || Math.min(devicePixelRatio || 1, 1.5);
  cv.width = W * dpr;
  cv.height = H * dpr;
  const prog = (v, f) => {
    const p = gl.createProgram();
    for (const [t, s] of [
      [gl.VERTEX_SHADER, v],
      [gl.FRAGMENT_SHADER, f],
    ]) {
      const o = gl.createShader(t);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o));
      gl.attachShader(p, o);
    }
    gl.linkProgram(p);
    return p;
  };
  const p1 = prog(VS, FS),
    sc = paint(W, H, S);
  const pf = prog(FV, FF),
    pl = prog(LV, DF),
    pd = prog(DV, DF);
  const U = (p) => new Proxy({}, { get: (o, n) => o[n] ?? (o[n] = gl.getUniformLocation(p, n)) }),
    u1 = U(p1),
    uf = U(pf),
    ul = U(pl),
    ud = U(pd);
  const va = gl.createVertexArray();
  gl.bindVertexArray(va);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, sc.data, gl.STATIC_DRAW);
  for (let i = 0; i < 5; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribDivisor(i, 1);
  }
  const vbo = gl.getParameter(gl.ARRAY_BUFFER_BINDING);
  const at = (s) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    for (let i = 0; i < 4; i++) gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 68, s * 68 + i * 16);
    gl.vertexAttribPointer(4, 1, gl.FLOAT, false, 68, s * 68 + 64);
  };
  const NU = 16,
    NV = 8,
    gd = [];
  for (let i = 0; i < NU; i++)
    for (let j = 0; j < NV; j++) {
      const a = i / NU,
        b = (i + 1) / NU,
        c = (j / NV) * 2 - 1,
        d = ((j + 1) / NV) * 2 - 1;
      gd.push(a, c, b, c, a, d, b, c, b, d, a, d);
    }
  const gb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, gb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(gd), gl.STATIC_DRAW);
  const vbo_ = (d, st, at) => {
    const a = gl.createVertexArray();
    gl.bindVertexArray(a);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    for (const [l, n, o] of at) {
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, n, gl.FLOAT, false, st, o);
      gl.vertexAttribDivisor(l, 1);
    }
    return a;
  };
  sc.groups.forEach((g) => {
    const rr = rng(Math.round(g.sd * 1000) + 3);
    if (!g.lily) {
      const d = leafDabs(rr);
      g.n = d.length / 8;
      g.vao = vbo_(d, 32, [
        [0, 4, 0],
        [1, 4, 16],
      ]);
      return;
    }
    const d = flower(rr);
    g.n = d.length / 12;
    g.vao = vbo_(d, 48, [
      [1, 4, 0],
      [2, 4, 16],
      [3, 4, 32],
    ]);
    gl.bindBuffer(gl.ARRAY_BUFFER, gb);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const e = petalDabs(rr, d);
    g.dn = e.length / 18;
    g.dao = vbo_(e, 72, [
      [0, 4, 0],
      [1, 4, 16],
      [2, 4, 32],
      [3, 4, 48],
      [4, 2, 64],
    ]);
    if (g.h) {
      const f = stemDabs(rr);
      g.sn = f.length / 8;
      g.sao = vbo_(f, 32, [
        [0, 4, 0],
        [1, 4, 16],
      ]);
    }
  });
  let nite = S.light === "night" ? 1 : 0,
    niteTo = nite;
  let cur = LIGHTS[S.light || "evening"].map((c) => c.slice()),
    from = cur,
    to = cur,
    ft = -9;
  const rip = new Float32Array(56),
    rv = new Float32Array(14).fill(1),
    gu = new Float32Array(240);
  let ri = 0,
    t = 0,
    last = 0,
    raf = 0,
    dead = false,
    ptr = null,
    vis = true;
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  const calm = () => (S.still || mq.matches ? 0 : 1);
  const all0 = () => S.still || mq.matches;
  function draw() {
    const f = cl((t - ft) / 2.2),
      e = f * f * (3 - 2 * f);
    cur = to.map((c, i) => mix(from[i], c, e));
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    nite += (niteTo - nite) * 0.04;
    if (all0()) nite = niteTo;
    const pal = new Float32Array(cur.flat());
    const st = () => {
      gl.useProgram(p1);
      gl.bindVertexArray(va);
      gl.uniform2f(u1.R, W, H);
      gl.uniform1f(u1.t, t);
      gl.uniform1f(u1.calm, calm());
      gl.uniform4fv(u1.rip, rip);
      gl.uniform1fv(u1.rv, rv);
      gl.uniform4fv(u1.g, gu);
      gl.uniform3fv(u1.P, pal);
      gl.uniform1f(u1.age0, (S.still && !S.birth) || mq.matches ? 99 : t);
      gl.uniform4fv(u1.ov, sc.oval);
      gl.uniform4fv(u1.fish, fa);
      gl.uniform4fv(u1.fishb, fb);
    };
    if (!S.dry) {
      st();
      at(0);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, sc.nWater);
    }
    const all = (S.still && !S.birth) || mq.matches,
      gz = (g, d) => (all ? 1 : cl((t - g.at) / d)),
      ease = (x) => x * x * (3 - 2 * x);
    const lu = (g, gr) => {
      gl.useProgram(pl);
      gl.uniform2f(ul.R, W, H);
      gl.uniform3fv(ul.P, pal);
      gl.uniform1f(ul.night, nite);
      gl.uniform1f(ul.t, calm() ? t : 0);
      gl.uniform1f(ul.sd0, g.sd);
      gl.uniform1f(ul.grow, gr);
    };
    const bob = (g) => (calm() ? Math.sin(t * 0.26 + (g.on || g).sd) * 0.8 : 0);
    const leaf = (g) => {
      const gr = gz(g, 2.4);
      if (gr <= 0) return;
      lu(g, gr);
      gl.bindVertexArray(g.vao);
      gl.uniform1f(ul.rot, g.rot + g.a);
      gl.uniform3f(ul.at, g.x + g.ox, g.y + g.oy + bob(g), g.r);
      const f = g.top;
      f
        ? gl.uniform4f(
            ul.shade,
            (f.x - g.x) / g.r + (0.13 * f.r) / g.r,
            (f.y - g.y) / g.r / 0.47 + (0.2 * f.r) / g.r,
            (f.r / g.r) * (0.42 + 0.42 * f.open),
            0.46 * ease(gz(f, 2.6)),
          )
        : gl.uniform4f(ul.shade, 0, 0, 0.001, 0);
      gl.uniform4f(ul.stem, 0, 0, S.dry ? 1 : 0, 0);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, g.n);
    };
    const lily = (g) => {
      const gr = ease(gz(g, 2.6));
      if (gr <= 0) return;
      const sw = calm() ? Math.sin(t * 0.22 + g.sd) * (g.h ? 0.03 : 0.012) : 0,
        y = g.y + g.oy + bob(g),
        x = g.x + g.ox + (g.h ? sw * g.h * 0.5 : 0);
      if (g.h) {
        lu(g, cl(gz(g, 2.6) * 1.6));
        gl.bindVertexArray(g.sao);
        gl.uniform1f(ul.rot, 0);
        gl.uniform4f(ul.shade, 0, 0, 0.001, 0);
        gl.uniform3f(ul.at, g.x - g.dx + g.ox, y + g.h, g.r);
        gl.uniform4f(ul.stem, g.dx + sw * g.h * 0.5, g.h, 0, 0);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, g.sn);
      }
      const set = (p, u) => {
        gl.useProgram(p);
        gl.uniform2f(u.R, W, H);
        gl.uniform1f(u.t, t);
        gl.uniform1f(u.night, nite);
        gl.uniform3f(u.at, x, y, g.r);
        gl.uniform1f(u.open, g.open * ease(cl(gz(g, 2.6) * 1.6 - 0.6)));
        gl.uniform1f(u.grow, 0.25 + 0.75 * gr);
        gl.uniform2f(u.tilt, g.lx + sw + g.a * 0.3, g.ly);
        gl.uniform1f(u.flip, 1);
        gl.uniform1f(u.fade, 1);
      };
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      set(pf, uf);
      gl.bindVertexArray(g.vao);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, NU * NV * 6, g.n);
      gl.depthMask(false);
      set(pd, ud);
      gl.bindVertexArray(g.dao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, g.dn);
      gl.depthMask(true);
      gl.disable(gl.DEPTH_TEST);
    };
    sc.groups.forEach((g) => (g.lily ? lily(g) : leaf(g)));
  }
  /* koi: each keeps a heading and turns gently; they come to a hand held in the water, and dart from a splash */
  const fa = new Float32Array(12),
    fb = new Float32Array(12),
    [ox, oy, oa, ob] = sc.oval;
  const koi = S.koi.map((f, i) => ({
    x: f[0],
    y: f[1],
    a: f[2],
    L: f[3],
    v: 10 * (oa / 448),
    ph: i * 2,
    c: 0,
    w: i * 9,
  }));
  function swim(dt) {
    koi.forEach((f, i) => {
      let want = f.a + Math.sin(t * 0.09 + f.w) * 0.45 + Math.sin(t * 0.05 + f.w * 2) * 0.35,
        sp = (11 + 3 * Math.sin(t * 0.14 + i)) * k0;
      const X = (f.x - ox) / oa,
        Y = (f.y - oy) / ob,
        q = Math.hypot(X, Y);
      if (ptr) {
        const dx = ptr.x - f.x,
          dy = (ptr.y - f.y) / 0.62,
          D = Math.hypot(dx, dy);
        if (D < 330 * k0 && D > 46 * k0) {
          want = Math.atan2(dy, dx);
          sp = (13 + Math.min(D, 150) * 0.1) * k0;
        } else if (D <= 46 * k0) sp = 4;
      }
      if (scare && t - scare.t < 1.6) {
        want = Math.atan2((f.y - scare.y) / 0.62, f.x - scare.x);
        sp = 46 * k0;
      }
      if (q > 0.56)
        want =
          Math.atan2((-Y * ob) / 0.62 - 0.0 * X, -X * oa) +
          0.55 * (i % 2 ? 1 : -1) * (1 - cl((q - 0.56) * 4));
      const df = Math.atan2(Math.sin(want - f.a), Math.cos(want - f.a)),
        tr = cl(df * 0.7, -0.42, 0.42);
      f.c += (tr - f.c) * (1 - Math.exp(-1.1 * dt));
      f.a += f.c * dt;
      f.v += (sp - f.v) * (1 - Math.exp(-0.9 * dt));
      f.x += Math.cos(f.a) * f.v * dt;
      f.y += Math.sin(f.a) * f.v * 0.62 * dt;
      f.ph += dt * (0.75 + (f.v * 0.075) / k0);
      const z = Math.hypot((f.x - ox) / oa, (f.y - oy) / ob);
      if (z > 0.72) {
        f.x = ox + ((f.x - ox) * 0.72) / z;
        f.y = oy + ((f.y - oy) * 0.72) / z;
      }
      put(i, f);
    });
  }
  const put = (i, f) => {
    fa.set([f.x, f.y, f.a, f.L], i * 4);
    fb.set([f.c * 2.1, f.ph, 0.1 + 0.07 * i, 0.97], i * 4);
  };
  koi.forEach((f, i) => put(i, f));
  let nextRing = S.lt + 4,
    ringOf = 0,
    scare = null,
    touched = 0,
    near = -1;
  const k0 = oa / 448;
  function step(dt) {
    /* until somebody touches it, a slow invisible hand crosses the pads now and then, so people see that they move */
    let hand = ptr,
      soft = 1;
    if (!ptr && !touched && t > S.lt + 6) {
      const c = (t - S.lt - 6) % 70;
      if (c < 30) {
        const u = c / 30;
        soft = 0.25 * Math.sin(u * Math.PI);
        hand = { x: ox - oa * 0.55 + u * oa * 1.05, y: oy + ob * 0.05 + Math.sin(u * 3.1) * ob * 0.3 };
      }
    }
    /* now and then one koi touches the surface: a single, slow, faint ring */
    if (!ptr && t > nextRing) {
      const f = koi[ringOf++ % koi.length];
      if (f) ripple(f.x + Math.cos(f.a) * f.L * 0.1, f.y + Math.sin(f.a) * f.L * 0.06, 0.24, 0.24);
      nextRing = t + 15 + Math.random() * 7;
    }
    for (const g of sc.groups) {
      if (g.lily && g.on) continue;
      let ax = -g.ox * 0.8,
        ay = -g.oy * 0.8;
      if (hand) {
        const dx = g.x + g.ox - hand.x,
          dy = (g.y + g.oy - hand.y) * 2.1,
          D = Math.hypot(dx, dy) + 1,
          Q = g.r * 1.15 + 140 * k0;
        if (D < Q) {
          const f = Math.pow(1 - D / Q, 0.75) * 300 * k0 * soft;
          ax += (dx / D) * f;
          ay += (dy / D) * f * 0.5;
          g.va += (dx / D) * (1 - D / Q) * dt * 0.35 * soft;
        }
      }
      g.vx = (g.vx + ax * dt) * Math.exp(-1.9 * dt);
      g.vy = (g.vy + ay * dt) * Math.exp(-1.9 * dt);
      g.ox += g.vx * dt;
      g.oy += g.vy * dt;
      const X = (g.x + g.ox - ox) / (oa - g.r * 0.62),
        Y = (g.y + g.oy - oy) / (ob - g.r * 0.3),
        z = Math.hypot(X, Y),
        z0 = Math.max(1, Math.hypot((g.x - ox) / (oa - g.r * 0.62), (g.y - oy) / (ob - g.r * 0.3)));
      if (z > z0) {
        g.ox = ox + ((g.x + g.ox - ox) * z0) / z - g.x;
        g.oy = oy + ((g.y + g.oy - oy) * z0) / z - g.y;
      }
      g.va = (g.va - g.a * 0.6 * dt) * Math.exp(-1.2 * dt);
      g.a += g.va * dt;
    }
    for (const g of sc.groups)
      if (g.lily) {
        if (g.on) {
          g.ox += (g.on.ox - g.ox) * (1 - Math.exp(-14 * dt));
          g.oy += (g.on.oy - g.oy) * (1 - Math.exp(-14 * dt));
        }
        g.open += (g.to - g.open) * (1 - Math.exp(-1.1 * dt));
      }
    swim(dt);
  }
  function loop(n) {
    raf = 0;
    if (dead) return;
    const dt = Math.min(0.05, (n - last) / 1000 || 0.016);
    last = n;
    t += dt;
    step(dt);
    draw();
    if (vis && (calm() || t - ft < 2.4 || busy())) raf = requestAnimationFrame(loop);
  }
  const busy = () => sc.groups.some((g) => Math.abs(g.to - g.open) > 0.01);
  function kick() {
    if (S.still) {
      draw();
      return;
    }
    if (!raf && !dead) raf = requestAnimationFrame(loop);
  }
  const ripple = (x, y, a, v = 0.5) => {
    rip.set([x, y, t, a], ri * 4);
    rv[ri] = v;
    ri = (ri + 1) % 14;
    kick();
  };
  const pos = (e) => {
    const b = cv.getBoundingClientRect();
    return { x: ((e.clientX - b.left) / b.width) * W, y: ((e.clientY - b.top) / b.height) * H };
  };
  let lp = null;
  const host = S.host || cv,
    lil = sc.groups.filter((g) => g.lily);
  const inside = (q) => Math.hypot((q.x - ox) / oa, (q.y - oy) / ob) < 1;
  const over = (q) => {
    let h = -1;
    lil.forEach((g, i) => {
      if (Math.hypot((q.x - g.x - g.ox) / 1.1, (q.y - (g.y + g.oy - g.r * 0.28)) * 1.3) < g.r * 0.95) h = i;
    });
    return h;
  };
  const mv = (e) => {
    const q = pos(e),
      h = over(q);
    if (h !== near) {
      near = h;
      S.onNear && S.onNear(h);
    }
    cv.style.cursor = h >= 0 ? "pointer" : "";
    const wet = inside(q);
    if (wet && S.onTouch) S.onTouch();
    if (mq.matches) return;
    if (!wet) {
      ptr = null;
      lp = null;
      return;
    }
    ptr = q;
    if (!touched) touched = 1;
    if (!lp || Math.hypot(q.x - lp.x, (q.y - lp.y) * 1.6) > 170) {
      if (lp) ripple(q.x, q.y, 0.3);
      lp = q;
    }
    kick();
  };
  const dn = (e) => {
    const q = pos(e),
      h = over(q);
    if (h >= 0) {
      S.onPick && S.onPick(h);
      const g = lil[h];
      g.to = g.to > 0.5 ? 0.08 : 1;
    } else if (!inside(q)) return;
    touched = 1;
    if (!mq.matches) {
      ripple(q.x, q.y, 0.8);
      if (h < 0) scare = { x: q.x, y: q.y, t };
    }
    if (S.onTouch) {
      S.onTouch();
      up();
      hold = setInterval(S.onTouch, 200);
    }
    kick();
  };
  /* A finger or button held down counts as touching the water, even when it's still */
  let hold = 0;
  const up = () => {
    clearInterval(hold);
    hold = 0;
  };
  const lv = () => {
    up();
    ptr = null;
    lp = null;
    if (near >= 0) {
      near = -1;
      S.onNear && S.onNear(-1);
    }
  };
  if (!S.still) {
    host.addEventListener("pointermove", mv);
    host.addEventListener("pointerdown", dn);
    host.addEventListener("pointerleave", lv);
    host.addEventListener("pointercancel", lv);
    addEventListener("pointerup", up);
  }
  if (S.onLost)
    cv.addEventListener("webglcontextlost", () => {
      if (!dead) S.onLost();
    });
  const io = S.still
    ? null
    : new IntersectionObserver((e) => {
        vis = e[0].isIntersecting;
        if (vis) {
          last = performance.now();
          kick();
        }
      });
  io && io.observe(cv);
  kick();
  return {
    light(n) {
      if (!LIGHTS[n]) return;
      from = cur;
      to = LIGHTS[n];
      niteTo = n === "night" ? 1 : 0;
      ft = S.still ? t - 9 : t;
      kick();
    },
    ripple,
    at(T) {
      t = T;
      draw();
    },
    set(g, o) {
      sc.groups.filter((x) => x.lily)[g].open = o;
    },
    groups: sc.groups,
    bloom(i, o) {
      if (lil[i]) {
        lil[i].to = o;
        kick();
      }
    },
    hand(x, y) {
      ptr = x == null ? null : { x, y };
      touched = 1;
    },
    run(sec) {
      for (let i = 0; i < sec * 60; i++) {
        t += 1 / 60;
        step(1 / 60);
      }
      draw();
    },
    koi,
    resize() {},
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      io && io.disconnect();
      host.removeEventListener("pointermove", mv);
      host.removeEventListener("pointerdown", dn);
      host.removeEventListener("pointerleave", lv);
      host.removeEventListener("pointercancel", lv);
      up();
      removeEventListener("pointerup", up);
      const x = gl.getExtension("WEBGL_lose_context");
      x && x.loseContext();
    },
  };
}
/* the composition, in its own 980 x 820 space */
export const POOL = {
  w: 1040,
  h: 820,
  seed: 7,
  sx: 0.7,
  sy: 2.2,
  oval: [520, 540, 448, 222],
  lt: 3.4,
  pads: [
    [346, 392, 60, 0.6],
    [560, 404, 92, 2.6],
    [800, 412, 58, 2.7],
    [232, 496, 82, 2.75],
    [742, 520, 126, 0.7],
    [894, 592, 52, 2.6],
    [188, 588, 46, 0.5],
    [404, 618, 152, 2.45],
    [640, 660, 78, 0.35],
    [800, 664, 46, 2.7],
    [540, 722, 46, 2.6],
  ],
  lilies: [
    [398, 602, 112, 1, -0.06, 0.1],
    [738, 508, 88, 1, 0.1, 0.08],
    [558, 397, 56, 0.9, -0.06, 0.04],
    [300, 452, 56, 0.86, -0.16, 0.16, 112, -22],
    [868, 500, 32, 0.16, 0.12, 0, 96, 16],
    [262, 572, 25, 0.06, -0.1, 0, 66, -10],
  ],
  koi: [
    [600, 570, 0.3, 190],
    [300, 560, 2.6, 160],
    [650, 470, -2.4, 140],
  ],
};
export const SMALL = {
  w: 390,
  h: 400,
  k: 0.62,
  seed: 7,
  sx: 0.7,
  sy: 2.2,
  oval: [195, 262, 170, 112],
  lt: 3,
  pads: [
    [128, 186, 28, 0.5],
    [222, 190, 40, 2.6],
    [312, 206, 26, 0.4],
    [78, 238, 36, 2.75],
    [292, 254, 54, 0.7],
    [62, 296, 24, 0.5],
    [154, 300, 66, 2.45],
    [254, 330, 34, 0.4],
    [330, 304, 20, 2.7],
  ],
  lilies: [
    [152, 293, 49, 1, -0.06, 0.1],
    [290, 249, 38, 1, 0.1, 0.08],
    [221, 187, 25, 0.9, -0.06, 0.04],
    [106, 216, 25, 0.86, -0.16, 0.16, 66, -12],
    [340, 246, 14, 0.12, 0.12, 0, 48, 8],
  ],
  koi: [
    [230, 290, 0.3, 86],
    [110, 270, 2.6, 74],
    [240, 226, -2.4, 62],
  ],
};
/* a flower at one moment of opening, on its own leaf and without water */
export const STAGE = (o, s = 1) => ({
  w: 300,
  h: 230,
  seed: 3,
  oval: [150, 150, 1, 1],
  lt: 0,
  dry: 1,
  pads: [[150, 158, 118, 2.5]],
  lilies: [[147, 150, 82 * s, o, -0.05, 0.1]],
  koi: [],
});
