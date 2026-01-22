import { useContext } from "react";
import { StockTicketsContext } from "../contexts/StockTicketsContext";

export default function useStock() {
    return useContext (StockTicketsContext)
}