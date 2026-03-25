"use client";


import styled from "styled-components";
import Routes from "@/components/Routes";
import { useSearchParams } from "next/dist/client/components/navigation";


const StyledDiv = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const ErrorMessage = styled.p`
    color: red;
    font-size: calc(10px + 0.5vw);
    margin: 20px;
`;


export default function Home() {

    const params = useSearchParams();

    return (
        <StyledDiv>
            <h1>Find All MBTA Stations</h1>
            {params.get("error") && <ErrorMessage>{params.get("error")}</ErrorMessage>}
            <Routes />
        </StyledDiv>
    );
}