import {useEffect, useState} from "react";

const useFetch = <T>(fetchFunction: () => Promise<T>, autoFetch = true) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = async () => {
        setLoading(true);
        try {
            setError(null);
            const response = await fetchFunction();
            setData(response);
        } catch (error) {
            console.log("Error:" + error)
            setError(error instanceof Error ? error : new Error('An unknown error occurred'));
        } finally {
            setLoading(false);
        }
    }

    const reset = () => {
        setData(null);
        setError(null);
        setLoading(false);
    }

    useEffect(() => {
        if (autoFetch) {
            fetchData().then(r => r);
        }
    }, []);

    return {data, loading, error, fetchData, reset};
}


export default useFetch;
