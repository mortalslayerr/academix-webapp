import React from "react";
import { Link } from "react-router-dom";

export const Breadcrumb = ({paths})=>{
    return(
        <nav class="flex items-center">
        <ol class="inline-flex items-center gap-1 md:gap-2">
            <li class="inline-flex items-center">
            <Link to={"/dashboard"} class="inline-flex items-center text-base font-medium text-gray-700 hover:text-primary">
                <svg class="w-3 h-3 me-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z"/>
                </svg>
                Home
            </Link>
            </li>
             {paths.map((path)=>{
                return(
                <li>
                <div class="flex items-center">
                <svg class="rtl:rotate-180 w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/>
                </svg>
                <Link to={`/${path.toLowerCase()}`} class="ms-1 text-base font-medium text-gray-700 hover:text-primary md:ms-2">{path}</Link>
                </div>
                </li>)
                })}
        </ol>
        </nav>
    )
}