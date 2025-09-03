import { useStatControl } from "../utils/useStatControl";

interface StatItemProps {
    label: string;
    value: number;
    onChange: (newValue: number) => void;
}

const StatItem = ({ label, value, onChange }: StatItemProps) => {
    const { handleClick, handleContextMenu } = useStatControl(value, onChange);

    return (
        <div
            onClick={handleClick}
            onContextMenu={handleContextMenu}
            style={{ cursor: "pointer", userSelect: "none", marginBottom: "4px" }}
        >
            {label}: {value}
        </div>
    );
};

export default StatItem;