function selectDoctor(name){
  document.getElementById('doctor').value = name;
  document.getElementById('book').scrollIntoView({behavior:'smooth'});
}

function bookNow(e){
  e.preventDefault();
  let name = document.getElementById('name').value;
  let doc = document.getElementById('doctor').value;
  let date = document.getElementById('date').value;
  let time = document.getElementById('time').value;
  document.getElementById('msg').innerText = "Vanakkam " + name + "! " + doc + " ku " + date + " " + time + " Appointment Book Aachu ✅";
  alert("Appointment Success! Doctor will call you.");
  e.target.reset();
}
