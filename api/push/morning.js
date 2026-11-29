import { Redis } from '@upstash/redis';
import webpush from 'web-push';
const redis=()=>new Redis({url:process.env.KV_REST_API_URL,token:process.env.KV_REST_API_TOKEN});
const message=JSON.stringify({title:'하루경제',body:'오늘의 3분 경제 퀴즈를 풀어 볼 시간이에요.',url:'/'});
const koreaTime=()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Seoul',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
export default async function handler(request,response){
  if(!process.env.CRON_SECRET||request.headers.authorization!==`Bearer ${process.env.CRON_SECRET}`)return response.status(401).json({error:'Unauthorized'});
  try{
    webpush.setVapidDetails(process.env.VAPID_SUBJECT,process.env.VAPID_PUBLIC_KEY,process.env.VAPID_PRIVATE_KEY);
    const cache=redis(),values=await cache.smembers('haru-economy:push-subscriptions'),now=koreaTime();
    const entries=values.map(value=>({value,...JSON.parse(value)})).map(item=>item.subscription?item:{value:item.value,subscription:item,time:'08:30'}).filter(item=>item.time===now);
    const results=await Promise.allSettled(entries.map(item=>webpush.sendNotification(item.subscription,message,{TTL:3600,urgency:'high'})));
    await Promise.all(results.map((result,index)=>result.status==='rejected'&&[404,410].includes(result.reason?.statusCode)?cache.srem('haru-economy:push-subscriptions',entries[index].value):undefined));
    return response.status(200).json({sent:results.filter(result=>result.status==='fulfilled').length,time:now});
  }catch(error){console.error(error);return response.status(500).json({error:'Push delivery failed'});}
}
