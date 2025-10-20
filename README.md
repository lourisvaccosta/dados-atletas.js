# Projeto: Dados de Atletas (OOP)


Este repositório contém a solução para o segundo Projeto de Certificação de JavaScript, focado em **Programação Orientada a Objetos (OOP)**.

## 🚀 Descrição do Projeto

A aplicação consiste em uma classe `Atleta` que centraliza os atributos e métodos de atletas de ginástica artística. A classe é capaz de receber informações como nome, idade, peso, altura e notas.

A partir desses dados, a classe encapsula a lógica para calcular e expor as seguintes informações:

* **Categoria do Atleta**: Baseada na faixa etária (Infantil, Juvenil, Adulto, etc.).
* **IMC (Índice de Massa Corporal)**: Calculado usando a fórmula padrão $\frac{peso}{altura^2}$.
* **Média Válida**: Calculada a partir de uma lista de notas, descartando a maior e a menor e fazendo a média das restantes.

O script principal instancia esta classe com dados de exemplo e exibe um relatório completo no console.

## 🛠️ Tecnologias Utilizadas

* **JavaScript (ES6+)**: Utilizado para toda a lógica do programa, com foco em:
    * Classes e Construtores (`class`, `constructor`)
    * Métodos de Instância
    * Encapsulamento (`this`)
* **Node.js**: Utilizado como ambiente de execução para rodar o script fora do navegador.

## 🏁 Como Executar o Projeto

Para testar a aplicação em seu ambiente local, siga estes passos:

1.  **Clone este repositório:**
    ```bash
    git clone [https://github.com/SEU-NOME-DE-USUARIO/dados-atletas.git](https://github.com/SEU-NOME-DE-USUARIO/dados-atletas.git)
    ```
    *(Não se esqueça de substituir `SEU-NOME-DE-USUARIO` pelo seu nome de usuário real do GitHub.)*

2.  **Navegue até o diretório do projeto:**
    ```bash
    cd dados-atletas
    ```

3.  **Execute o script `dados-atletas.js` usando o Node.js:**
    ```bash
    node dados-atletas.js
    ```

## 🖥️ Saída Esperada

Ao executar o script com os dados de exemplo, você verá a seguinte saída no seu terminal:

```console
Nome: Cesar Abascal
Idade: 30
Peso: 80
Altura: 1.7
Notas: 10,9.34,8.42,10,7.88
Categoria: Adulto
IMC: 27.68166089965398
Média válida: 9.253333333333334# dados-atletas.js
Projeto de certificação 2 – Dados dos atletas
