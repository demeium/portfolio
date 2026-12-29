(function(){
  var cfg=document.getElementById('acfg'); if(!cfg) return;
  var api=(cfg.dataset.api||'').replace(/\/$/,''),tok='';
  var st=document.getElementById('astatus'),list=document.getElementById('alist');
  function call(path,opt){opt=opt||{};opt.headers={authorization:'Bearer '+tok,'content-type':'application/json'};
    return fetch(api+path,opt).then(function(r){return r.json().then(function(d){if(!r.ok) throw new Error(d.error||'Error');return d;});});}
  function load(){
    call('/api/admin/pending').then(function(d){
      list.textContent=''; st.textContent=d.comments.length?d.comments.length+' pending.':'Nothing pending.';
      d.comments.forEach(function(c){
        var li=document.createElement('li');
        var h=document.createElement('strong');h.textContent='Poem '+c.poem+' | '+c.name;
        var p=document.createElement('p');p.textContent=c.text;p.setAttribute('dir','auto');
        var a=document.createElement('button');a.className='btn';a.type='button';a.textContent='Approve';
        var x=document.createElement('button');x.className='btn ghost';x.type='button';x.textContent='Delete';
        a.addEventListener('click',function(){call('/api/admin/approve',{method:'POST',body:JSON.stringify({id:c.id})}).then(load).catch(function(e){st.textContent=e.message;});});
        x.addEventListener('click',function(){call('/api/admin/delete',{method:'POST',body:JSON.stringify({id:c.id})}).then(load).catch(function(e){st.textContent=e.message;});});
        li.appendChild(h);li.appendChild(p);li.appendChild(a);li.appendChild(x);list.appendChild(li);
      });
    }).catch(function(e){st.textContent=e.message;});
  }
  document.getElementById('aform').addEventListener('submit',function(ev){
    ev.preventDefault(); if(!api){st.textContent='API is not set up yet.';return;}
    tok=document.getElementById('atoken').value; load();
  });
})();
