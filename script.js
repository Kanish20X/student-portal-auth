const registrationForm = document.getElementById('registrationForm');
const authSection = document.getElementById('auth-section');
const dashSection = document.getElementById('dashboard-section');

const peers = [
    { name: "SAMANTHA", major: "Digital Arts", color: "#f87171" },
    { name: "SHIVA", major: "Computer Science", color: "#60a5fa" },
    { name: "SAI CHARAN", major: "Business", color: "#34d399" }
];

const peerList = document.getElementById('peer-list');
peers.forEach(peer => {
    const li = document.createElement('li');
    li.className = 'peer-item';
    li.innerHTML = `
        <div class="avatar" style="background: ${peer.color}"></div>
        <div>
            <div style="font-weight:600; font-size:0.9rem">${peer.name}</div>
            <div style="color:#64748b; font-size:0.75rem">${peer.major}</div>
        </div>
    `;
    peerList.appendChild(li);
});

registrationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('userName').value;
    const major = document.getElementById('userMajor').value;

    document.getElementById('display-name').innerText = fullName.split(' ')[0];
    document.getElementById('display-major').innerText = major;

    authSection.classList.add('hidden');
    dashSection.classList.remove('hidden');
});

document.querySelector('.logout-btn').addEventListener('click', () => {
    window.location.reload();
});