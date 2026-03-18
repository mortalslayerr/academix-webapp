import React from "react";
export const Table = ({headings , rows}) => {

    return (
        <div className="overflow-x-auto shadow-md sm:rounded-md">
            <table className="w-full text-base text-left rtl:text-right divide-y divide-gray-200">
                <thead>
                <tr>
                    {headings.map((heading , index) => (<th key={index} scope="col" className="px-8 py-4">
                        {heading}
                    </th>))}
                </tr>
                </thead>
                <tbody>
                {
                    rows.map((row,index)=>(
                        <tr key={index}>
                            {headings.map((heading , index) => (<td key={index} className="px-8 py-4">{row[heading.toLowerCase()]}</td>))}
                        </tr>
                    ))
                }
                </tbody>
            </table>
        </div>

    )
}