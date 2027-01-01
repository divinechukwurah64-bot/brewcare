import './globals.css';
import {Analytics} from '@vercel/analytics/next';
import {Shell} from './ui';
export const metadata={title:'BrewCare',description:'Coffee machine care, made simple.',metadataBase:new URL('https://brewcare.co.uk'),alternates:{canonical:'./'},openGraph:{siteName:'BrewCare',type:'website',locale:'en_GB'}};
export default function Layout({children}){return(<html lang="en-GB"><body><Shell>{children}</Shell><Analytics/></body></html>)}
