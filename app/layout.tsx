import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'meaalkolik | Okulun ritmi burada', description: 'Mustafa Elmas Arıcı Anadolu Lisesi bağımsız dijital kampüs projesi.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="tr"><body>{children}</body></html> }
