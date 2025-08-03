const noteCont = document.querySelector(".notes-contaner");
const createBtn = document.querySelector(".createNoteBtn");

function showNotes(){
    noteCont.innerHTML = localStorage.getItem("notes") || "";
}
showNotes();

function updateStorage() {
    localStorage.setItem("notes", noteCont.innerHTML);
}

// عند إنشاء نوت جديدة
createBtn.addEventListener("click", function () {
  let inputBox = document.createElement("div");
  inputBox.className = "input-box";

  let paragraph = document.createElement("p");
  paragraph.setAttribute("contenteditable", "true");
  paragraph.className = "note-text";

  let deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-button";
  deleteBtn.innerHTML = `<i class="fas fa-trash"></i>`;

  inputBox.appendChild(paragraph);
  inputBox.appendChild(deleteBtn);
  noteCont.appendChild(inputBox);

  // تحدث التخزين بعد الإضافة
  updateStorage();

  // إضافة حدث الكتابة على العنصر الجديد
  paragraph.addEventListener("input", updateStorage);
});

// حذف النوت
noteCont.addEventListener("click", function (e) {
  if (e.target.closest(".delete-button")) {
    e.target.closest(".input-box").remove();
    updateStorage();
  }
});
