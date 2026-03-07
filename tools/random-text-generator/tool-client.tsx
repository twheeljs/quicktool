"use client"
import { useMemo, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const WORDS = ['lorem','ipsum','dolor','sit','amet','consectetur','adipiscing','elit','sed','do','eiusmod','tempor','incididunt','ut','labore','et','dolore','magna','aliqua']
function generate(words:number){
  const out:string[]=[]
  for(let i=0;i<words;i++){ out.push(WORDS[Math.floor(Math.random()*WORDS.length)]) }
  const s=out.join(' ')
  return s.charAt(0).toUpperCase()+s.slice(1)+'.'
}

export function RandomTextGenerator(){
  const [len,setLen]=useState(30)
  const [text,setText]=useState('')
  const regen=()=>setText(generate(len))
  const copy=async()=>{ try{ await navigator.clipboard.writeText(text) }catch{} }
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-[120px_1fr] gap-3 items-end text-sm">
        <div>
          <label className="text-sm block">Words</label>
          <Input type="number" min={1} max={500} value={len} onChange={e=>setLen(Math.max(1,Math.min(500, Number(e.target.value)||0)))} />
        </div>
        <div className="flex gap-2"><Button variant="outline" onClick={regen}>Generate</Button><Button variant="outline" onClick={copy} disabled={!text}>Copy</Button></div>
      </div>
      <Card><CardContent className="py-3">{text}</CardContent></Card>
    </div>
  )
}

