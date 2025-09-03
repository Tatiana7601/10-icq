import Avatar from "./Avatar.tsx";
import {IcqContext} from "../utils/context.ts";
import {useContext} from "react";
import StatItem from "./StatItem.tsx";



    const Stats = () => {
        const { user, stats,setStats } = useContext(IcqContext);

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                <p>Name:{user?.name??"Unknow"}</p>
            </div>
            <div className={'stats'}>
                <StatItem
                    label="Followers"
                    value={stats.followers}
                    onChange={(newVal) =>
                        setStats((prev) => ({ ...prev, followers: newVal }))
                    }
                />
                <StatItem
                    label="Following"
                    value={stats.following}
                    onChange={(newVal) =>
                        setStats((prev) => ({ ...prev, following: newVal }))
                    }
                />
            </div>
        </div>
    );
};

export default Stats;