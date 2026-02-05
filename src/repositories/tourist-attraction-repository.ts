import path from "path"
import fs from "fs"
import { PlaceModel } from "../models/place-model";
import { TouristAttractionModel } from "../models/tourist-attraction-model";


const pathData = path.join(__dirname, "../repositories/tourist-attractions.json");

export const TouristAttractionRepository = async (city?: string) => {

    const rawData = fs.readFileSync(pathData, "utf-8");
    let jsonFile = JSON.parse(rawData)

    if (city) {
        jsonFile = jsonFile.filter((touristAttraction: TouristAttractionModel) => touristAttraction.city === city)
    }

    return jsonFile;
}