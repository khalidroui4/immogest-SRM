export function confirmDelete(url) {
    window.dispatchEvent(new CustomEvent('app:confirm-delete', { detail: { url } }));
}

export function confirmLogout() {
    window.dispatchEvent(new CustomEvent('app:confirm-logout'));
}
