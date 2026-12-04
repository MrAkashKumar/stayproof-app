import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'StayProof · A more thoughtful check-in',description:'A private hotel verification workspace. Guest sharing, masked identity records, reporting and integration management.',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
