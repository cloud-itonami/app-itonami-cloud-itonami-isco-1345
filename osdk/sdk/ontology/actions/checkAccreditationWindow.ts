import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace checkAccreditationWindow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accreditationEnd: {
      displayName: 'AccreditationEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    accreditationStart: {
      displayName: 'AccreditationStart';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    programName: {
      displayName: 'ProgramName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiredCredits: {
      displayName: 'RequiredCredits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Verifies that the proposed as-of date falls within the program's accreditation window. Expired accreditation is void.
   */
  export interface Params {
    readonly accreditationEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly accreditationStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly programName: ActionParam.PrimitiveType<'string'>;

    readonly requiredCredits: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies that the proposed as-of date falls within the program's accreditation window. Expired accreditation is void.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkAccreditationWindow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkAccreditationWindow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies that the proposed as-of date falls within the program's accreditation window. Expired accreditation is void.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [accreditationEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} accreditationStart
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} programName
 * @param {ActionParam.PrimitiveType<"integer">} requiredCredits
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface checkAccreditationWindow extends ActionDefinition<checkAccreditationWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkAccreditationWindow';
    description: "Verifies that the proposed as-of date falls within the program's accreditation window. Expired accreditation is void.";
    displayName: 'Check Accreditation Window';
    modifiedEntities: {
      EducationProgram: {
        created: true;
        modified: false;
      };
    };
    parameters: checkAccreditationWindow.ParamsDefinition;
    rid: 'ri.action.check-accreditation-window';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'check-accreditation-window';

    signatures: checkAccreditationWindow.Signatures;
  };
  apiName: 'checkAccreditationWindow';
  type: 'action';
  unsanitizedApiName: 'check-accreditation-window';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkAccreditationWindow: checkAccreditationWindow = {
  apiName: 'checkAccreditationWindow',
  type: 'action',
  unsanitizedApiName: 'check-accreditation-window',
  osdkMetadata: $osdkMetadata,
};
