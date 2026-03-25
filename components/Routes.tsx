import useSWR from "swr";
import { RouteData } from "@/interfaces/RouteData";
import { useState } from "react";
import Link from "next/link";
import styled from "styled-components";


const StyledLink = styled(Link)`
    text-decoration: none;
    color: black;
`;


export default function Routes() {
    const [route, setRoute] = useState("");
    const {data, error} = useSWR("/api/getRoutes",
        (url) => fetch(url).then((res) => res.json())
    );

    // Handle error and loading states
    if (error) return <div>Failed to load</div>;
    if (!data) return <div>Loading...</div>;
    const routeData:RouteData[] = data.data;
    const routes = routeData.map((route: RouteData) => {return route.id});
    return (
      <div>
            <label htmlFor="route">Enter a route to get all the stations: </label>
            <input list="routes" id="route" name="route" onChange={(e) => setRoute(e.target.value)} />
            <datalist id="routes">
            {routes.map((route: string) => (
                <option value={route} key={route}></option>
            ))}
            </datalist>
            <button><StyledLink href={`stations/${route}`}>Search</StyledLink></button>
      </div>
    );
}