import { respositoryPlaces } from "../repositories/places-respository";
import { StatusCode } from "../utils/status-code";



export const ServiceFilterPlacesState = async (state: string | undefined) => {

    let responseFormat = {
        statusCode: 0,
        body: []
    }

    const queryString = state?.split("?p=")[1] || "";
    const data = await respositoryPlaces(queryString);

    if (data.length !== 0) {
        responseFormat.statusCode = StatusCode.OK
    } else {
        responseFormat.statusCode = StatusCode.NoContent
    }

    responseFormat.body = data;

    return responseFormat;
}