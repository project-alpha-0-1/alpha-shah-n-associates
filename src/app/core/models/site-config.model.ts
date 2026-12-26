export interface Advocate {
  readonly name: string;
  readonly designation: string;
}

export interface SiteConfig {
  readonly firmName: string;
  readonly descriptor: string;
  readonly city: string;
  readonly advocates: readonly Advocate[];
  readonly qualifications: string;
  readonly experience: string;
  readonly registrationNumber: string;
  readonly membership: string;
  readonly courts: readonly string[];
  /** The first number is the main one, used for call buttons. */
  readonly phones: readonly [string, ...string[]];
  /** Country code followed by the number, digits only. */
  readonly whatsappNumber: string;
  readonly email: string;
  readonly addressLines: readonly string[];
  readonly mapsUrl: string;
  readonly officeHours: string;
}
