import { useState } from "react";

export const useInput = (initValue) => {
    const [value, setValue] = useState(initValue);

    const onChange = (e) => {
        setValue(e.target.value);
    };
    const reset = () => setValue(initValue);

    return { value, onChange, setValue, reset };
};

export const useInputNumber = (initValue = 0) => {
    const [value, setValue] = useState(initValue);

    const onChange = (e) => {
        setValue(e.target.value);
    };
    const reset = () => setValue(initValue);

    return { value, onChange, setValue, reset };
};
