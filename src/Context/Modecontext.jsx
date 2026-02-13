import React, { useState } from "react";

const Modecontext = React.createContext({
    mode: "light",
    toggleMode: () => {},
});

export const ModecontextProvider = (props) => {
    const [mode, setMode] = useState("light");

    const toggleMode = () => {
        setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
    };

    return (
        <Modecontext.Provider value={{ mode, toggleMode }}>
            {props.children}
        </Modecontext.Provider>
    );
};

export default Modecontext;