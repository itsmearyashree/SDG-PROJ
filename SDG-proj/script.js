document.getElementById("complaintForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("message").innerText =
    "Thank You " + name + "! Your complaint has been submitted successfully.";

    document.getElementById("complaintForm").reset();
});