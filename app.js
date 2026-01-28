document.addEventListener("DOMContentLoaded", () => {

const STORAGE_KEY = "giaDinhHauGiang";
const keys = ["sinhhoat","hoctap","anuong","muasam","khac"];
let data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
let currentMonth = "";

function defaultMonth(){
  return {
    thu:{luong:0,ban:0,khac:0},
    chia:{sinhhoat:0,hoctap:0,anuong:0,muasam:0,khac:0},
    chi:{sinhhoat:0,hoctap:0,anuong:0,muasam:0,khac:0},
    tietkiem:0,
    history:[]
  };
}

const monthPicker = document.getElementById("monthPicker");
monthPicker.value = new Date().toISOString().slice(0,7);
loadMonth(monthPicker.value);
monthPicker.onchange = () => loadMonth(monthPicker.value);

function loadMonth(month){
  currentMonth = month;
  if(!data[month]) data[month] = defaultMonth();

  const m = data[month];

  luongTotal.value = m.thu.luong;
  banTotal.value   = m.thu.ban;
  khacTotal.value  = m.thu.khac;
  tkTotal.value    = m.tietkiem;

  keys.forEach(k=>{
    document.getElementById("pc_"+k).value = m.chia[k];
    document.getElementById("tongchi_"+k).value = m.chi[k];
    document.getElementById("con_"+k).value = m.chia[k] - m.chi[k];
  });

  renderHistory();
}

function save(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/* ===== THU ===== */
luongInput.onchange = ()=>{
  data[currentMonth].thu.luong += +luongInput.value||0;
  luongTotal.value = data[currentMonth].thu.luong;
  luongInput.value="";
  save();
};
banInput.onchange = ()=>{
  data[currentMonth].thu.ban += +banInput.value||0;
  banTotal.value = data[currentMonth].thu.ban;
  banInput.value="";
  save();
};
khacInput.onchange = ()=>{
  data[currentMonth].thu.khac += +khacInput.value||0;
  khacTotal.value = data[currentMonth].thu.khac;
  khacInput.value="";
  save();
};

/* ===== PHÂN CHIA ===== */
keys.forEach(k=>{
  document.getElementById("pc_"+k).oninput = e=>{
    data[currentMonth].chia[k] = +e.target.value||0;
    document.getElementById("con_"+k).value =
      data[currentMonth].chia[k] - data[currentMonth].chi[k];
    save();
  };
});

/* ===== TIẾT KIỆM ===== */
tkInput.onchange = ()=>{
  data[currentMonth].tietkiem += +tkInput.value||0;
  tkTotal.value = data[currentMonth].tietkiem;
  tkInput.value="";
  save();
};

/* ===== CHI ===== */
document.getElementById("btnAddChi").onclick = addChi;

function addChi(){
  const note = chiNote.value.trim();
  const cat  = chiCategory.value;
  const amt  = +chiAmount.value||0;
  if(!note || amt<=0) return;

  data[currentMonth].chi[cat] += amt;
  data[currentMonth].history.push({
    note, cat, amt,
    time: new Date().toLocaleString("vi-VN")
  });

  document.getElementById("tongchi_"+cat).value =
    data[currentMonth].chi[cat];
  document.getElementById("con_"+cat).value =
    data[currentMonth].chia[cat] - data[currentMonth].chi[cat];

  chiNote.value="";
  chiAmount.value="";
  renderHistory();
  save();
}

function renderHistory(){
  chiList.innerHTML="";
  data[currentMonth].history.forEach(h=>{
    const li=document.createElement("li");
    li.textContent =
      `${h.time} • ${h.note} • ${h.cat} • ${h.amt.toLocaleString()}đ`;
    chiList.appendChild(li);
  });
}

});
