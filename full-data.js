const abc = () =>
{
    let Name = document.getElementById('Name').value
    let fname = document.getElementById('fname').value
    let CNIC = document.getElementById('cnic').value
    let Gender = document.getElementById('Gender').value

    if(Name == "" || fname == "" || CNIC == "" || Gender == "")
    {
        alert("fill")
    }else
    {
        let fulldata = db.collection("user1").doc()

        let obj = 
        {
            yourname : Name,
            yourfname : fname,
            yourCNIC : CNIC,
            Gender : Gender,
        }
        
        fulldata.set(obj)
        alert("data saved")
    }
}