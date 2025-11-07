# ⚽ Passa a Bola

![Status do Projeto](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![Tecnologia](https://img.shields.io/badge/tecnologia-React%20%7C%20TailwindCSS-blue)

<br>

<p align="center">
  <img src="https://i.imgur.com/noW4CBJ.png" alt="Preview da homepage do projeto Passa a Bola" width="800"/>
</p>

<p align="center">
  <i>O hub definitivo para fãs do futebol feminino.</i>
</p>

---

## 📖 Tabela de Conteúdos

* [Sobre o Projeto](#-sobre-o-projeto)
* [Principais Funcionalidades](#-principais-funcionalidades)
* [Paleta de Cores](#-paleta-de-cores)
* [Tecnologias Utilizadas](#-tecnologias-utilizadas)
* [Como Rodar o Projeto](#-como-rodar-o-projeto)
* [Estrutura de Pastas](#-estrutura-de-pastas)
* [Licença](#-licença)
* [Autor](#-autor)

---

## ✉️ Sobre o Projeto

**Passa a Bola** é uma plataforma web dedicada a centralizar informações e fomentar a comunidade em torno do futebol feminino. Inspirado em hubs de e-sports como `vlr.gg`, o projeto vai além dos placares, buscando criar um espaço de engajamento com notícias, perfis de jogadoras e um sistema de posts onde a comunidade pode discutir e interagir.

Este projeto foi desenvolvido como parte de um desafio acadêmico, com o objetivo de aplicar conceitos modernos de desenvolvimento front-end em uma aplicação real, responsiva e esteticamente agradável.

---

## ✨ Principais Funcionalidades

-   ✅ **Homepage Dinâmica:** Exibe um resumo das próximas partidas e das últimas discussões da comunidade.
-   ✅ **Listagem de Partidas:** Seção para visualizar resultados de jogos passados e informações sobre os próximos.
-   ✅ **Comunidade Interativa:** Sistema de posts com funcionalidade de upvotes e downvotes para engajamento.
-   ✅ **Design Responsivo:** Interface totalmente adaptada para desktops, tablets e celulares.
-   ✅ **Roteamento:** Navegação fluida entre as páginas utilizando React Router.
-   ⏳ **Autenticação de Usuários:** Sistema de login e perfil de usuário (em desenvolvimento).
-   🏆 **Integração com API TheSportsDB:** Exibição automática de
    partidas e informações reais sobre equipes e ligas femininas.

---

## 🧩 Integração da API com TheSportsDB

O projeto agora consome dados em tempo real da **[TheSportsDB
API](https://www.thesportsdb.com/)**, uma base pública de informações
esportivas. Com essa integração, o **Passa a Bola** traz resultados,
próximos confrontos e detalhes de clubes e jogadoras diretamente de uma
fonte atualizada.

### 🔍 Funcionalidades da API no Projeto:

-   Listagem de partidas de campeonatos femininos (passadas e futuras).
-   Detalhes sobre clubes, incluindo escudo e país de origem.
-   Atualização dinâmica das partidas na **homepage**.
-   Base para futuras expansões, como estatísticas de jogadoras e
    tabelas de classificação.

### 🧠 Tecnologias Utilizadas na Integração:

-   **Axios** para realizar as requisições HTTP.
-   **useEffect + useState (React Hooks)** para gerenciar os dados da
    API.
-   **Tratamento de erros** e mensagens de carregamento para melhor
    experiência do usuário.

---


## 🎨 Paleta de Cores

A identidade visual do projeto foi construída sobre uma paleta de cores moderna e convidativa.

| Cor                 | Hexadecimal                                                              | Uso Principal                               |
| ------------------- | ------------------------------------------------------------------------ | ------------------------------------------- |
| **Roxo Ameixa** | ![#593C8F](https://placehold.co/15x15/593C8F/593C8F.png) `#593C8F` | Cor principal, menus, rodapé              |
| **Lilás Delicado** | ![#BCA8E6](https://placehold.co/15x15/BCA8E6/BCA8E6.png) `#BCA8E6` | Cor secundária, cards, destaques          |
| **Rosa Queimado** | ![#E5989B](https://placehold.co/15x15/E5989B/E5989B.png) `#E5989B` | Detalhes, botões de interação             |
| **Bege Aconchegante** | ![#F7F3E3](https://placehold.co/15x15/F7F3E3/F7F3E3.png) `#F7F3E3` | Cor de fundo principal                      |
| **Azul Escuro** | ![#2D3142](https://placehold.co/15x15/2D3142/2D3142.png) `#2D3142` | Textos, para um contraste suave           |

---

## 🚀 Tecnologias Utilizadas

Este projeto foi construído utilizando as seguintes tecnologias e ferramentas:

-   **[React](https://reactjs.org/)**: Biblioteca para a construção da interface de usuário.
-   **[Vite](https://vitejs.dev/)**: Ferramenta de build para um desenvolvimento front-end mais rápido.
-   **[Tailwind CSS](https://tailwindcss.com/)**: Framework CSS utility-first para estilização rápida e responsiva.
-   **[React Router](https://reactrouter.com/)**: Para gerenciamento de rotas e navegação.
-   **[Heroicons](https://heroicons.com/)**: Biblioteca de ícones SVG de alta qualidade.
-   **[Axios](https://axios-http.com/)**: Para realizar o consumo de APIs (planejado).
-   **[TheSportsDB API](https://www.thesportsdb.com/)**: Fonte de
    dados esportivos em tempo real.

---

## ⚙️ Como Rodar o Projeto

Siga os passos abaixo para executar o projeto em seu ambiente local.

```bash
# 1. Clone o repositório
git clone [https://github.com/seu-usuario/passa-a-bola.git](https://github.com/seu-usuario/passa-a-bola.git)

# 2. Navegue até a pasta do projeto
cd passa-a-bola

# 3. Instale as dependências
npm install

# 4. Execute o servidor de desenvolvimento
npm run dev

# 5. Abra seu navegador em http://localhost:5173 (ou a porta indicada no terminal)
```

---

## 📁 Estrutura de Pastas

O projeto é organizado de forma modular para facilitar a manutenção e escalabilidade.

```
/src
├── assets/         # Imagens, fontes e outros arquivos estáticos
├── components/     # Componentes React reutilizáveis (UI, layout, etc.)
├── pages/          # Componentes que representam as páginas da aplicação
├── services/       # Configuração de chamadas de API (Axios)
├── App.jsx         # Componente principal com as rotas
├── main.jsx        # Ponto de entrada da aplicação
└── index.css       # Estilos globais e importações do Tailwind
```

---

## 👨‍💻 Autores

Desenvolvido por:
- **Guilherme Moura Gama - RM: 562162**.
- **Guilherme Ruiz Costa - RM: 563236**.
- **João Batista Lima Neto - RM: 563426**.
- **Júlio César Augusto Vieira - RM: 563366**.