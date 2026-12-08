import './style.css'
export const metadata={
  title:'SortLab | Learn sorting visually',
  description:'Explore twenty sorting algorithms interactively. Compare algorithms and watch every step in a visual sorting lab.',
  applicationName:'SortLab',
  icons:{icon:'/icon.svg',shortcut:'/icon.svg'},
  openGraph:{
    title:'SortLab | Learn sorting visually',
    description:'Explore twenty sorting algorithms interactively. Compare algorithms and watch every step in a visual sorting lab.',
    siteName:'SortLab',
    type:'website',
    images:[{url:'/opengraph-image',width:1200,height:630,alt:'SortLab: learn sorting algorithms visually'}],
  },
  twitter:{
    card:'summary_large_image',
    title:'SortLab | Learn sorting visually',
    description:'Explore twenty sorting algorithms interactively. Compare algorithms and watch every step in a visual sorting lab.',
    images:['/opengraph-image'],
  },
}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
