import { useSearchParams } from "react-router-dom";

export default function useUrlException() {
    const [searchParams] = useSearchParams();

    return searchParams.get('e');
}