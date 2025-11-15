function Temperatura(){
    let celsius=prompt("ingre la temperatura en celsius");
    if (!isNaN(celsius) && celsius !== ""){
        celsius=Number(celsius);
        let farenheit=(celsius * 9/5)+ 32;
        let kelvin= celsius + 273.15;
        console.log("la temperatura en grados kelvin es:"+kelvin+" y en farenheit es: "+farenheit); 
    }

    else{
        alert("No es valido es tipo de dato ingresa uno valido");
    }
}

Temperatura();
//Temperatura();

