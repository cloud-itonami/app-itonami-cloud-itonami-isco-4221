import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTravelerRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetCeiling: {
      displayName: 'BudgetCeiling';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureDate: {
      displayName: 'DepartureDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    destinationLocation: {
      displayName: 'DestinationLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    originLocation: {
      displayName: 'OriginLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnDate: {
      displayName: 'ReturnDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    travelerName: {
      displayName: 'TravelerName';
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
   * Creates a new traveler request from an inbound inquiry, initiating the intake pipeline stage.
   */
  export interface Params {
    readonly budgetCeiling?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly destinationLocation: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originLocation: ActionParam.PrimitiveType<'string'>;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly returnDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly travelerName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new traveler request from an inbound inquiry, initiating the intake pipeline stage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTravelerRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTravelerRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new traveler request from an inbound inquiry, initiating the intake pipeline stage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [budgetCeiling]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [departureDate]
 * @param {ActionParam.PrimitiveType<"string">} destinationLocation
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originLocation
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [returnDate]
 * @param {ActionParam.PrimitiveType<"string">} travelerName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTravelerRequest extends ActionDefinition<submitTravelerRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTravelerRequest';
    description: 'Creates a new traveler request from an inbound inquiry, initiating the intake pipeline stage.';
    displayName: 'Submit Traveler Request';
    modifiedEntities: {
      TravelerRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTravelerRequest.ParamsDefinition;
    rid: 'ri.action.submit-traveler-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-traveler-request';

    signatures: submitTravelerRequest.Signatures;
  };
  apiName: 'submitTravelerRequest';
  type: 'action';
  unsanitizedApiName: 'submit-traveler-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTravelerRequest: submitTravelerRequest = {
  apiName: 'submitTravelerRequest',
  type: 'action',
  unsanitizedApiName: 'submit-traveler-request',
  osdkMetadata: $osdkMetadata,
};
