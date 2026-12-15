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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4221 under ADR-2608130100 and ADR-0093.",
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

export const objTravelerRequest = defineObject({
  apiName: "TravelerRequest",
  displayName: "Traveler Request",
  pluralDisplayName: "Traveler Requests",
  description: "An inbound travel inquiry submitted by a traveler to the community desk, capturing origin, destination, dates, and budget constraints.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    travelerName: str(),
    originLocation: str(),
    destinationLocation: str(),
    departureDate: ts(),
    returnDate: ts(),
    budgetCeiling: dbl(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTravelOffering = defineObject({
  apiName: "TravelOffering",
  displayName: "Travel Offering",
  pluralDisplayName: "Travel Offerings",
  description: "A catalog-named travel operation (op) that the governor can reach; an op is reachable only by being named in the catalog.",
  primaryKeyPropertyApiName: "offeringId",
  titlePropertyApiName: "offeringId",
  implementsInterfaces: interfaceMapping,
  properties: {
    offeringId: str(),
    opName: str(),
    description: str(),
    basePrice: dbl(),
    capacity: int(),
    isActive: bool(),
    requestId: str(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBookingProposal = defineObject({
  apiName: "BookingProposal",
  displayName: "Booking Proposal",
  pluralDisplayName: "Booking Proposals",
  description: "A proposed booking linking a traveler request to a travel offering, subject to governor approval and hard arithmetic invariants.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    totalCost: dbl(),
    discountApplied: dbl(),
    status: str(),
    governorDecision: str(),
    verdictId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorVerdict = defineObject({
  apiName: "GovernorVerdict",
  displayName: "Governor Verdict",
  pluralDisplayName: "Governor Verdicts",
  description: "The decision record produced by the travel-consulting-governor for a booking proposal, enforcing offered-op and arithmetic invariants.",
  primaryKeyPropertyApiName: "verdictId",
  titlePropertyApiName: "verdictId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verdictId: str(),
    decision: str(),
    invariantsChecked: int(),
    invariantsPassed: bool(),
    rationale: str(),
    evaluatedAt: ts(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing state transitions in the intake-advise-govern-decide-commit/hold pipeline.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    pipelineStage: str(),
    actorId: str(),
    payloadHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityCredential = defineObject({
  apiName: "IdentityCredential",
  displayName: "Identity Credential",
  pluralDisplayName: "Identity Credentials",
  description: "An identity record used for authentication and authorization within the travel desk pipeline, managed via app/scripts/identity.mjs.",
  primaryKeyPropertyApiName: "credentialId",
  titlePropertyApiName: "credentialId",
  implementsInterfaces: interfaceMapping,
  properties: {
    credentialId: str(),
    subjectName: str(),
    role: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRequestToOffering = defineLink({
  apiName: "requestToOffering",
  one: {
    object: objTravelerRequest,
    metadata: {
      apiName: "offeredToRequests",
      displayName: "offeredToRequests",
      pluralDisplayName: "offeredToRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTravelOffering,
    metadata: {
      apiName: "requestsForOffering",
      displayName: "requestsForOffering",
      pluralDisplayName: "requestsForOffering",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkProposalToRequest = defineLink({
  apiName: "proposalToRequest",
  one: {
    object: objBookingProposal,
    metadata: {
      apiName: "requestsCoveredByProposals",
      displayName: "requestsCoveredByProposals",
      pluralDisplayName: "requestsCoveredByProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTravelerRequest,
    metadata: {
      apiName: "proposalForRequest",
      displayName: "proposalForRequest",
      pluralDisplayName: "proposalForRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkProposalToOffering = defineLink({
  apiName: "proposalToOffering",
  one: {
    object: objBookingProposal,
    metadata: {
      apiName: "offeringsInProposals",
      displayName: "offeringsInProposals",
      pluralDisplayName: "offeringsInProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTravelOffering,
    metadata: {
      apiName: "proposalsForOffering",
      displayName: "proposalsForOffering",
      pluralDisplayName: "proposalsForOffering",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkVerdictToProposal = defineLink({
  apiName: "verdictToProposal",
  one: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "proposalsGoverned",
      displayName: "proposalsGoverned",
      pluralDisplayName: "proposalsGoverned",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBookingProposal,
    metadata: {
      apiName: "verdictForProposal",
      displayName: "verdictForProposal",
      pluralDisplayName: "verdictForProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verdictId",
});

export const linkLedgerToVerdict = defineLink({
  apiName: "ledgerToVerdict",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "verdictsAudited",
      displayName: "verdictsAudited",
      pluralDisplayName: "verdictsAudited",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "ledgerEntryForVerdict",
      displayName: "ledgerEntryForVerdict",
      pluralDisplayName: "ledgerEntryForVerdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionSubmitTravelerRequest = defineCreateObjectAction({
  objectType: objTravelerRequest,
  apiName: "submit-traveler-request",
  displayName: "Submit Traveler Request",
  description: "Creates a new traveler request from an inbound inquiry, initiating the intake pipeline stage.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    travelerName: reqStr(),
    originLocation: reqStr(),
    destinationLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateBookingProposal = defineCreateObjectAction({
  objectType: objBookingProposal,
  apiName: "generate-booking-proposal",
  displayName: "Generate Booking Proposal",
  description: "Produces a booking proposal by matching a traveler request against catalog-named offerings, computing total cost and applying discounts.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    totalCost: reqDbl(),
    discountApplied: reqDbl(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorVerdict = defineCreateObjectAction({
  objectType: objGovernorVerdict,
  apiName: "evaluate-governor-verdict",
  displayName: "Evaluate Governor Verdict",
  description: "Runs the governor's hard invariant checks (offered-op, arithmetic) on a booking proposal and issues a commit/hold/refuse verdict.",
  status: "active",
  parameterConfiguration: {
    verdictId: reqStr(),
    decision: reqStr(),
    invariantsChecked: reqInt(),
    invariantsPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitBookingProposal = defineCreateObjectAction({
  objectType: objBookingProposal,
  apiName: "commit-booking-proposal",
  displayName: "Commit Booking Proposal",
  description: "Transitions a governor-approved booking proposal to committed status, finalizing the reservation.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    totalCost: reqDbl(),
    discountApplied: reqDbl(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit record to the ledger for any pipeline stage transition.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    pipelineStage: reqStr(),
    actorId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeIdentityCredential = defineCreateObjectAction({
  objectType: objIdentityCredential,
  apiName: "revoke-identity-credential",
  displayName: "Revoke Identity Credential",
  description: "Revokes an active identity credential, preventing further authenticated actions by that subject.",
  status: "active",
  parameterConfiguration: {
    credentialId: reqStr(),
    subjectName: reqStr(),
    role: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
