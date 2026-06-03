let aumento=document.getElementById("aumento")
let conta=0;
let cambio=document.getElementById("cambio")
let regreso1=document.getElementById("regreso1")

aumento.addEventListener("click", arma)
function arma (){
    cambio.textContent=conta++;

}
regreso1.addEventListener("click", Messi)
function Messi (){
    window.location.href= "index.html"
}