
import { Location } from "../../domain/location"

export default abstract class LocationRepository {
    abstract findAll(): Promise<Location[]>;

    abstract create(location: Location): Promise<Location>;

    abstract update(location: Location): Promise<Location>;
    abstract delete(id: number): Promise<void>;

    abstract findById(id: number): Promise<Location | undefined>;
}
 