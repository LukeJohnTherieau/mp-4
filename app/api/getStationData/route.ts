
import {NextResponse} from "next/server";
// import {StationData} from "@/interfaces/StationData";
// import {TrainData} from "@/interfaces/TrainData";
// import {useParams} from "next/navigation";
// import useSWR from "swr";

// Update the data everytime the page refreshes.
export const dynamic = "force-dynamic";

const MBTA_API_KEY = String(process.env.MBTA_API_KEY);


export async function GET(request:Request): Promise<NextResponse>{

    // Using String-deconstruction, extract search parameters from the URL
    const {searchParams} = new URL(request.url);

    // Get the value of the 'station' parameter from the query string
    const station = searchParams.get("station");
    console.log(station);

    // If no 'station' parameter is provided, return a 400 Bad Request error response
    if(!station){
        return NextResponse.json({error: "No [station] provided"}, {status:400});
    };
    const url = `https://api-v3.mbta.com/stops/${station}`;
    const response = await fetch(
        url,
        {   
            headers: {
                'X-API-Key': MBTA_API_KEY
            }
        }
    );


    // If the API request fails (status code other than 200), return a 500 Internal Server Error response
    if(response.status !== 200){
        return NextResponse.json({error: "Failed to fetch data"}, {status:500});
    }

    // Parse the JSON data from the API response
    const data  = await response.json();
    //For top five closest stations, find projected train times
    // const trains: TrainData;
    // for (let i = 0; i < 5; i++) {
    //     const {trains[], error} = useSWR(
    //         `/api/getWeatherData?station=${station}`,
    //         (url) =>
    //             fetch(url)
    //                 .then((res) => res.json())
    //     );
    // }

    // Return the parsed data in the response as JSON
    return NextResponse.json(data);
}