import { useState } from 'react'

export default function Stats() {
  const x = useState(0)
  const n = useState(0)
  const c = useState(0)

  function doThing() {
    x[1](x[0] + 1)
  }
  function doThing2() {
    n[1](n[0] + 1)
  }
  function doThing3() {
    c[1](c[0] + 1)
  }

  return (
    <div style={{background:'#111',padding:'60px',textAlign:'center'}}>
      <h2 style={{color:'white',marginBottom:'40px',fontSize:'2rem'}}>Stats</h2>
      <div style={{display:'flex',gap:'20px',justifyContent:'center',flexWrap:'wrap'}}>
        <div style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:'12px',padding:'30px 40px',minWidth:'150px'}}>
          <div style={{fontSize:'3rem',fontWeight:'bold',color:'#0052ff'}}>{x[0]}</div>
          <div style={{color:'#aaa',marginTop:'8px'}}>PRs Scored</div>
          <button onClick={doThing} style={{marginTop:'12px',background:'#0052ff',color:'white',border:'none',padding:'6px 16px',borderRadius:'6px',cursor:'pointer'}}>+1</button>
        </div>
        <div style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:'12px',padding:'30px 40px',minWidth:'150px'}}>
          <div style={{fontSize:'3rem',fontWeight:'bold',color:'#00ffcc'}}>{n[0]}</div>
          <div style={{color:'#aaa',marginTop:'8px'}}>Tokens Issued</div>
          <button onClick={doThing2} style={{marginTop:'12px',background:'#00ffcc',color:'black',border:'none',padding:'6px 16px',borderRadius:'6px',cursor:'pointer'}}>+1</button>
        </div>
        <div style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:'12px',padding:'30px 40px',minWidth:'150px'}}>
          <div style={{fontSize:'3rem',fontWeight:'bold',color:'white'}}>{c[0]}</div>
          <div style={{color:'#aaa',marginTop:'8px'}}>Contributors</div>
          <button onClick={doThing3} style={{marginTop:'12px',background:'#333',color:'white',border:'none',padding:'6px 16px',borderRadius:'6px',cursor:'pointer'}}>+1</button>
        </div>
      </div>
    </div>
  )
}
