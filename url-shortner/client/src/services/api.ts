import axios from "axios";
import type { ShortenResponse, UrlRecord } from "../types/url";

const api = axios.create({
    baseURL: "http://localhost:3000/api",
    headers: {
        "Content-Type": "application/json",
    },
});

export const shortenUrl = async (
    original_url: string
): Promise<ShortenResponse> => {
    const { data } = await api.post("/shorten", {
        original_url,
    });

    return data;
};

export const getUrls = async (): Promise<UrlRecord[]> => {
    const { data } = await api.get("/urls");
    return data;
};

export default api;