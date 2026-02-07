import { cn } from "@/lib/utils";

export function Button({ className, variant = "default", size = "default", ...props }) {
    const variants = {
        default: "bg-brand-teal text-white hover:bg-brand-green",
        primary: "bg-brand-orange text-white hover:bg-brand-yellow hover:text-brand-teal",
        outline: "border-2 border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-white",
        ghost: "hover:bg-neutral-100 text-brand-teal",
    };

    const sizes = {
        default: "h-12 px-6 py-3",
        sm: "h-9 px-4 text-sm",
        lg: "h-14 px-8 text-lg",
    };

    return (
        <button
            className={cn(
                "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        />
    );
}
