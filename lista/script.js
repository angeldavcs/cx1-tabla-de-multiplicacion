
const lista = ["Juan", "Chris", "Esteban", "Alejandro", "Josh", "Miguel"]

for (let i = 0; i < lista.length; i++) {
	const nombre = lista[i];

	const parrafo = document.createElement("p")
	parrafo.innerText = nombre
	document.body.appendChild(parrafo)
}