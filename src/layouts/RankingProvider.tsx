import { createContext, useContext } from "react";
import type { UserLeaderboard } from "../types";
import { getLeaderboard } from "../services/User";

interface Ranking {
    getUserRank: (username: string) => Promise<number | null>,
    readLeaderboard: () => Promise<UserLeaderboard[]>,

}

const RankingContext = createContext<Ranking | undefined>(undefined);

export const useRanking = () => {
    const context = useContext(RankingContext);
    if (!context)
        throw new Error("useRanking must be used withing RankingProvider");
    return context;
}

interface ProviderProps { 
    children: React.ReactNode
}

const RankingProvider = ({ children }: ProviderProps) => {

    // const [intervalRef, setIntervalRef] = useState<NodeJS.Timeout | undefined>(undefined);

    // // initialize ranking cache
    // useEffect(() => {
    //     // leaderboard cache automatic update in 30m
    //     let interval = setInterval(() => {

    //     }, 1800000);
    //     setIntervalRef(interval);
    // }, []);

    const getUserRank = async (username: string): Promise<number | null> => {
        const leaderboard = await readLeaderboard();
        const userIndex = leaderboard.findIndex((u) => u.username == username);
        return (userIndex != -1)? (userIndex + 1) : null;
    }

    const readLeaderboard = async (): Promise<UserLeaderboard[]> => {
        return await getLeaderboard();
    }

    return (
        <RankingContext.Provider value={{
            getUserRank: getUserRank,
            readLeaderboard: readLeaderboard
        }}>
            <div>{children}</div>
        </RankingContext.Provider>
    );
}

export default RankingProvider;