export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4221" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-422-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitytraveldesk" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4221" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Travel Desk Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 4221 Travel Consultants and Clerks, modeling the intake-advise-govern-decide-commit/hold pipeline with hard booking invariants." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-travel-desk-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TravelerRequest": "requestId",
  "TravelOffering": "offeringId",
  "BookingProposal": "proposalId",
  "GovernorVerdict": "verdictId",
  "AuditLedgerEntry": "entryId",
  "IdentityCredential": "credentialId"
} as const;
export const ACTION_BINDINGS = {
  "submit-traveler-request": {
    "objectType": "TravelerRequest",
    "primaryKey": "requestId"
  },
  "generate-booking-proposal": {
    "objectType": "BookingProposal",
    "primaryKey": "proposalId"
  },
  "evaluate-governor-verdict": {
    "objectType": "GovernorVerdict",
    "primaryKey": "verdictId"
  },
  "commit-booking-proposal": {
    "objectType": "BookingProposal",
    "primaryKey": "proposalId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "revoke-identity-credential": {
    "objectType": "IdentityCredential",
    "primaryKey": "credentialId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
