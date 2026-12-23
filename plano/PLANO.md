# TSM Tools · Da aresta à peça

**Revisão 1.0 · Site em Next.js**

[Abrir o site](http://127.0.0.1:3151/) · [Contato e endereço](http://127.0.0.1:3151/#contato) · [Mapa](http://127.0.0.1:3151/#mapa)

A implementação passa a ser mantida em `app` e `public`. O estudo em HTML permanece como histórico. O mapa segue a M3, com as coordenadas da unidade de São José dos Campos, largura integral e sem espaço até o rodapé. O contato usa WhatsApp e telefone. A publicação externa e a validação final dos documentos continuam pendentes.

**Revisão 0.3 · Fabricação da fresa e qualidade**

[Como nasce uma fresa?](http://127.0.0.1:3150/#fabricacao) apresenta uma sequência 3D ilustrativa de cinco etapas. No cilindro de metal duro surgem os canais helicoidais. A câmera se aproxima para mostrar a afiação, volta a enquadrar a ferramenta durante o revestimento e acompanha o corte. O revestimento é opcional e a cor é simbólica. A sequência usa quatro canais independentemente da seleção na abertura.

[Qualidade](http://127.0.0.1:3150/#qualidade) retoma os cinco temas e as ilustrações da [página original da TSM](https://www.tsmtools.com.br/). Os textos relacionam tecnologia, certificação, equipe, inspeção e melhoria contínua com situações de usinagem. A barra indica o tempo de leitura de cada tema.

As duas sequências avançam enquanto estão visíveis. Há controles independentes para pausar, escolher etapas e retomar. A entrada de títulos, textos e imagens ocorre uma vez, com pequenos intervalos. Com movimento reduzido, a leitura é imediata e o avanço é manual.

[Revestimento](fabricacao3-1440.jpg) · [Corte no celular](fabricacao4-390.jpg) · [Qualidade no computador](qualidade0-1440.jpg) · [Qualidade no celular](qualidade0-390.jpg)

**Revisão 0.2 · Conteúdo institucional e navegação**

O menu fixo acompanha a ordem da página. A abertura apresenta a oferta da TSM junto à fresa 3D. Os quatro serviços levam ao contato e podem preparar uma mensagem para o WhatsApp. O visitante decide se vai enviá-la.

Em [Quem somos](http://127.0.0.1:3150/#quem-somos), a história da marca e a mudança de identidade de 2024 acompanham uma comparação entre projeto digital e fabricação. Arraste a divisão ou use as setas do teclado. A demonstração automática ocorre uma vez.

O [rodapé](http://127.0.0.1:3150/#contato) reúne dados da empresa, atalhos, código de ética e certificado em cópias locais. A página não direciona ao site legado. Antes da publicação, validar a vigência do certificado, a versão dos documentos e a redação da política da qualidade com a TSM.

[Quem somos no computador](sobre-1440.jpg) · [Rodapé no celular](rodape-390.jpg)

[Abrir o estudo local](http://127.0.0.1:3150/) · [Arquivo de entrada](estudo/index.html) · [Referências](REFERENCIAS.md) · [Celular](fresa-390.jpg)

![A fresa, a ponta e o corte](TSM-fresa.gif)

## Conceito da abertura

O site abre com uma fresa de topo que o visitante pode girar. O título “A precisão começa na aresta” convida a aproximar a ponta. A câmera acompanha a mesma ferramenta até a peça. O visitante entende o que a TSM desenvolve, fabrica e recupera antes de chegar ao formulário.

O objetivo comercial é receber pedidos de análise com contexto suficiente para a engenharia responder. A principal ação do site definitivo será **Enviar minha aplicação**. Quem já sabe o que procura poderá ir diretamente ao serviço pelo menu, sem assistir à sequência.

## O que já funciona

- Estudo autônomo em HTML, CSS e Three.js. O modelo é uma ilustração construída por código. Não representa uma referência comercial ou um desenho de fabricação.
- Três vistas da mesma fresa, seleção de dois, três e quatro canais, arraste, zoom, pausa e retorno à vista inicial. A peça exibe a abertura progressiva do rasgo. O ciclo reinicia depois da retração.
- Quatro serviços com imagens do acervo usado na apresentação do grupo. Um bloco curto situa a TSM ao lado da Tool Services e da M3 Code.
- Sem WebGL, uma fotografia substitui o modelo. Com movimento reduzido, as cenas começam pausadas e as trocas de câmera são imediatas. O estudo está em português. Não há envio de dados.

## Roteiro do site em Next.js

| Seção | O que o visitante vê e faz | Próximo passo |
| --- | --- | --- |
| 01 · Fresa em destaque | A luz percorre as arestas enquanto a ferramenta gira. Um controle permite parar, girar e ampliar. | Explorar a ponta ou enviar uma aplicação |
| 02 · Anatomia | A câmera aproxima a ponta. Três marcadores identificam aresta, canal e haste. Alternar os canais mantém a mesma câmera para facilitar a comparação. | Comparar geometrias |
| 03 · Do desenho ao corte | O contorno cotado se fecha sobre a ferramenta. A câmera gira para a posição de trabalho. O rasgo se forma e a vista muda para vídeo real da mesma operação. | Ver o projeto e a fabricação |
| 04 · Soluções | Escolher entre ferramenta especial, fabricação, recondicionamento e engenharia. A escolha abre um caso com desafio, intervenção e evidência. | Levar o serviço escolhido para o contato |
| 05 · Segunda vida | Um divisor arrastável compara fotos macro da mesma aresta antes e depois da reafiação, com iluminação e ângulo equivalentes. | Solicitar avaliação de desgaste |
| 06 · Qualidade | Uma linha de medição liga uma imagem real de inspeção à característica verificada. Publicar apenas certificações vigentes e documentos autorizados. | Conhecer a estrutura |
| 07 · Grupo | Reaproveitar a seção compartilhada da M3 Code, com logos oficiais, textos comuns e controles de pausa. | Entender a atuação das três empresas |
| 08 · Contato | Serviço, nome, empresa, e-mail e descrição do desafio. Material, operação e problema são sugestões de preenchimento. Endereço acima do mapa de largura total, seguido do rodapé. | Receber confirmação de envio |

## Cenas que merecem investimento

**Geometria comparável.** Começar pela fresa de topo reto. Para a próxima rodada, avaliar com a TSM uma esférica e uma toroidal. Mostrar a seção do perfil produzido ao lado da ponta. As famílias são propostas até a confirmação do portfólio.

**Corte com evidência.** Usar a mesma cor para identificar a aresta ativa e o trecho correspondente da peça. Congelar por um instante e revelar o canal de saída do cavaco. Validar percurso, sentido de giro, fixação e formato do cavaco com a engenharia. O movimento atual tem velocidade visual reduzida e não fornece parâmetros de corte.

**Recondicionamento.** O visitante deve enxergar qual região foi recuperada. Fotografar a ferramenta identificada antes da avaliação, após a reafiação e na inspeção final. Se não houver um par comparável, usar apenas as imagens das etapas reais.

**Movimento de apoio.** As linhas de desenho técnico conectam as seções. Títulos e imagens entram em sequência curta. A animação nunca impede a rolagem. Evitar movimentos simultâneos da câmera, do texto e de um carrossel.

## Identidade e arquitetura

- Azul da marca, fundo azul-marinho, aço e reflexos quentes. A cor dourada da fresa é uma escolha visual do estudo e não identifica o revestimento. Usar fundo claro para conteúdo técnico.
- Compartilhar com a M3 o cabeçalho fixo, as preferências de tema e idioma, a seção do grupo e o padrão de contato. Manter a TSM como marca principal. Preparar português, inglês e espanhol com revisão dos termos técnicos.
- Rotas propostas para início, serviços, aplicações, qualidade e contato. Só abrir catálogo navegável quando houver famílias e fichas validadas. Manter uma página por serviço e redirecionar os caminhos PHP antigos.
- Em produção, mostrar primeiro uma imagem leve e carregar o 3D sob demanda. Preparar GLB simplificado a partir de modelos aprovados pela TSM, removendo cotas internas e detalhes confidenciais. Manter o CAD original fora do site.
- Formulário com validação no servidor, tratamento de falhas e proteção contra spam. Só habilitar envio de desenhos técnicos depois de definir acesso, retenção e destino seguro.

## Próximas entregas

1. **Validar o conceito.** Comparar a abertura 3D deste estudo com uma abertura por vídeo macro real. Avaliar rapidez para identificar a oferta, leitura no celular e facilidade de chegar à engenharia.
2. **Validar o produto.** Selecionar com a engenharia uma fresa real, a peça correspondente e uma operação que possa ser divulgada. Conferir perfil, material e sequência visual.
3. **Montar a primeira página.** Portar as cenas aprovadas para Next.js, integrar a seção do grupo e criar o primeiro fluxo de contato. Manter sempre uma alternativa sem animação.
4. **Preparar publicação.** Testar teclado, celular, redução de movimento, WebGL indisponível e rede lenta. Conferir textos e imagens dos três idiomas, documentos, links antigos, mapa e recebimento real do formulário.

## Como avaliar o estudo

No terminal do VS Code, na raiz deste repositório, use `python -m http.server 3150 --bind 127.0.0.1 --directory plano/estudo` e abra [a prévia](http://127.0.0.1:3150/). Também é possível abrir o arquivo [index.html](estudo/index.html) diretamente. Não há instalação de dependências nesta fase.

Selecione três canais, aproxime a ponta e abra **Em corte**. Pause na metade do percurso, gire a ferramenta e restaure a vista. No celular, verifique se os controles ficam visíveis sem cobrir a aresta. O teste decisivo é conseguir explicar a operação e encontrar o serviço correspondente sem orientação externa.
