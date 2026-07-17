const dob = document.querySelector('.js-age-input');
const calBtn = document.querySelector('button');
const status = document.querySelector('.js-status');
const vote = document.querySelector('.js-vote');
function calculateAge(dob){
	 
	 let put_age=document.getElementById("put-age");
	let age;
	 currentYear = new Date().getFullYear();
	 age = currentYear - dob;
	 if(dob > 0){
    put_age.innerText = `${age} years`;
	 }
   status.innerText = (age >= 18)? "Adult": "Younger";
	 vote.innerText = (age >= 18)? "Yes": "No";
}
calBtn.addEventListener('click', () => {
	calculateAge(dob.value);
	
})


