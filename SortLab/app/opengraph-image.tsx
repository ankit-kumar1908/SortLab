import {ImageResponse} from 'next/og'

export const size={width:1200,height:630}
export const contentType='image/png'
export const alt='SortLab: learn sorting algorithms visually'

export default function OpenGraphImage(){
  return new ImageResponse(
    <div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'center',padding:'80px',background:'#101923',color:'#e6edf3',fontFamily:'Arial'}}>
      <div style={{display:'flex',alignItems:'center',gap:'18px',fontSize:30,color:'#35d0ad',letterSpacing:4}}>SORTING ALGORITHM STUDIO</div>
      <div style={{display:'flex',marginTop:30,fontSize:86,fontWeight:700,letterSpacing:-4}}>Learn sorting visually</div>
      <div style={{display:'flex',marginTop:22,fontSize:32,color:'#aab8c5'}}>Explore 20 algorithms. Compare every step.</div>
      <div style={{display:'flex',alignItems:'flex-end',gap:16,position:'absolute',right:100,bottom:80,height:150}}>
        {[55,100,75,135,90,150,115].map((height,index)=><div key={index} style={{width:38,height,background:'#35d0ad',borderRadius:'8px 8px 0 0',opacity:0.65+index*0.05}}/>) }
      </div>
      <div style={{display:'flex',position:'absolute',left:80,bottom:58,fontSize:24,color:'#8c9aa8'}}>SORT<span style={{color:'#35d0ad'}}>LAB</span></div>
    </div>,
    size,
  )
}
