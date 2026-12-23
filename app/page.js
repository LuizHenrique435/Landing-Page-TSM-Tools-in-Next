'use client'

import Script from 'next/script'
import {useState,useEffect} from 'react'
import {scenes,services,phases,pillars} from './content'
import {useMill,useSequence,useEntrance} from './effects'

function Hero({ready}){
 const [viewer,loaded]=useMill('scene',ready)
 const [index,setIndex]=useState(0)
 const [count,setCount]=useState(4)
 const [playing,setPlaying]=useState(false)
 useEffect(()=>{if(loaded)setPlaying(viewer.current.playing)},[loaded,viewer])
 function select(i){setIndex(i);viewer.current?.scene(i)}
 const [first,second,body,action,tag]=scenes[index]
 return (
<section id="inicio" className={loaded?"":"fallback"}>
<div className="copy">
<small>TSM TOOLS　 /　 FRESAMENTO</small>
<div id="story" aria-live="polite" key={index}><h1>{first} <em>{second}</em></h1><p>{body}</p></div>
{loaded&&<button className="primary" id="next" onClick={()=>select((index+1)%3)}>{action}　↗</button>} <a className={loaded?"more":"primary"} href="#servicos">Nossos serviços ↓</a>
</div>
<div className="viewport">
<div className="dial" aria-hidden="true"></div>
<div id="scene"><img src="/assets/tsm-fabricacao-ferramentas.webp" alt="Fabricação de ferramentas da TSM"/></div>
<div className="label"><small id="tag">{tag}</small><b id="count">0{count}</b></div>
<div className="controls">
<button aria-label="Afastar" title="Afastar" id="minus" onClick={()=>viewer.current.zoom(.83)}>−</button>
<button aria-label="Aproximar" title="Aproximar" id="plus" onClick={()=>viewer.current.zoom(1.2)}>+</button>
<button aria-label="Restaurar vista" title="Restaurar vista" id="reset" onClick={()=>select(index)}>↺</button>
<button id="play" onClick={()=>setPlaying(viewer.current.toggle())} aria-label={playing?"Pausar":"Reproduzir"}>{playing?"Ⅱ":"▶"}</button>
</div>
<span className="hint">Arraste para girar</span>
</div>
<div className="track">
<div id="steps" aria-label="Cenas">{['Geometria','Aresta','Em corte'].map((name,i)=><button key={name} onClick={()=>select(i)} aria-pressed={index===i}>0{i+1} <span>{name}</span></button>)}</div>
<div id="flutes" aria-label="Número de canais"><small>CANAIS</small>{[2,3,4].map(n=><button key={n} aria-pressed={count===n} onClick={()=>{setCount(n);viewer.current.count(n)}}>{n}</button>)}</div>
</div>
</section>

 )
}

function Manufacturing({ready}){
 const [viewer,loaded]=useMill('machine',ready,true)
 const [index,controls]=useSequence('stages',phases,6500,viewer)
 useEffect(()=>{if(loaded)viewer.current.stage(0,0)},[loaded,viewer])
 return (
<section id="fabricacao">
<div className="making-copy">
<small>TSM TOOLS　 /　 PROCESSO ILUSTRATIVO</small>
<h2>Como nasce <em>uma fresa?</em></h2>
<h3 id="phase" key={index}>{phases[index][1]}</h3><p id="explain" key={phases[index][0]}>{phases[index][2]}</p>
</div>
<div id="machine"><img src="/assets/tsm-fabricacao-ferramentas.webp" alt="Fabricação de ferramentas"/></div>
<div className="sequence">{controls}</div>
</section>

 )
}

function Quality(){
 const [index,controls]=useSequence('pillars',pillars,8500)
 const [name,file,title,description]=pillars[index]
 return (
<section id="qualidade">
<div className="quality-intro"><small>03　 /　 QUALIDADE</small>
<h2>O que diferencia a nossa qualidade?</h2>
<p>Do projeto à afiação, unimos tecnologia, formação da equipe e inspeção para atender às exigências de cada aplicação. Nossa política de qualidade orienta a melhoria dos processos e o uso responsável dos recursos.</p></div>
<div className="quality-panel">
<div>{controls}</div>
<div className="drawing"><img id="diagram" key={file} src={"/assets/qualidade-"+file+".png"} alt={name}/></div>
<div className="detail"><small id="number">0{index+1} / 05</small><h3 id="subject" key={file}>{title}</h3><p id="description" key={index}>{description}</p>
<a href="/assets/certificate-br043632.pdf">Certificado ISO 9001 · PDF ↗</a></div>
</div>
</section>

 )
}

export default function Home(){
 const [ready,setReady]=useState(false)
 const [menu,setMenu]=useState(false)
 const [service,setService]=useState(0)
 const [name,src,description]=services[service]
 const [message,setMessage]=useState('')
 useEntrance()
 useEffect(()=>{
  function close(e){if(!e.target.closest('#menu'))setMenu(false)}
  function escape(e){if(menu&&e.key==='Escape'){setMenu(false);document.getElementById('menu').focus()}}
  document.addEventListener('click',close)
  document.addEventListener('keydown',escape)
  return ()=>{document.removeEventListener('click',close);document.removeEventListener('keydown',escape)}
 },[menu])
 return <>
 <Script src="/assets/three.js" onReady={()=>setReady(true)}/>
<header>
<a href="#inicio"><img src="/assets/tsmtools-cor.svg" alt="TSM Tools"/></a>
<button id="menu" aria-expanded={menu} onClick={()=>setMenu(!menu)} aria-controls="links" aria-label="Menu">{menu?"×":"☰"}</button>
<nav id="links"><a href="#inicio">Início</a><a href="#fabricacao">A fresa</a><a href="#servicos">Serviços</a><a href="#quem-somos">Quem somos</a><a href="#qualidade">Qualidade</a><a href="#grupo">Grupo</a><a href="#contato">Contato</a></nav>
<a href="#grupo"><img src="/assets/grupo-cor.svg" alt="Grupo Tool Services"/></a>
</header>
<main>
<Hero ready={ready}/>
<Manufacturing ready={ready}/>
<section id="servicos">
<div><small>01　 /　 SERVIÇOS</small><h2>Qual é o seu desafio?</h2>
<div id="services">{services.map(([label],i)=><button key={label} aria-pressed={i===service} onClick={()=>setService(i)}><span>0{i+1}</span>{label}<b>↗</b></button>)}</div></div>
<figure><img id="process" key={src} src={'/assets/tsm-'+src+'.webp'} loading="lazy" alt={name}/><figcaption id="caption">{description}</figcaption>
<a id="ask" onClick={()=>setMessage('?text='+encodeURIComponent('Olá, TSM! Gostaria de conversar sobre '+name.toLowerCase()+'.'))} href="#contato">Falar com a equipe ↗</a></figure>
</section>
<section id="quem-somos">
<div className="compare">
<img src="/assets/tsm-about2.jpg" loading="lazy" alt="Rebolos na máquina de afiação"/>
<img src="/assets/tsm-about.jpg" loading="lazy" alt="Modelo digital de uma ferramenta de corte"/>
<span>Projeto</span><span>Fabricação</span>
<div aria-hidden="true">↔</div>
<input type="range" min="0" max="100" defaultValue="42" aria-label="Comparar projeto e fabricação"/>
</div>
<div><small>02　 /　 QUEM SOMOS</small>
<h2>A nossa maior inspiração é a inovação.</h2>
<p>A TSM Tools nasceu de uma trajetória de mais de 25 anos em usinagem. Trabalhamos com indústrias como a automotiva, a aeroespacial e a de petróleo e gás, onde uma pequena diferença na geometria da ferramenta pode mudar o acabamento da peça.</p>
<p>Em 2024, adotamos uma nova identidade. TSM significa <strong>Technology and Smart Manufacturing</strong>, ou Tecnologia e Manufatura Inteligente.</p>
<p>Na prática, isso começa ouvindo quem opera a máquina. Nossa engenharia leva os desafios da produção para o projeto, acompanha a fabricação e avalia como recuperar a ferramenta depois do uso.</p>
</div>
</section>
<Quality/>
<section id="grupo">
<div><small>04　 /　 GRUPO TOOL SERVICES</small><h2>A ferramenta e o processo.</h2>
<p>A TSM Tools desenvolve, fabrica e recondiciona ferramentas. A Tool Services acompanha seu uso na fábrica. A M3 Code conecta os dados da operação à gestão industrial.</p>
<a className="primary" href="#contato">Fale com a TSM ↓</a></div>
<img src="/assets/tsm-equipe-industrial.webp" loading="lazy" alt="Equipe industrial da TSM Tools"/>
</section>
<section id="contato">
<div><small>05　 /　 CONTATO</small><h2>Qual peça você precisa usinar?</h2>
<p>Conte qual é o material, a operação e o resultado que você quer alcançar. Se já tiver um desenho da peça, envie junto na conversa.</p>
<a className="primary" id="whatsapp" href={'https://wa.me/5511999995295'+message}>Conversar no WhatsApp ↗</a>
<a className="more" href="tel:+551239316700">(12) 3931-6700</a></div>
<address><strong>TSM Tools</strong><br/>Praça Rosa Maria Salvador de Oliveira, 11<br/>Chácaras Reunidas · São José dos Campos, SP<br/>CEP 12238-461<br/>
<a href="https://maps.app.goo.gl/CEdAwrmS5eZrs9oc9">Google Maps ↗</a>　<a href="https://ul.waze.com/ul?ll=-23.25153640%2C-45.93337310&amp;navigate=yes">Waze ↗</a></address>
</section>
<section id="mapa" aria-label="Localização da TSM Tools">
 <iframe title="TSM Tools em São José dos Campos" loading="lazy" allowFullScreen
  referrerPolicy="no-referrer" src="https://maps.google.com/maps?q=-23.251496,-45.933245&hl=pt-BR&z=16&output=embed"/>
</section>
</main>
<footer>
<div><a href="#inicio"><img src="/assets/logo-tsmtools-white.png" alt="TSM Tools"/></a>
<p>TSM Tools Indústria e Comércio Ltda.<br/>CNPJ 16.836.913/0001-82</p></div>
<div><strong>Institucional</strong><a href="#quem-somos">Quem somos</a><a href="#qualidade">Política da qualidade</a><a href="#grupo">Grupo Tool Services</a><a href="#contato">Contato e localização</a></div>
<div id="shortcuts"><strong>Serviços</strong>{services.map(([label],i)=><a key={label} href="#servicos" onClick={()=>setService(i)}>{label}</a>)}</div>
<div><strong>Documentos</strong><a href="/assets/codigo-de-etica-e-conduta.pdf">Código de ética e conduta ↗</a><a href="/assets/certificate-br043632.pdf">Certificado BR043632 ↗</a></div>
<div className="bottom"><span>© TSM Tools · Grupo Tool Services</span><a href="#inicio">Voltar ao topo ↑</a></div>
</footer>

 </>
}
