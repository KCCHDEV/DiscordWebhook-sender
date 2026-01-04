// UI Utilities
const UI = {
    showToast(msg, type = 'success') {
        const Toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer);
                toast.addEventListener('mouseleave', Swal.resumeTimer);
            }
        });

        Toast.fire({
            icon: type,
            title: msg,
            background: '#2b2d31',
            color: '#f2f3f5'
        });
    }
};

// Global toggle function for embed cards
window.toggleEmbedBody = function(header) {
    header.parentElement.classList.toggle('collapsed');
};
