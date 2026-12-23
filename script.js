console.log("Welcome to my portfolio!");
// AGRISHIELD PROJECT POP-UP

const openAgriShield = document.getElementById('openAgriShield');
const agriShieldModal = document.getElementById('agriShieldModal');
const closeAgriShield = document.getElementById('closeAgriShield');

if (openAgriShield && agriShieldModal && closeAgriShield) {

    // Open the pop-up
    openAgriShield.addEventListener('click', () => {
        agriShieldModal.classList.add('show');
        document.body.classList.add('modal-open');
    });

    // Close the pop-up
    const closeModal = () => {
        agriShieldModal.classList.remove('show');
        document.body.classList.remove('modal-open');
    };

    closeAgriShield.addEventListener('click', closeModal);

    // Close when clicking outside the content
    agriShieldModal.addEventListener('click', (event) => {
        if (event.target === agriShieldModal) {
            closeModal();
        }
    });

    // Close with the Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}
// NODE.JS API PROJECT POP-UP

const openNodeApi = document.getElementById('openNodeApi');
const nodeApiModal = document.getElementById('nodeApiModal');
const closeNodeApi = document.getElementById('closeNodeApi');

if (openNodeApi && nodeApiModal && closeNodeApi) {

    // Open the pop-up
    openNodeApi.addEventListener('click', () => {
        nodeApiModal.classList.add('show');
        document.body.classList.add('modal-open');
    });

    // Close the pop-up
    const closeModal = () => {
        nodeApiModal.classList.remove('show');
        document.body.classList.remove('modal-open');
    };

    closeNodeApi.addEventListener('click', closeModal);

    // Close when clicking outside
    nodeApiModal.addEventListener('click', (event) => {
        if (event.target === nodeApiModal) {
            closeModal();
        }
    });

    // Close using Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}