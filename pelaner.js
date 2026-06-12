const input = document.querySelector(".serch");
const yearTargetTable = document.querySelector(".h-sal");
const yearAnalysisTable = document.querySelector(".t_sal");

function f_h_sal(b) {
  if (b == 1) {
    localStorage.setItem("h-sal", input.value);
  } else if (b == 2) {
    localStorage.setItem("t-sal", input.value);
  }
  
  loadData();
}

function loadData() {
  ["h-sal", "t-sal"].forEach((value) => {
    const label = value === "h-sal" ? "هدف سال" : "تحلیل سال";

    const temp = localStorage.getItem(value) ?? "";
    document.querySelector(`.${value}`).innerHTML =
      `<h1>${label}</h1><p class="p-${value}">${temp}</p>`;
  });
}

loadData();

// function f_h_sal(){
//     document.querySelector(".serch").addEventListener("input",(a)=>{
//         console.log(a.target.value)
//         localStorage.setItem("h-sal" , a.target.value)
//     })
//     document.querySelector(".h-sal").innerHTML =
//         `<div class="h-sal yaddasht" onclick="f_h_sal()">
//             <h1>هدف سال</h1>
//             <p class="p-h-sal">${localStorage.getItem("h-sal")}</p>
//         </div>`
// }

// function f_t_sal(){
//     document.querySelector(".serch").addEventListener("input",(a)=>{
//         console.log(a.target.value)
//         localStorage.setItem("t-sal" , a.target.value)
//     })
//     document.querySelector(".t-sal").innerHTML =
//         `<div class="t-sal yaddasht" onclick="f_t_sal()">
//             <h1>تحلیل سال</h1>
//             <p class="p-t-sal">${localStorage.getItem("t-sal")}</p>
//         </div>`
// }
