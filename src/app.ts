import http from "http"
import { HttpMethod } from "./utils/http-methods";
import { Routes } from "./routes/routes";
import { FilterPlacesState, getListPlaces } from "./controllers/place-controllers";
import { ListTouristAttraction } from "./controllers/tourist-attraction-controller";

export const app = async (req: http.IncomingMessage, res: http.ServerResponse) => {

    const baseUrl = req.url?.split("?")[0];

    if (req.method === HttpMethod.GET && baseUrl === Routes.LIST) {
        await getListPlaces(req, res);
    }

    if (req.method === HttpMethod.GET && baseUrl === Routes.PLACE) {
        await FilterPlacesState(req, res);
    }

    if (req.method === HttpMethod.GET && baseUrl === Routes.TOURISTATTRACTION) {
        await ListTouristAttraction(req, res);
    }
}