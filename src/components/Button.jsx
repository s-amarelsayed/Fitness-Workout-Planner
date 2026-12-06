export default function Button({ children, className = 'btn', type = 'button', ...props }) {
    return <button type={type} className={className} {...props}>{children}</button>;
}
