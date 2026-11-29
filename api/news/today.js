const explain={
  '금리':'이 뉴스에서 금리가 오르거나 내린다는 말은 돈을 빌리고 맡길 때의 가격이 바뀐다는 뜻이에요. 금리가 오르면 대출 이자 부담은 커질 수 있고, 예금 이자는 늘 수 있어요.',
  '물가':'이 뉴스의 가격 변화를 볼 때는 내 월급으로 살 수 있는 양이 늘었는지 줄었는지를 생각해 보세요. 생활비가 전반적으로 오르면 같은 돈의 구매력은 작아질 수 있어요.',
  '예금 금리':'뉴스에 나오는 금리 변화는 저축의 보상에도 연결돼요. 같은 돈을 맡겨도 금리에 따라 1년 뒤 받는 이자가 달라질 수 있어요.',
  '수요와 공급':'뉴스 속 가격 변화는 사려는 사람과 시장에 나온 물건의 수가 어떻게 달라졌는지로 읽어 볼 수 있어요. 수요가 늘거나 공급이 줄면 가격이 오르기 쉬워요.',
  '예산':'경제 뉴스는 식비·교통비·대출 이자처럼 내 지출 계획에 영향을 줄 수 있어요. 큰 변화가 보이면 다음 달 예산을 한 번 점검해 보세요.',
  '환율':'환율 뉴스는 원화로 외국 돈을 살 때 드는 비용 변화예요. 달러 환율이 오르면 해외여행과 수입품 가격이 비싸질 수 있어요.',
  '분산투자':'시장 뉴스 한 건만 보고 모든 돈을 한 곳에 옮기는 것은 위험할 수 있어요. 분산은 한 사건이 내 자산 전체에 미치는 충격을 줄이는 방법이에요.',
  'GDP':'GDP 관련 뉴스는 우리나라 안에서 만들어지는 상품과 서비스의 전체 규모가 커지는지 보는 이야기예요. 다만 GDP가 늘어도 모든 사람의 생활이 똑같이 나아지는 것은 아니에요.',
  '신용':'금리와 소비 뉴스는 신용카드·대출 상환 부담에 연결될 수 있어요. 약속한 날짜에 갚는 습관이 중요한 이유를 떠올려 보세요.',
  '기회비용':'뉴스에 나온 정책이나 소비 선택을 볼 때, 그 선택 때문에 포기한 다른 좋은 선택이 무엇인지 생각해 보면 기회비용을 이해하기 쉬워요.'
};
const clean=value=>value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').trim();
export default async function handler(request,response){
  const concept=typeof request.query.concept==='string'?request.query.concept:'경제';
  try{
    const url='https://news.google.com/rss/search?q='+encodeURIComponent('한국 국제 경제')+'&hl=ko&gl=KR&ceid=KR:ko';
    const xml=await fetch(url,{headers:{'User-Agent':'HaruEconomy/1.0'}}).then(r=>r.ok?r.text():Promise.reject());
    const item=xml.match(/<item>([\s\S]*?)<\/item>/)?.[1];if(!item)throw Error('empty');
    const pick=tag=>clean(item.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`))?.[1]||'');
    const source=clean(item.match(/<source[^>]*>([\s\S]*?)<\/source>/)?.[1]||'');
    return response.status(200).json({title:pick('title'),link:pick('link'),source,publishedAt:pick('pubDate'),explanation:explain[concept]||'이 기사에서 가격·금리·환율처럼 생활과 연결되는 단어를 찾아 보세요. 경제 뉴스는 내 생활의 선택을 이해하는 데 도움이 됩니다.'});
  }catch(error){console.error(error);return response.status(503).json({error:'News is temporarily unavailable'});}
}
