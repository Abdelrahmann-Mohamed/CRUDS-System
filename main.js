let title = document.getElementById("title");
let price = document.getElementById("price");
let ads = document.getElementById("ads");
let taxes = document.getElementById("taxes");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let Category = document.getElementById("Category");
let submit = document.getElementById("submit");
let tbody = document.getElementById("tbody");
let deleteAll = document.getElementById("deleteAll");
let search = document.getElementById("search");

let mood = "create";
let dataPro;
let tmp;

function getTotal() {
  if (price.value != "") {
    let result = +price.value + +ads.value + +taxes.value - +discount.value;
    total.innerHTML = result;
    total.style.backgroundColor = "rgb(15 35 20)";
  } else {
    total.innerHTML = "";
    total.style.backgroundColor = "#144b52";
  }
}

if (localStorage.getItem("product")) {
  dataPro = JSON.parse(localStorage.getItem("product"));
} else {
  dataPro = [];
}

submit.onclick = () => {
  if (title.value && price.value && Category.value && count.value <= 100) {
    let newPro = {
      title: title.value.toLowerCase(),
      price: price.value,
      ads: ads.value || 0,
      taxes: taxes.value || 0,
      discount: discount.value || 0,
      total: total.innerHTML,
      count: count.value || 1,
      Category: Category.value.toLowerCase(),
    };

    if (mood == "create") {
      if (newPro.count > 1) {
        for (let i = 0; i < newPro.count; i++) {
          dataPro.push(newPro);
        }
      } else {
        dataPro.push(newPro);
      }
    } else {
      dataPro[tmp] = newPro;
      mood = "create";
      submit.innerHTML = "Create";
      count.disabled = false;
      count.placeholder = "1";
    }

    window.localStorage.setItem("product", JSON.stringify(dataPro));

    clearData();
    showData();
  }
};

function clearData() {
  title.value = "";
  price.value = "";
  ads.value = "";
  ads.value = "";
  taxes.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  Category.value = "";
}

function showData() {
  getTotal();

  let table = "";
  for (let i = 0; i < dataPro.length; i++) {
    table += `
      <tr>
          <td>${i + 1}</td>
          <td>${dataPro[i].title}</td>
          <td>${dataPro[i].price}</td>
          <td>${dataPro[i].taxes}</td>
          <td>${dataPro[i].ads}</td>
          <td>${dataPro[i].discount}</td>
          <td>${dataPro[i].total}</td>
          <td>${dataPro[i].Category}</td>
          <td><button onclick="updateData(${i})" id="update">update</button></td>
          <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
      </tr>
          `;
  }
  tbody.innerHTML = table;

  if (dataPro.length > 1) {
    deleteAll.innerHTML = `
    <button onclick="deletetAll()">delete All (${dataPro.length})</button>
    `;
  } else {
    deleteAll.innerHTML = "";
  }
}

showData();

function deleteData(i) {
  dataPro.splice(i, 1);
  window.localStorage.product = JSON.stringify(dataPro);
  showData();
}

function deletetAll() {
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger",
    },
    buttonsStyling: false,
  });
  swalWithBootstrapButtons
    .fire({
      title: "Delete All Products ?",
      text: "You will not be able to restore your data again if they are deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true,
    })
    .then((result) => {
      if (result.isConfirmed) {
        swalWithBootstrapButtons.fire({
          title: "Deleted!",
          text: "Your Products has been deleted.",
          icon: "success",
        });

        window.localStorage.clear();
        dataPro.splice(0);
        showData();
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        swalWithBootstrapButtons.fire({
          title: "Cancelled",
          text: "Your Products is safe :)",
          icon: "error",
        });
      }
    });
}

function updateData(i) {
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  ads.value = dataPro[i].ads;
  taxes.value = dataPro[i].taxes;
  discount.value = dataPro[i].discount;
  getTotal();
  count.disabled = true;
  Category.value = dataPro[i].Category;
  submit.innerHTML = "Update";
  mood = "update";
  tmp = i;

  scroll({
    top: 0,
    behavior: "smooth",
  });
}

let searchMood = "title";

function getSearchMood(id) {
  if (id == "searchTitle") {
    searchMood = "title";
  } else {
    searchMood = "category";
  }

  search.placeholder = "Search by " + searchMood;
  search.value = "";
  search.focus();
  showData();
}

function searchData(value) {
  let table = "";

  for (let i = 0; i < dataPro.length; i++) {
    if (searchMood == "title") {
      if (dataPro[i].title.includes(value.toLowerCase())) {
        table += `
      <tr>
          <td>${i + 1}</td>
          <td>${dataPro[i].title}</td>
          <td>${dataPro[i].price}</td>
          <td>${dataPro[i].taxes}</td>
          <td>${dataPro[i].ads}</td>
          <td>${dataPro[i].discount}</td>
          <td>${dataPro[i].total}</td>
          <td>${dataPro[i].Category}</td>
          <td><button onclick="updateData(${i})" id="update">update</button></td>
          <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
      </tr>
          `;
      }
    } else {
      if (dataPro[i].Category.includes(value.toLowerCase())) {
        table += `
      <tr>
          <td>${i + 1}</td>
          <td>${dataPro[i].title}</td>
          <td>${dataPro[i].price}</td>
          <td>${dataPro[i].taxes}</td>
          <td>${dataPro[i].ads}</td>
          <td>${dataPro[i].discount}</td>
          <td>${dataPro[i].total}</td>
          <td>${dataPro[i].Category}</td>
          <td><button onclick="updateData(${i})" id="update">update</button></td>
          <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
      </tr>
          `;
      }
    }
  }
  tbody.innerHTML = table;
}
