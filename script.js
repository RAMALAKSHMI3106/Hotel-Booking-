function openers(){
                document.getElementById('room').style.display="block";
                document.getElementById('para').style.display="none";
            }
function closers(){
                document.getElementById('room').style.display="none";
                document.getElementById('para').style.display="block";
            }
const roomTable = document.querySelector(".room1");
const roomInput = document.getElementById("Rooms");
roomInput.addEventListener("input", generateRoomInputs);
function generateRoomInputs() {
            const roomCount = parseInt(roomInput.value);
            roomTable.innerHTML = "";

            const table = document.createElement("table");
            table.innerHTML = `
                <thead>
                    <tr>
                        <th>Rooms</th>
                        <th>Adults</th>
                        <th>Children</th>
                    </tr>
                </thead>
                <tbody></tbody>
            `;
            const tbody = table.querySelector("tbody");

            for (let i = 1; i <= roomCount; i++) {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>Room${i}</td>
                    <td><input type="number" id="adults_${i}" class="adults" value="2" min="0" /></td>
                    <td><input type="number" id="children_${i}"class="child" value="0" min="0" /></td>
                `;
                tbody.appendChild(row);
            }

            roomTable.appendChild(table);
            updateSummary();
        }

function updateSummary() {
            const roomCount = parseInt(document.getElementById("Rooms").value);
            let totalAdults = 0;
            let totalChildren = 0;

            for (let i = 1; i <= roomCount; i++) {
                const adultInput = document.getElementById(`adults_${i}`);
                const childInput = document.getElementById(`children_${i}`);

                totalAdults += adultInput ? parseInt(adultInput.value) || 0 : 0;
                totalChildren += childInput ? parseInt(childInput.value) || 0 : 0;

                if (adultInput) adultInput.oninput = updateSummary;
                if (childInput) childInput.oninput = updateSummary;
            }

            document.getElementById('room_count').textContent = roomCount;
            document.getElementById('adults_count').textContent = totalAdults;
            document.getElementById('child_count').textContent = totalChildren;
        }
generateRoomInputs();


function signed() {

    const user = document.getElementById('uname').value;
    const ps = document.getElementById('ps').value;
    const fname = document.getElementById('fname').value;
    const lname = document.getElementById('lname').value;
    const mail = document.getElementById('mail').value;
    const ph = document.getElementById('ph').value;

    const userData = {
       
        username: user,
        password: ps,
        firstName: fname,
        lastName: lname,
        email: mail,
        phone: ph
    };
    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    allUsers.push(userData);

    localStorage.setItem("users", JSON.stringify(allUsers));

    updatemsg(user);
}
    


function updatemsg(userName) {
    let newDiv = document.createElement('div');
    newDiv.id="divs"
    newDiv.style.border = "1px solid #ccc";
    newDiv.style.padding = "10px";
    newDiv.style.marginTop = "10px";
    newDiv.style.backgroundColor = "green";
    newDiv.style.color = "white";

    newDiv.innerHTML = `<i class="fa fa-circle-xmark" onclick="closee()"></i>
    <p class="demo">Welcome <strong>${userName}</strong>.<br> Use the Credentials to log in.</p>`;
    document.getElementById('j').appendChild(newDiv);
   
}
function closee(){
      document.getElementById('divs').style.display="none";
}
function login() {
    const enteredUser = document.getElementById('unameval').value;
    const enteredPass = document.getElementById('psval').value;

    const all = JSON.parse(localStorage.getItem("users")) || [];

    const match = all.find(user =>
        user.username === enteredUser && user.password === enteredPass
    );

    if (match) {
       
    alert(`Welcome back, ${match.username}!`);
    localStorage.setItem("activeUser", JSON.stringify(match)); 
        
    } else {
        alert("Invalid credentials. Try again!");
    }
}


function profile() {
    const currentUser = JSON.parse(localStorage.getItem("activeUser"));
    if (!currentUser) {
        alert("No user is currently logged in.");
        return;
    }
    let newDivs = document.createElement('div');
    newDivs.id = "profileWindow";
    newDivs.style.display = "block";
    newDivs.style.position = "fixed";
    newDivs.style.top = "20%";
    newDivs.style.left = "25%";
    newDivs.style.width = "50%";
    newDivs.style.height= "75%";
    newDivs.style.background = "#fff";
    newDivs.style.padding = "2px";
    newDivs.style.border = "3px solid #333";
    newDivs.style.boxShadow = "0 0 15px rgba(0,0,0,0.5)";
    newDivs.style.zIndex = "3";
    newDivs.innerHTML = `
    <center>
        <h1 id="prhead">Profile</h1>
        <h2 id="detail">Details</h2>
        
        <table>
           <tr class="col">
             <td class="col1"> Username: </td>
             <td class="col2">${currentUser.username}</td>
            </tr>
            <tr class="col">
             <td class="col1"> First Name: </td>
             <td class="col2">${currentUser.firstName}</td>
            </tr>
            <tr class="col">
             <td class="col1"> Last Name: </td>
             <td class="col2"> ${currentUser.lastName}</td>
            </tr>
            <tr class="col">
             <td class="col1"> Email:</td>
             <td class="col2"> ${currentUser.email}</td>
            </tr>
            <tr class="col">
             <td class="col1"> Phone:</td>
             <td class="col2">${currentUser.phone}</td>
            </tr>
        </table>
        
        <button class="btn"onclick="logout()"> Log Out </button>
        <button class="btn" onclick=" document.getElementById('profileWindow').style.display='none'">Close</button>
        </center>
    `;

    document.getElementById('logink').appendChild(newDivs);
}
function logout() {
  localStorage.removeItem("activeUser"); 
  alert("You’ve been logged out.");
  location.reload(); 
}

function book(){
    const y=document.getElementById('buname').value;
    const z=document.getElementById('bemail').value;
    const din=document.getElementById('datein').value;
    const dout=document.getElementById('dateout').value;
    const roomCount = parseInt(document.getElementById("Rooms").value);
    let totalAdults = 0;
    let totalChildren = 0;
    for (let i = 1; i <= roomCount; i++) {
        const adultInput = document.getElementById(`adults_${i}`);
        const childInput = document.getElementById(`children_${i}`);
        totalAdults += adultInput ? parseInt(adultInput.value) || 0 : 0;
        totalChildren += childInput ? parseInt(childInput.value) || 0 : 0;
        if (adultInput) adultInput.oninput = updateSummary;
        if (childInput) childInput.oninput = updateSummary;
    }
    let demoDiv = document.createElement('div');
    demoDiv.id = "demo";
    demoDiv.style.display = "block";
    demoDiv.style.position = "fixed";
    demoDiv.style.top = "20%";
    demoDiv.style.left = "25%";
    demoDiv.style.width = "50%";
    demoDiv.style.height= "75%";
    demoDiv.style.background = "#fff";
   demoDiv.style.padding = "2px";
    demoDiv.style.border = "3px solid #333";
    demoDiv.style.boxShadow = "0 0 15px rgba(0,0,0,0.5)";
    demoDiv.style.zIndex = "3";
    demoDiv.innerHTML = `
    <center>
      <h1 id="phe">Booking Details<h1>
      <p>Please Check the Details</p>
      <table>
           <tr class="col">
             <td class="col1">Name:</td>
             <td class="col2">${y}</td>
            </tr>
            <tr class="col">
             <td class="col1"> Email:</td>
             <td class="col2">${z} </td>
            </tr>
            <tr class="col">
             <td class="col1">Check-In Date: </td>
             <td class="col2">${din} </td>
            </tr>
            <tr class="col">
             <td class="col1">Check-Out Date: </td>
             <td class="col2"> ${dout}</td>
            </tr>
            <tr class="col">
             <td class="col1">No of Rooms:</td>
             <td class="col2">${roomCount}</td>
            </tr>
            <tr class="col">
             <td class="col1">No of Adults:</td>
             <td class="col2">${totalAdults}</td>
            </tr>
            <tr class="col">
             <td class="col1">No of Childrens:</td>
             <td class="col2">${totalChildren}</td>
            </tr>
        </table>
        <button class="btns" onclick="alert('Booked Successfully!!')">Book Now</button>
        <button class="btns" onclick=" document.getElementById('demo').style.display='none'">Close</button>
        </center>
      `;

    document.getElementById('log').appendChild(demoDiv);




}

