# Smiyle Vitrine

Vitrine e portfólio público do **Smiyle**, apresentando o sistema de atendimento 24h no WhatsApp, agenda e gestão para clínicas de **Odontologia** e de **Psicologia**.

- **Odontologia:** [site.smiyle.com](https://site.smiyle.com)
- **Psicologia:** [site.smiyle.com/psicologia](https://site.smiyle.com/psicologia)
- **Sistema:** [smiyle.com](https://smiyle.com)

## O que cada página apresenta

| Página | Arquivo | Conteúdo |
| --- | --- | --- |
| Odontologia | `index.html` | Apresentação voltada para clínicas odontológicas, prints reais (`prints/`), demonstração de atendimento no WhatsApp com triagem e agendamento, planos (Evolution API, Z-API e API Oficial Meta) e contato direto. |
| Psicologia | `psicologia/index.html` | Apresentação voltada para psicólogos e clínicas de psicologia, prints da versão Psicologia (`prints/psico/`), demonstração de **acolhimento humano de desabafo** e explicação do **gatilho de risco grave explícito** (sem interromper desabafos comuns), sigilo de prontuário, avaliação Google desligada por padrão, sessões recorrentes e planos. |

## Integração com o sistema (`smiyle.com`)

- Os links de **Entrar / Área do cliente**, **Política de Privacidade** e **Termos de Uso** enviam `?especialidade=odontologia` ou `?especialidade=psicologia` para manter automaticamente o ícone certo da marca (dente em Odontologia, sorriso azul em Psicologia).
- Os links de **Política de Privacidade** e **Termos de Uso** também enviam `&origem=site` para que o botão **Voltar ao Smiyle** devolva o visitante exatamente para a página da vitrine em que estava (`site.smiyle.com` ou `site.smiyle.com/psicologia`).

## Performance e cache

- `sw.js`: Service Worker com cache local das duas páginas (`/` e `/psicologia/`), fontes e prints para abertura e recarregamento rápidos sem piscar.
- `_headers`: cabeçalhos de cache do Cloudflare Pages para páginas, prints e Service Worker.

## Publicação

Hospedado no **Cloudflare Pages** (projeto `smiyle-vitrine`, domínio personalizado `site.smiyle.com`):

```bash
npx wrangler pages deploy . --project-name=smiyle-vitrine --branch=main
```

## Licença

Proprietária · © 2026 Smiyle. Todos os direitos reservados.
