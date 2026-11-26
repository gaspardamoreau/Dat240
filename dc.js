(function(){
function DCLogic(props){this.props=props||{};this.state={};this._r=null}
DCLogic.prototype.setState=function(p){this.state=Object.assign({},this.state,p);if(p&&p.lang){try{localStorage.setItem('dat240_lang',p.lang)}catch(e){}}if(this._r)this._r()};
window.DCLogic=DCLogic;
function get(ctx,path){var o=ctx,k=path.trim().split('.');for(var i=0;i<k.length;i++){if(o==null)return undefined;o=o[k[i]]}return o}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function attr(a,n){var m=a.match(new RegExp('\\b'+n+'="([^"]*)"'));return m?m[1]:null}
function render(tpl,ctx,hs){
 tpl=tpl.replace(/<sc-for\b([^>]*)>([\s\S]*?)<\/sc-for>/g,function(m,a,body){
  var l=attr(a,'list'),as=attr(a,'as');var path=l.replace(/^\{\{|\}\}$/g,'');var arr=get(ctx,path)||[];
  return arr.map(function(it,i){var c=Object.create(ctx);c[as]=it;c.$index=i;return render(body,c,hs)}).join('')});
 tpl=tpl.replace(/<sc-if\b([^>]*)>([\s\S]*?)<\/sc-if>/g,function(m,a,body){
  var v=attr(a,'value');var path=v.replace(/^\{\{|\}\}$/g,'');var val=get(ctx,path);return(val&&val!=='false')?body:''});
 tpl=tpl.replace(/\bonClick="\{\{([^}]+)\}\}"/g,function(m,p){var f=get(ctx,p);hs.push(f);return 'data-hid="'+(hs.length-1)+'"'});
 tpl=tpl.replace(/\{\{([^}]+)\}\}/g,function(m,p){var v=get(ctx,p);return v==null?'':esc(v)});
 return tpl}
window.DCMount=function(Comp,tpl,props){
 var root=document.getElementById('app');var inst=new Comp(props);var hs=[];
 function draw(){hs=[];var ctx=inst.renderVals();root.innerHTML=render(tpl,ctx,hs)}
 inst._r=draw;
 root.addEventListener('click',function(e){var el=e.target.closest('[data-hid]');if(el&&hs[el.getAttribute('data-hid')])hs[el.getAttribute('data-hid')](e)});
 draw()};
})();