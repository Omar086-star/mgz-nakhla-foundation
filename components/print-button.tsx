'use client'
export function PrintButton({label='طباعة الصفحة'}:{label?:string}) { return <button className="button button-light" type="button" onClick={()=>window.print()}>{label}</button> }
