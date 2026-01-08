const API_KEY= import.meta.env.VITE_ALPHA_VANTAGE_KEY;
const BASE_URL="https://www.alphavantage.co/query?";

async function fetchJSON(queryParams)
{
    const url=`${BASE_URL}${new URLSearchParams({
        ...queryParams,
        apikey:API_KEY,

    })}`
    const response=await fetch(url);

    if(!response.ok)
        throw new Error("Alphavantage request fail")

    return response.json();
}

export async function getDailyPerformance(ticker) {
    
    const json=await fetchJSON({
        function:"TIME_SERIES_DAILY",
        symbol:ticker,
    });

    const timeSeries=json["Time Series (Daily)"];
    if(!timeSeries)
        return null;
    const[latestDate,prevDate]=Object.keys(timeSeries)
    if(!latestDate || !prevDate) return null;
    const latestClose=parseFloat(timeSeries[latestDate]["4.close"])
    const PrevClose=parseFloat(timeSeries[prevDate]["4.close"])

    const performance=((latestClose/PrevClose-1)*100).toFixed(2)
    return performance;
}