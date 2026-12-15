import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-gsa under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An incorporated business entity seeking GSA federal-procurement compliance navigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    cageCode: str(),
    uniqueEntityId: str(),
    registrationStatus: str(),
    naicsCode: str(),
    incorporationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSamGovRegistration = defineObject({
  apiName: "SamGovRegistration",
  displayName: "SAM.gov Registration",
  pluralDisplayName: "SAM.gov Registrations",
  description: "A SAM.gov entity registration record tracking the lifecycle of federal registration.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    samEntityId: str(),
    registrationExpirationDate: ts(),
    lastRenewalDate: ts(),
    exemptionType: str(),
    isRenewalRequired: bool(),
    daysUntilExpiration: int(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMasOffer = defineObject({
  apiName: "MasOffer",
  displayName: "MAS Offer",
  pluralDisplayName: "MAS Offers",
  description: "A GSA Multiple Award Schedule offer submitted by an operator entity.",
  primaryKeyPropertyApiName: "offerId",
  titlePropertyApiName: "offerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    offerId: str(),
    offerTitle: str(),
    scheduleType: str(),
    submissionDate: ts(),
    offerStatus: str(),
    numberOfLineItems: int(),
    totalOfferValueUsd: dbl(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the GSA compliance workflow lifecycle.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isCompleted: bool(),
    startedAt: ts(),
    completedAt: ts(),
    phaseDescription: str(),
    registrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "An atomic factual assertion about an operator's compliance posture.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factCategory: str(),
    factValue: str(),
    isVerified: bool(),
    sourceDocument: str(),
    confidenceScore: dbl(),
    recordedAt: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGsaRegistryEntry = defineObject({
  apiName: "GsaRegistryEntry",
  displayName: "GSA Registry Entry",
  pluralDisplayName: "GSA Registry Entrys",
  description: "An entry in the GSA federal-procurement compliance registry tracking operator eligibility.",
  primaryKeyPropertyApiName: "registryEntryId",
  titlePropertyApiName: "registryEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryEntryId: str(),
    entryStatus: str(),
    eligibilityScore: dbl(),
    lastReviewedAt: ts(),
    reviewerNotes: str(),
    isEligible: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasRegistration = defineLink({
  apiName: "operatorHasRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "registrations",
      displayName: "registrations",
      pluralDisplayName: "registrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSamGovRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSubmittedOffer = defineLink({
  apiName: "operatorSubmittedOffer",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "masOffers",
      displayName: "masOffers",
      pluralDisplayName: "masOffers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMasOffer,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationCoversPhase = defineLink({
  apiName: "registrationCoversPhase",
  one: {
    object: objSamGovRegistration,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkPhaseContainsFact = defineLink({
  apiName: "phaseContainsFact",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "facts",
      displayName: "facts",
      pluralDisplayName: "facts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkOperatorHasRegistryEntry = defineLink({
  apiName: "operatorHasRegistryEntry",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGsaRegistryEntry,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSamEntity = defineCreateObjectAction({
  objectType: objSamGovRegistration,
  apiName: "register-sam-entity",
  displayName: "Register SAM.gov Entity",
  description: "Initiate or update a SAM.gov entity registration for an operator, generating UEI and CAGE code linkage.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    samEntityId: reqStr(),
    registrationExpirationDate: reqTs(),
    lastRenewalDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitMasOffer = defineCreateObjectAction({
  objectType: objMasOffer,
  apiName: "submit-mas-offer",
  displayName: "Submit MAS Offer",
  description: "Submit a GSA Multiple Award Schedule offer with line items and pricing for review.",
  status: "active",
  parameterConfiguration: {
    offerId: reqStr(),
    offerTitle: reqStr(),
    scheduleType: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Mark a compliance phase as completed and transition to the next phase in the workflow.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "record-compliance-fact",
  displayName: "Record Compliance Fact",
  description: "Record a new factual assertion about the operator's compliance posture with source attribution.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factCategory: reqStr(),
    factValue: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewRegistryEligibility = defineCreateObjectAction({
  objectType: objGsaRegistryEntry,
  apiName: "review-registry-eligibility",
  displayName: "Review Registry Eligibility",
  description: "Trigger a compliance governor review to recompute eligibility score and update registry status.",
  status: "active",
  parameterConfiguration: {
    registryEntryId: reqStr(),
    entryStatus: reqStr(),
    eligibilityScore: reqDbl(),
    lastReviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
