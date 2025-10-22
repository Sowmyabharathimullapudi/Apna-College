// let url = "https://catfact.ninja/fact";

// fetch(url)
//     .then((res) => {
//         console.log(res);
//         res.json().then((data) =>{
//             console.log(data.fact);
//         })
//     })
//     .catch((err) => {
//         console.log("ERROR - ",err);
//     })


// let btn=document.querySelector("button");
// btn.addEventListener("click", async ()=>{
//     let fact=await getFacts();
//     console.log(fact);
//     let p=document.querySelector("#result");
//     p.innerText=fact;
// });

// let url = "https://catfact.ninja/fact";
// async function getFacts() {
//     try{
//         let res = await axios.get(url);
//         return res.data.fact;

//     }catch (e){
//         console.log("error -",e);
//         return "No fact found";
//     }
// }



// async function getFacts() {
//     try{
//         let res = await fetch(url);
//         let data = await res.json();
//         console.log(data.fact);

//         let res1 = await fetch(url);
//         let data1 = await res1.json();
//         console.log(data1.fact);
//     }catch (e){
//         console.log("error -",e);
//     }
//     console.log("Good N8");
// }



let url="http://universities.hipolabs.com/search?name=";
// let country="nepal";

let btn=document.querySelector("button");
btn.addEventListener("click" ,async() =>{
    let country = document.querySelector("input").value;
    console.log(country);

    let collArr = await getColleges(country);
    console.log(collArr);
    Show(collArr)
});

function Show(collArr){
    let list = document.querySelector("#list");
    list.innerText="";
    for(col of collArr){
        console.log(col.name);
        let li = document.createElement("li");
        li.innerText=col.name;
        list.appendChild(li);
    }
}

async function getColleges(country) {
    try{
        let res=await axios.get(url+country);
        return res.data;
    }catch (e){
        console.log("error :",e);
        return [];
    }
}