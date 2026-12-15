import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSamEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    daysUntilExpiration: {
      displayName: 'DaysUntilExpiration';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exemptionType: {
      displayName: 'ExemptionType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRenewalRequired: {
      displayName: 'IsRenewalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRenewalDate: {
      displayName: 'LastRenewalDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationExpirationDate: {
      displayName: 'RegistrationExpirationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    samEntityId: {
      displayName: 'SamEntityId';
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
   * Initiate or update a SAM.gov entity registration for an operator, generating UEI and CAGE code linkage.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly daysUntilExpiration?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exemptionType?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRenewalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRenewalDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationExpirationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationId: ActionParam.PrimitiveType<'string'>;

    readonly samEntityId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate or update a SAM.gov entity registration for an operator, generating UEI and CAGE code linkage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSamEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSamEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate or update a SAM.gov entity registration for an operator, generating UEI and CAGE code linkage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [daysUntilExpiration]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [exemptionType]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRenewalRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRenewalDate
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationExpirationDate
 * @param {ActionParam.PrimitiveType<"string">} registrationId
 * @param {ActionParam.PrimitiveType<"string">} samEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSamEntity extends ActionDefinition<registerSamEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSamEntity';
    description: 'Initiate or update a SAM.gov entity registration for an operator, generating UEI and CAGE code linkage.';
    displayName: 'Register SAM.gov Entity';
    modifiedEntities: {
      SamGovRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSamEntity.ParamsDefinition;
    rid: 'ri.action.register-sam-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-sam-entity';

    signatures: registerSamEntity.Signatures;
  };
  apiName: 'registerSamEntity';
  type: 'action';
  unsanitizedApiName: 'register-sam-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSamEntity: registerSamEntity = {
  apiName: 'registerSamEntity',
  type: 'action',
  unsanitizedApiName: 'register-sam-entity',
  osdkMetadata: $osdkMetadata,
};
