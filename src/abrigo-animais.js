class AbrigoAnimais {

  animais = {
      Rex:   { tipo: "cão",   brinquedos: ["RATO", "BOLA"] },
      Mimi:  { tipo: "gato",  brinquedos: ["BOLA", "LASER"] },
      Fofo:  { tipo: "gato",  brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero:  { tipo: "gato",  brinquedos: ["RATO", "BOLA"] },
      Bola:  { tipo: "cão",   brinquedos: ["CAIXA", "NOVELO"] },
      Bebe:  { tipo: "cão",   brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco:  { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

  brinquedos = [
      "RATO",
      "BOLA",
      "LASER",
      "NOVELO",
      "CAIXA",
      "SKATE"
    ]

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const p1 = brinquedosPessoa1.split(",").map(b => b.trim());
    const p2 = brinquedosPessoa2.split(",").map(b => b.trim());
    const listaAnimais = ordemAnimais.split(",").map(a => a.trim());

    if (this.#validarEntradas(p1, p2, listaAnimais) !== true){
      return this.#validarEntradas(p1, p2, listaAnimais);
    }

    const estadoPessoas = { pessoa1: [], pessoa2: [] };
    const resultado = [];

    for (const animal of listaAnimais) {
      const destino = this.#decidirAdocao(animal, p1, p2, estadoPessoas);
      resultado.push(`${animal} - ${destino}`);
    }

    return { lista: resultado.sort() };
  }


    //
    //
    //Metodos privados -> funcoes auxiliares (secoes 1, 2, 3 e 4)
    //
    //


    //
    //Validacao de dados - Secao 1 (ate 1.4)
    #validarEntradas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais){

      if(this.#temAnimaisDuplicados(ordemAnimais) ||
         !this.#animaisCadastrado(ordemAnimais)){
        return {erro: 'Animal inválido'};
      }

      if(this.#temBrinquedosDuplicados(brinquedosPessoa1) ||
         this.#temBrinquedosDuplicados(brinquedosPessoa2) ||
         !this.#brinquedosCadastrado(brinquedosPessoa1)   ||
         !this.#brinquedosCadastrado(brinquedosPessoa2)){
        return {erro: 'Brinquedo inválido'}
      }

      return true;
    }

    //1.1 - Duplicata de animais
    #temAnimaisDuplicados(listaAnimais){
      const visto = new Set();

      for (const animal of listaAnimais){
        if (visto.has(animal)){
          return true;
        }else{
          visto.add(animal);
        }
      }

      return false;
    }

    //1.2 - Se animais estao cadastrados
    #animaisCadastrado(listaAnimais){
      return listaAnimais.every(animal => Object.prototype.hasOwnProperty.call(this.animais, animal));
    }

    //1.3 - Duplicata de brinquedos
    #temBrinquedosDuplicados(pBrinquedos){
      const visto = new Set();

      for(const brinquedo of pBrinquedos){
        if(visto.has(brinquedo)){
          return true;
        }else{
          visto.add(brinquedo);
        }
      }

      return false;
    }

    //1.4 - Se brinquedos estao cadastrados
    #brinquedosCadastrado(pBrinquedos){
      return pBrinquedos.every(brinquedo => this.brinquedos.includes(brinquedo));
    }


    //
    //Verificar aptidao de adocao - Secao 2 (ate 2.3)
    #verificaAptidao(animal, pBrinquedos, dadosPessoa){
      const dadosAnimal = this.#buscarDadosAnimal(animal);
      if(animal == "Loco"){
        return this.#brinquedosConsistentesLoco(dadosAnimal.brinquedos, pBrinquedos) && dadosPessoa.length > 0;
      }else{
        return this.#brinquedosConsistentesOrdenados(pBrinquedos, dadosAnimal.brinquedos);
      }
    }

    //2.1 - buscar os dados do animal no cadastro
    #buscarDadosAnimal(animal){
      return this.animais[animal];
    }


    //
    //2.2 - Verifica se os brinquedos estao de acordo
    #brinquedosConsistentesOrdenados(brinquedosAnimal, brinquedosPessoa){
      let idx = -1;
      for (const brinquedo of brinquedosAnimal) {
        const proxIdx = brinquedosPessoa.indexOf(brinquedo, idx + 1);
        if (proxIdx === -1) return false;
        idx = proxIdx;
      }
      return true;
    }

    //2.3 - Para brinquedos do Loco
    #brinquedosConsistentesLoco(brinquedosAnimal, brinquedosPessoa){
      return brinquedosAnimal.every(b => brinquedosPessoa.includes(b));
    }


    //
    //Consagrar a decisao para adocao - Secao 3
    #decidirAdocao(animal, brinquedosPessoa1, brinquedosPessoa2, estadoPessoas){
      let destino = "-";
      const dadosAnimal = this.#buscarDadosAnimal(animal);

      const apto1 = this.#verificaAptidao(animal, brinquedosPessoa1, estadoPessoas.pessoa1);
      const apto2 = this.#verificaAptidao(animal, brinquedosPessoa2, estadoPessoas.pessoa2);


      if(!apto1 && !apto2){
          destino = "abrigo";
      }else if(apto1 && apto2){
          destino = "abrigo"
      }else if(apto1 && !apto2 && estadoPessoas.pessoa1.length < 3){
        if(!(animal.tipo == "gato" && this.#jaTemGato(estadoPessoas.pessoa1))){  
          destino = "pessoa 1";
          estadoPessoas.pessoa1.push(animal);
        }else{
          destino = "abrigo";
        }
      }else if (!apto1 && apto2 && estadoPessoas.pessoa2.length < 3){
        if(!(animal.tipo == "gato" && this.#jaTemGato(estadoPessoas.pessoa2))){
          destino = "pessoa 2";
          estadoPessoas.pessoa2.push(animal);
        }else{
          destino = "abrigo";
        }
      }

      return destino;
    }

    //3.1 - Se a pessoa ja adotou um gato e, os mesmos, nao podem dividir um brinquedo
    #jaTemGato(listaAnimaisPessoa){
      return listaAnimaisPessoa.some(nome => this.animais[nome].tipo === "gato");
    }

}

export { AbrigoAnimais as AbrigoAnimais };
