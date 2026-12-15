export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1345" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-134-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityeducationmanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1345" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Education Managers Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 1345 (Community Education Managers) ontology covering program accreditation, credit-hour governance, and advisory decision workflows for local education management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-education-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EducationProgram": "entityId",
  "StudentEnrollment": "entityId",
  "AdvisoryDecision": "entityId",
  "GovernanceVerdict": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-credit-arithmetic": {
    "objectType": "StudentEnrollment",
    "primaryKey": "entityId"
  },
  "check-accreditation-window": {
    "objectType": "EducationProgram",
    "primaryKey": "entityId"
  },
  "submit-advisory-decision": {
    "objectType": "AdvisoryDecision",
    "primaryKey": "entityId"
  },
  "issue-governance-verdict": {
    "objectType": "GovernanceVerdict",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
