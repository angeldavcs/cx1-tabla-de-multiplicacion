const tabla = document.getElementById("tabla")

for (let x = 1; x <= 10; x++) {
	const fila = document.createElement("tr")
	tabla.appendChild(fila)

	for (let y = 1; y <= 10; y++) {
		const celda = document.createElement("td")
		celda.innerText = x * y
		fila.appendChild(celda)

		// if (x % y == 0) {
		// 	celda.classList.add("highlight")
		// }
	}

}