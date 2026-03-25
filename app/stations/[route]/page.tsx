"use client";

import {useParams} from "next/navigation";
import useSWR from "swr";
import {StationData} from "@/interfaces/StationData"
import Stations from "@/components/Stations";
import { redirect } from 'next/navigation';


export default function StationRoutePage() {
    const params = useParams();

    // Fetch station data with SWR
    const {data, error} = useSWR(`/api/getStations?route=${params.route}`,
        (url) => fetch(url).then((res) => res.json())
    );

    // Handle error and loading states
    if (error) return <div>Failed to load</div>;
    if (!data) return <div>Loading...</div>;
    const stations:StationData[] = data.data;
    if (stations.length === 0) {
        redirect(`/?error=No stations found for route '${params.route}'`);
    }
    return (
      <>
       <Stations route={`${params.route}`} stations={stations}/>
      </>
    );
}