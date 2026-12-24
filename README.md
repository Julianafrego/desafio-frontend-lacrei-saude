# Lacrei Saúde 💚 — Desafio Front-end

## Sobre o projeto

Este projeto foi desenvolvido como parte do **Desafio Técnico de Front-end da Lacrei Saúde**, com o objetivo de construir uma interface web responsiva, acessível e alinhada à identidade visual da organização.

A proposta é apresentar uma experiência digital de acolhimento, respeito e cuidado, considerando a importância de conectar pessoas LGBTQIAPN+ a profissionais de saúde qualificados e contribuir para experiências de atendimento mais seguras e respeitosas.

A implementação é um **protótipo demonstrativo desenvolvido para fins do desafio técnico**, não sendo uma aplicação oficial da plataforma Lacrei Saúde nem oferecendo serviços reais de agendamento ou atendimento.

A aplicação possui duas rotas principais:

- **Página inicial (`/`):** apresenta a proposta, a mensagem institucional, as especialidades e os conteúdos de acolhimento.
- **Página de contato (`/contact`):** apresenta informações e orientações de contato em uma interface dedicada.

## Funcionalidades e interações

A interface possui os seguintes recursos interativos:

| Elemento | Funcionalidade |
|---|---|
| Logo Lacrei Saúde | Permite retornar à página inicial. |
| Navegação principal | Permite acessar o início, a seção de especialidades e a página de contato. |
| Menu mobile | Abre e fecha a navegação em dispositivos menores. Também pode ser fechado pela tecla `Escape`, com retorno do foco ao botão. |
| Filtros de especialidades | Permitem filtrar os cards por categoria ou visualizar todas as especialidades. |
| Cards de especialidades | Permitem expandir e recolher as descrições de cada especialidade. |
| Botão Contate-nos | Direciona à página de contato. |
| Skip link | Permite que pessoas que utilizam teclado pulem a navegação e acessem diretamente o conteúdo principal. |

## Identidade visual e decisões de implementação

A interface foi adaptada para utilizar a identidade visual da Lacrei Saúde e referências de tokens do **Marsha Design System**.

Principais decisões:

- **Paleta de cores:** utilização de tons da família Brand Emerald e cores de suporte do sistema, seguindo os tokens visuais adotados na implementação.
- **Tipografia:** utilização da família Nunito, carregada por meio de `next/font/google`.
- **Componentização:** organização da interface em componentes reutilizáveis, facilitando manutenção e consistência visual.
- **Responsividade:** abordagem mobile-first, com adaptações para diferentes dimensões de tela.
- **Acessibilidade:** utilização de HTML semântico, navegação por teclado, atributos ARIA, textos alternativos e indicadores de foco.

## Tecnologias utilizadas

- **Next.js 16:** framework React com App Router.
- **React 19:** construção da interface por componentes.
- **TypeScript:** tipagem estática.
- **Styled-Components:** estilização e organização dos estilos dos componentes.
- **Next/Image:** otimização e dimensionamento de imagens.
- **Next Font:** carregamento e otimização da tipografia Nunito.
- **Lucide React:** biblioteca de ícones.
- **Vitest:** execução dos testes unitários.
- **React Testing Library:** testes de componentes e interações.
- **Jest DOM:** extensões de asserções para testes de interface.

## Como executar localmente

### Pré-requisitos

- Node.js
- npm
- Git

### 1. Clone o repositório

```bash
git clone https://github.com/Julianafrego/desafio-frontend-lacrei-saude.git
```

### 2. Acesse a pasta

```bash
cd desafio-frontend-lacrei-saude
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute em desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

## Testes

Os testes unitários foram desenvolvidos utilizando Vitest e React Testing Library.

A cobertura atual contempla quatro arquivos de teste:

| Componente | Verificações |
|---|---|
| Header | Renderização dos links de navegação e fechamento do menu mobile com a tecla Escape. |
| About | Renderização do título, conteúdo textual e imagem com texto alternativo. |
| SpecialtyCard | Exibição, expansão e recolhimento da descrição, incluindo os estados acessíveis. |
| Footer | Renderização dos conteúdos e links do rodapé. |

**Resultado da última execução:** 8 testes aprovados em 4 arquivos de teste.

Para executar os testes em modo de desenvolvimento:

```bash
npm run test
```

Para executar todos os testes uma única vez:

```bash
npm run test:run
```

## Build de produção

Para gerar a versão otimizada:

```bash
npm run build
```

Para executar localmente a versão de produção:

```bash
npm run start
```

A última execução local do comando `npm run build` foi concluída com sucesso, incluindo a verificação de TypeScript e a geração das rotas estáticas.

## Deploy

A aplicação foi configurada para publicação na Vercel.

**Aplicação publicada:** https://desafio-lacrei-saude-juliana-two.vercel.app/
**Repositório:** https://github.com/Julianafrego/desafio-frontend-lacrei-saude

A Vercel permite a integração com o GitHub para realizar deployments a partir das atualizações do repositório, além de disponibilizar versões de preview para validação.

## Estratégia de rollback

Em caso de problemas após uma atualização, a estratégia de rollback consiste em restaurar uma versão anterior estável por meio do histórico de deployments da Vercel.

As versões de preview também podem ser utilizadas para validar alterações antes de sua disponibilização em produção.

## Acessibilidade e responsividade

Durante o desenvolvimento, foram considerados os seguintes aspectos:

- Uso de elementos HTML semânticos e hierarquia adequada de títulos.
- Identificação das regiões de navegação.
- Skip link para acesso direto ao conteúdo principal.
- Atributos ARIA para estados e controles interativos.
- Textos alternativos para imagens.
- Navegação por teclado e indicadores de foco.
- Fechamento do menu mobile com Escape e gerenciamento do foco.
- Contraste de cores e estados de interação.
- Adaptação da interface para dispositivos móveis e desktops.

### Avaliação com Lighthouse

Resultados reais da avaliação realizada:

| Métrica | Resultado | 
|---|---:|
| Acessibilidade | 90/100 |
| Performance | 78/100 |

## Testes de acessibilidade

Foi realizada uma verificação manual com leitor de tela no Ubuntu, utilizando navegação por teclado.

Foram verificados:
- Leitura dos títulos e conteúdos das seções;
- Anúncio das transições entre seções, indicando a saída da seção atual e a passagem para outra região do conteúdo;
- Identificação de links e botões;
- Anúncio do estado dos filtros;
- Identificação dos títulos e conteúdos dos cards;
- Anúncio da alteração de estado dos botões de expansão;
- Acesso ao conteúdo expandido durante a navegação.

## Integração Contínua (CI)

O projeto utiliza GitHub Actions para automatizar
verificações de qualidade a cada push na branch
main e em pull requests direcionados a ela.

O workflow executa:

- Instalação das dependências com npm ci;
- Análise estática com ESLint;
- Execução dos testes unitários com Vitest;
- Build de produção com Next.js.

## Uso de inteligência artificial

O ChatGPT foi utilizado como ferramenta de apoio durante o desenvolvimento, principalmente para:

- Esclarecimento de dúvidas sobre Next.js, React, TypeScript e Styled-Components.
- Apoio na organização e refatoração de componentes.
- Elaboração e revisão de testes unitários.
- Investigação de erros durante a implementação.
- Revisão de aspectos de acessibilidade, semântica HTML e atributos ARIA.
- Apoio na análise de desempenho e organização do código.

As sugestões foram analisadas, adaptadas e verificadas durante o desenvolvimento. A implementação foi validada por meio de testes automatizados e build de produção.

---

**Desenvolvido como parte do Desafio Técnico – Front-end | Lacrei Saúde.**
