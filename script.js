const showForm = document.getElementById('showForm');
const displayMessage = document.getElementById('displayMessage');
const displayRecords = document.getElementById('databaseRecords');
    async function displayMensage(message) {
    displayMessage.textContent = message;
    setTimeout(() => {
        displayMessage.textContent = '';
    }, 3000); 
}
    async function fetchData(queryType) {
        try {
            const response = await fetch(`api.php?action=${queryType}`,{
                method: 'GET',
            });
            if (!response.ok) {
                throw new Error('Network response was not ok' + response.statusText);
            }
            const result = await response.json();
            if (result.status === 'success') {
                displayData(result.data);
            } else {
                await displayMensage('Error fetching data: ' + result.message);
            }
        } catch (error) {
            await displayMensage('An error occurred while fetching data.');
            console.error('Error:', error);
        }
    }

    async function targetFormHandler(event, targetForm, formAction) {
         event.preventDefault();
    if (event.target && event.target.id === `${targetForm}`) {
        const nameForm = event.target;
        const data = new FormData(nameForm);
        try {
            const response = await fetch(`api.php?action=${formAction}`, {
                method: 'POST',
                body: data
            });
            if (!response.ok) {
                throw new Error('Network response was not ok' + response.statusText);
            }
            const result = await response.json();
            await displayMensage(result.message);
            if (result.message.includes('successfully')) {
                nameForm.reset();
            }
        } catch (error) {
            await displayMensage('An error occurred while submitting the form.');
            console.error('Error:', error);
        }
    }}
    function displayData(usersList) {
    if (!displayRecords) return;
    displayRecords.innerHTML = "";

    if (usersList.length === 0) {
        displayRecords.innerHTML = "<p>No records found.</p>";
        return;
    }
    const ul = document.createElement('ul');
    usersList.forEach(user => {
        const li = document.createElement('li');
        li.textContent = `ID: ${user.ID} - Name: ${user.test}`;
        ul.appendChild(li);
    });

    displayRecords.appendChild(ul);
}
 function loadFromFile(FormName) {
    if (showForm.innerHTML !== "") {
        showForm.innerHTML = "";
        return; 
    }
    fetch(FormName)
        .then(response => {
            if (!response.ok) throw new Error('Could not load form');
            return response.text();
        })
        .then(data => {
            showForm.innerHTML = data;
        })
        .catch(error => console.error('Error fetching file:', error));
}
document.addEventListener('submit', async (event) => { 
    await targetFormHandler(event, 'nameForm', 'submit');
    await fetchData('getUsers');
});
window.onload = async () => {
    await fetchData('getUsers');
};
setInterval(async () => {
    await fetchData('getUsers');
}, 5000);
