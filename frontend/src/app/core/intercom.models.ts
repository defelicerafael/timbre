export interface IntercomConfiguration {
  buildingName: string;
  prompt: string;
  floors: FloorConfiguration[];
}

export interface FloorConfiguration {
  floor: number;
  apartments: ApartmentConfiguration[];
}

export interface ApartmentConfiguration {
  label: string;
  phoneNumber: string;
  residentName?: string;
}
