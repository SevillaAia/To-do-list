export default function generateShortId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}