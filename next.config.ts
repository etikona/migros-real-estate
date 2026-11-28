import type {NextConfig} from 'next';
const config: NextConfig = { async redirects(){ return [{source:'/',destination:'/sq',permanent:false}]; } };
export default config;
