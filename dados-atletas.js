class Atleta { 
    /**
     * @param {string} nome 
     * @param {number} idade 
     * @param {number} peso 
     * @param {number} altura 
     * @param {Array<number>} notas - Um array de 5 notas.
     */
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    // --- Métodos de Cálculo ---

    /**
     * Calcula a categoria do atleta com base na idade.
     * @returns {string} Categoria (Infantil, Juvenil, Intermediário, Adulto, Sem categoria)
     */
    calculaCategoria() {
        if (this.idade >= 9 && this.idade <= 11) {
            return "Infantil";
        } else if (this.idade >= 12 && this.idade <= 13) {
            return "Juvenil";
        } else if (this.idade >= 14 && this.idade <= 15) {
            return "Intermediário";
        } else if (this.idade >= 16 && this.idade <= 30) {
            return "Adulto";
        } else {
            return "Sem categoria";
        }
    }

    /**
     * Calcula o Índice de Massa Corporal (IMC) do atleta.
     * @returns {number} Valor do IMC.
     */
    calculaIMC() {
        return this.peso / (this.altura * this.altura);
    }

    /**
     * Calcula a média válida das notas, descartando a maior e a menor.
     * @returns {number} Média das 3 notas centrais.
     */
    calculaMediaValida() {
        // 1. Cria uma cópia ordenada das notas
        let notasOrdenadas = [...this.notas].sort((a, b) => a - b);

        // 2. Extrai as 3 notas centrais
        let notasValidas = notasOrdenadas.slice(1, 4);

        // 3. Soma as notas válidas
        let soma = notasValidas.reduce((total, nota) => total + nota, 0);

        // 4. Retorna a média
        return soma / notasValidas.length;
    }

    // --- Métodos de Obtenção (Getters) ---

    /**
     * Retorna o nome do atleta.
     */
    obtemNomeAtleta() {
        return this.nome;
    }

    /**
     * Retorna a idade do atleta.
     */
    obtemIdadeAtleta() {
        return this.idade;
    }

    /**
     * Retorna o peso do atleta.
     */
    obtemPesoAtleta() {
        return this.peso;
    }

    /**
     * Retorna a altura do atleta. (Adicionado para corresponder à saída de exemplo)
     */
    obtemAlturaAtleta() {
        return this.altura;
    }

    /**
     * Retorna as notas do atleta formatadas como string.
     */
    obtemNotasAtleta() {
        return this.notas.join(',');
    }

    /**
     * Retorna a categoria calculada do atleta.
     */
    obtemCategoria() {
        return this.calculaCategoria();
    }

    /**
     * Retorna o IMC calculado do atleta.
     */
    obtemIMC() {
        return this.calculaIMC();
    }

    /**
     * Retorna a média válida calculada do atleta.
     */
    obtemMediaValida() {
        return this.calculaMediaValida();
    }
}

// --- Código de Teste e Exibição ---

// Declara o atleta com os dados de exemplo
const atleta = new Atleta("Cesar Abascal",
    30, 80, 1.70,
    [10, 9.34, 8.42, 10, 7.88]);

// Exibe os resultados no console
console.log(`Nome: ${atleta.obtemNomeAtleta()}`);
console.log(`Idade: ${atleta.obtemIdadeAtleta()}`);
console.log(`Peso: ${atleta.obtemPesoAtleta()}`);
console.log(`Altura: ${atleta.obtemAlturaAtleta()}`);
console.log(`Notas: ${atleta.obtemNotasAtleta()}`);
console.log(`Categoria: ${atleta.obtemCategoria()}`);
console.log(`IMC: ${atleta.obtemIMC()}`);
console.log(`Média válida: ${atleta.obtemMediaValida()}`);
