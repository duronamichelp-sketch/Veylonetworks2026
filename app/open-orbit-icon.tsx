import { ImageResponse } from 'next/server';
export function renderOpenOrbitIcon(size: number) {
  return new ImageResponse(<div style={{display:'flex',alignItems:'center',justifyContent:'center',width:size,height:size,background:'#07182c',color:'#83d5ff',fontSize:Math.round(size*.65),fontWeight:700}}>↗</div>, {width:size,height:size});
}
