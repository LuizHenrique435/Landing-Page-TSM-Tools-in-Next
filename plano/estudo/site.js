const el=id=>document.getElementById(id)
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const scenes=[
 ['A precisão começa','na aresta.','Projetamos, fabricamos e reafiamos ferramentas de corte. Nossa engenharia de aplicação trabalha com sua equipe para melhorar a usinagem de cada peça.','Explorar a ponta','Fresa de topo'],
 ['O corte visto','de perto.','Observe a aresta e o canal helicoidal por onde o cavaco sai. Alterne entre duas, três e quatro arestas para comparar a geometria.','Ver em corte','Detalhe da ponta'],
 ['O caminho','da fresa.','Enquanto a fresa gira e avança, o rasgo se forma na peça. Esta animação ilustra o movimento, sem prescrever parâmetros de usinagem.','Voltar à fresa','Fresamento de rasgo']
]
const services=[
 ['Projeto e desenvolvimento','projeto-ferramentas','Quando uma ferramenta de linha não alcança o perfil da peça, partimos do desenho, do material e do espaço disponível na máquina para projetar uma ferramenta especial.'],
 ['Fabricação de ferramentas','fabricacao-ferramentas','Fabricamos ferramentas de linha e especiais. Do perfil de corte ao comprimento útil, conferimos as dimensões que determinam o encaixe da ferramenta na operação.'],
 ['Recondicionamento e afiação','recondicionamento-ferramentas','Avaliamos o desgaste de ferramentas de aço rápido (HSS), metal duro (MD) e nitreto cúbico de boro (CBN) para verificar se é possível recuperar as arestas e devolver a ferramenta à produção.'],
 ['Engenharia de aplicação','engenharia-aplicacao','A ferramenta desgasta cedo ou a peça sai com marcas? Analisamos a operação, a fixação e o conjunto máquina, peça e ferramenta para identificar a causa e propor ajustes no processo.']
]
let viewer,index=0
try{viewer=millViewer(el('scene'),window.THREE)}catch(error){
 console.warn(error)
 el('inicio').classList.add('fallback')
 el('tag').textContent='Fabricação de ferramentas'
 el('next').onclick=()=>location.hash='servicos'
}
function tabs(id,handler){
 const buttons=[...el(id).querySelectorAll('button')]
 buttons.forEach((button,i)=>button.onclick=()=>handler(i))
 return i=>buttons.forEach((button,j)=>button.setAttribute('aria-pressed',i===j))
}
const mark=tabs('steps',select)
function select(i){
 index=i
 const [first,second,body,action,tag]=scenes[i]
 el('story').innerHTML='<h1>'+first+' <em>'+second+'</em></h1><p>'+body+'</p>'
 el('next').textContent=(viewer?action:'Conhecer serviços')+'　↗'
 if(viewer){viewer.scene(i);el('tag').textContent=tag}
 mark(i)
 if(!reduced.matches)el('story').animate([{opacity:.2,transform:'translateX(-16px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'})
}
select(0)
if(viewer){
 el('next').onclick=()=>select((index+1)%3)
 const update=tabs('flutes',i=>{update(i);viewer.count(i+2);el('count').textContent='0'+(i+2)})
 el('minus').onclick=()=>viewer.zoom(.83)
 el('plus').onclick=()=>viewer.zoom(1.2)
 el('reset').onclick=()=>viewer.scene(index)
 function state(active){
  el('play').textContent=active?'Ⅱ':'▶'
  el('play').setAttribute('aria-label',active?'Pausar':'Reproduzir')
 }
 state(viewer.playing)
 el('play').onclick=()=>state(viewer.toggle())
}
el('services').innerHTML=services.map(([name],i)=>'<button><span>0'+(i+1)+'</span>'+name+'<b>↗</b></button>').join('')
const choose=tabs('services',service)
let selectedService
function service(i){
 const [name,src,desc]=services[i]
 selectedService=name
 choose(i);el('process').src='assets/tsm-'+src+'.webp';el('process').alt=name
 el('caption').textContent=desc
 if(!reduced.matches)el('process').animate([{opacity:.4,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:450})
}
service(0)
services.forEach(([name],i)=>{
 const link=document.createElement('a')
 link.href='#servicos'
 link.textContent=name
 link.onclick=()=>service(i)
 el('shortcuts').append(link)
})
el('ask').onclick=()=>{
 el('whatsapp').href='https://wa.me/5511999995295?text='+encodeURIComponent('Olá, TSM! Gostaria de conversar sobre '+selectedService.toLowerCase()+'.')
}
const menu=el('menu')
function expand(open){menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>expand(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){expand(false);menu.focus()}
})

const compare=document.querySelector('.compare')
const slider=compare.querySelector('input')
function split(value){
 slider.value=value
 compare.style.setProperty('--split',slider.value+'%')
 slider.setAttribute('aria-valuetext',slider.value+'% projeto, '+(100-slider.value)+'% fabricação')
}
split(42)
let sweep
function stopSweep(){cancelAnimationFrame(sweep)}
slider.onpointerdown=slider.onfocus=stopSweep
slider.oninput=()=>{stopSweep();split(slider.value)}
function preview(){
 if(compare.contains(document.activeElement))return
 const start=performance.now()
 function frame(now){
  const t=Math.min(1,(now-start)/2400)
  split(42+35*Math.sin(t*Math.PI*2))
  if(t<1&&!reduced.matches)sweep=requestAnimationFrame(frame)
 }
 sweep=requestAnimationFrame(frame)
}
const phases=[
 ['Cilindro','O ponto de partida','Nesta fresa, a região de corte começa como um cilindro de metal duro. A haste é a parte que prende a ferramenta à máquina.'],
 ['Canais','O caminho do cavaco','A retificação abre canais helicoidais ao longo do corpo. Por eles saem os cavacos que a fresa retira da peça.'],
 ['Afiação','A forma da aresta','Observe a ponta. A afiação define as arestas e cria folga atrás delas para reduzir o atrito com a superfície usinada.'],
 ['Revestimento','Proteção para o corte','Conforme a aplicação, a ferramenta pode receber um revestimento para reduzir o desgaste. O dourado ilustra essa camada.'],
 ['Em corte','A geometria em ação','A fresa gira e avança sobre a peça. As arestas removem material e abrem o rasgo que você vê na simulação.']
]
const pillars=[
 ['Tecnologia','tecnologia','Precisão desde o desenho','O modelo digital define o perfil da ferramenta. Na fabricação, equipamentos automatizados reproduzem essa geometria nas arestas e nos canais.'],
 ['Certificação','certificacao','Gestão da qualidade','A norma ISO 9001 orienta o sistema de gestão da qualidade. Consulte no certificado o escopo das atividades de projeto, desenvolvimento, fabricação e afiação.'],
 ['Equipe especializada','equipe','Conhecimento de aplicação','Engenheiros e técnicos avaliam o material, a máquina e o acabamento desejado. Essas informações orientam a escolha da geometria de corte.'],
 ['Inspeção','inspecao','Cada perfil pede uma medição','Em uma fresa de raio, a curvatura da ponta é decisiva. Em uma ferramenta escalonada, a distância entre os diâmetros também importa. O desenho orienta o que conferir.'],
 ['Melhoria contínua','melhoria','O que o desgaste revela','O desgaste de uma aresta traz pistas sobre a operação. Ao analisá-lo com a equipe do cliente, podemos rever a geometria ou as condições de uso para o próximo ciclo.']
]
function sequence(id,control,data,duration,label,show,render){
 const list=el(id),button=el(control)
 let current=0,elapsed=0,active=!reduced.matches,visible=false,raf,last
 const buttons=data.map(([name],i)=>{
  const b=document.createElement('button')
  b.innerHTML='<span>0'+(i+1)+'</span>'+name
  b.onclick=()=>selectStep(i)
  list.append(b)
  return b
 })
 function update(t){
  buttons[current].style.setProperty('--progress',t)
  render?.(current,t)
 }
 function selectStep(i){
  current=i;elapsed=active?0:duration*.8
  buttons.forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
  show(data[i],i)
  update(elapsed/duration)
 }
 function tick(now){
  elapsed+=Math.min(100,now-last);last=now
  if(elapsed>=duration)selectStep((current+1)%data.length)
  update(elapsed/duration)
  raf=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(raf)
  button.textContent=active?'Ⅱ  Pausar':'▶  Reproduzir'
  button.setAttribute('aria-label',(active?'Pausar ':'Reproduzir ')+label)
  if(active&&visible){last=performance.now();raf=requestAnimationFrame(tick)}
 }
 button.onclick=()=>{active=!active;sync()}
 reduced.addEventListener('change',()=>{if(reduced.matches){active=false;sync()}})
 selectStep(0);sync()
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(list.closest('.quality-panel,section'))
}
function fade(node){
 if(!reduced.matches)node.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:620,easing:'ease-out'})
}
let demo
try{demo=millViewer(el('machine'),window.THREE,true)}catch{el('machine').classList.add('static')}
sequence('stages','run',phases,6500,'fabricação',([,title,text])=>{
 el('phase').textContent=title
 el('explain').textContent=text
 fade(el('phase'));fade(el('explain'))
},(i,t)=>demo?.stage(i,t))
sequence('pillars','rotate',pillars,8500,'pilares da qualidade',([name,file,title,text],i)=>{
 el('number').textContent='0'+(i+1)+' / 05'
 el('subject').textContent=title
 el('description').textContent=text
 const img=el('diagram')
 img.src='assets/qualidade-'+file+'.png';img.alt=name
 fade(el('subject').parentElement)
 if(!reduced.matches){
  img.animate([{clipPath:'inset(0 0 100%)',opacity:.3},{clipPath:'inset(0)',opacity:1}],{duration:950,easing:'ease-out'})
  img.parentElement.animate([{transform:'scale(.94)'},{transform:'scale(1)'}],{duration:1200,easing:'ease-out'})
 }
})

// Reveal headings, copy and media separately, keeping the page usable without animation.
const reveal=new IntersectionObserver(entries=>{
 for(const {isIntersecting,target:item} of entries){
  if(!isIntersecting)continue
  reveal.unobserve(item)
  if(reduced.matches||item.contains(document.activeElement))continue
  if(item===compare)preview()
  const media=item.matches('figure,img,.compare,#machine,.drawing')
  const children=item.matches('.quality-intro,.making-copy,#grupo>div,#contato>div,#quem-somos>div:not(.compare),#servicos>div')?[...item.children]:[item]
  children.forEach((node,i)=>{
   const start=media?'translateX(35px) scale(.96)':'translateY(48px)'
   node.animate([{opacity:0,transform:start},{opacity:1,transform:'none'}],
    {duration:media?950:680,easing:'cubic-bezier(.22,.65,.3,1)',fill:'backwards',delay:i*165})
  })
 }
},{rootMargin:'0px 0px -6% 0px'})
document.querySelectorAll('main section:not(#inicio)>:not(.quality-panel),.quality-panel>*,footer>div').forEach(item=>reveal.observe(item))
