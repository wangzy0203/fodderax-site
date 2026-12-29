// The reviewed cutaway is delivered as a single ES module. Preserve the
// original file, including Three.js. Split only its custom scene builders.
// stageAssets verifies the source SHA-256 before this version-specific pass.
export function scheduleCutaway(source) {
  function replace(needle, value) {
    const at = source.indexOf(needle);
    if (at < 0 || at !== source.lastIndexOf(needle)) {
      throw Error('Review cutaway scheduling for this renderer: ' + needle);
    }
    source = source.slice(0, at) + value + source.slice(at + needle.length);
  }

  for (const name of ['mh', 'vh', 'vm', 'bh', 'Sh']) {
    replace('function ' + name + '(', 'async function ' + name + '(');
  }
  // Yield between groups of the line and between bands of the die mesh.
  replace('let l=c(pm),u=c(', 'await nextSlice();let l=c(pm);await nextSlice();let u=c(');
  for (const part of ['f=c((I,D)=>{dh(I,D,4.98', 'p=c((I,D)=>ph(I,D,2.268', 'x=c((I,D)=>{I.at(0,0,0']) {
    replace(',' + part, ';await nextSlice();let ' + part);
  }
  replace('u<nr;u++){let h=u*er;', 'u<nr;u++){if(u%8===0)await nextSlice();let h=u*er;');
  replace('vh(i,o);let c=[-to,to]', 'await vh(i,o);await nextSlice();let c=[-to,to]');
  replace('r=gm(s,t),a=vm(s,t),o=yh(s,t)',
    'r=gm(s,t);await nextSlice();let a=await vm(s,t);await nextSlice();let o=yh(s,t)');
  // Allow the context and texture request to settle before construction.
  // If the context was lost mid-build keep the existing poster fallback.
  replace('f=(e?bh:mh)(h,l,u,p)', `await nextSlice(),_||(f=await (async()=>{
    const model=await (e?bh:mh)(h,l,u,p);
    await nextSlice();
    // Issue shader compilation before the first paint of the scene.
    if(!_){
      h.compile(l,u);
      await nextSlice();
    }
    return model;
  })()),_&&D()`);
  return source + '\nfunction nextSlice(){return globalThis.scheduler?.yield?.() ?? new Promise(r=>setTimeout(r,0))}\n';
}
