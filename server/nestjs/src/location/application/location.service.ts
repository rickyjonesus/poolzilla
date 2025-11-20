import { Injectable } from "@nestjs/common";
import LocationRepository from "./ports/location.repository";
import { Location } from "../domain/location";
@Injectable()
export class LocationService {

    constructor(private readonly locationRepository: LocationRepository) { }

    async getLocations(): Promise<Location[]> {
        return this.locationRepository.findAll();
    }

    verifyLocation(_location: Location): void {

    }
    async addLocation(location: Location): Promise<Location> {
        this.verifyLocation(location);

        return this.locationRepository.create(location);
    }

    public async updateLocation(location: Location): Promise<Location> {
        this.verifyLocation(location);
        return this.locationRepository.update(location);
    }

    async deleteLocation(id: number): Promise<void> {
        await this.locationRepository.delete(id);
    }

    async getLocationById(id: number) {
        return this.locationRepository.findById(id);
    }


}