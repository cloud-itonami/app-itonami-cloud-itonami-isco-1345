import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueGovernanceVerdict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalTimestamp: {
      displayName: 'ApprovalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    humanApprover: {
      displayName: 'HumanApprover';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCommitted: {
      displayName: 'IsCommitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verdict: {
      displayName: 'Verdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Produces a final commit or hold verdict from the EducationManagersGovernor, requiring human-approval interrupt.
   */
  export interface Params {
    readonly approvalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanApprover: ActionParam.PrimitiveType<'string'>;

    readonly isCommitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdict: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a final commit or hold verdict from the EducationManagersGovernor, requiring human-approval interrupt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueGovernanceVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueGovernanceVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a final commit or hold verdict from the EducationManagersGovernor, requiring human-approval interrupt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} approvalTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} humanApprover
 * @param {ActionParam.PrimitiveType<"boolean">} [isCommitted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdict
 */
export interface issueGovernanceVerdict extends ActionDefinition<issueGovernanceVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueGovernanceVerdict';
    description: 'Produces a final commit or hold verdict from the EducationManagersGovernor, requiring human-approval interrupt.';
    displayName: 'Issue Governance Verdict';
    modifiedEntities: {
      GovernanceVerdict: {
        created: true;
        modified: false;
      };
    };
    parameters: issueGovernanceVerdict.ParamsDefinition;
    rid: 'ri.action.issue-governance-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-governance-verdict';

    signatures: issueGovernanceVerdict.Signatures;
  };
  apiName: 'issueGovernanceVerdict';
  type: 'action';
  unsanitizedApiName: 'issue-governance-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueGovernanceVerdict: issueGovernanceVerdict = {
  apiName: 'issueGovernanceVerdict',
  type: 'action',
  unsanitizedApiName: 'issue-governance-verdict',
  osdkMetadata: $osdkMetadata,
};
