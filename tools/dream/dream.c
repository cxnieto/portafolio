// Runs DreamNet (dreamcart) with nothing but this file. Pixels are stored with their channels together, so a filter is one long sum.
#include <wasm_simd128.h>
#define N 48
#define X __attribute__((visibility("default")))
static float mem[1400000]; static int top; static unsigned char frame[6*N*N]; static float table[4097];
static float *W[15],*B[15]; static const int CI[15]={20,24,24,48,48,72,72,72,144,48,96,24,48,24,24},CO[15]={24,24,48,48,72,72,72,72,48,48,24,24,24,24,4};
static float*take(int n){float*p=mem+top;top+=(n+3)&~3;return p;}
static float a0[N*N*24],s1[N*N*24],s2[24*24*48],s3[12*12*72],pad[(N+2)*(N+2)*144],t1[N*N*48],t2[N*N*48],in[N*N*20];
X float*weight(int k){int n=k==14?1:9;W[k]=take(CO[k]*n*CI[k]);return W[k];}
X float*bias(int k){return B[k]=take(CO[k]);}
X unsigned char*frames(void){return frame;} X float*gelu(void){return table;}
static inline float act(float x){if(x<=-8)return 0;if(x>=7.99f)return x;float p=(x+8)*256;int i=(int)p;return table[i]+(table[i+1]-table[i])*(p-i);}
static void conv(int k,const float*x,float*y,int s){int ci=CI[k],co=CO[k],row=(s+2)*ci;__builtin_memset(pad,0,sizeof(float)*row);__builtin_memset(pad+(s+1)*row,0,sizeof(float)*row);
 for(int i=0;i<s;i++){float*p=pad+(i+1)*row;for(int c=0;c<ci;c++)p[c]=p[row-ci+c]=0;__builtin_memcpy(p+ci,x+i*s*ci,sizeof(float)*s*ci);}
 int span=3*ci;for(int i=0;i<s;i++)for(int j=0;j<s;j++){const float*p=pad+i*row+j*ci;float*o=y+(i*s+j)*co;
  for(int c=0;c<co;c+=4){const float*w=W[k]+c*3*span;v128_t A=wasm_f32x4_splat(0),Bb=A,C=A,D=A;
   for(int r=0;r<3;r++){const float*q=p+r*row,*w0=w+r*span,*w1=w0+3*span,*w2=w1+3*span,*w3=w2+3*span;for(int n=0;n<span;n+=4){v128_t v=wasm_v128_load(q+n);A=wasm_f32x4_add(A,wasm_f32x4_mul(v,wasm_v128_load(w0+n)));Bb=wasm_f32x4_add(Bb,wasm_f32x4_mul(v,wasm_v128_load(w1+n)));C=wasm_f32x4_add(C,wasm_f32x4_mul(v,wasm_v128_load(w2+n)));D=wasm_f32x4_add(D,wasm_f32x4_mul(v,wasm_v128_load(w3+n)));}}
#define H(v) (wasm_f32x4_extract_lane(v,0)+wasm_f32x4_extract_lane(v,1)+wasm_f32x4_extract_lane(v,2)+wasm_f32x4_extract_lane(v,3))
   o[c]=act(H(A)+B[k][c]);o[c+1]=act(H(Bb)+B[k][c+1]);o[c+2]=act(H(C)+B[k][c+2]);o[c+3]=act(H(D)+B[k][c+3]);}}}
static void two(int k,const float*x,float*y,int s){conv(k,x,t2,s);conv(k+1,t2,y,s);}
static void half(const float*x,float*y,int s,int c){int h=s/2;for(int i=0;i<h;i++)for(int j=0;j<h;j++)for(int k=0;k<c;k++){const float*p=x+(2*i*s+2*j)*c+k;float a=p[0]>p[c]?p[0]:p[c],b=p[s*c]>p[s*c+c]?p[s*c]:p[s*c+c];y[(i*h+j)*c+k]=a>b?a:b;}}
static void join(const float*x,int cx,const float*k,int ck,float*y,int s){for(int i=0;i<s;i++)for(int j=0;j<s;j++){float*o=y+(i*s+j)*(cx+ck);__builtin_memcpy(o,x+((i/2)*(s/2)+j/2)*cx,4*cx);__builtin_memcpy(o+cx,k+(i*s+j)*ck,4*ck);}}
// Four frames in, the button, and the next frame comes out in the fifth place, with how sure it is in the sixth.
X void next(int button){static float m[6*6*72],u[N*N*48];__builtin_memset(in,0,sizeof in);for(int p=0;p<N*N;p++){for(int f=0;f<4;f++)in[p*20+f*4+frame[f*N*N+p]]=1;in[p*20+16+button]=1;}
 two(0,in,s1,48);half(s1,a0,48,24);two(2,a0,s2,24);half(s2,a0,24,48);two(4,a0,s3,12);half(s3,a0,12,72);two(6,a0,m,6);join(m,72,s3,72,u,12);two(8,u,t1,12);join(t1,48,s2,48,u,24);two(10,u,t1,24);join(t1,24,s1,24,u,48);two(12,u,t1,48);
 for(int p=0;p<N*N;p++){float best=-1e9f,then=-1e9f;int b=0;for(int c=0;c<4;c++){float v=B[14][c];for(int k=0;k<24;k++)v+=t1[p*24+k]*W[14][c*24+k];if(v>best){then=best;best=v;b=c;}else if(v>then)then=v;}frame[4*N*N+p]=b;float sure=(best-then)*42;frame[5*N*N+p]=sure>255?255:(int)sure;}}
