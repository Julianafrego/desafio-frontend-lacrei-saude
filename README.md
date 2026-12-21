# Abrigo de Si 💚

## 🌿 Sobre o projeto

O **Abrigo de Si** é um projeto de interface web voltado à apresentação de serviços relacionados à saúde mental e ao bem-estar. A proposta é transmitir acolhimento, tranquilidade e confiança por meio de uma experiência digital simples, intuitiva e acessível.

A aplicação conta com duas páginas principais:

- **Página inicial:** apresenta a proposta do projeto, sua mensagem de acolhimento e as especialidades disponíveis.
- **Página de contato:** disponibiliza informações de contato ilustrativas e formas de comunicação.

O projeto foi desenvolvido com foco em responsividade, acessibilidade, organização dos componentes e experiência da pessoa usuária.

## 🎨 Decisões visuais e técnicas

A identidade visual foi pensada para transmitir calma, leveza e acolhimento, considerando que o projeto aborda serviços de saúde mental.

As principais decisões foram:

- **Cores:** utilização de tons de verde, seguindo a identidade visual proposta no desafio e buscando transmitir tranquilidade e equilíbrio.
- **Tipografia:** utilização da fonte Nunito, que contribui para uma interface amigável e de fácil leitura.
- **Layout:** organização limpa e objetiva, priorizando as informações mais relevantes e evitando excesso de elementos visuais.
- **Conteúdo:** inclusão de uma citação da Organização Mundial da Saúde (OMS), reforçando a importância de compreender a saúde como um estado de bem-estar físico, mental e social, e não apenas como ausência de doenças.
- **Responsividade:** adaptação dos elementos para diferentes tamanhos de tela, priorizando uma experiência consistente em dispositivos móveis e desktops.

Na implementação, foram utilizados componentes reutilizáveis, estilização com Styled-Components e recursos semânticos do HTML para contribuir com a organização e acessibilidade da aplicação.

## 🛠️ Tecnologias utilizadas

- **Next.js 16** — framework React com App Router.
- **React 19** — construção da interface por componentes.
- **TypeScript** — tipagem estática.
- **Styled-Components** — estilização dos componentes.
- **Lucide React** — biblioteca de ícones.
- **Vitest** — execução dos testes unitários.
- **React Testing Library** — testes dos componentes e interações.
- **Jest DOM** — extensões de asserções para testes de interface.

## 🚀 Como executar o projeto localmente

### Pré-requisitos

- Node.js
- npm
- Git

### 1. Clone o repositório

```bash
git clone https://github.com/Julianafrego/desafio-frontend-lacrei-saude.git
```

### 2. Acesse a pasta do projeto

```bash
cd desafio-frontend-lacrei-saude
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute a aplicação em desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

## 🧪 Testes

Os testes unitários foram desenvolvidos utilizando Vitest e React Testing Library, contemplando três componentes da aplicação:

| Componente | Verificação realizada |
|---|---|
| Header | Verificação da renderização dos links de navegação. |
| About | Verificação da renderização da imagem e do conteúdo da seção. |
| SpecialtyCard | Verificação da apresentação do conteúdo e da interação de expansão e recolhimento da descrição. |

**Resultado:** os três arquivos de teste foram executados com sucesso, totalizando 3 testes aprovados.

Para executar os testes:

```bash
npm run test
```

Para executar todos os testes uma única vez:

```bash
npm run test:run
```

## 🏗️ Build de produção

Para gerar a versão otimizada da aplicação:

```bash
npm run build
```

Para executar localmente a versão de produção após a build:

```bash
npm run start
```

## 🌐 Deploy

A aplicação foi preparada para publicação na Vercel.

Para realizar o deploy:

1. Acesse [Vercel](https://vercel.com/).
2. Entre na sua conta e selecione a opção de adicionar um novo projeto.
3. Importe o repositório do GitHub.
4. Confira as configurações de build e instalação.
5. Inicie o deploy.
6. Após a conclusão, acesse o endereço público disponibilizado pela plataforma.

A Vercel também permite gerar Preview Deployments para validar alterações antes de disponibilizá-las na versão principal.

**Link da aplicação:** https://abrigo-de-si.vercel.app

**Repositório:** https://github.com/Julianafrego/desafio-frontend-lacrei-saude

## ↩️ Estratégia de rollback

Em caso de problemas após uma atualização, a estratégia de rollback consiste em restaurar uma versão anterior estável da aplicação por meio da plataforma Vercel.

A plataforma mantém o histórico de deployments, permitindo identificar versões anteriores e realizar a restauração da versão desejada.

Também é possível utilizar os Preview Deployments para validar novas alterações antes de promovê-las para produção, reduzindo o risco de disponibilizar funcionalidades com problemas.

## ♿ Acessibilidade e responsividade

Durante o desenvolvimento, foram considerados aspectos importantes para tornar a experiência mais inclusiva:

- Utilização de elementos HTML semânticos.
- Identificação de regiões de navegação.
- Aplicação de atributos ARIA quando necessários.
- Textos alternativos para imagens.
- Estados de expansão e recolhimento identificados por atributos acessíveis.
- Elementos interativos utilizáveis por teclado.
- Adaptação da interface para diferentes tamanhos de tela.

A aplicação também foi avaliada com o Lighthouse, considerando os critérios de acessibilidade e performance propostos no desafio.

## 🤖 Uso de IA e Refatoração

O ChatGPT foi utilizado como ferramenta de apoio durante o desenvolvimento, principalmente para:

- Auxiliar na construção e organização das interfaces e componentes.
- Esclarecer dúvidas sobre Next.js, React, TypeScript e Styled-Components.
- Apoiar a elaboração dos testes unitários com Vitest e React Testing Library.
- Investigar problemas encontrados durante a implementação e sugerir possíveis soluções.
- Revisar aspectos de acessibilidade, semântica HTML e utilização de atributos ARIA.
- Auxiliar na análise de erros e na melhoria da organização do código.

As sugestões geradas pela ferramenta foram analisadas e adaptadas ao contexto do projeto. Durante as revisões, foram identificados pontos que precisaram de ajustes, especialmente relacionados à estrutura dos testes, à semântica dos elementos e à acessibilidade das interações.

A implementação final foi revisada e validada por meio da execução dos testes e da build de produção.

---

Desenvolvido como parte do **Desafio Técnico – Front-end | Lacrei Saúde**.
