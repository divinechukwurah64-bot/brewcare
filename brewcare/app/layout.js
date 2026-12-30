import './globals.css';
import {Shell} from './ui';
export const metadata={title:'BrewCare',description:'Coffee machine care, made simple.'};
export default function Layout({children}){return(<html lang="en-GB"><body><Shell>{children}</Shell></body></html>)}
