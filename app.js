let DOB = document.getElementById("dob");
let Btn = document.getElementById("calculate-btn");
let resultantBox = document.getElementsByClassName("result-box")[0];
let clearBtn = document.getElementsByClassName("clear-box")[0];


Btn.addEventListener("click", () => {
  let DOBvalue = new Date(DOB.value);

  if (DOBvalue > new Date()) {
  alert("Date of birth cannot be in the future!");
  return;}


  let by = DOBvalue.getFullYear();
  let bm = DOBvalue.getMonth() + 1; 
  let bd = DOBvalue.getDate();

  // Get today's date components dynamically
  let todayDate = new Date();
  let ty = todayDate.getFullYear();
  let tm = todayDate.getMonth() + 1;
  let td = todayDate.getDate();


  // Helper: get number of days in a given month of a specific year
  function daysInMonth(month, year) {
    return new Date(year, month, 0).getDate();
  }

  let d, m, y;

  // --- Calculate Days ---
  if (td >= bd) {
    d = td - bd;
  } else {
    tm = tm - 1;
    if (tm === 0) {
      tm = 12;
      ty = ty - 1;
    }
    td = td + daysInMonth(tm, ty);
    d = td - bd;
  }

  // --- Calculate Months ---
  if (tm >= bm) {
    m = tm - bm;
  } else {
    tm = tm + 12;
    ty = ty - 1;
    m = tm - bm;
  }

  // --- Calculate Years ---
  y = ty - by;


  
  // Display result
  let Years = document.getElementById("Years");
  let Months = document.getElementById("Months");
  let Days = document.getElementById("Days");

  Years.innerText = y;
  Months.innerText = m;
  Days.innerText = d;

  resultantBox.style.display = "flex";

  clearBtn.style.display = "flex";
});


clearBtn.addEventListener("click",()=>{
    location.reload();

})