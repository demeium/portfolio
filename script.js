(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root=document.documentElement;

  /* theme toggle */
  var tb=document.getElementById('themebtn'),tl=document.getElementById('themelbl');
  function paintTheme(){
    var d=root.getAttribute('data-theme')==='dark';
    if(tl)tl.textContent=d?'Light':'Dark';
    if(tb)tb.setAttribute('aria-label',d?'Switch to light theme':'Switch to dark theme');
  }
  paintTheme();
  if(tb)tb.addEventListener('click',function(){
    var n=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.setAttribute('data-theme',n);
    try{localStorage.setItem('theme',n)}catch(e){}
    paintTheme();
  });

  /* mobile menu */
  var b=document.getElementById('menubtn'),m=document.getElementById('menu');
  if(b&&m){b.addEventListener('click',function(){
    var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu';
  });}

  /* back to top */
  var tt=document.getElementById('totop');
  if(tt){
    window.addEventListener('scroll',function(){tt.hidden=window.scrollY<600},{passive:true});
    tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
  }

  /* count up numbers when they scroll into view */
  var nums=document.querySelectorAll('[data-count]');
  if(nums.length&&!reduce&&'IntersectionObserver' in window){
    var co=new IntersectionObserver(function(es){es.forEach(function(x){
      if(!x.isIntersecting)return;co.unobserve(x.target);
      var el=x.target,end=+el.getAttribute('data-count'),t0=performance.now();
      (function step(t){var k=Math.min((t-t0)/1200,1);el.textContent=Math.round(end*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)})(t0);
    })},{threshold:.6});
    nums.forEach(function(n){co.observe(n)});
  }

  /* scroll progress */
  var prog=document.getElementById('prog');
  if(prog&&!reduce){
    var tick=false;
    function sp(){var h=root.scrollHeight-window.innerHeight;prog.style.transform='scaleX('+(h>0?Math.min(window.scrollY/h,1):0)+')';tick=false}
    window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(sp)}},{passive:true});
    sp();
  }

  /* reveal on scroll */
  if(!reduce&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08});
    document.querySelectorAll('main section, .card, .rows>div, .stats, .talk2, .sheet').forEach(function(el,i){
      if(el.closest('.hero'))return;
      if(el.getBoundingClientRect().top<window.innerHeight)return;
      el.classList.add('rv');
      var sib=Array.prototype.indexOf.call(el.parentNode.children,el);
      el.style.transitionDelay=Math.min(sib,4)*60+'ms';
      io.observe(el);
    });
  }

  /* project filter */
  var chips=document.querySelectorAll('.chips .chip');
  chips.forEach(function(c){c.addEventListener('click',function(){
    var f=c.getAttribute('data-filter');
    chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
    document.querySelectorAll('section[data-area]').forEach(function(s){
      s.hidden=!(f==='all'||s.getAttribute('data-area')===f);
      s.classList.add('in');
    });
  })});

  /* copy buttons */
  var st=document.getElementById('status');
  document.querySelectorAll('.copybtn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var v=btn.getAttribute('data-copy'),l=btn.getAttribute('data-label');
      function ok(){st.textContent='Copied the '+l+': '+v}
      function fail(){st.textContent='Could not copy. Select the '+l+' above and copy it by hand.'}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(ok,fail)}else{fail()}
    });
  });

})();

(function(){
  var cfg=document.getElementById('gcfg'); if(!cfg) return;
  var api=(cfg.dataset.api||'').replace(/\/$/,'');
  var likeBtns=document.querySelectorAll('[data-like]'),cBtns=document.querySelectorAll('[data-fb]');
  function msg(i,t){var m=document.querySelector('#poem'+i+' .msg'); if(m) m.textContent=t||'';}
  function num(btn,n){btn.querySelector('.n').textContent=n||0;}
  function call(path,opt){
    return fetch(api+path,opt).then(function(r){return r.json().then(function(d){if(!r.ok) throw new Error(d.error||'Something went wrong'); return d;});});
  }
  function post(path,body){return call(path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body||{})});}
  function off(i){msg(i,'Likes and comments are not switched on yet.');}
  if(api){
    call('/api/summary').then(function(d){
      likeBtns.forEach(function(b){var i=b.getAttribute('data-like');num(b,d.likes[i]);if(d.mine.indexOf(Number(i))>-1) b.setAttribute('aria-pressed','true');});
      cBtns.forEach(function(b){num(b,d.comments[b.getAttribute('data-fb')]);});
    }).catch(function(){});
  }
  likeBtns.forEach(function(b){b.addEventListener('click',function(){
    var i=b.getAttribute('data-like'); if(!api){off(i);return;}
    b.disabled=true;
    post('/api/like/'+i).then(function(d){num(b,d.likes);b.setAttribute('aria-pressed',d.liked?'true':'false');msg(i,'');})
      .catch(function(e){msg(i,e.message);}).then(function(){b.disabled=false;});
  });});
  document.querySelectorAll('[data-share]').forEach(function(b){b.addEventListener('click',function(){
    var i=b.getAttribute('data-share'),u=location.origin+location.pathname+'#poem'+i;
    if(navigator.share){navigator.share({title:'Urdu shayari by Abdul Wasay',url:u}).catch(function(){});return;}
    if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){msg(i,'Link copied.');},function(){msg(i,u);});}else{msg(i,u);}
  });});
  function build(panel,i){
    var ul=document.createElement('ul');ul.className='clist';
    var f=document.createElement('form');f.className='cform';
    f.innerHTML='<label>Name (optional)<input name="name" maxlength="40" autocomplete="off"></label>'+
      '<label>Your comment<textarea name="text" rows="3" maxlength="500" required></textarea></label>'+
      '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'+
      '<p class="fine">By sending, you agree to the <a href="terms.html">Terms</a> and <a href="privacy.html">Privacy Policy</a>.</p>'+
      '<button class="btn" type="submit">Send comment</button><p class="fmsg" role="status" aria-live="polite"></p>';
    panel.appendChild(ul);panel.appendChild(f);
    var fm=f.querySelector('.fmsg');
    f.addEventListener('submit',function(ev){
      ev.preventDefault(); fm.textContent='Sending...';
      post('/api/comment/'+i,{name:f.name.value,text:f.text.value,website:f.website.value})
        .then(function(){f.text.value='';fm.textContent='Thanks. Your comment will show after I approve it.';})
        .catch(function(e){fm.textContent=e.message;});
    });
    call('/api/comments/'+i).then(function(d){
      if(!d.comments.length){var li=document.createElement('li');li.className='empty';li.textContent='No comments yet.';ul.appendChild(li);return;}
      d.comments.forEach(function(c){
        var li=document.createElement('li');
        var h=document.createElement('strong');h.textContent=c.name;
        var t=document.createElement('p');t.textContent=c.text;t.setAttribute('dir','auto');
        li.appendChild(h);li.appendChild(t);ul.appendChild(li);
      });
    }).catch(function(){var li=document.createElement('li');li.textContent='Could not load comments.';ul.appendChild(li);});
  }
  cBtns.forEach(function(b){b.addEventListener('click',function(){
    var i=b.getAttribute('data-fb'),pn=document.getElementById('fb'+i),open=b.getAttribute('aria-expanded')==='true';
    if(!api){off(i);return;}
    if(open){b.setAttribute('aria-expanded','false');pn.hidden=true;pn.textContent='';return;}
    b.setAttribute('aria-expanded','true');pn.hidden=false;pn.textContent='';build(pn,i);
  });});
})();
