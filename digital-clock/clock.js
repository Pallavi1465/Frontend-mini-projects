const button = document.getElementById("button")

function showtime(){
    let currentTime = new Date();
    console.log(currentTime);
    const time = `${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`;
    document.getElementById("time").innerText = time;
}
const interval = setInterval(showtime,1000);
button.addEventListener("click", () => {
    clearInterval(interval)
})
