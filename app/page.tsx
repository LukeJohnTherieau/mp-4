"use client";


import styled from "styled-components";
import Routes from "@/components/Routes";
import { Suspense } from 'react';
import ErrorMessages from "@/components/ErrorMessages";


const StyledDiv = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`;


export default function Home() {
    return (
        <StyledDiv>
            <h1>Find All MBTA Stations</h1>
            <Suspense fallback={<p>Loading potential errors...</p>}>
                <ErrorMessages/>
            </Suspense>
            <Routes />
        </StyledDiv>
    );
}