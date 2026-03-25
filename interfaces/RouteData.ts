import type {Route} from "./Route.js";

export interface RouteData{
    id: string;
    type: string;
    links: object;
    relationships: object;
    attributes: Route;
}