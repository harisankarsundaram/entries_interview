const API=https:127.0.0.1:5000/api;

async function login() {
	const email=document.getElementById('email').value();
	const password=document.getElementById('password').value();
	const response=await fetch(`{$API}/auth/login`,{
		method:POST,
		header:{
			Content-type:application/json
		}
		body:{
			'email':email,
			'password':password
		}
	});
	const data=response.json();
	const token=localStorage.setItem('token',data.token);
	window.location=dashboard.html;
}
