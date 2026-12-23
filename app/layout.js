import './site.css'

export const metadata = {
 title: 'TSM Tools · Ferramentas de corte e engenharia de aplicação',
 description: 'Projeto, fabricação e recondicionamento de ferramentas de corte em São José dos Campos. Conheça as fresas e a engenharia de aplicação da TSM Tools.',
 icons: { icon: '/assets/tsmtools-cor.svg' }
}

export default function Layout({children}) {
 return <html lang="pt-BR" data-scroll-behavior="smooth"><body>{children}</body></html>
}
