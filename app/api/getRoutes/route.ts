import {NextResponse} from "next/server";

// Update the data everytime the page refreshes.
export const dynamic = "force-dynamic";

const MBTA_API_KEY = String(process.env.MBTA_API_KEY);


export async function GET(request:Request): Promise<NextResponse>{
    const url = `https://api-v3.mbta.com/routes`;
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
        return NextResponse.json({error: "Failed to fetch route data"}, {status:500});
    }

    // Parse the JSON data from the API response
    const data  = await response.json();

    // Return the parsed data in the response as JSON
    return NextResponse.json(data);
}