(() => {
 const id='G-9B4GQC9JNN', key='mala-pop-analytics-v1';
 if(location.origin!=='https://missu-design.github.io'||!/^\/mala-pop\/(index\.html)?$/.test(location.pathname))return;
 const panel=document.createElement('dialog');
 panel.id='mala-privacy';
 panel.setAttribute('aria-labelledby','privacy-heading');
 panel.style.cssText='background:#fff2d8;color:#542012;width:min(90vw,380px);max-height:85dvh;overflow:auto;padding:20px;border:2px solid #ffc46a;border-radius:20px;font-size:14px;line-height:1.6;text-align:left';
 panel.innerHTML=`<h2 id="privacy-heading" tabindex="-1" style="color:#982d17;font-size:19px;line-height:1.4;text-align:center;margin:0 0 14px;outline:none">🌶️ MALA POP! を<br>もっと楽しくするために</h2>
 <div>遊び方の統計データをゲームの改善に役立ててもいいですか？</div>
 <div style="margin:10px 0;font-size:13px">協力すると、Google アナリティクスが Cookie を使って利用状況を集計します。</div>
 <details><summary style="cursor:pointer;color:#84351b;text-decoration:underline">プライバシーポリシー</summary>
 <div>ゲーム改善のため、許可した場合だけ Google アナリティクスを使用します。Cookie による識別子、端末・閲覧情報、営業開始、店舗の利用、日本編クリアの情報を Google に送ります。広告目的では使用しません。</div>
 <a style="color:#84351b;text-decoration:underline" target="_blank" rel="noopener noreferrer">Google によるデータの利用方法</a>
 <div>進行状況と選択はブラウザに保存します。セーブ内容は送りません。</div></details>
 <div style="margin-top:12px;text-align:center;font-size:13px"><strong>どちらを選んでも無料で遊べます。</strong><br>あとから設定で変更できます。</div>
 <div style="display:flex;gap:8px;margin-top:12px"><button type="button">協力する</button><button type="button">今はしない</button></div>
 <button type="button" style="width:100%;margin-top:8px">閉じる</button>`;
 panel.querySelector('a').href='https://policies.google.com/technologies/partner-sites?hl=ja';
 document.body.append(panel);
 const [yes,no,close]=panel.querySelectorAll('button');
 for(const b of [yes,no,close]) b.style.cssText+=';flex:1 1 0;min-width:0;padding:6px;min-height:44px;background:#782914;color:white;border-radius:10px;font-size:14px';
 const settings=document.createElement('button');
 settings.className='outline';
 document.querySelector('#close-settings').before(settings);
 function showPrivacy(first){
  panel.querySelector('details').open=false;
  close.hidden=first;
  panel.showModal();
  panel.querySelector('h2').focus();
 }
 settings.onclick=()=>showPrivacy(false);
 panel.oncancel=()=>{if(close.hidden)choose('no')};
 close.onclick=()=>panel.close();
 let loaded=false, enabled=false, decided=false, pendingRestart=false;
 function apply(value){
  decided=value==='yes'||value==='no';
  enabled=value==='yes';
  settings.textContent='アクセス解析・プライバシー（'+(enabled?'ON':'OFF')+'）';

  window['ga-disable-'+id]=!enabled;
  if(!enabled||loaded)return;
  loaded=true;
  window.dataLayer=window.dataLayer||[];
  function tag(){window.dataLayer.push(arguments)}
  tag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
  tag('js',new Date());
  tag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,
   page_location:location.origin+'/mala-pop/',page_referrer:'',cookie_path:'/mala-pop/',cookie_domain:'none'});
  window.malaReport=name=>{if(enabled&&['analytics_opt_in','game_start','play_osaka','play_fukuoka','japan_clear'].includes(name))tag('event',name)};
  const script=document.createElement('script');
  script.async=true;
  script.referrerPolicy='no-referrer';
  script.src='https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.append(script);
 }
 function choose(value){
  const optingIn=!enabled&&value==='yes';
  try{localStorage.setItem(key,value)}catch{}
  apply(value);
  if(optingIn)window.malaReport?.('analytics_opt_in');
  panel.close();
  if(pendingRestart){
   pendingRestart=false;
   if(results.open)restart.click();
  }
 }
 no.onclick=()=>choose('no');
 yes.onclick=()=>choose('yes');
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(e.newValue)});
 let prior=null;
 try{prior=localStorage.getItem(key)}catch{}
 apply(prior);
 const results=document.querySelector('#results'), restart=document.querySelector('#restart');
 let timer;
 function ask(){
  if(!decided&&results.open&&!document.querySelector('dialog[open]:not(#results)'))showPrivacy(true);
 }
 new MutationObserver(()=>{
  clearTimeout(timer);
  if(results.open&&!decided)timer=setTimeout(ask,4500);
 }).observe(results,{attributes:true,attributeFilter:['open']});
 restart.addEventListener('click',event=>{
  if(decided||!results.open)return;
  event.stopImmediatePropagation();
  pendingRestart=true;
  clearTimeout(timer);
  if(!panel.open)showPrivacy(true);
 },true);
})();
