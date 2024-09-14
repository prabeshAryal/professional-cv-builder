import React, { createContext, useContext, useRef } from "react";
import { useReactToPrint } from "react-to-print";

// Create a context for the print function
const PrintContext = createContext<{ handlePrint: () => void; resumeRef: React.RefObject<HTMLDivElement> | null; }>({
    handlePrint: () => { }, // Default empty function
    resumeRef: null, // Default null reference
});

// ... rest of the code
// Create a custom hook to access the context
export const usePrintContext = () => useContext(PrintContext);

export const PrintProvider = ({ children }: { children: React.ReactNode }) => {
    const resumeRef = useRef<HTMLDivElement>(null);

    const handlePrint = useReactToPrint({
        content: () => resumeRef.current,
        documentTitle: "My Resume",
        onAfterPrint: () => alert("Print complete!"),
    });

    return (
        <PrintContext.Provider value={{ handlePrint, resumeRef }}>
            {children}
        </PrintContext.Provider>
    );
};