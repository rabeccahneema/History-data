'use client';

import { useState } from "react";
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import useFetchHistory from "@/app/hooks/useFetchHistory"; 

export default function History() {
 
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [view, setView] = useState('Graph');
    const [coop, setCoop] = useState('Coop A');

    return (
        <div className="min-h-screen flex">
            <aside className="w-64 bg-[#064E3B] text-white flex flex-col">
                <div className="px-8 py-6 flex items-center">
                    <span className="font-bold text-xl">K</span>
                    <span className="ml-2 font-bold text-xl">KukuKonnect</span>
                </div>
                <nav className="mt-8 flex flex-col space-y-2">
                    <a className="px-8 py-2 hover:bg-[#036c42] rounded flex items-center" href="#">Dashboard</a>
                    <a className="px-8 py-2 bg-[#156f4b] rounded flex items-center" href="#">History</a>
                    <a className="px-8 py-2 hover:bg-[#036c42] rounded flex items-center" href="#">Account</a>
                </nav>
                <div className="mt-auto mb-6 px-8">
                    <button className="text-white hover:underline w-full text-left">Log out</button>
                </div>
            </aside>
            <main className="flex-1 bg-white p-8">
                <h1 className="text-5xl font-semibold text-[#084236] text-center mb-2">Temperature and Humidity History</h1>

                <div className="flex items-center mb-4 space-x-4">
                    <div className="flex space-x-2 bg-[#E5E7EB] rounded">
                        <button
                            onClick={() => setView('Graph')}
                            className={`px-4 py-1 rounded font-semibold transition ${view === 'Graph' ? 'bg-[#EDDDB0] text-[#234534]' : 'bg-transparent text-[#4B5563]'}`}
                        >
                            Graph
                        </button>
                        <button
                            onClick={() => setView('List')}
                            className={`px-4 py-1 rounded font-semibold transition ${view === 'List' ? 'bg-[#EDDDB0] text-[#234534]' : 'bg-transparent text-[#4B5563]'}`}
                        >
                            List
                        </button>
                    </div>

                    <select className="px-3 py-1 bg-white rounded shadow border" value={coop} onChange={e => setCoop(e.target.value)}>
                        <option>Coop A</option>
                        <option>Coop B</option>
                    </select>
                </div>
                <div className="flex items-center mb-4 space-x-4 ">
                    <ReactDatePicker
                        showIcon
                        toggleCalendarOnIconClick
                        selected={selectedDate}
                        isClearable
                        placeholderText='Cleared!'
                    />
                </div>
            </main>
        </div>
    );
}
