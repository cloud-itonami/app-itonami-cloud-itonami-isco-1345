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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1345 under ADR-2608130100 and ADR-0093.",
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

export const objEducationProgram = defineObject({
  apiName: "EducationProgram",
  displayName: "Education Program",
  pluralDisplayName: "Education Programs",
  description: "A registered community education program with accreditation window and required-credit thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programName: str(),
    requiredCredits: int(),
    accreditationStart: ts(),
    accreditationEnd: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStudentEnrollment = defineObject({
  apiName: "StudentEnrollment",
  displayName: "Student Enrollment",
  pluralDisplayName: "Student Enrollments",
  description: "An individual student's enrollment record within an education program, tracking completed credits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    studentName: str(),
    completedCredits: int(),
    enrollmentDate: ts(),
    isForeignProgram: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisoryDecision = defineObject({
  apiName: "AdvisoryDecision",
  displayName: "Advisory Decision",
  pluralDisplayName: "Advisory Decisions",
  description: "An advisory recommendation produced by the EducationManagersAdvisor for a student's credit and accreditation review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recommendation: str(),
    rationale: str(),
    proposedAsOfDate: ts(),
    decisionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceVerdict = defineObject({
  apiName: "GovernanceVerdict",
  displayName: "Governance Verdict",
  pluralDisplayName: "Governance Verdicts",
  description: "The final governance verdict issued by the EducationManagersGovernor after human-approval interrupt.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdict: str(),
    humanApprover: str(),
    approvalTimestamp: ts(),
    isCommitted: bool(),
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
  description: "An immutable audit record capturing a governance decision or state transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProgramHasEnrollment = defineLink({
  apiName: "programHasEnrollment",
  one: {
    object: objEducationProgram,
    metadata: {
      apiName: "enrollments",
      displayName: "enrollments",
      pluralDisplayName: "enrollments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudentEnrollment,
    metadata: {
      apiName: "program",
      displayName: "program",
      pluralDisplayName: "program",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnrollmentHasAdvisory = defineLink({
  apiName: "enrollmentHasAdvisory",
  one: {
    object: objStudentEnrollment,
    metadata: {
      apiName: "advisoryDecisions",
      displayName: "advisoryDecisions",
      pluralDisplayName: "advisoryDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryDecision,
    metadata: {
      apiName: "enrollment",
      displayName: "enrollment",
      pluralDisplayName: "enrollment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisoryLeadsToVerdict = defineLink({
  apiName: "advisoryLeadsToVerdict",
  one: {
    object: objAdvisoryDecision,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceVerdict,
    metadata: {
      apiName: "advisory",
      displayName: "advisory",
      pluralDisplayName: "advisory",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerdictRecordedInLedger = defineLink({
  apiName: "verdictRecordedInLedger",
  one: {
    object: objGovernanceVerdict,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "verdict",
      displayName: "verdict",
      pluralDisplayName: "verdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateCreditArithmetic = defineCreateObjectAction({
  objectType: objStudentEnrollment,
  apiName: "validate-credit-arithmetic",
  displayName: "Validate Credit Arithmetic",
  description: "Checks that the student's completed credits meet or exceed the program's required credits. Rejects if arithmetic invariant is violated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    studentName: reqStr(),
    completedCredits: reqInt(),
    enrollmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCheckAccreditationWindow = defineCreateObjectAction({
  objectType: objEducationProgram,
  apiName: "check-accreditation-window",
  displayName: "Check Accreditation Window",
  description: "Verifies that the proposed as-of date falls within the program's accreditation window. Expired accreditation is void.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    programName: reqStr(),
    requiredCredits: reqInt(),
    accreditationStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitAdvisoryDecision = defineCreateObjectAction({
  objectType: objAdvisoryDecision,
  apiName: "submit-advisory-decision",
  displayName: "Submit Advisory Decision",
  description: "Records an advisory recommendation from the EducationManagersAdvisor for a student's enrollment review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recommendation: reqStr(),
    rationale: reqStr(),
    proposedAsOfDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernanceVerdict = defineCreateObjectAction({
  objectType: objGovernanceVerdict,
  apiName: "issue-governance-verdict",
  displayName: "Issue Governance Verdict",
  description: "Produces a final commit or hold verdict from the EducationManagersGovernor, requiring human-approval interrupt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdict: reqStr(),
    humanApprover: reqStr(),
    approvalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger recording a state transition or decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
