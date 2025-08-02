var selectField = document.getElementById("selectField");
var selectText = document.getElementById("selectText");
var options = document.querySelectorAll(".options");
var list = document.getElementById("list");
var arrowIcon = document.getElementById("arrowIcon");

selectField.onclick = function () {
  list.classList.toggle("hide");
  arrowIcon.classList.toggle("rotate");
};

options.forEach(function (option) {
  option.onclick = function () {
    selectText.textContent = this.querySelector("p").textContent;
    list.classList.add("hide");
    arrowIcon.classList.remove("rotate");
  };
});
