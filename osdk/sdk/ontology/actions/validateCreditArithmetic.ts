import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateCreditArithmetic {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedCredits: {
      displayName: 'CompletedCredits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    enrollmentDate: {
      displayName: 'EnrollmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isForeignProgram: {
      displayName: 'IsForeignProgram';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    studentName: {
      displayName: 'StudentName';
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
   * Checks that the student's completed credits meet or exceed the program's required credits. Rejects if arithmetic invariant is violated.
   */
  export interface Params {
    readonly completedCredits: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isForeignProgram?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly studentName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks that the student's completed credits meet or exceed the program's required credits. Rejects if arithmetic invariant is violated.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateCreditArithmetic.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateCreditArithmetic.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks that the student's completed credits meet or exceed the program's required credits. Rejects if arithmetic invariant is violated.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} completedCredits
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrollmentDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isForeignProgram]
 * @param {ActionParam.PrimitiveType<"string">} studentName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateCreditArithmetic extends ActionDefinition<validateCreditArithmetic.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateCreditArithmetic';
    description: "Checks that the student's completed credits meet or exceed the program's required credits. Rejects if arithmetic invariant is violated.";
    displayName: 'Validate Credit Arithmetic';
    modifiedEntities: {
      StudentEnrollment: {
        created: true;
        modified: false;
      };
    };
    parameters: validateCreditArithmetic.ParamsDefinition;
    rid: 'ri.action.validate-credit-arithmetic';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-credit-arithmetic';

    signatures: validateCreditArithmetic.Signatures;
  };
  apiName: 'validateCreditArithmetic';
  type: 'action';
  unsanitizedApiName: 'validate-credit-arithmetic';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateCreditArithmetic: validateCreditArithmetic = {
  apiName: 'validateCreditArithmetic',
  type: 'action',
  unsanitizedApiName: 'validate-credit-arithmetic',
  osdkMetadata: $osdkMetadata,
};
