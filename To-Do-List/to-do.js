//inputtan veriyi yakalamalıyız
const elementInput = document.getElementById("input_text");

let value = "";
//!addEventListener bir değişkene atanamaz

elementInput.addEventListener("input", (e) => {
  value = e.target.value;
});

function ekle() {
  const listEleman = document.createElement("div");
  listEleman.classList.add("list-element", "flex_between");
  const listContainer = document.getElementById("list_container");
  const createValue = document.createTextNode(value);
  const star = document.createElement("i");
  const deleteElement = document.createElement("i");

  deleteElement.classList.add("fa-solid", "fa-trash");
  if (value) {
    listEleman.appendChild(createValue);

    listEleman.appendChild(deleteElement);
    listContainer.appendChild(listEleman);
  } else {
    alert("Değer girmeniz gerekmektedir");
  }
  deleteElement.addEventListener("click", function () {
    createValue.remove();

    deleteElement.remove();
    listEleman.remove();
  });
  elementInput.value = "";
  value = "";
}
