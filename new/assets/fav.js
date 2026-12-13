/* نور الإسلام — المفضلة (v1042). تخزين محلي، بدون أي حساب. */
(function(){
  var KEY='noor.favs';
  function all(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return []}}
  function save(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
  function has(k){return all().some(function(x){return x.k===k})}
  function add(it){var a=all().filter(function(x){return x.k!==it.k});a.unshift(it);save(a.slice(0,200));}
  function remove(k){save(all().filter(function(x){return x.k!==k}))}
  function toggle(it){if(has(it.k)){remove(it.k);return false}add(it);return true}
  window.NoorFav={all:all,has:has,add:add,remove:remove,toggle:toggle,KEY:KEY};
})();
