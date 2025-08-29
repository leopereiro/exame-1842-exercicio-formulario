envio.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("formulario");
  let datosFormulario = new FormData(envio);
  let refEtiquetaCaixa = document.querySelector(".caixa");
  console.log(
    "datosFormulario ",
    datosFormulario.entries(),
    Object.fromEntries(datosFormulario.entries())
  );
  for (let [name, value] of datosFormulario) {
    console.log(`${name} ${value}`);
    if (name === "Avatar") {
      let archivo = datosFormulario.get("Avatar");
      console.log("entra?", archivo);
      let imaxe = document.createElement("img");
      imaxe.src = URL.createObjectURL(archivo);
      let refDiv = document.querySelector(".imaxe");
      refDiv.append(imaxe);
    } else {
      let etiquetaP = document.createElement("p");
      etiquetaP.innerHTML = value;
      refEtiquetaCaixa.append(etiquetaP);
    }
  }
});
