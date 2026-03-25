"use client";

import styled from "styled-components";
import {useState} from "react";
import Link from "next/link";

const StyledDiv=styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`;

export default function Home() {

    const [station, setStation] = useState("");

    return (
        <StyledDiv>
            <h1>Pick a Station</h1>
            <p>Enter a station name below to get the current station information</p>
            <input type="text" value={station} placeholder="Station name" onChange={(e) => setStation(e.target.value)}/>
            <Link href={`/${station}`}>Get Weather</Link>
        </StyledDiv>
    );
}
