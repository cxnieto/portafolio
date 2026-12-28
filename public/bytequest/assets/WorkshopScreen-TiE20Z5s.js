import{p as e}from"./index-C14wDusV.js";import{a as t,i as n,r}from"./main-NMITp0Zd.js";import{i,n as a,r as o,t as s}from"./Output--85zyjKh.js";var c=e(t()),l=n(),u={python:`name = input()
print(f"Hola, {name}")
`,cpp:`#include <iostream>
#include <string>

int main() {
    std::string name;
    std::getline(std::cin, name);
    std::cout << "Hola, " << name << "\\n";
}
`};function d({language:e,username:t,settings:n}){let d=`taller-${e}`,[f,p]=(0,c.useState)(()=>a(t,d)??u[e]),[m,h]=(0,c.useState)(`Byti`),[g,_]=(0,c.useState)(null),[v,y]=(0,c.useState)(!1),b=async(t=f)=>{if(!v){y(!0);try{_(await window.api[`code:run`](e,t,m))}catch(e){_({stdout:``,error:e.message,raw:null,line:null})}finally{y(!1)}}};return(0,l.jsxs)(`main`,{className:`workshop`,children:[(0,l.jsx)(`section`,{className:`work`,children:(0,l.jsx)(`div`,{className:`answer-editor`,children:(0,l.jsx)(i,{language:e,value:f,settings:n,label:`Taller`,problem:g?.line?{line:g.line,message:g.error??``}:null,onChange:e=>{p(e),o(t,d,e)},onSubmit:b})})}),(0,l.jsxs)(`section`,{className:`workshop-side`,children:[(0,l.jsx)(`h1`,{children:`Taller`}),(0,l.jsx)(`p`,{children:`Escribe lo que quieras. No hay pruebas ni estrellas, y se guarda solo.`}),(0,l.jsxs)(`label`,{className:`answer-field`,children:[`Lo que leerá el programa`,(0,l.jsx)(`textarea`,{value:m,rows:3,spellCheck:!1,onChange:e=>h(e.target.value)})]}),(0,l.jsxs)(`button`,{className:`btn btn-primary`,onClick:()=>void b(),disabled:v,children:[(0,l.jsx)(r,{name:`play`,size:18}),` `,v?`Ejecutando…`:`Ejecutar`]}),g&&(0,l.jsx)(s,{output:g})]})]})}export{d as default};