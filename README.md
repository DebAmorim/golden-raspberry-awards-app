````markdown
# Golden Raspberry Awards App

Este projeto é uma aplicação de front-end desenvolvida com Angular que consome a API do Golden Raspberry Awards. A aplicação exibe dados em duas views principais: um Dashboard com informações estatísticas e uma lista completa de filmes com recursos de paginação e filtragem.

O projeto foi desenvolvido para atender aos requisitos técnicos de um processo seletivo para a posição de Sênior Front-end Developer.

### Pré-requisitos

Certifique-se de ter o Node.js e o Angular CLI instalados globalmente em seu sistema.

- [Node.js](https://nodejs.org/) (versão 18.x ou superior)
- [Angular CLI](https://angular.io/cli) (versão 17.x ou superior)

```bash
npm install -g @angular/cli
````

### Instalação

1.  Clone o repositório:
    ```bash
    git clone
    ```
2.  Navegue até o diretório do projeto:
    ```bash
    cd golden-raspberry-awards-app
    ```
3.  Instale as dependências:
    ```bash
    npm install
    ```

### Como Rodar o Projeto

Execute o seguinte comando para iniciar o servidor de desenvolvimento. A aplicação estará acessível em `http://localhost:4200/`.

```bash
ng serve
```

### Como Rodar os Testes Unitários

Para executar os testes unitários, utilize o seguinte comando. Isso abrirá o Karma em um navegador para exibir os resultados dos testes.

```bash
ng test
```

### Decisões Técnicas e Arquitetura

  - **Angular (v17+):** O projeto foi desenvolvido com a versão 17 do Angular, utilizando a arquitetura de **componentes standalone**. Essa abordagem simplifica a estrutura do projeto, eliminando a necessidade de módulos para cada componente e facilitando o *lazy loading*.

  - **Estrutura de Pastas:** O projeto segue uma estrutura de pastas orientada a recursos (`dashboard`, `movies`) e funcionalidades globais (`core`, `shared`).

      - `core`: Contém serviços singleton, como o `ApiService`, responsável pela comunicação com a API. Também armazena as interfaces de modelo de dados.
      - `shared`: Contém componentes e pipes que são reutilizáveis em toda a aplicação (ex: `header`, `sidebar`).

  - **Comunicação com a API:** O `HttpClient` do Angular é usado para todas as requisições. O `ApiService` centraliza as chamadas à API, tornando os componentes "burros" (sem lógica de negócio) e o código mais limpo e testável.

  - **Gerenciamento de Estado:** Para este projeto, o gerenciamento de estado é feito de forma simples com `Observable`, sem a necessidade de uma biblioteca externa como o NgRx, que seria um exagero para a complexidade atual da aplicação.

  - **Componentes de UI:** O **Angular Material** foi adotado para acelerar o desenvolvimento da interface e garantir a responsividade e acessibilidade. Componentes como `mat-table` e `mat-paginator` foram essenciais para as views de dashboard e lista de filmes.

  - **Testes Unitários:** A aplicação possui testes unitários para os serviços (`ApiService`), para garantir a correta comunicação com a API, e para os componentes, para validar a lógica e a renderização da interface.

### Funcionalidades Implementadas

  - **Dashboard:**

      - Tabela de anos com mais de um vencedor.
      - Tabela dos 3 estúdios com mais vitórias.
      - Tabela de produtores com maior e menor intervalo entre vitórias.
      - Pesquisa de vencedores por ano com requisição dinâmica.

  - **Lista de Filmes:**

      - Tabela com paginação.
      - Filtros por ano e por status de vencedor.

<!-- end list -->

```
```