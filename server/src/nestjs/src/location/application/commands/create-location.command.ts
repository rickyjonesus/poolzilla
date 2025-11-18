

import { Location } from "../../domain/location";
export class CreateLocationCommand {
  constructor(public readonly locationToCreate: Location) {}
}
