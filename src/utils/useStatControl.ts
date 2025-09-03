import type {MouseEvent} from "react";
import { useCallback } from "react";

export const useStatControl = (
    value: number,
    onChange: (newValue: number) => void
) => {

    const handleClick = useCallback(() => {
        onChange(value + 1);
    }, [value, onChange]);


    const handleContextMenu = useCallback((e: MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        onChange(value - 1);
    }, [value, onChange]);

    return { handleClick, handleContextMenu };
};