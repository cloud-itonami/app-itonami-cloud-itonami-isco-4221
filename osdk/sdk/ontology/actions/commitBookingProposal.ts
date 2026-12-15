import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitBookingProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    discountApplied: {
      displayName: 'DiscountApplied';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCost: {
      displayName: 'TotalCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    verdictId: {
      displayName: 'VerdictId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Transitions a governor-approved booking proposal to committed status, finalizing the reservation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly discountApplied: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly totalCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a governor-approved booking proposal to committed status, finalizing the reservation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitBookingProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitBookingProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a governor-approved booking proposal to committed status, finalizing the reservation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} discountApplied
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorDecision]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"double">} totalCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verdictId]
 */
export interface commitBookingProposal extends ActionDefinition<commitBookingProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitBookingProposal';
    description: 'Transitions a governor-approved booking proposal to committed status, finalizing the reservation.';
    displayName: 'Commit Booking Proposal';
    modifiedEntities: {
      BookingProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: commitBookingProposal.ParamsDefinition;
    rid: 'ri.action.commit-booking-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-booking-proposal';

    signatures: commitBookingProposal.Signatures;
  };
  apiName: 'commitBookingProposal';
  type: 'action';
  unsanitizedApiName: 'commit-booking-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitBookingProposal: commitBookingProposal = {
  apiName: 'commitBookingProposal',
  type: 'action',
  unsanitizedApiName: 'commit-booking-proposal',
  osdkMetadata: $osdkMetadata,
};
