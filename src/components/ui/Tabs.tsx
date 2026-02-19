import React from 'react';
import { clsx } from 'clsx';

interface TabItem {
    id: string;
    label: string;
}

interface TabsProps {
    items: TabItem[];
    activeId: string;
    onChange: (id: string) => void;
}

export default function Tabs({ items, activeId, onChange }: TabsProps) {
    return (
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6 relative">
            {items.map((item) => (
                <button
                    key={item.id}
                    className={clsx(
                        "flex-1 py-2.5 text-center text-[15px] font-semibold rounded-[10px] transition-all duration-200 z-10",
                        activeId === item.id
                            ? "bg-white text-gray-900 shadow-sm"
                            : "text-gray-500 hover:text-gray-700"
                    )}
                    onClick={() => onChange(item.id)}
                    type="button"
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
}
