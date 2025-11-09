
// function GreetUser(){
//     const name = document.getElementById('Input-Name').Value.trim();
//     const GreetDiv = document.getElementById('Greet')
// if(name == true){
//     const H2 = document.createElement('h2')
// H2.textContent = name;
//     // GreetDiv.textContent = name
//     GreetDiv.appendChild(H2);
// }else{
//     GreetDiv.textContent = 'Please enter your name first';
// }
// }

const name = document.getElementById('Input-Name');
const GreetDiv = document.getElementById('Greet');
const Btn = document.getElementById('btn');

Btn.addEventListener('click',()=>{
    const val = `Hello ${name.value}`;
    const tn = document.createElement('h5')
    tn.textContent = val;
    GreetDiv.textContent = '';
    GreetDiv.appendChild(tn);
})

const boxes = document.querySelectorAll('.box')
const color = ["Red","Blue","Green","Yellow"];
const bd = document.body

boxes.forEach((box,index) => {
    box.addEventListener('mouseover',()=>{
box.style.backgroundColor = color[index];
    })
    box.addEventListener('mouseout',()=>{
box.style.backgroundColor = '';
    })
    // box.addEventListener('mouseover',()=>{
    //     bd.style.backgroundColor = color[index]
    // })
    // box.addEventListener('mouseout',()=>{
    //     bd.style.backgroundColor = '';
    // })
});