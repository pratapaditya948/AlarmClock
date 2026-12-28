// Clock Section
const clock = () => {
  let hour = document.getElementById("hour");
  let minute = document.getElementById("minute");
  let second = document.getElementById("second");

  let i = new Date().getSeconds();
  second.innerText = i;
  let j = new Date().getMinutes();
  minute.innerText = j;
  let z = new Date().getHours();
  hour.innerText = z;
}

setInterval(clock, 1000);

// Alarm Section
const alarms = JSON.parse(localStorage.getItem('alarms')) || {};

const addAlarm = document.getElementById('add-alarm');
const popup = document.getElementById('popup');
const cancelAlarm = document.getElementById('cancel-alarm');
const saveAlarm = document.getElementById('save-alarm');
const al_Name = document.getElementById('alarm-name');
const al_Time = document.getElementById('alarm-time');

// Open popup
addAlarm.addEventListener('click', () => {
  popup.style.display = 'flex';
});
// Close popup
cancelAlarm.addEventListener('click', () => {
  popup.style.display = 'none';
});
// Save alarm
saveAlarm.addEventListener('click', () => {
  const name = al_Name.value;
  const time = al_Time.value;
  if (!name || !time) {
    alert('Please enter all values');
    return;
  }

  alarms[name] = `${time}`;
  localStorage.setItem('alarms', JSON.stringify(alarms));
  popup.style.display = 'none';
  al_Name.value = '';
  al_Time.value = '';

  showAlarm();
});

const showAlarm = () => {
  let alarm_Div = document.getElementById("alarm-list");
  alarm_Div.innerHTML = "";

  for (let name in alarms) {
    let new_Alarm_Div = document.createElement('div');
    new_Alarm_Div.className = "alarm-item";
    new_Alarm_Div.setAttribute('id', `${name}`);
    new_Alarm_Div.innerHTML = `<div class="alarm-info">
              <span class="alarm-time">${alarms[name]}</span>
              <span class="alarm-label">${name}</span>
            </div>
            <button type="button" class="delete-alarm" aria-label="Delete alarm" onclick="deleteAlarm(this)">
              Delete
            </button>`;

    alarm_Div.appendChild(new_Alarm_Div);
  }
}

const deleteAlarm = (button) => {
  const deleteAlarmId = button.parentElement.id;
  const alarm = document.getElementById(deleteAlarmId);
  alarm.remove();
  delete alarms[deleteAlarmId];
  localStorage.setItem('alarms', JSON.stringify(alarms));
  console.log("alarm deleted of id: " + deleteAlarmId)
}

const sound = new Audio(`sounds/alarm-sound.mp3`);

const soundAlarm = () => {
  const currentTime = new Date();

  const hour = String(currentTime.getHours()).padStart(2, '0');
  const minute = String(currentTime.getMinutes()).padStart(2, '0');

  const timeNow = `${hour}:${minute}`;

  for (let name in alarms) {
    if (alarms[name] === timeNow) {
      sound.play();
    }
  }
}

setInterval(() => {
  soundAlarm();
}, 1000);

showAlarm();

