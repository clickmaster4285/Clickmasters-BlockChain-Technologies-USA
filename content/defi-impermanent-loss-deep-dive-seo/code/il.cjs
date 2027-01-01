const il=r=>2*Math.sqrt(r)/(1+r)-1;
const ilw=(r,w)=>Math.pow(r,w)/(w*r+1-w)-1;
const pct=x=>(x*100).toFixed(2)+'%';
console.log('50/50:');[0.1,0.25,0.5,0.75,0.9,1,1.1,1.25,1.5,1.75,2,3,4,5,10].forEach(r=>console.log(r,pct(il(r)),'80/20',pct(ilw(r,0.8)),'95/5',pct(ilw(r,0.95))));
// concentrated: L=1, entry p0=1, range [a,b]
function pos(p,a,b){const sp=Math.sqrt(Math.min(Math.max(p,a),b)),sa=Math.sqrt(a),sb=Math.sqrt(b);return {x:(1/sp-1/sb),y:(sp-sa)};}
function ilc(r,a,b){const s=pos(1,a,b),e=pos(r,a,b);const hold=s.x*r+s.y,lp=e.x*r+e.y;return lp/hold-1;}
for(const f of [1.05,1.1,1.25,1.5,2,4]){const a=1/f,b=f;console.log('range x/÷',f,[0.5,0.8,0.9,1.1,1.25,1.5,2].map(r=>r+':'+pct(ilc(r,a,b))+' ('+(ilc(r,a,b)/il(r)).toFixed(1)+'x)').join('  '));}
console.log('stable depeg to 0.90: full range',pct(il(0.9)),' range 0.99-1.01',pct(ilc(0.9,0.99,1.01)),' range 0.999-1.001',pct(ilc(0.9,0.999,1.001)), 'to 0.87 tight', pct(ilc(0.87,0.999,1.001)));
// breakeven example: $10,000 deposit, ETH 2x
const hold=10000*1.5, lp=10000*Math.sqrt(2);console.log('hold',hold,'lp',lp.toFixed(0),'gap',(hold-lp).toFixed(0),'il',pct(lp/hold-1),'days at $20',((hold-lp)/20).toFixed(1),'legacy 570/20',570/20);
// sigma^2/8
for(const dv of [0.02,0.03,0.05]){console.log('daily vol',dv,'LVR/day',pct(dv*dv/8),'per year',pct(dv*dv/8*365));}
for(const av of [0.4,0.6,0.8,1.0]){console.log('annual vol',av,'LVR/yr',pct(av*av/8));}
// expected IL approx sigma^2 T/8 check: fee APR needed
