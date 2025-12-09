window.addEventListener("DOMContentLoaded", () => {
    
    const canvas = document.getElementById("radarCanvas");

    /* pour mettre du style dans mon radar*/
    canvas.style.boxShadow = "0 0 20px #00eaff, 0 0 30px #ff00f6, 0 0 40px #ff6a00";

    /* avec ca on peut faire le toggle de "thermique"*/ 
    const btnThermal = document.getElementById("btn-beep"); 
    const mapDiv = document.getElementById("map");          

    let thermalActive = false;       
    const normalColor = "#000";      
    const thermalColor = "#ff3300";  

    /*quand on click sur le bouton*/
    btnThermal.addEventListener("click", () => {
        if (!thermalActive) {
            mapDiv.style.backgroundColor = thermalColor; 
        } else {
            mapDiv.style.backgroundColor = normalColor;  
        }
        thermalActive = !thermalActive; 
    });
});
