import { Controller, Get, Post, Body, Patch, Delete, Param } from "@nestjs/common";
import { LocationService } from "../../application/location.service";
import { Location } from "../../domain/location";

@Controller('location')
export class LocationController {


    constructor(private readonly locationService: LocationService) { }

    @Get()
    getLocations() {
        return this.locationService.getLocations();
    }

    @Post()
    registerLocation(@Body() location: Location) {
        return this.locationService.addLocation(location);
    }

    @Patch()
    updateLocation(@Body() location: Location) {
        return this.locationService.updateLocation(location);
    }

    @Delete()
    removeLocation(@Body('id') id: number) {
        return this.locationService.deleteLocation(id);
    }

    @Get(':id')
    getLocationById(@Param('id') id: number) {
        return this.locationService.getLocationById(id);
    }

}


