import { cn } from "@/lib/utils";

export function Button({ className, variant = "default", size = "default", ...props }) {
    const variants = {
        default: "bg-brand-teal text-white hover:bg-brand-green relative overflow-hidden group",
        primary: "bg-gradient-to-r from-brand-orange to-brand-yellow text-white hover:shadow-2xl hover:shadow-brand-orange/50 relative overflow-hidden group",
        outline: "border-2 border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-white hover:shadow-lg hover:shadow-brand-teal/30 relative overflow-hidden group",
        ghost: "hover:bg-neutral-100 text-brand-teal relative overflow-hidden group",
    };

    const sizes = {
        default: "h-12 px-6 py-3",
        sm: "h-9 px-4 text-sm",
        lg: "h-14 px-8 text-lg",
    };

    return (
        <button
            className={cn(
                "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 cursor-pointer hover:scale-105 active:scale-95",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {/* Shine effect overlay */}
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shimmer pointer-events-none" />
            {props.children}
        </button>
    );
}
