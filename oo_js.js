// Atividade: Orientação a Objetos com JavaScript
// Classe principal que representa a abstração de um animal.
class Animal {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        console.log(`Meu nome é ${this.nome} e tenho ${this.idade} anos.`);
    }

    emitirSom() {
        console.log("O animal está emitindo um som.");
    }
}

// Classes herdeiras de Animal.
class Cachorro extends Animal {
    emitirSom() {
        console.log(`${this.nome} está latindo: Au au!`);
    }
}

class Gato extends Animal {
    emitirSom() {
        console.log(`${this.nome} está miando: Miau!`);
    }
}

// Três instâncias de objetos.
const cachorro1 = new Cachorro("Rex", 3);
const cachorro2 = new Cachorro("Bob", 5);
const gato1 = new Gato("Mimi", 2);

// Demonstração dos métodos.
cachorro1.apresentar();
cachorro1.emitirSom();

cachorro2.apresentar();
cachorro2.emitirSom();

gato1.apresentar();
gato1.emitirSom();
