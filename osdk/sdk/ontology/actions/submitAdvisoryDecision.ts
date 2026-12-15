import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitAdvisoryDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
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
    proposedAsOfDate: {
      displayName: 'ProposedAsOfDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendation: {
      displayName: 'Recommendation';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Records an advisory recommendation from the EducationManagersAdvisor for a student's enrollment review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposedAsOfDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly recommendation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an advisory recommendation from the EducationManagersAdvisor for a student's enrollment review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitAdvisoryDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitAdvisoryDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an advisory recommendation from the EducationManagersAdvisor for a student's enrollment review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedAsOfDate
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"string">} recommendation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitAdvisoryDecision extends ActionDefinition<submitAdvisoryDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitAdvisoryDecision';
    description: "Records an advisory recommendation from the EducationManagersAdvisor for a student's enrollment review.";
    displayName: 'Submit Advisory Decision';
    modifiedEntities: {
      AdvisoryDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: submitAdvisoryDecision.ParamsDefinition;
    rid: 'ri.action.submit-advisory-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-advisory-decision';

    signatures: submitAdvisoryDecision.Signatures;
  };
  apiName: 'submitAdvisoryDecision';
  type: 'action';
  unsanitizedApiName: 'submit-advisory-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitAdvisoryDecision: submitAdvisoryDecision = {
  apiName: 'submitAdvisoryDecision',
  type: 'action',
  unsanitizedApiName: 'submit-advisory-decision',
  osdkMetadata: $osdkMetadata,
};
