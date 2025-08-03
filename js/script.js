// إنشاء الزر
const button = document.createElement("button");
button.textContent = "Move Rectangle";
document.body.appendChild(button);

// إنشاء المستطيل
const rectangle = document.createElement("div");
rectangle.classList.add("rectangle");
document.body.appendChild(rectangle);

// تحديد الزوايا الأربعة
const corners = [
  { bottom: "20px", left: "20px" }, // أسفل يسار
  { top: "20px", left: "20px" },    // أعلى يسار
  { top: "20px", right: "20px" },   // أعلى يمين
  { bottom: "20px", right: "20px" } // أسفل يمين
];

// ألوان مختلفة لكل زاوية
const colors = ["red", "blue", "green", "orange"];

let currentCorner = 0;

// دالة لتحريك المستطيل
function moveRectangle() {
  const corner = corners[currentCorner];
  const color = colors[currentCorner];

  // إعادة تعيين الاتجاهات
  rectangle.style.top = "";
  rectangle.style.bottom = "";
  rectangle.style.left = "";
  rectangle.style.right = "";

  // تطبيق الاتجاهات الجديدة
  for (let prop in corner) {
    rectangle.style[prop] = corner[prop];
  }

  // تغيير اللون من داخل JavaScript
  rectangle.style.backgroundColor = color;

  // الانتقال إلى الزاوية التالية
  currentCorner = (currentCorner + 1) % corners.length;
}

// ربط الزر بالحدث
button.addEventListener("click", moveRectangle);

// تعيين الموقع الابتدائي
moveRectangle();
