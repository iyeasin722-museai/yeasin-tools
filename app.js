'use strict';

function calcAge() {
  const v = document.getElementById('dob').value;
  const out = document.getElementById('ageResult');
  if (!v) { out.textContent = 'আগে জন্ম তারিখ দাও।'; return; }
  const dob = new Date(v), now = new Date();
  if (dob > now) { out.textContent = 'জন্ম তারিখ ভবিষ্যতে হতে পারে না।'; return; }
  let years = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  let days = now.getDate() - dob.getDate();
  if (days < 0) { months--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if (months < 0) { years--; months += 12; }
  const totalDays = Math.floor((now - dob) / 86400000);
  out.textContent = `বয়স: ${years} বছর ${months} মাস ${days} দিন (মোট ${totalDays} দিন)`;
}

function calcBmi() {
  const w = parseFloat(document.getElementById('weight').value);
  const h = parseFloat(document.getElementById('height').value) / 100;
  const out = document.getElementById('bmiResult');
  if (!w || !h) { out.textContent = 'ওজন ও উচ্চতা দাও।'; return; }
  const bmi = w / (h * h);
  let label = 'স্বাভাবিক';
  if (bmi < 18.5) label = 'ওজন কম';
  else if (bmi >= 30) label = 'স্থূলতা';
  else if (bmi >= 25) label = 'ওজন বেশি';
  out.textContent = `BMI: ${bmi.toFixed(1)} — ${label}`;
}

function genPassword() {
  const len = Math.min(64, Math.max(8, parseInt(document.getElementById('pwLen').value, 10) || 16));
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*';
  const buf = new Uint32Array(len);
  crypto.getRandomValues(buf);
  let pw = '';
  for (let i = 0; i < len; i++) pw += chars[buf[i] % chars.length];
  document.getElementById('pwResult').textContent = pw;
}

function copyText(id) {
  const t = document.getElementById(id).textContent;
  if (t && navigator.clipboard) navigator.clipboard.writeText(t);
}

function makeQr() {
  const t = document.getElementById('qrText').value.trim();
  const box = document.getElementById('qrBox');
  if (!t) { box.innerHTML = '<p class="result">আগে টেক্সট/লিংক দাও।</p>'; return; }
  const url = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(t);
  box.innerHTML = '';
  const img = document.createElement('img');
  img.src = url; img.alt = 'QR code';
  box.appendChild(img);
}

function convertUnit() {
  const v = parseFloat(document.getElementById('unitVal').value);
  const from = document.getElementById('unitFrom').value;
  const out = document.getElementById('unitResult');
  if (Number.isNaN(v)) { out.textContent = 'মান দাও।'; return; }
  const map = {
    km:   [v * 0.621371, 'মাইল'],
    mile: [v * 1.60934, 'কিলোমিটার'],
    kg:   [v * 2.20462, 'পাউন্ড'],
    lb:   [v * 0.453592, 'কেজি'],
    c:    [v * 9 / 5 + 32, '°F'],
    f:    [(v - 32) * 5 / 9, '°C']
  };
  const [res, unit] = map[from];
  out.textContent = `${v} = ${res.toFixed(2)} ${unit}`;
}
