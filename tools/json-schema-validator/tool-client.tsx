"use client"
import { useMemo, useRef, useEffect, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

const LS_S = 'toolhub:json-schema-validator:schema'
const LS_D = 'toolhub:json-schema-validator:data'

function validate(schema:any, data:any): string[] {
  const errors: string[] = []
  if (schema?.type) {
    const t = Array.isArray(data) ? 'array' : data === null ? 'null' : typeof data
    if (t !== schema.type) errors.push(`Type mismatch: expected ${schema.type}, got ${t}`)
  }
  if (schema?.required && Array.isArray(schema.required)) {
    const missing = schema.required.filter((k:string)=> data==null || !(k in data))
    if (missing.length) errors.push(`Missing required: ${missing.join(', ')}`)
  }
  return errors
}

export function JsonSchemaValidator(){
  const [schema, setSchema] = useState('{"type":"object","required":["name"]}')
  const [data, setData] = useState('{"name":"QuickTool"}')
  const save = useRef<number|null>(null)
  useEffect(()=>{ try{ const s=localStorage.getItem(LS_S); const d=localStorage.getItem(LS_D); if(s) setSchema(s); if(d) setData(d) }catch{} },[])
  useEffect(()=>{ if(save.current) window.clearTimeout(save.current); save.current=window.setTimeout(()=>{ try{localStorage.setItem(LS_S, schema); localStorage.setItem(LS_D, data) }catch{} }, 300); return ()=>{ if(save.current) window.clearTimeout(save.current) } },[schema,data])
  const result = useMemo(()=>{ try{ const s=JSON.parse(schema); const d=JSON.parse(data); const errs = validate(s,d); return errs.length? errs.join('\n') : 'Valid ✅' } catch { return 'Invalid JSON in schema or data' } },[schema,data])
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="text-sm font-medium mb-1">Schema</div>
          <Textarea className="font-mono min-h-[200px]" value={schema} onChange={e=>setSchema(e.target.value)} aria-label="JSON Schema" />
        </div>
        <div>
          <div className="text-sm font-medium mb-1">Data</div>
          <Textarea className="font-mono min-h-[200px]" value={data} onChange={e=>setData(e.target.value)} aria-label="JSON data" />
        </div>
      </div>
      <Card><CardContent className="min-h-[120px]"><pre className="overflow-auto whitespace-pre-wrap">{result}</pre></CardContent></Card>
    </div>
  )
}

