import {notFound} from 'next/navigation';import Home from '@/components/Home';
export default async function P({params}:{params:Promise<{locale:string}>}){
  const {locale}=await params; if(locale!=='sq'&&locale!=='en')notFound();
  return <Home locale={locale}/>;}
