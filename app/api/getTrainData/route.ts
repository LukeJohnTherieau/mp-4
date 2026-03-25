
import {NextResponse} from "next/server";
import {TrainData} from "@/interfaces/TrainData";

// Update the data everytime the page refreshes.
export const dynamic = "force-dynamic";

const MBTA_API_KEY = String(process.env.MBTA_API_KEY);

export async function GET(request:Request): Promise<NextResponse>{

    // Using String-deconstruction, extract search parameters from the URL
    const {searchParams} = new URL(request.url);

    // Get the value of the 'city' parameter from the query string
    const station = searchParams.get("station");

    // If no 'city' parameter is provided, return a 400 Bad Request error response
    if(!station){
        return NextResponse.json({error: "No [station] provided"}, {status:400});
    }

        const url = `https://api-v3.mbta.com/predictions?filter[station]=${station}`;
        const trainLines = new Map<string, TrainData[]>();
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
    const { data }: { data: TrainData[] } = await response.json();
    const currentDate = new Date();
    for (const train of data) {
        let line = "";
        if (train.attributes.arrival_time) {
            train.attributes.eta = (new Date(train.attributes.arrival_time).getTime() - currentDate.getTime()) / 60000;
        }
        // Commuter Rail and Green Line have several branches
        if (train.id.includes("Green") || train.id.includes("CR")) {                 
            line = `${train.id.split("-").at(-2)} ${train.id.split("-").at(-1)}`;
        }
        // Just the name of the subway line is needed
        if (train.id.includes("Red") || train.id.includes("Blue") || train.id.includes("Orange")) {
            line = `${train.id.split("-").at(-1)}`;
        }
        // Convert direction id to a useful label
        train.attributes.direction = train.attributes.direction_id === 1 ? "Inbound" : "Outbound";

        // Only allow projected trains that have a arrival time and eta (avoid cancelled trips)
        if (train.attributes.arrival_time !== null && line && train.attributes.eta > 0) {
            if (trainLines.has(line)) {
                trainLines.get(line)?.push(train)
            } else {
                trainLines.set(line, [train])
            }
        }
    }

    // Return the parsed data in the response as JSON
    return NextResponse.json(data);
}