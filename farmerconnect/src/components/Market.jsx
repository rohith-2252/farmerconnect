import React, { useState } from "react";
import prices from "../data/samplePrices";

function SimpleSVGChart({series}) {
  // series: array of numbers (length <= 30)
  const w = 880, h = 200, pad = 28;
  const max = Math.max(...series), min = Math.min(...series);
  const points = series.map((v,i)=>{
    const x = pad + (i*(w-2*pad)/(series.length-1 || 1));
    const y = pad + ((max - v)*(h-2*pad)/(max-min || 1));
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="200" role="img" aria-label="Price trend">
      <polyline points={points} fill="none" stroke="#1f9b3a" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {series.map((v,i)=>{
        const x = pad + (i*(w-2*pad)/(series.length-1 || 1));
        const y = pad + ((max - v)*(h-2*pad)/(max-min || 1));
        return <circle key={i} cx={x} cy={y} r="3" fill="#fff" stroke="#1f9b3a" strokeWidth="2" />
      })}
    </svg>
  )
}

export default function Market(){
  const [active, setActive] = useState(prices[0]);
  // generate 30 random-ish points around current price
  const series = Array.from({length:30}).map((_,i)=> Math.round(active.price + Math.sin(i/3)*20 + (Math.random()-0.5)*20));

  return (
    <div>
      <div className="page-header">
        <h2>Market Prices</h2>
      </div>

      <div className="market-tabs">
        {prices.map(p=> <button key={p.crop} onClick={()=>setActive(p)} className={active.crop===p.crop ? "active":""}>{p.crop}</button>)}
      </div>

      <div className="metrics">
        <div className="metric">
          <div className="label">Current Price</div>
          <div className="value">₹{active.price}</div>
        </div>
        <div className="metric">
          <div className="label">Predicted (15d)</div>
          <div className="value">₹{Math.round(active.price * 1.03)}</div>
        </div>
        <div className="metric">
          <div className="label">Recommendation</div>
          <div className="value" style={{color:"#b45309"}}>Sell Later</div>
        </div>
      </div>

      <div className="chart-wrap card-padding">
        <h3 style={{marginTop:0}}>{active.crop} — Last 30 days</h3>
        <SimpleSVGChart series={series} />
      </div>
    </div>
  )
}
