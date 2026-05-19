let atletas = [
    {
        nome: "Cesar Abascal",
        notas: [10, 9.34, 8.42, 10, 7.88]
    },
    {
        nome: "Fernando Puntel",
        notas:  [8, 10, 10, 7, 9.33]
    },
    {
        nome: "Daiane Jelinsky",
        notas: [7, 10, 9.5, 9.5, 8]
    },
    {
        nome: "Bruno Castro",
        notas: [10, 10, 10, 9, 9.5]
    }
];

map = atletas.map((item)=>{
    const notasObtidas = item.notas;
    const notasOrdenadas = [...notasObtidas].sort((a,b)=>b-a);
    const notasConsideradas = notasOrdenadas.slice(1,4);
    const soma = notasConsideradas.reduce((acumulador, atual) => {
        return acumulador+atual;}, 0);
    const media = soma / notasConsideradas.length;

    return {  nome: item.nome, 
            notas_obtidas: notasObtidas,
          // notas_ordenadas: notasOrdenadas,
          // notas_consideradas: notasConsideradas,
            media: media
        }
})

const listaString = map.map((item) => {return   item.nome + '\n' +
                                                item.notas_obtidas.join(', ') + '\n' +
                                                item.media;})

const stringFinal = listaString.join("\n\n");

console.log(stringFinal);

