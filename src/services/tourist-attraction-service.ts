import { TouristAttractionRepository } from "../repositories/tourist-attraction-repository";
import { StatusCode } from "../utils/status-code";


export const ServiceListTouristAttractions = async (city: string | undefined) => {

    let responseFormat = {
        statusCode: 0,
        body: []
    }

    const queryString = city?.split("?c=")[1] || "";
    const data = await TouristAttractionRepository(queryString);

    if (data.length !== 0) {
        responseFormat.statusCode = StatusCode.OK;

    } else {
        responseFormat.statusCode = StatusCode.NoContent;
    }

    responseFormat.body = data;

    return responseFormat;


}