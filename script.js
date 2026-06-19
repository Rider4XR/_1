const form = document.getElementById('fareForm');
const fareResult = document.getElementById('fareResult');
function calcFare(km){
  if(!km || km <= 0) return 0;
  const platform = 10;
  if(km <= 3) return 80 + platform;
  return Math.ceil(km * 20) + platform;
}
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const km = parseFloat(document.getElementById('distance').value);
  const total = calcFare(km);
  fareResult.innerHTML = `<span>Estimated Total</span><strong>₹${total}</strong><small>${km ? km + ' KM route • Rider4XR fare estimate' : 'Enter distance up to 20 KM'}</small>`;
});
