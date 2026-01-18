const areaSel = document.getElementById("area");
const venueSel = document.getElementById("venue");

function loadVenues(){
  venueSel.innerHTML = "";
  Object.keys(raceData[areaSel.value]).forEach(v => {
    venueSel.innerHTML += `<option>${v}</option>`;
  });
  render();
}

function render(){
  const data = raceData[areaSel.value][venueSel.value];

  document.getElementById("venueTrait").textContent = data.venueTrait;

  document.getElementById("frameRow").innerHTML =
    `<td>${data.frame.inner}</td>
     <td>${data.frame.middle}</td>
     <td>${data.frame.outer}</td>`;

  document.getElementById("styleRow").innerHTML =
    Object.entries(data.style).map(([k,v]) => {
      const cls = v=="◎" ? "good" : v=="○" ? "mid" : "bad";
      return `<span class="badge ${cls}">${k}:${v}</span>`;
    }).join("");
}

areaSel.onchange = loadVenues;
venueSel.onchange = render;

loadVenues();
