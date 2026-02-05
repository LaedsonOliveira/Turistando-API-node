import { respositoryPlaces } from "../repositories/places-respository";
import { StatusCode } from "../utils/status-code";


export const serviceListPlaces = async () => {

    const data = await respositoryPlaces();

    let responseFormat = {
        statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NoContent,
        body: data
    }

    return responseFormat
}