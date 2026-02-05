import { IncomingMessage, ServerResponse } from "node:http";
import { StatusCode } from "../utils/status-code";
import { serviceListPlaces } from "../services/place-service";
import { PlaceModel } from "../models/place-model";
import { ServiceFilterPlacesState } from "../services/filter-places-state-service";


export const getListPlaces = async (req: IncomingMessage, res: ServerResponse) => {

    const content = await serviceListPlaces();

    res.writeHead(content.statusCode, { "content-type": "application/json" });
    res.write(JSON.stringify(content.body));
    res.end();
}


export const FilterPlacesState = async (req: IncomingMessage, res: ServerResponse) => {

    const content = await ServiceFilterPlacesState(req.url);

    res.writeHead(content.statusCode, { "content-type": "application/json" });
    res.write(JSON.stringify(content.body));
    res.end();
}
