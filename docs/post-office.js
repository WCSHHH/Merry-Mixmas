(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const page = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const motion = $('#motion');
  let moving = !reduce.matches;
  try { moving &&= localStorage.getItem('mixmas-motion') !== 'off'; } catch {}
  const mail = $('.mail'), turn = $('.turn'), tilt = $('.tilt');
  const letter = $('.reverse'), photo = $('.print');
  const intro = $('.intro');
  let frame = 0, x = 0, y = 0, dx = 0, dy = 0, last = 0;
  function reset() {
    cancelAnimationFrame(frame);
    frame = x = y = dx = dy = last = 0;
    tilt.style.transform = '';
  }
  function tick(t) {
    const k = 1 - Math.exp(-Math.min(48, last ? t - last : 16) / 83);
    last = t;
    x += (dx - x) * k;
    y += (dy - y) * k;
    tilt.style.transform = 'rotateX(' + y + 'deg) rotateY(' + x + 'deg)';
    if (Math.abs(dx-x) + Math.abs(dy-y) > 0.015) frame = requestAnimationFrame(tick);
    else { frame = last = 0; if (!dx && !dy) reset(); }
  }
  function aim(a,b) {
    dx = a; dy = b;
    if (!frame && moving) frame = requestAnimationFrame(tick);
  }
  turn.hidden = false;
  turn.addEventListener('pointermove', e => {
    if (!moving || e.pointerType !== 'mouse') return;
    const r = mail.getBoundingClientRect();
    aim(((e.clientX-r.left) / r.width - .5) * 13, (.5-(e.clientY-r.top) / r.height) * 11);
  });
  turn.addEventListener('pointerleave', () => aim(0,0));
  turn.addEventListener('click', () => {
    const back = mail.classList.toggle('is-back');
    turn.setAttribute('aria-pressed', String(back));
    turn.querySelector('span').textContent = back ? '翻回正面' : '翻到背面';
    photo.setAttribute('aria-hidden', String(back));
    letter.setAttribute('aria-hidden', String(!back));
    if (back) turn.setAttribute('aria-description', letter.innerText);
    else turn.removeAttribute('aria-description');
  });
  // Snow stays inside the photograph. All flakes pause when it leaves the viewport.
  for(let i = 0; i < 24; i++) {
    const flake = document.createElement('i');
    flake.style.cssText = 'left:' + ((i*37)%100) + '%;width:' + (i%3+2) +
      'px;aspect-ratio:1;animation-duration:' + (5+i%6) + 's;animation-delay:-' + ((i*3.39)%10) + 's';
    $('.snow').append(flake);
  }
  const sections = [intro, $('.comparison'), $('.pantry-art'), $('.cards'), $('.end')];
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle('on-screen', entry.isIntersecting);
      if (entry.isIntersecting && entry.intersectionRatio >= .12) entry.target.classList.add('arrived');
      if (!entry.isIntersecting && entry.target === intro) reset();
    }), {threshold:[0,.12]});
    sections.forEach(s => watch.observe(s));
  } else sections.forEach(s=>s.classList.add('arrived'));
  function enable(on) {
    moving = on;
    page.classList.toggle('motion', moving);
    motion.setAttribute('aria-pressed',String(moving));
    motion.textContent = moving ? '动效开' : '动效关';
    if (!moving) {
      reset();
      for(const a of document.getAnimations()) if(a.id==='mixmas') a.cancel();
    }
  }
  enable(moving);
  motion.hidden = false;
  motion.addEventListener('click', () => {
    enable(!moving);
    try {localStorage.setItem('mixmas-motion', moving ? 'on' : 'off');} catch {}
  });
  reduce.addEventListener?.('change',e=>{if(e.matches)enable(false);});
  function play(el,frames,duration,delay=0) {
    if(!moving || !el.animate) return;
    el.getAnimations().filter(a=>a.id==='mixmas').forEach(a=>a.cancel());
    return el.animate(frames,{id:'mixmas',duration,delay,fill:'backwards',easing:'cubic-bezier(.16,1,.3,1)'});
  }
  if (!location.hash && scrollY < 10) {
    document.querySelectorAll('h1 i').forEach((line,i)=>play(line,[{transform:'translateY(105%) rotate(4deg)'},{transform:'none'}],780,95*i));
    play($('.ink path'),[{strokeDasharray:'1',strokeDashoffset:1},{strokeDasharray:'1',strokeDashoffset:0}],980,405);
    play($('.delivery'),[{transform:'translate3d(22%, -20%, 25px) rotate(19deg)',opacity:0},{transform:'translate3d(-1%, 1%, 0) rotate(3deg)',opacity:1,offset:.68},{transform:'rotate(5deg)',opacity:1}],1150);
    play($('.stamp'),[{transform:'rotate(-12deg) scale(1.9)',opacity:0},{transform:'rotate(15deg) scale(.88)',opacity:1,offset:.62},{transform:'rotate(13deg) scale(1)',opacity:1}],440,490);
  }
  const drinks = {
    friends:['cranberry-fizz','红莓雪松气泡','轻拍一枝迷迭香，放进酸甜的蔓越莓气泡里。凑近杯口，像闻到了一小片松林。'],
    date:['rose-orange-spritz','橙花桃红小气泡','把冰镇的桃红起泡酒沿杯壁慢慢倒下，最后拧一片橙皮，让橙香乘着气泡浮上来。'],
    solo:['ruby-vermouth','橙灯石榴汤力','先把石榴汁和甜味美思搅匀，再添冰镇汤力水。轻拧橙皮，第一口就有了橙香。'],
    party:['pineapple-rum-cooler','菠萝朗姆雪花杯','先把朗姆酒、菠萝汁和青柠汁调匀。等大家到齐再加冰和苏打水，每杯都有刚冒出的气泡。']
  };
  const buttons = Array.from(document.querySelectorAll('[data-scene]'));
  const slider = document.createElement('span');
  slider.className='cursor';
  const switcher=$('.switch');
  switcher.append(slider);
  const pair = [$('#simple'), $('#rich')];
  for(const image of pair){
    const holder=document.createElement('div');
    holder.className='frame';
    image.before(holder);
    holder.append(image);
  }
  function select(index){
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    slider.style.setProperty('--position',index*100+'%');
  }
  let seq=0, current=2;
  select(current);
  const feedback=$('#feedback');
  buttons.forEach((btn,index)=>btn.addEventListener('click',async()=>{
    const ticket=++seq, scene=btn.dataset.scene, [id,name,note]=drinks[scene];
    select(index);
    feedback.hidden=true;
    switcher.removeAttribute('aria-busy');
    if(index===current) return;
    switcher.setAttribute('aria-busy','true');
    const timer=setTimeout(()=>{if(ticket!==seq)return;feedback.textContent='正在取出「'+name+'」的插画…';feedback.hidden=false;},550);
    try{
      const next=await Promise.all(['recipes','postcards'].map(async folder=>{
        const img=new Image();
        img.src='assets/'+folder+'/'+id+'.jpg';
        await img.decode();
        return img;
      }));
      if(ticket!==seq)return;
      const forward=index>current;
      pair.forEach((image,i)=>{
        const holder=image.parentElement;
        holder.querySelector('.outgoing')?.remove();
        if(moving && image.animate){
          const copy=image.cloneNode();
          copy.removeAttribute('id');
          copy.className='outgoing';
          copy.setAttribute('aria-hidden','true');
          holder.prepend(copy);
          const animation=play(image,[
            {clipPath:forward?'inset(0 100% 0 0)':'inset(0 0 0 100%)',transform:'scale(1.11)'},
            {clipPath:'inset(0 0% 0 0%)',transform:'scale(1)'}
          ],690,i*95);
          animation.finished.then(()=>copy.remove(),()=>copy.remove());
        }
        image.src=next[i].src;
        image.alt=name+(i?'的明信片插画':'的配方图');
      });
      $('#name').textContent=name;
      $('#flavor-note').textContent=note;
      $('#deep').href='./?flavor=fruit&level=light&scene='+scene+'&version=original#recipe-panel';
      play($('#name'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],410);
      feedback.hidden=true;
      current=index;
    }catch{
      if(ticket!==seq)return;
      select(current);
      feedback.textContent='插画暂时没加载出来。已保留原来的饮品，点击场合可重试。';
      feedback.hidden=false;
    }finally{
      clearTimeout(timer);
      if(ticket===seq)switcher.removeAttribute('aria-busy');
    }
  }));
  const viewer=$('.viewer'), large=viewer.querySelector('img');
  const links=Array.from(document.querySelectorAll('.cards a'));
  let cardIndex=0;
  function show(index) {
    cardIndex=index;
    const image=links[index].querySelector('img');
    large.src=image.src;
    large.alt=image.alt;
    $('.other').textContent=index?'查看配方纪念卡':'查看圣诞明信片';
    if(!viewer.open) viewer.showModal();
    play(large,[{transform:'perspective(900px) rotateY('+(index?-36:36)+'deg) scale(.89)',opacity:.3},{transform:'none',opacity:1}],520);
  }
  links.forEach((link,i)=>link.addEventListener('click',e=>{
    if(!viewer.showModal || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();show(i);
  }));
  $('.other').addEventListener('click',()=>show(1-cardIndex));
  viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
  viewer.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key))show(1-cardIndex)});
})();
