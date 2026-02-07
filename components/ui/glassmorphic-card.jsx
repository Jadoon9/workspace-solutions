'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function GlassmorphicCard({
    children,
    className = '',
    intensity = 'medium',
    hover3D = false,
    ...props
}) {
    const intensityClasses = {
        light: 'glass',
        medium: 'glass-strong',
        dark: 'glass-dark'
    };

    return (
        <motion.div
            className={cn(
                'rounded-2xl shadow-xl',
                intensityClasses[intensity],
                hover3D && 'perspective',
                className
            )}
            whileHover={hover3D ? {
                scale: 1.02,
                rotateX: 2,
                rotateY: 2,
                transition: { duration: 0.3 }
            } : {
                scale: 1.02,
                transition: { duration: 0.3 }
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
}
