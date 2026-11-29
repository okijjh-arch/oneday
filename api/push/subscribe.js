import { Redis } from '@upstash/redis';
const redis=()=>new Redis({url:process.env.KV_REST_API_URL,token:process.env.KV_REST_API_TOKEN});
export default async function handler(request,response){
  if(request.method!=='POST')return response.status(405).json({error:'Method not allowed'});
  const {subscription,time='08:30'}=request.body||{};
  if(!subscription?.endpoint?.startsWith('https://')||!subscription?.keys?.p256dh||!subscription?.keys?.auth||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return response.status(400).json({error:'Invalid push subscription'});
  try{await redis().sadd('haru-economy:push-subscriptions',JSON.stringify({subscription,time}));return response.status(201).json({ok:true});}
  catch(error){console.error(error);return response.status(503).json({error:'Push storage is not configured.'});}
}
