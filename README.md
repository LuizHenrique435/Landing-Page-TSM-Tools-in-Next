# TSM Tools · Site institucional

Aplicação em Next.js com React e Three.js. A página apresenta os serviços, a trajetória da TSM, o grupo, os pilares da qualidade e o contato por telefone e WhatsApp. O Google Maps ocupa toda a largura entre o endereço e o rodapé.

## Desenvolvimento no VS Code

Abra o repositório e execute no terminal PowerShell com Node.js 22 e npm.

```powershell
npm.cmd ci
npm.cmd run dev
```

Abra [o site local](http://127.0.0.1:3151/). Para encerrar, use Ctrl+C. Para usar outra porta, execute `npx.cmd next dev --webpack -H 127.0.0.1 -p 3152`.

## Produção local

Com a porta 3151 livre, execute `npm.cmd run build` e depois `npm.cmd start`. A página é gerada estaticamente. O mapa precisa de acesso à internet.

## Manutenção

- `app/page.js` reúne as seções e os contatos. `app/content.js` contém textos das cenas, serviços e qualidade.
- `app/fresa.js` cria a geometria ilustrativa. `app/effects.js` controla a reprodução, a comparação e as entradas na rolagem.
- `public/assets` contém imagens, documentos e Three.js com licença local.
- O [plano](plano/PLANO.md) e as [referências](plano/REFERENCIAS.md) registram o processo. A pasta `plano/estudo` preserva a prévia em HTML.
