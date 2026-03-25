"use client";

import {useParams} from "next/navigation";
import useSWR from "swr";
import styled from "styled-components";
// import Trains from "@/components/Trains";
import {StationData} from "@/interfaces/StationData"


const StationDiv = styled.div`
  padding: 4px;
  margin: 10px;
  font-size: calc(10px + 0.5vw);
  color: black;
  outline: 2px solid black;
  border-radius: 5px 5px 5px 5px;
`;

const StationSpan = styled.span`
  font-size: calc(7px + 0.5vw);
  color: black;
`;

// const formatter = new Intl.NumberFormat('en-US', {
//     style: 'decimal',
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
// });

export default function StationPage() {

    const params = useParams();

    // Fetch weather data with SWR
    const {data, error} = useSWR(`/api/getStationData?station=${params.station}`,
        (url) =>
            fetch(url)
                .then((res) => res.json())
    );

    // Handle error and loading states
    if (error) return <div>Failed to load</div>;
    if (!data) return <div>Loading...</div>;
    console.log(data);
    const stations:StationData[] = [data.data];
    return (
      <>
       {
            stations.map((station: StationData, i: number) =>
                (
                  <StationDiv key={i}>
                      <h1>{station.attributes.name}<StationSpan></StationSpan></h1>
                      {/* {Array.from(station.attributes.trains.entries()).map(([name, train]) => (
                          <Trains name={name} train={train} key = {name}/>
                      ))} */}
                  </StationDiv>
                )
            )
        }
      </>

    );
}
