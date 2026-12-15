import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGovernorVerdict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    invariantsChecked: {
      displayName: 'InvariantsChecked';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    invariantsPassed: {
      displayName: 'InvariantsPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: true;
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
    verdictId: {
      displayName: 'VerdictId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs the governor's hard invariant checks (offered-op, arithmetic) on a booking proposal and issues a commit/hold/refuse verdict.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invariantsChecked: ActionParam.PrimitiveType<'integer'>;

    readonly invariantsPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly rationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the governor's hard invariant checks (offered-op, arithmetic) on a booking proposal and issues a commit/hold/refuse verdict.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGovernorVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGovernorVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the governor's hard invariant checks (offered-op, arithmetic) on a booking proposal and issues a commit/hold/refuse verdict.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} invariantsChecked
 * @param {ActionParam.PrimitiveType<"boolean">} invariantsPassed
 * @param {ActionParam.PrimitiveType<"string">} [rationale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdictId
 */
export interface evaluateGovernorVerdict extends ActionDefinition<evaluateGovernorVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGovernorVerdict';
    description: "Runs the governor's hard invariant checks (offered-op, arithmetic) on a booking proposal and issues a commit/hold/refuse verdict.";
    displayName: 'Evaluate Governor Verdict';
    modifiedEntities: {
      GovernorVerdict: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGovernorVerdict.ParamsDefinition;
    rid: 'ri.action.evaluate-governor-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-governor-verdict';

    signatures: evaluateGovernorVerdict.Signatures;
  };
  apiName: 'evaluateGovernorVerdict';
  type: 'action';
  unsanitizedApiName: 'evaluate-governor-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGovernorVerdict: evaluateGovernorVerdict = {
  apiName: 'evaluateGovernorVerdict',
  type: 'action',
  unsanitizedApiName: 'evaluate-governor-verdict',
  osdkMetadata: $osdkMetadata,
};
