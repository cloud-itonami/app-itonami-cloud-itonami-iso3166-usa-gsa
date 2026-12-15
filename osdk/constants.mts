export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-gsa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gsafederalprocurementcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaGsa" as const;
export const ONTOLOGY_DISPLAY_NAME = "GSA Federal Procurement Compliance Governor" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating SAM.gov entity registration, UEI management, and GSA Multiple Award Schedule (MAS) offer submission on behalf of independent operators." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gsa-federal-procurement-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "SamGovRegistration": "registrationId",
  "MasOffer": "offerId",
  "CompliancePhase": "phaseId",
  "ComplianceFact": "factId",
  "GsaRegistryEntry": "registryEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-sam-entity": {
    "objectType": "SamGovRegistration",
    "primaryKey": "registrationId"
  },
  "submit-mas-offer": {
    "objectType": "MasOffer",
    "primaryKey": "offerId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "record-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "factId"
  },
  "review-registry-eligibility": {
    "objectType": "GsaRegistryEntry",
    "primaryKey": "registryEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
