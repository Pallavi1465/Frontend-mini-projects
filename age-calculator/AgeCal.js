const btn = document.getElementById("btn")
const result = document.getElementById("output")
const input = document.getElementById("date")

function CalculateAge(){
    const dob = input.value;
    if (dob === ""){
        alert("enter your dob")
    }else{
        const age = getAge(dob)
        result.innerText = `Your age is ${age} year old`;
    }
}
function getAge(dob){
    const currentDate = new Date()
    const dobDate = new Date(dob);
    let age = currentDate.getFullYear() - dobDate.getFullYear()
    const month = currentDate.getMonth() - dobDate.getMonth()
    if (month<0 ||( month === 0 && currentDate.getDate() < dobDate.getDate())){
        age--;
    }

    return age;
    

}

btn.addEventListener("click",(CalculateAge))
    

