import type { SVGProps } from "react";

export function StyleScouterLogo(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            width="1em"
            height="1em"
            {...props}
        >
            <g fill="hsl(var(--primary))">
                <path
                    d="M149.33,189.33h17.34V224h-17.34ZM89.33,32h-17.34V66.67h17.34ZM128,32V224"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="12"
                />
                <path
                    d="M208,98.67V64a8,8,0,0,0-8-8H160"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="12"
                />
                <path
                    d="M96,56H48a8,8,0,0,0-8,8V98.67"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="12"
                />
                <path
                    d="M208,157.33v34.67a8,8,0,0,1-8,8H160"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="12"
                />
                <path
                    d="M96,200H48a8,8,0,0,1-8-8V157.33"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="12"
                />
            </g>
        </svg>
    );
}

export function UploadIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" x2="12" y1="3" y2="15" />
        </svg>
    )
}
