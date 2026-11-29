import { Redis } from '@upstash/redis';

export default async function handler(request,response){
  if(request.method!=='POST')return response.status(405).json({error:'Method not allowed'});
  const subscription=request.body;
  if(!subscription?.endpoint?.startsWith('https://')||!subscription?.keys?.p256dh||!subscription?.keys?.auth)return response.status(400).json({error:'Invalid push subscription'});
  try{
    await Redis.fromEnv().sadd('haru-economy:push-subscriptions',JSON.stringify(subscription));
    return response.status(201).json({ok:true});
  }catch(error){
    console.error(error);
    return response.status(503).json({error:'Push storage is not configured.'});
  }
}
