
var productnameInput = document.getElementById("Product_Name");
var productpriceInput = document.getElementById("Product_Price");
var productcategoryInput = document.getElementById("Product_Category");
var productdescriptionInput = document.getElementById("Product_Description");
var searchInput = document.getElementById("searchinput");
var dataELM = document.getElementById("data");
var toastELM =document.getElementById("toast");
var bootstraptoast = new bootstrap.Toast(toastELM, {delay:1000});
var toastbodyELM = document.getElementById("toastbody");
var addButtonELM = document.getElementById("addButton");
var updateButtonELM = document.getElementById("updateButton");


var productlist = [];
if (localStorage.getItem("productlist") == null) {
    productlist = [];
} else {
    productlist = JSON.parse(localStorage.getItem("productlist"));
}

displayProductlist();


function addProduct() {
     
      if (productnameInput.value == "" || productpriceInput.value == "" || productcategoryInput.value == "" || productdescriptionInput.value == "" ) {
        showtoast ("please fill all inputs");
         return ;
      }

    var product ={
        name : productnameInput.value,
        price : productpriceInput.value,
        category : productcategoryInput.value,
        description : productdescriptionInput.value,
    }

    productlist.push(product);
    clearForm();

     displayProductlist();

    localStorage.setItem("productlist", JSON.stringify(productlist));

    showtoast ("product added succesfully");
    
};

function clearForm() {
    productnameInput.value = "";
    productpriceInput.value = "";
    productcategoryInput.value = "";
    productdescriptionInput.value = "";
}



function displayProductlist(list) {
    
  if (!list) {
    list = productlist ;
  }
    


    if (list.length == 0) {
        dataELM.innerHTML = `<h2 class="text-center text-danger">No Products</h2>`;
        return;
    }

    var cartoona = `<div class="row">`;
    for (var i = 0; i < list.length; i++) {
        cartoona += `
        
         <div class="col-md-3 col-12">
          <div class="inner position-relative shadow mb-3">
            <div class="d-flex position-absolute top-0 end-0 m-2">
              <button class="btn p-0 m-0"  onclick = "setupformtoupdateProduct(${i})" >
              <span class="fa-stack">
                <i class="fa-solid fa-circle fa-stack-2x text-light"></i>
                <i class="fa-solid fa-pen fa-stack-1x fa-inverse text-info"></i>
              </span>
              </button>
              <button class="btn p-0 m-0" onclick = "deleteProduct(${i})">
              <span class="fa-stack">
                <i class="fa-solid fa-circle fa-stack-2x text-light"></i>
                <i class="fa-solid fa-trash fa-stack-1x fa-inverse text-danger"></i>
              </span>
              </button>
            </div>
          <img src="./task.jpg" class="w-100" alt="task.jpg">
          <div class="p-2">
            <h2>${list[i].name}</h2>
          <div class="d-flex justify-content-between mb-3">
            <span>${list[i].price}</span>
            <span>${list[i].category}</span>

          </div>
          <p>${list[i].description}</p>
          </div>
          </div>
        </div>
        
        `;
}
dataELM.innerHTML = cartoona + `</div>`;
};

function showtoast(message) {
    toastbodyELM.innerHTML = message; 
    bootstraptoast.show();
};

function deleteProduct(productIndex) {
    productlist.splice(productIndex , 1);
    displayProductlist();
    localStorage.setItem("productlist", JSON.stringify(productlist));
};


var currentupdateIndex = -1

function updateProduct() {
      productlist[currentupdateIndex].name= productnameInput.value;
      productlist[currentupdateIndex].price= productpriceInput.value;
      productlist[currentupdateIndex].category= productcategoryInput.value;
      productlist[currentupdateIndex].description= productdescriptionInput.value;

      displayProductlist();
         
      localStorage.setItem("productlist", JSON.stringify(productlist));

      ToggleActionButtons();
      clearForm();
      showtoast("Done")

}



function  setupformtoupdateProduct(productIndex) {
  currentupdateIndex = productIndex;
  ToggleActionButtons("update");
  var product = productlist[productIndex];
  productnameInput.value = product.name;
  productpriceInput.value = product.price;
  productcategoryInput.value = product.category;
  productdescriptionInput.value = product.description;

  scrollTo({top:0})
}



var formMode = '';

function ToggleActionButtons() {
  if (updateButtonELM.classList.contains("d-none") || force == "update") {
    addButtonELM.classList.add("d-none");
    updateButtonELM.classList.remove("d-none");
    formMode = 'update';
    return;
    
  }

  addButtonELM.classList.remove("d-none");
  updateButtonELMclassList.add("d-none");
  formMode = 'add';
}


function searchbyname() {
  var term = searchInput.value || "";

  var Result = [];
  for (let i = 0; i < productlist.length; i++) {
    
    if (productlist[i].name.trim().toLowerCase().includes(term.toLowerCase().trim())) {
      Result.push(productlist[i])
    }
  }
  
  displayProductlist(Result)
}