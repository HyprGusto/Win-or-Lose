const form = document.querySelector("#form");
const inputChamp = document.querySelector("#Champ");

const counters = {
	Aatrox: ["Fiora", "Irelia", "Darius", "Jax", "Sett", "Riven"],
	Ahri: ["Diana", "Yasuo", "Annie", "Corki", "Irelia", "Zed"],
	Akali: ["Annie", "Diana", "Lux", "Veigar", "Akshan"],
	Alistar: ["Janna", "Vayne", "Soraka", "Morgana", "Tristana", "Lulu"],
	Ashe: ["Caitlyn", "Lucian", "Miss Fortune", "Vayne", "Jhin"],
	Sett: ["Malphite", "Renekton", "Garen", "Pantheon", "Singed", "Jayce"],
	"Vel'Koz": ["Yone", "Irelia", "Zed", "Kassadin", "Fizz", "Ekko"],
};

form?.addEventListener("submit", function (event) {
	event.preventDefault();
	const champName = inputChamp.value.trim();

	if (counters[champName]) {
		setResultado(`Counters de ${champName}: ${counters[champName].join(", ")}`);
	} else {
		setResultado(`Campeão "${champName}" não encontrado.`);
	}
});

function setResultado(msg) {
	const resultado = document.querySelector("#resultado");
	resultado.innerHTML = "";
	const p = document.createElement("p");
	p.classList.add("p-resultado");
	p.innerHTML = msg;
	resultado.appendChild(p);
}
