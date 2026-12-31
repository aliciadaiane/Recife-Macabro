const mapa = L.map('mapa').setView([-8.063075934246454, -34.90120473966929], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(mapa);

const lendas = [
{
 nome:'Cruz do Patrão',
 coordenadas: [-8.047280668782896, -34.869876133264675],
 data: 'Século XVIII',
 formato: 'Monumento',
 detalhes: 'coluna dórica de alvenaria (cerca de 6 metros), com cruz de pedra no topo, servia de baliza para os navios que entravam no porto,entre o Forte do Brum e a Fortaleza do Buraco, às margens do rio Beberibe. dizia-se que ali eram enterrados escravizados mortos nas viagens da África, sem batismo, além de fuzilados. Quem passasse à noite ouviria gemidos e veria almas penadas.'

}
];

const estrela = L.divIcon({
    className: 'estrela',
    html:'★',
    iconSize:[30,30]
});

 function limpar(texto) {
        return texto
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');

    }

function criarEstrela(lenda){
    L.marker(lenda.coordenadas, { icon: estrela })
    .addTo(mapa)
    .bindPopup(`<h3>${limpar(lenda.nome)}</h3> <p>${limpar(lenda.formato)}, ${limpar(lenda.data)}</p>
        <p>${limpar(lenda.detalhes)}</p>`);
}

for(const lenda of lendas){
    criarEstrela(lenda);
}

let localEscolhido = null;
let marca = null

mapa.on('click',function (evento) {
    localEscolhido = evento.latlng;
    if(marca) marca.remove();
    marca = L.marker(localEscolhido).addTo(mapa);

});

const form = document.getElementById('form-lenda');

form.addEventListener('submit', function (evento){
    evento.preventDefault();

    if(!localEscolhido){
        alert('Clique no mapa para escolher o local');
        return;
    }

    const novaLenda = {
        nome: document.getElementById('nome').value,
        coordenadas: localEscolhido,
        data: document.getElementById('data').value,
        formato: document.getElementById('formato').value,
        detalhes: document.getElementById('detalhes').value,
    };

    criarEstrela(novaLenda);
    form.reset();
    marca.remove();
    localEscolhido = null;
});