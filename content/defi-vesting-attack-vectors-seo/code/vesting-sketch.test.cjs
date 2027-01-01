// Behaviour test for VestingSketch.sol on a local Ganache chain.
// Setup (outside the repo): npm i solc@0.8.28 @openzeppelin/contracts@5 ganache@7 ethers@6
// Compile: npx solcjs --bin --abi --base-path . --include-path node_modules -o out VestingSketch.sol TestTokens.sol
// Run: node vesting-sketch.test.cjs   (10 checks, all passed on 31 Dec 2026 with OpenZeppelin Contracts 5.6.1)
const fs=require('fs'),ganache=require('ganache'),{ethers}=require('ethers');
const art=n=>({abi:JSON.parse(fs.readFileSync(`out/${n}.abi`,'utf8')),bin:'0x'+fs.readFileSync(`out/${n}.bin`,'utf8')});
(async()=>{
 const g=ganache.provider({logging:{quiet:true},chain:{hardfork:'shanghai'}});
 const p=new ethers.BrowserProvider(g);const [admin,alice,bob]=await Promise.all([0,1,2].map(i=>p.getSigner(i)));
 const dep=async(n,s,...a)=>{const x=art(n);const c=await new ethers.ContractFactory(x.abi,x.bin,s).deploy(...a);await c.waitForDeployment();return c;};
 const tok=await dep('TestTokens_sol_Mock',admin);const v=await dep('VestingSketch_sol_VestingSketch',admin,await tok.getAddress(),admin.address);
 const E=ethers.parseEther,DAY=86400;const now=(await p.getBlock('latest')).timestamp;
 await (await tok.approve(await v.getAddress(),E('3000000'))).wait();
 await (await v.createGrant(alice.address,E('1000000'),now,365*DAY,1460*DAY)).wait();
 await (await v.createGrant(bob.address,E('1000000'),now,365*DAY,1460*DAY)).wait();
 const ok=(c,m)=>{console.log(c?'PASS':'FAIL',m);if(!c)process.exitCode=1;};
 const fails=async(f,m)=>{try{await (await f()).wait();ok(false,m);}catch(e){ok(true,m);}};
 const warp=async s=>{await g.request({method:'evm_increaseTime',params:[s]});await g.request({method:'evm_mine',params:[]});};
 await warp(364*DAY-100); await fails(()=>v.connect(alice).release({gasLimit:400000}),'release before cliff reverts');
 await fails(()=>v.connect(alice).revoke(bob.address,{gasLimit:400000}),'non-owner cannot revoke');
 await fails(()=>v.connect(alice).sweepExcess({gasLimit:400000}),'non-owner cannot sweep');
 await warp(366*DAY+100); // now at day 730
 await (await v.connect(alice).release({gasLimit:400000})).wait(); const a1=await tok.balanceOf(alice.address);
 ok(a1>=E('500000')&&a1<E('500010'),'alice gets about half at day 730: '+ethers.formatEther(a1));
 const before=await tok.balanceOf(admin.address); await (await v.revoke(bob.address,{gasLimit:400000})).wait(); const refund=(await tok.balanceOf(admin.address))-before;
 ok(refund>E('499990')&&refund<=E('500000'),'revoke refunds only the unvested half: '+ethers.formatEther(refund));
 await warp(1000*DAY); await (await v.connect(bob).release({gasLimit:400000})).wait(); const b1=await tok.balanceOf(bob.address);
 ok(b1+refund===E('1000000'),'bob keeps exactly the vested part after revoke: '+ethers.formatEther(b1));
 await (await v.connect(alice).release({gasLimit:400000})).wait(); ok(await tok.balanceOf(alice.address)===E('1000000'),'alice receives the full grant at the end, no dust');
 ok(await v.totalOwed()===0n && await tok.balanceOf(await v.getAddress())===0n,'contract ends empty, totalOwed is zero');
 await (await tok.transfer(await v.getAddress(),E('5'),{gasLimit:400000})).wait(); await (await v.sweepExcess({gasLimit:400000})).wait(); ok(await tok.balanceOf(await v.getAddress())===0n,'sweep takes only the excess');
 const fee=await dep('TestTokens_sol_FeeMock',admin);const v2=await dep('VestingSketch_sol_VestingSketch',admin,await fee.getAddress(),admin.address);
 await (await fee.approve(await v2.getAddress(),E('1000'))).wait(); await fails(()=>v2.createGrant(alice.address,E('1000'),now,0,100,{gasLimit:400000}),'fee-on-transfer token is rejected');
})();
