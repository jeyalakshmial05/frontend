const api_url="localhost:8080/api/laptops";
const form=document.getElementById("laptopform");
const table=document.getElementById("Laptopbody");
async function getLaptop(){
    const response=await fetch(api_url)
    const laptops=await response.json()
        table.innerHTML="";
        laptops.forEach(lap=>{
    const row=document.createElement("tr");
        row.innerHTML='
        <td>${lap.id}</td>
        <td>${lap.name}</td>
        <td>${lap.model}</td>
        <td>${lap.stock}</td>
        <td>${lap.price}</td>
        <td>${lap.date}</td> 
        <td>
        <button onclick="editLaptop(${emp.id})" >edit</button>  
        <button onclick ="deleteLaptop(${emp.id}">delete</button>  
        </td>;'
            table.appendChild(row);

          }  );

    }


//create and update laptop stocks
form.addEventListener("sumit",async function(event){
    event.preventDefault.preventDefault();
    const laptop={
        name:document.getElementById("name").value,
        model:document.getElementById("model").value,
        stock:document.getElementById("stock").value,
        price:document.getElementById("price").value,
        date:document.getElementById("date").value,
    }
    const id =form.dataset.id;
    let url=api_url;
    let method="POST"
    if(id){
        url=api_url+"/"+id;
        method:"PUT"
    }
    await fetch(url{
        method:method,
        headers:{
            "content-type":"application/json"}
            body:JSON.stringify(laptop);
            form,reset();
            delete form.dataset.id;
            getLaptops();
        });
//delete the stocks and sales
async function deleteLaptop(id) {
    const response=await.fetch(api-url+"/"+id);
    method:"DELETE"};
    getLaptops();
    
}
//edit the stocks andd sales
 async function editLaptop(id){
    const response=await fetch(api_url+"/"+id);
    const lap=await response.json();
    document.getElementById("name").value=lap.name
    document.getElementById("model").value=lap.model
    document.getElementById("stock").value=lap.stock
    document.getElementById("price").value=lap.price
    document.getElementById("date").value=lap.date

}
  getLaptops();

    })
