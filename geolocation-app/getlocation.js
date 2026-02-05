const button = document.getElementById("button")

async function getData(lat , long) {
    const promise = await fetch (`http://api.weatherapi.com/v1/current.json?key=3a89df8c2f3a41db80c183308252805&q=${lat},${long}&aqi=yes`);
    return await promise.json();
}

async function gotlocation(position){
    let result = await getData(position.coords.latitude ,
     position.coords.longitude);
     console.log(result)
     console.log(position)
}
function failedtoget(){
    console.log("there is some issue")
}


button.addEventListener("click", async () => {
    navigator.geolocation.getCurrentPosition(gotlocation , failedtoget);

});