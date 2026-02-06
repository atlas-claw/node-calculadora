import React, { useState } from 'react'

function format(n){
  try { return Intl.NumberFormat('es-HN').format(Number(n)) } catch { return String(n) }
}

export default function App(){
  const [expr,setExpr]=useState('')
  const [display,setDisplay]=useState('0')

  const press = (ch)=>{
    if(ch==='C'){ setExpr(''); setDisplay('0'); return }
    if(ch==='DEL'){ setExpr((e)=>e.slice(0,-1)); return }
    if(ch==='='){
      try{
        // evaluación básica de + - * /
        if(!/^[-+*/. 0-9]+$/.test(expr)) throw new Error('Entrada inválida')
        const res = eval(expr) // aceptable aquí por control de caracteres
        if(!Number.isFinite(res)) throw new Error('NaN')
        setDisplay(String(res))
        setExpr(String(res))
      }catch{ setDisplay('Error') }
      return
    }
    setExpr((e)=> (e||'') + ch)
  }

  const rows = [
    ['C','DEL','/','*'],
    ['7','8','9','-'],
    ['4','5','6','+'],
    ['1','2','3','='],
  ]

  return (
    <div className="wrapper">
      <div className="card">
        <div className="header">
          <div className="brand">ATLAS · Calculadora</div>
          <div style={{fontSize:12,color:'#a8b3cf'}}>React</div>
        </div>
        <div className="screen">
          <div>{display === '0' && !expr ? '0' : format(display)}</div>
          <div className="sub">{expr || '\u00A0'}</div>
        </div>
        <div className="grid">
          {rows.flat().map((k)=> (
            <button key={k} className={`btn ${['/','*','-','+','='].includes(k)?'accent':''} ${['C','DEL'].includes(k)?'muted':''}`} onClick={()=>press(k)}>{k}</button>
          ))}
          <button className="btn wide" onClick={()=>press('0')}>0</button>
          <button className="btn" onClick={()=>press('.')}>.</button>
        </div>
      </div>
    </div>
  )
}
