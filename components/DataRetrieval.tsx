import styled from "styled-components";
import type { StationData } from "../interfaces/StationData.ts";
import type { TrainData } from "../interfaces/TrainData.ts";
import { useState } from 'react'
import customMarkerImage from '../public/MBTA.svg';


const ErrorMessage = styled.p`
    color: red;
`;

export default function DataRetrieval(props: { stations: StationData[], setStations: React.Dispatch<React.SetStateAction<StationData[]>>}) {
    const [latitude, setLatitude] = useState<number>(42.3555);
    const [longitude, setLongitude] = useState<number>(-71.0565);
    const [callsUsed, setCallsUsed] = useState<number>(0);          // Number of API calls (20 per 60 Seconds is limit for MBTA)
    const [startDate, setStartDate] = useState<Date>(new Date());
    const [timeDifference, setTimeDifference] = useState<number>(0); // Time since first API call (resets evvery 60 Seconds)
    
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'decimal',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    async function fetchTrains(place_id: string): Promise<Map<string, TrainData[]>> {
        const url = `https://api-v3.mbta.com/predictions?filter[stop]=${place_id}`;
        const trainLines = new Map<string, TrainData[]>();
        console.log(process.env.MBTA_API_KEY);
        try {
            // Get all projections for station
            const response = await fetch(
                url,
                {   
                    headers: {
                        'X-API-Key': process.env.NEXT_PUBLIC_MBTA_API_KEY
                    }
                }

            );
            console.log(response.headers.entries());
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

        } catch (e) {
            // Set API call count to max for app (this will stop calls for 60 seconds)
            console.log(e)
            setCallsUsed(18);

        }
        return trainLines;
    }

    async function fetchStops(newLatitude:number, newLongitude:number): Promise<void> {
        const timeDifference = (new Date().getTime() - startDate.getTime()) / 1000;
        setTimeDifference(timeDifference)
        console.log(callsUsed)
        if (timeDifference > 60) {
            setStartDate(new Date())
            setCallsUsed(0);
        }
        if (timeDifference <= 60 && callsUsed < 1000) {
            const url = `https://api-v3.mbta.com/stops/?filter[latitude]=${newLatitude}&filter[longitude]=${newLongitude}&filter[radius]=360&sort=distance&filter[location_type]=1`;
            try {
                const response = await fetch(url);
                const { data }: { data: StationData[] } = await response.json();
                // Sort in ascending order the top 5 closest stations to current position
                data.sort((a, b) => a.attributes.distance - b.attributes.distance);
                // For top five closest stations, find projected train times
                for (let i = 0; i < 5; i++) {
                    data[i].attributes.trains = await fetchTrains(data[i].id);
                }
                setCallsUsed(callsUsed + 6);
                props.setStations(data);
                setLatitude(newLatitude);
                setLongitude(newLongitude);

            } catch(e) {
                // Set API call count to max for app (this will stop calls for 60 seconds)
                console.log(e);
                setCallsUsed(18);

            }
        }
    }
    
    return (
        <div>

        </div>
    );
}