# Segurança

Encontrou uma vulnerabilidade? Não abra uma issue pública: use a aba **Security → Report a vulnerability** deste repositório.

## Checklist antes de publicar

Os itens seguem o [checklist comum aos meus projetos](https://github.com/ZKros/.github/blob/main/CHECKLIST-SEGURANCA.md). A cada push, o workflow `Segurança` confere se esta tabela responde a todos eles e procura segredos no histórico do git (gitleaks).

Este repositório é um site estático (HTML, CSS e um script de troca de idioma), sem servidor, banco, login nem formulário. Por isso, boa parte do checklist não se aplica, e a tabela diz o motivo em cada caso.

| # | Item | Como está atendido |
| --- | --- | --- |
| 1 | Autenticação de verdade | Não se aplica: não há login. |
| 2 | Chaves de API escondidas | Não há chave no site. O único acesso de escrita vem do workflow do repositório de currículo, por uma deploy key restrita a este repositório e guardada como secret lá. |
| 3 | Banco protegido | Não se aplica: não há banco. |
| 4 | HTTPS obrigatório | Servido pelo GitHub Pages, sempre em HTTPS. |
| 5 | Senhas com hash | Não se aplica: não há senhas. |
| 6 | Formulários validados no servidor | Não se aplica: não há formulário (`form-action 'none'` na CSP). O contato é por link de e-mail. |
| 7 | Proteção contra XSS | Nenhum conteúdo vem do usuário. O parâmetro `?lang` só é aceito se for `pt` ou `en`. A CSP exige `script-src 'self'`: um script injetado na página é bloqueado. |
| 8 | Monitoramento de atividade suspeita | Não se aplica: não há servidor para receber eventos. |
| 9 | Rotas de admin travadas | Não se aplica: não há área restrita. |
| 10 | Consultas parametrizadas | Não se aplica: não há banco. |
| 11 | Variáveis de ambiente conferidas | Não há variáveis de ambiente: o site não tem build. |
| 12 | Rate limiting | Não se aplica: não há API. O GitHub Pages cuida do tráfego. |
| 13 | CORS restrito | Não se aplica: o site não faz requisições. |
| 14 | Cabeçalhos de segurança | O GitHub Pages não permite cabeçalhos próprios, então a política vai como `<meta>`: CSP só com recursos do próprio site e as imagens dos projetos (`raw.githubusercontent.com`), `object-src 'none'` e `base-uri 'self'`. |
| 15 | Cookies de sessão protegidos | Não se aplica: não há cookies. Só o idioma escolhido fica no `localStorage`. |
| 16 | Proteção CSRF | Não se aplica: não há sessão nem formulário. |
| 17 | Link de redefinição de senha que expira | Não se aplica. |
| 18 | Uploads com tipo e tamanho limitados | Não se aplica: não há upload. |
| 19 | Preços conferidos no servidor | Não se aplica: não há preços. |
| 20 | Debug desligado em produção | Não há build nem modo de debug: o que está no repositório é o que é publicado. |
| 21 | Dependências vulneráveis atualizadas | Não há dependências: nenhum pacote, CDN ou script de terceiros. |
| 22 | Pacotes sem uso removidos | Não há pacotes. |
| 23 | Busca por arquivos expostos | Tudo no repositório é público de propósito. Os PDFs do currículo são gerados na versão pública, sem telefone e sem dados internos. |
| 24 | Histórico do git sem segredos vazados | Histórico varrido pelo gitleaks a cada push: nada encontrado. Secret scanning com push protection ativo no GitHub. |
| 25 | Chaves comprometidas revogadas | Nenhuma chave foi exposta. |
| 26 | Revisão de segurança | Revisão manual com este checklist. Links externos usam `rel="noopener"`. |
| 27 | Testes das proteções | A CSP foi testada no navegador: a troca de idioma e as imagens funcionam, e um script injetado é bloqueado. |
