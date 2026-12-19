// Several components in one file: each import name gets its own <svg>.
export const Square = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
);

export const Triangle = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M12 3 22 20H2L12 3Z" />
    </svg>
);

// Not an icon: the only <svg> is a spinner inside a button, so it gets no preview.
export const Button = () => (
    <button>
        Save
        <svg width="12" height="12" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /></svg>
    </button>
);
