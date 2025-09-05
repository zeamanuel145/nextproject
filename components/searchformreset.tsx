"use client";

import { X } from "lucide-react";
import Link from "next/link";


const SearchFormReset = () => {
    const reset = () => {
        const form = document.querySelector('form') as HTMLFormElement;
        if (form) {
            form.reset();
        }
    };

    return (
        <button
            type="reset"
            onClick={reset}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-600 hover:text-gray-800 transition"
            >
            <Link href="/" className="flex items-center justify-center w-full h-full">
                <X />
            </Link>
</button>

    );
}
export default SearchFormReset;