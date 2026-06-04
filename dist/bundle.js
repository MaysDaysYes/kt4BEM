document.querySelectorAll('button').forEach(b=>{
b.addEventListener('click',()=>console.log(b.dataset.title));
});