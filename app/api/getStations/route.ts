import {NextResponse} from "next/server";

export const dynamic = "force-dynamic";

const MBTA_API_KEY = String(process.env.MBTA_API_KEY);


export async function GET(request:Request): Promise<NextResponse>{

    // Using String-deconstruction, extract search parameters from the URL
    const {searchParams} = new URL(request.url);

    // Get the value of the 'route' parameter from the query string
    const route = searchParams.get("route");

    // If no 'route' parameter is provided, return a 400 Bad Request error response
    if(!route){
        return NextResponse.json({error: "No [route] provided"}, {status:400});
    };
    const url = `https://api-v3.mbta.com/stops/?filter[route]=${route}&filter[location_type]=1&sort=name`;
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
        return NextResponse.json({error: "Failed to fetch station data"}, {status:500});
    }

    // Parse the JSON data from the API response
    const data  = await response.json();

    // Return the parsed data in the response as JSON
    return NextResponse.json(data);
}