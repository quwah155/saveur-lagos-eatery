import { Link } from 'react-router-dom';

export default function Button({
    children,
    to,
    href,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
    type = 'button',
    ...props
}) {
    const base =
        'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 tracking-wide focus:outline-none focus:ring-2 focus:ring-brand-red/50';

    const sizes = {
        sm: 'px-5 py-2 text-sm',
        md: 'px-7 py-3 text-sm',
        lg: 'px-9 py-4 text-base',
    };

    const variants = {
        primary:
            'bg-brand-red text-brand-cream border border-brand-red hover:bg-brand-red-light hover:shadow-lg hover:shadow-brand-red/30 active:scale-95',
        outline:
            'bg-transparent text-brand-cream border border-brand-cream/50 hover:border-brand-cream hover:bg-white/10 active:scale-95',
        gold:
            'bg-brand-gold text-brand-black border border-brand-gold hover:brightness-110 hover:shadow-lg hover:shadow-brand-gold/30 active:scale-95',
    };

    const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

    if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
    if (href) return <a href={href} className={cls} target="_blank" rel="noreferrer" {...props}>{children}</a>;
    return (
        <button type={type} className={cls} onClick={onClick} {...props}>
            {children}
        </button>
    );
}
