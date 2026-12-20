async function submit(path, data, button) {
  button.disabled = true;
  try {
    const r = await fetch("http://localhost:8080/api/auth/" + path, {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || d.message || "Sign in failed");
    localStorage.setItem(tokenKey, d.token);
    location.href = new URLSearchParams(location.search).get("next") || "/index.html";
  } catch(e) {
    const m=document.getElementById("authMessage"); if(m)m.textContent=e.message;
  } finally { button.disabled=false; }
}
document.getElementById("showSignup")?.addEventListener("click",()=>{document.getElementById("loginForm").classList.remove("active");document.getElementById("signupForm").classList.add("active");});
document.getElementById("showLogin")?.addEventListener("click",()=>{document.getElementById("signupForm").classList.remove("active");document.getElementById("loginForm").classList.add("active");});
document.getElementById("loginFormElement")?.addEventListener("submit",e=>{e.preventDefault();submit("login",{email:document.getElementById("loginEmail").value.trim(),password:document.getElementById("loginPassword").value},document.getElementById("loginButton"));});
document.getElementById("signupFormElement")?.addEventListener("submit",e=>{e.preventDefault();const p=document.getElementById("signupPassword").value;if(p!==document.getElementById("confirmPassword").value){const m=document.getElementById("authMessage");if(m)m.textContent="Passwords do not match.";return;}submit("signup",{fullName:document.getElementById("fullName").value.trim(),email:document.getElementById("signupEmail").value.trim(),password:p},document.getElementById("signupButton"));});

