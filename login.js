const button1 = () =>
{
    let email = document.getElementById('email').value
    let password = document.getElementById('password').value

    if(email == "" || password == "")
    {
        alert("Fill")
    }else
    {
        firebase.auth().signInWithEmailAndPassword(email, password)
  .then((userCredential) => {
    // Signed in
    var user = userCredential.user;
    alert("user-valid")
    window.location.href = './full-data.html'
  })
  .catch((error) => {
    var errorCode = error.code;
    var errorMessage = error.message;
    alert(errorCode + errorMessage)
  });
    }
}