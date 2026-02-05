import { IncomingMessage, ServerResponse } from "node:http";
import { StatusCode } from "../utils/status-code";
import { ServiceListTouristAttractions } from "../services/tourist-attraction-service";


export const ListTouristAttraction = async (req: IncomingMessage, res: ServerResponse) => {

    const content = await ServiceListTouristAttractions(req.url);

    res.writeHead(content.statusCode, { "content-type": "application/json" });
    res.write(JSON.stringify(content.body));
    res.end();

}