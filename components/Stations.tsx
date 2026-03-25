import styled from "styled-components";
import type { StationData } from "../interfaces/StationData.ts";


const StationDiv = styled.div`
  padding: 4px;
  margin: 10px;
  font-size: calc(10px + 0.5vw);
  color: black;
  outline: 2px solid black;
  border-radius: 10px;
`;


const StationTable = styled.table`
    text-align: center;
    width: 100%;
    table-layout: fixed; 
  `;

const StationTd = styled.td`
    text-align: left;
  `;


export default function Stations(props: { route: string, stations: StationData[] }) {
    return (
      <div>
        <h1>{`${props.route} Line's`} Stations</h1>
          {props.stations.map((station: StationData) => (
            <StationDiv key={station.attributes.name}>
              <StationTable>
                <tbody>
                  <tr key={station.attributes.name}>
                    <StationTd>{station.attributes.name}</StationTd>
                    <StationTd>{station.attributes.municipality}</StationTd>
                    <StationTd>{station.attributes.address}</StationTd>
                    <StationTd>{station.attributes.latitude}</StationTd>
                    <StationTd>{station.attributes.longitude}</StationTd>
                  </tr>
                </tbody>
              </StationTable>
            </StationDiv>
          ))}
      </div>
    );
}