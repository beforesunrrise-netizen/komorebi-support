// Only the city travels with the link. No account or tracking pixel.
const copy={
  ko:{
    heading:'고양이로 떠나는\n 사흘간의 산책',
    intro:'아홉 도시를 무료로 걷는 게임, 코모레비. 오늘은 어느 도시에서 사진을 찍어 볼까요?',
    city:['서울','파리','피렌체'],
    scene:['벚꽃 핀 남산 아래에서 웃는 고양이','에펠탑 앞에서 인사하는 고양이','노을 진 피렌체 거리를 걷는 고양이'],
    mission:['벚꽃길 끝에 기다리는 가방','에펠탑 아래서 한 장','피렌체에 노을이 내리면'],
    detail:['앱을 열고 남산에서 서로 다른 세 곳에 들러 보세요. 고양이가 멜 케이블카 가방을 받아요.','비행기 버튼으로 파리에 가요. 에펠탑 아래서 사진을 찍고 친구와 각자의 엽서를 교환해 보세요.','비행기 버튼으로 피렌체에 가서 시계를 눌러 해 질 무렵으로 바꿔요. 가장 따뜻한 골목을 찍어 보세요.'],
    download:'App Store에서 무료로 받기',share:'친구에게 산책 코스 보내기',copied:'코스 링크를 복사했어요',manual:'아래 링크를 복사해 주세요',
    invite:city=>'오늘은 고양이가 돼서 '+city+' 산책 어때? 마음에 드는 풍경 한 장씩 찍어서 서로 보내자.',support:'지원',privacy:'개인정보 처리방침',
  },
  en:{
    heading:'Three walks,\n one little cat.',
    intro:'Explore nine cities for free in Komorebi. Pick a walk and bring back a postcard.',
    city:['Seoul','Paris','Florence'],
    scene:['A smiling cat among cherry blossoms on Namsan','A waving cat at the Eiffel Tower','A cat exploring Florence at sunset'],
    mission:['A bag among the blossoms','Meet under the Eiffel Tower','Golden hour in Florence'],
    detail:['Open the game on Namsan. Visit three different stops to earn a tiny cable car bag for your cat.','Tap the plane to visit Paris. Take a picture under the Eiffel Tower and swap postcards with a friend.','Fly to Florence, then tap the clock and set it to sunset. Find the warmest glow on a side street.'],
    download:'Get it free on the App Store',share:'Send this walk to a friend',copied:'Walk link copied',manual:'Copy the link below',
    invite:city=>'Want to explore '+city+' as a cat? Let’s each snap a favorite view and swap postcards.',support:'Support',privacy:'Privacy',
  },
  ja:{
    heading:'ねこになって、\n 3日間の世界さんぽ。',
    intro:'9つの街を無料で歩ける「こもれび」。今日はどの街で写真を撮ろう？',
    city:['ソウル','パリ','フィレンツェ'],
    scene:['南山の桜並木で笑うねこ','エッフェル塔の下で手を振るねこ','夕暮れのフィレンツェを歩くねこ'],
    mission:['桜の道でバッグを見つけよう','エッフェル塔の下で一枚','夕焼けのフィレンツェ'],
    detail:['最初の散歩は南山から。違う場所に3か所立ち寄ると、ねこにぴったりのケーブルカーバッグがもらえます。','飛行機のアイコンからパリへ。エッフェル塔の下で写真を撮って、友だちと絵はがきを交換しよう。','フィレンツェへ飛んで、時計をタップして夕暮れに。あたたかな光が差す路地を撮ってみよう。'],
    download:'App Storeで無料ダウンロード',share:'友だちにこの散歩コースを送る',copied:'リンクをコピーしました',manual:'下のリンクをコピーしてください',
    invite:city=>'ねこになって'+city+'を散歩してみない？ お気に入りの景色を撮って交換しよう。',support:'サポート',privacy:'プライバシー',
  },
};
const ids=['seoul','paris','florence'],names=['Seoul, Namsan','Paris, Tour Eiffel','Firenze, Duomo'];
const params=new URLSearchParams(location.search);
const $=id=>document.getElementById(id);
let language=[params.get('lang'),navigator.language.split('-')[0],'en'].find(l=>Object.hasOwn(copy,l));
let current=Math.max(0,ids.indexOf(params.get('city')));
const languages=[...document.querySelectorAll('.langs button')];
const cities=[...$('cities').children];
function render(){
  const t=copy[language];
  document.documentElement.lang=language;
  document.title='Komorebi · '+t.city[current]+' · '+t.mission[current];
  for(const id of ['heading','intro','download','support','privacy']) $(id).textContent=t[id];
  for(const id of ['mission','detail','scene']) {
    if(id==='scene'){
      $(id).alt=t.scene[current];$(id).src='day'+(current+1)+'.jpg';
    } else $(id).textContent=t[id][current];
  }
  $('shareLabel').textContent=t.share;
  $('fallback').hidden=true;
  $('day').textContent='DAY 0'+(current+1)+' / 03';
  $('caption').textContent=names[current];
  languages.forEach(el=>el.setAttribute('aria-pressed',el.lang===language));
  cities.forEach((el,i)=>{
    const n=document.createElement('i');n.textContent='0'+(i+1);
    el.replaceChildren(n,t.city[i]);
    el.setAttribute('aria-pressed',i===current);
  });
}
function selectCity(i){
  current=i;render();
  const address=new URL(location.href);
  address.searchParams.set('city',ids[i]);address.searchParams.set('lang',language);
  if(location.protocol.startsWith('http'))history.replaceState(null,'',address);
}
languages.forEach(el=>el.onclick=()=>{language=el.lang;selectCity(current);});
cities.forEach((el,i)=>el.onclick=()=>selectCity(i));
$('share').onclick=async()=>{
  const t=copy[language];
  const live=location.origin==='https://beforesunrrise-netizen.github.io' && location.pathname.startsWith('/komorebi-support/walk/');
  const url=live ? new URL('/komorebi-support/walk/?city='+ids[current],location.origin).href : document.querySelector('.cta').href;
  const text=t.invite(t.city[current])+' '+t.detail[current];
  const message=live ? url : text+' '+url;
  if(navigator.share) {
    try {await navigator.share({title:'Komorebi',text,url});return;}
    catch(error) {if(error.name==='AbortError') return;}
  }
  try {await navigator.clipboard.writeText(message);$('shareLabel').textContent=t.copied;}
  catch {const fallback=$('fallback');fallback.value=message;fallback.hidden=false;fallback.select();$('shareLabel').textContent=t.manual;}
};
render();window.__ready=true;
