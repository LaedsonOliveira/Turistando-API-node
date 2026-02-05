import path from "node:path";
import fs from "fs"
import { PlaceModel } from "../models/place-model";


const pathData = path.join(__dirname, "../repositories/places.json");

export const respositoryPlaces = async (state?: string) => {

    const rawData = fs.readFileSync(pathData, "utf-8");
    let jsonFile = JSON.parse(rawData);

    if (state) {
        jsonFile = jsonFile.filter((place: PlaceModel) => place.state === state)
    }


    return jsonFile;
}